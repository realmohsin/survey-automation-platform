const mongoose = require('mongoose');
const requireAuth = require('../middlewares/requireLogin');
const requireFunds = require('../middlewares/requireCredits');
const EmailService = require('../services/Mailer');
const surveyTemplate = require('../services/emailTemplates/surveyTemplate');

const SurveyModel = mongoose.model('surveys');

module.exports = (server) => {
  server.get('/api/surveys/thanks', (request, response) => {
    response.send('Thanks for voting!');
  });

  server.post('/api/surveys', requireAuth, requireFunds, async (request, response) => {
    const { title, subject, body, recipients } = request.body;

    const surveyData = new SurveyModel({
      title,
      subject,
      body,
      recipients: recipients
        .split(',')
        .map((email) => ({ email: email.trim() })),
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
