const { GoogleGenerativeAI } = require("@google/generative-ai");

const createGeminiService = (config) => {
  const genAI = new GoogleGenerativeAI(config.gemini.apiKey);

  // Use gemini-3-flash-preview with a system instruction for brevity
  const model = genAI.getGenerativeModel({ 
    model: "gemini-3-flash-preview",
    systemInstruction: "You are a helpful Facebook Messenger assistant. Keep your replies concise, friendly, and under 1800 characters to fit within Facebook's limits."
  });

  const generateReply = async (userMessage) => {
    try {
      if (!config.gemini.apiKey) {
        return "System: Gemini API Key is missing. Please check your .env file.";
      }

      const result = await model.generateContent(userMessage);
      const response = await result.response;
      let text = response.text();

      // Ensure the text fits Facebook's 2000 character limit
      if (text.length > 2000) {
        text = text.substring(0, 1997) + "...";
      }

      return text;
    } catch (error) {
      console.error("Gemini Error:", error.message);
      return "I'm sorry, I'm having trouble thinking right now. Please try again later.";
    }
  };

  return {
    generateReply,
  };
};

module.exports = { createGeminiService };
