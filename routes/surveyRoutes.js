const utilities = require('lodash');
const { Path: RouteParser } = require('path-parser');

const { URL } = require('url');
const mongoose = require('mongoose');
const requireAuth = require('../middlewares/requireLogin');
const requireFunds = require('../middlewares/requireCredits');
const EmailService = require('../services/Mailer');
const surveyTemplate = require('../services/emailTemplates/surveyTemplate');

const SurveyModel = mongoose.model('surveys');

module.exports = (server) => {
  server.get('/api/surveys/:surveyId/:choice', (request, response) => {
    response.send('Thanks for voting!');
  });

  server.post('/api/surveys/webhooks', (request, response) => {
    const pathMatcher = new RouteParser('/api/surveys/:surveyId/:choice');

    utilities.chain(request.body)
      .map(({ email, url }) => {
        const routeMatch = pathMatcher.test(new URL(url).pathname);
        if (routeMatch) {
          return { email, surveyId: routeMatch.surveyId, choice: routeMatch.choice };
        }
      })
      .compact()
      .uniqBy('email', 'surveyId')
      .each(({ surveyId, email, choice }) => {
        SurveyModel.updateOne(
          {
            _id: surveyId,
            recipients: {
              $elemMatch: { email: email, responded: false },
            },
          },
          {
            $inc: { [choice]: 1 },
            $set: { 'recipients.$.responded': true },
            lastResponded: new Date(),
          }
        ).exec();
      })
      .value();

    response.send({});
  });

  server.post('/api/surveys', requireAuth, requireFunds, async (request, response) => {
    const { title, subject, body, recipients } = request.body;

    const surveyData = new SurveyModel({
      title,
      subject,
      body,
      recipients: recipients
        .split(',')
        .map((emailAddress) => ({ email: emailAddress.trim() })),
      _user: request.user.id,
      dateSent: Date.now(),
    });

    // Great place to send an email!
    const emailService = new EmailService(surveyData, surveyTemplate(surveyData));

    try {
      await emailService.send();
      await surveyData.save();
      request.user.credits -= 1;
      const user = await request.user.save();

      response.send(user);
    } catch (error) {
      response.status(422).send(error);
    }
  });
};
