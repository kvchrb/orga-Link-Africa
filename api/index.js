const app = require('../backend/app');

// Export Express app directly; Vercel Node will invoke (req, res)
module.exports = app;
