const express = require('express');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const config = require('./config/keys');

const server = express();

passport.use(
  new GoogleStrategy(
    {
      clientID: config.googleClientID,
      clientSecret: config.googleClientSecret,
      callbackURL: '/auth/google/callback',
    },
    (token, refreshToken, userProfile, done) => {
      console.log('access token', token);
      console.log('refresh token', refreshToken);
      console.log('profile', userProfile);
    }
  )
);

server.get(
  '/auth/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
  })
);

server.get('/auth/google/callback', passport.authenticate('google'));

const PORT = process.env.PORT || 5000;
server.listen(PORT);

module.exports = server;
