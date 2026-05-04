const chatHandler = function(config) {
  const verifyWebhook = function(req, res) {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token === config.facebook.verifyToken) {
      return res.status(200).send(challenge);
    }
    return res.sendStatus(403);
  };

  const handleMessage = function(event) {
    const senderId = event.sender.id;
    const messageText = event.message.text;
    console.log('Received message from ' + senderId + ': ' + messageText);
    return { senderId: senderId, messageText: messageText };
  };

  return {
    verifyWebhook: verifyWebhook,
    handleMessage: handleMessage
  };
};

module.exports = { chatHandler };
