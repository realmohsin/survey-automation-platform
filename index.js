const express = require('express');
const mongoose = require('mongoose');
const cookieSession = require('cookie-session');
const passport = require('passport');
const config = require('./config/keys');
require('./models/User');
require('./services/passport');

mongoose.connect(config.mongoURI);

const server = express();

server.use(
  cookieSession({
    maxAge: 30 * 24 * 60 * 60 * 1000,
    keys: [config.cookieKey]
  })
);
server.use(passport.initialize());
server.use(passport.session());

require('./routes/authRoutes')(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT);

module.exports = server;
