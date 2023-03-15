const config = require('../config/keys');
const stripe = require('stripe')(config.stripeSecretKey);
const requireAuth = require('../middlewares/requireLogin');

module.exports = server => {
  server.post('/api/stripe', requireAuth, async (request, response) => {
    const payment = await stripe.charges.create({
      amount: 500,
      currency: 'usd',
      description: '$5 for 5 credits',
      source: request.body.id
    });

    request.user.credits += 5;
    const user = await request.user.save();

    response.send(user);
  });
};
