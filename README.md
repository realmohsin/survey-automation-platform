# Survey Automation Platform

A full-stack web application for creating and managing email surveys with automated response tracking. Built with Node.js, Express, React, and MongoDB.

The platform enables users to create custom email surveys, send them through SendGrid integration, and automatically track responses via webhooks. Features include Google OAuth authentication, Stripe payment integration for survey credits, a React-based dashboard with Redux state management.

## Development Instructions

### Prerequisites

- Node.js (v18.16.0)
- npm (v9.5.1)
- MongoDB database
- Google OAuth credentials
- SendGrid API key
- Stripe API keys

### Environment Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd survey-automation
   ```

2. **Install server dependencies**
   ```bash
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Configure environment variables**
   
   Create `config/dev.js` for development:
   ```javascript
   module.exports = {
     googleClientID: 'your-google-client-id',
     googleClientSecret: 'your-google-client-secret',
     mongoURI: 'your-mongodb-connection-string',
     cookieKey: 'your-cookie-encryption-key',
     stripePublishableKey: 'your-stripe-publishable-key',
     stripeSecretKey: 'your-stripe-secret-key',
     sendGridKey: 'your-sendgrid-api-key'
   };
   ```

   For production, set these as environment variables (see `config/prod.js`).

### Running the Application

1. **Development mode** (runs both server and client):
   ```bash
   npm run dev
   ```

2. **Server only**:
   ```bash
   npm run server
   ```

3. **Client only**:
   ```bash
   npm run client
   ```

4. **Production build**:
   ```bash
   npm run build
   npm start
   ```

### Testing

Run the test suite:
```bash
npm test
```

### Project Structure

```
survey-automation/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── actions/        # Redux actions
│   │   ├── reducers/       # Redux reducers
│   │   └── utils/          # Utility functions
├── config/                 # Configuration files
├── middlewares/            # Express middlewares
├── models/                 # MongoDB models
├── routes/                 # Express routes
├── services/               # External service integrations
├── tests/                  # Test files
└── index.js               # Main server file
```

### Key Features

- **OAuth Authentication**: Google OAuth 2.0 integration
- **Payment Processing**: Stripe integration for credit purchases
- **Email Service**: SendGrid integration for survey delivery
- **Webhook Processing**: Automated response tracking via webhooks
- **Form Management**: Redux Form for multi-step survey creation
- **Responsive UI**: Material Design with Materialize CSS

### API Endpoints

- `GET /auth/google` - Initiate Google OAuth
- `GET /api/current_user` - Get current user
- `POST /api/stripe` - Process payment
- `POST /api/surveys` - Create new survey
- `POST /api/surveys/webhooks` - Process survey responses
- `GET /api/surveys/:surveyId/:choice` - Handle survey clicks

### Deployment

The app is configured for deployment on platforms like Heroku with automatic client build process via the `heroku-postbuild` script.
