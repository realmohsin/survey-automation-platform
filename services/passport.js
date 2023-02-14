const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const mongoose = require('mongoose');
const config = require('../config/keys');

const User = mongoose.model('users');

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  User.findById(id).then(user => {
    done(null, user);
  });
});

passport.use(
  new GoogleStrategy(
    {
      clientID: config.googleClientID,
      clientSecret: config.googleClientSecret,
      callbackURL: '/auth/google/callback',
      proxy: true
    },
    async (token, refreshToken, userProfile, done) => {
      const existingUser = await User.findOne({ googleId: userProfile.id });

      if (existingUser) {
        return done(null, existingUser);
      }

      const user = await new User({ googleId: userProfile.id }).save();
      done(null, user);
    }
  )
);
