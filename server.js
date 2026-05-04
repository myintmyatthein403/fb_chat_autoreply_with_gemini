const express = require('express');
const fs = require('fs');
const path = require('path');
const { getConfig } = require('./config');
const { chatLogic } = require('./chatLogic');
const { createMessenger } = require('./fbMessenger');
const { createGeminiService } = require('./geminiService');

const app = express();
const config = getConfig();
const logic = chatLogic(config);
const messenger = createMessenger(config);
const gemini = createGeminiService(config);

const logFile = path.join(__dirname, 'chat.log');

const logToFile = (message) => {
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] ${message}\n`;
  fs.appendFileSync(logFile, logEntry);
  console.log(message);
};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({ status: 'FB Chat Server Running', config: { port: config.server.port } });
});

app.get('/webhook', (req, res) => {
  logic.verifyWebhook(req, res);
});

app.post('/webhook', async (req, res) => {
  const body = req.body;
  logToFile(`Received raw webhook event: ${JSON.stringify(body)}`);

  if (body.object === 'page') {
    for (const entry of body.entry) {
      const messages = logic.processWebhookEvent(entry);

      for (const msg of messages) {
        logToFile(`[Incoming] From ${msg.senderId}: ${msg.messageText}`);

        await messenger.markSeen(msg.senderId);

        try {
          const replyText = await gemini.generateReply(msg.messageText);
          logToFile(`[Outgoing] To ${msg.senderId}: ${replyText}`);
          await messenger.sendTextMessage(msg.senderId, replyText);
        } catch (error) {
          logToFile(`Error sending message: ${error.message}`);
        }
      }
    }
    res.status(200).send('EVENT_RECEIVED');
  } else {
    res.sendStatus(404);
  }
});

app.listen(config.server.port, () => {
  console.log(`Server listening on port ${config.server.port}`);
});
