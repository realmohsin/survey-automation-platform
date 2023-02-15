const passport = require('passport');

module.exports = server => {
  server.get(
    '/auth/google',
    passport.authenticate('google', {
      scope: ['profile', 'email']
    })
  );

  server.get(
    '/auth/google/callback',
    passport.authenticate('google'),
    (request, response) => {
      response.redirect('/surveys');
    }
  );

  server.get('/api/logout', (request, response) => {
    request.logout();
    response.redirect('/');
  });

  server.get('/api/current_user', (request, response) => {
    response.send(request.user);
  });
};
