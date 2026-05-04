const chatLogic = (config) => {
  const verifyWebhook = (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode === 'subscribe' && token === config.facebook.verifyToken) {
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
  };

  const handleIncomingMessage = (event) => {
    if (event.message && event.message.text) {
      return {
        senderId: event.sender.id,
        messageText: event.message.text,
        timestamp: event.timestamp
      };
    }
    return null;
  };

  const processWebhookEvent = (entry) => {
    const messages = [];
    if (entry.messaging) {
      entry.messaging.forEach(event => {
        const message = handleIncomingMessage(event);
        if (message) {
          messages.push(message);
        }
      });
    }
    return messages;
  };

  return {
    verifyWebhook,
    handleIncomingMessage,
    processWebhookEvent
  };
};

module.exports = { chatLogic };
