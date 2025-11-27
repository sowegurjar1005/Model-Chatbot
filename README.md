# Multi-Model Chatbot with Groq API

A modern web-based chatbot interface that allows users to generate and compare responses from multiple AI models simultaneously using the Groq API.

## 🎯 Features

- **Dual Model Comparison**: Generate responses from two different models at the same time
- **Custom System Prompts**: Define AI behavior with custom system prompts
- **Adjustable Settings**: Control temperature, max tokens, and top-p parameters
- **Real-time Streaming**: View responses in real-time on separate output panels
- **Auto-saved Chat History**: All conversations are automatically saved to `chat_history.json`
- **Modern UI**: Clean, gradient-based interface inspired by DesignArena
- **History Management**: View, browse, and delete chat history entries
- **Responsive Design**: Works seamlessly on desktop and tablet devices

## 📋 Requirements

- Node.js (v14 or higher)
- Groq API Key (get one at [console.groq.com](https://console.groq.com))

## 🚀 Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd folder_name
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Create a `.env` file in the project root (already provided)
   - Add your Groq API key:
     ```
     GROQ_API_KEY=your_api_key_here
     PORT=3000
     ```

4. **Start the server:**
   ```bash
   npm start
   ```

5. **Open in browser:**
   - Navigate to `http://localhost:3000`
   - Start chatting!

## 📁 Project Structure

```
Multi Model Chat/
├── server.js              # Express backend server
├── public/
│   ├── index.html        # Frontend UI
│   └── script.js         # Client-side JavaScript
├── chat_history.json     # Auto-saved chat history (generated)
├── package.json          # Dependencies
├── .env                  # Environment variables
└── README.md             # This file
```

## 🎮 How to Use

1. **System Prompt**: Define how the AI should behave (optional, has a default)
2. **User Prompt**: Enter your question or task
3. **Model Selection**: Choose 2 different models to compare
4. **Adjust Settings**:
   - **Temperature** (0-2): Controls randomness (higher = more creative)
   - **Max Tokens** (128-4096): Maximum response length
   - **Top P** (0-1): Controls diversity via nucleus sampling
5. **Send Message**: Click "Send Message" to generate responses from both models
6. **View Results**: Compare side-by-side responses in real-time

## 📚 Available Models

The application uses these Groq-supported models:
- `llama-3.3-70b-versatile` - Llama 3.3 with 70B parameters (latest, recommended for Model 1)
- `llama-3.1-70b-versatile` - Llama 3.1 with 70B parameters (default for Model 2)
- `llama-3.1-8b-instant` - Llama 3.1 8B instruction-tuned (fast, lightweight)

## 💾 Chat History

- All conversations are automatically saved to `chat_history.json`
- Each entry includes:
  - Timestamp
  - System prompt
  - User prompt
  - Both model responses
  - Settings used
- Delete individual entries from the History section
- Clear all history with the "Clear History" button

## ⚙️ API Endpoints

### GET `/api/models`
Returns list of available models

### POST `/api/chat`
Generates responses from two models
```json
{
  "systemPrompt": "string",
  "userPrompt": "string",
  "model1": "string",
  "model2": "string",
  "temperature": 0.7,
  "maxTokens": 1024,
  "topP": 1.0
}
```

### GET `/api/history`
Returns all saved chat entries

### DELETE `/api/history`
Clears all chat history

### DELETE `/api/history/:id`
Deletes a specific chat entry

## 🐳 Docker Deployment (Optional)

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t groq-chatbot .
docker run -p 3000:3000 -e GROQ_API_KEY=your_key_here groq-chatbot
```

## 🛠️ Troubleshooting

**Server won't start:**
- Check if port 3000 is available
- Verify Node.js is installed: `node --version`

**API key error:**
- Ensure `.env` file contains a valid `GROQ_API_KEY`
- Get a key from [console.groq.com](https://console.groq.com)

**Models not loading:**
- Check server logs for API errors
- Verify internet connection
- Ensure API key is valid

**Chat history not saving:**
- Ensure the server has write permissions in the project directory

## 📝 Notes

- The application uses CORS for local development
- Chat history is stored in JSON format for simplicity
- Responses are cached in browser until page refresh
- Real-time streaming is handled through HTTP response

## 📄 License

Free to use and modify

## 🤝 Support

For issues or questions:
1. Check the server logs for error messages
2. Verify your Groq API key is valid
3. Ensure all dependencies are installed
4. Try clearing browser cache and reloading

---

**Happy chatting! 🚀**
