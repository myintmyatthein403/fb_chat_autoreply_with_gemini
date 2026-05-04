# FB Chat Server (Gemini Integration)

A robust Express.js server that integrates Facebook Messenger with Google's Gemini AI to provide automated, intelligent chat responses.

## 🚀 Features

- **Facebook Messenger Integration**: Seamlessly handle incoming messages and send replies using the Meta Graph API.
- **AI-Powered Replies**: Leverages Google's `gemini-3-flash-preview` model for concise and friendly responses.
- **Webhook Management**: Includes verification and event processing logic for Facebook Webhooks.
- **Detailed Logging**: All interactions are logged to `chat.log` for debugging and monitoring.
- **Configurable**: Environment-based configuration for easy deployment and collaboration.

## 📋 Prerequisites

- **Node.js**: Version 16.x or higher recommended.
- **npm**: Node Package Manager (comes with Node.js).
- **A Public URL**: Facebook webhooks require an HTTPS endpoint (use tools like `ngrok` for local development).

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd fb_chat
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy the example environment file and fill in your credentials:
   ```bash
   cp .env.example .env
   ```

## 🔑 Configuration & Keys

### 1. Google Gemini API Key
- Go to the [Google AI Studio](https://aistudio.google.com/).
- Generate a new API Key.
- Add it to your `.env` as `GEMINI_API_KEY`.

### 2. Facebook App Setup (Step-by-Step)

For collaboration or production use, follow these steps to get your Facebook keys:

1.  **Create a Meta App:**
    - Go to the [Meta for Developers](https://developers.facebook.com/) portal.
    - Click **My Apps** > **Create App**.
    - Select **Other** > **Business** (or suitable type) and follow the prompts.

2.  **Add Messenger Product:**
    - In your App Dashboard, find **Messenger** and click **Set Up**.

3.  **Generate Page Access Token:**
    - Navigate to **Messenger** > **Instagram Settings** (or API Settings).
    - Under **Token Generation**, select or add a Facebook Page you want the bot to manage.
    - Click **Generate Token**. Copy this to `.env` as `FB_PAGE_ACCESS_TOKEN`.

4.  **Get App ID and App Secret:**
    - Go to **App Settings** > **Basic**.
    - Copy the **App ID** and **App Secret** to your `.env`.

5.  **Configure Webhooks:**
    - In the Messenger settings, find the **Webhooks** section.
    - Click **Add Callback URL**.
    - **Callback URL**: Your public server URL + `/webhook` (e.g., `https://your-domain.com/webhook`).
    - **Verify Token**: Create a random string and add it to both the Facebook settings and your `.env` as `FB_VERIFY_TOKEN`.
    - **Subscription Fields**: Select `messages` and `messaging_postbacks`.

## 🏃 Running the Application

- **Production Mode:**
  ```bash
  npm start
  ```
- **Development Mode (with Nodemon):**
  ```bash
  npm run dev
  ```

Your server will be listening on the port specified in your `.env` (default: 3000).

## 📂 Project Structure

- `server.js`: The main entry point. Sets up Express and routes.
- `chatLogic.js`: Core logic for webhook verification and event processing.
- `geminiService.js`: Interface for communicating with Google Gemini AI.
- `fbMessenger.js`: Helper functions for sending messages via Facebook Graph API.
- `config.js`: Centralized configuration management.
- `chat.log`: Local file where all incoming and outgoing messages are recorded.

## 🤝 Collaboration & Contribution

We welcome contributions! To collaborate:

1.  **Fork the Project**: Create your own copy of the repo.
2.  **Feature Branch**: Create a branch for your feature (`git checkout -b feature/AmazingFeature`).
3.  **Commit Changes**: Follow professional commit message conventions.
4.  **Push**: Push to your branch (`git push origin feature/AmazingFeature`).
5.  **Open a Pull Request**: Submit your changes for review.

Please ensure you never commit your `.env` file containing real secrets.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
