const axios = require('axios');

const createMessenger = (config) => {
  const sendTextMessage = async (recipientId, text) => {
    try {
      const response = await axios.post(
        'https://graph.facebook.com/v18.0/me/messages',
        {
          recipient: { id: recipientId },
          message: { text }
        },
        {
          params: { access_token: config.facebook.pageAccessToken }
        }
      );
      return response.data;
    } catch (error) {
      const errorData = error.response ? JSON.stringify(error.response.data) : error.message;
      throw new Error('Failed to send message: ' + errorData);
    }
  };

  const markSeen = async (recipientId) => {
    try {
      await axios.post(
        'https://graph.facebook.com/v18.0/me/messages',
        {
          recipient: { id: recipientId },
          sender_action: 'mark_seen'
        },
        {
          params: { access_token: config.facebook.pageAccessToken }
        }
      );
    } catch (error) {
      const errorData = error.response ? JSON.stringify(error.response.data) : error.message;
      console.error('Failed to mark seen:', errorData);
    }
  };

  return {
    sendTextMessage,
    markSeen
  };
};

module.exports = { createMessenger };
