# Survey Automation Platform

A full-stack application for creating email surveys, sending them to recipients, and automatically tracking their responses. Built with Node.js, Express, React, Redux, MongoDB, Google OAuth, Stripe, SendGrid, and Materialize CSS.

## Requirements

* Node.js 18.16.0
* npm 9.5.1
* A MongoDB database

## Environment Configuration

### Development

`config/dev.js`:

```javascript
module.exports = {
  googleClientID: '',
  googleClientSecret: '',
  mongoURI: '',
  cookieKey: '',
  stripePublishableKey: '',
  stripeSecretKey: '',
  sendGridKey: '',
};
```

### Production

Set the following environment variables:

```env
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
MONGO_URI=
COOKIE_KEY=
STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
SEND_GRID_KEY=
```

## Development

Install:

```bash
npm install
npm install --prefix client
```

Start the Express server and React development server:

```bash
npm run dev
```

## Build

```bash
npm run build --prefix client
```


