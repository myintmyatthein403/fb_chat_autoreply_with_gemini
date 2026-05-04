require('dotenv').config();

const getConfig = () => ({
  server: {
    port: parseInt(process.env.PORT || '3000', 10)
  },
  facebook: {
    appId: process.env.FB_APP_ID || '',
    appSecret: process.env.FB_APP_SECRET || '',
    verifyToken: process.env.FB_VERIFY_TOKEN || '',
    pageAccessToken: process.env.FB_PAGE_ACCESS_TOKEN || ''
  },
  gemini: {
    apiKey: process.env.GEMINI_API_KEY || ''
  }
});

module.exports = { getConfig };
