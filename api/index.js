const serverless = require('serverless-http');
const app = require('../backend/app');

// Export the serverless handler directly to ensure Vercel awaits the response
module.exports = serverless(app);
