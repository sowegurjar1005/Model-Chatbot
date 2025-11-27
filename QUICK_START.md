# Quick Reference Guide

## 🚀 Getting Started (30 seconds)

```bash
# 1. Install
npm install

# 2. Start
npm start

# 3. Open browser
# http://localhost:3000
```

## 📋 File Structure

```
Multi Model Chat/
├── server.js              # Backend API
├── public/
│   ├── index.html        # Frontend UI
│   └── script.js         # Client logic
├── chat_history.json     # Auto-saved chats
├── .env                  # API key here
├── package.json
├── Dockerfile            # Container image
├── docker-compose.yml    # Multi-container
├── README.md             # Full setup guide
├── DEPLOYMENT.md         # Deploy options
├── CONFIG.md             # Configuration
├── FEATURES.md           # Feature list
└── QUICK_START.md        # This file
```

## ⚙️ Environment Setup

**File: `.env`**
```
GROQ_API_KEY=your_key_here
PORT=3000
```

Get API key: https://console.groq.com

## 🎮 User Interface

### Left Panel (Controls)
- **System Prompt**: Define AI behavior
- **User Prompt**: Your question
- **Model 1 & 2**: Choose models to compare
- **Temperature**: Creativity (0-2)
- **Max Tokens**: Response length (128-4096)
- **Top P**: Diversity (0-1)
- **Buttons**: Send, Clear, Clear History

### Right Panel (Outputs)
- **Model 1 Response**: First model's answer
- **Model 2 Response**: Second model's answer
- Real-time updates with loading spinners

### Bottom (History)
- All previous chats
- Click delete to remove
- Clear all with one click

## 🛠️ API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/models` | List models |
| POST | `/api/chat` | Generate responses |
| GET | `/api/history` | Get chat history |
| DELETE | `/api/history` | Clear all history |
| DELETE | `/api/history/:id` | Delete one entry |

## 📝 Example Request

```javascript
POST /api/chat
{
  "systemPrompt": "You are a helpful assistant.",
  "userPrompt": "What is AI?",
  "model1": "llama-3.3-70b-versatile",
  "model2": "llama-3.1-70b-versatile",
  "temperature": 0.7,
  "maxTokens": 1024,
  "topP": 1.0
}
```

## 🐳 Docker Commands

```bash
# Build image
docker build -t groq-chatbot .

# Run container
docker run -p 3000:3000 -e GROQ_API_KEY=your_key groq-chatbot

# Using docker-compose
docker-compose up -d           # Start
docker-compose logs -f         # View logs
docker-compose down            # Stop
```

## 🔧 Troubleshooting

**Problem: "Cannot find module"**
```bash
npm install
```

**Problem: "GROQ_API_KEY is invalid"**
- Check `.env` file has correct key
- Verify key from console.groq.com

**Problem: "Port 3000 already in use"**
```bash
# Change PORT in .env to 3001
# Or kill existing process:
lsof -ti:3000 | xargs kill -9  # Mac/Linux
netstat -ano | findstr :3000   # Windows
```

**Problem: "Models not loading"**
- Check internet connection
- Verify Groq API status
- Check server logs for errors

## 🎯 Popular Settings

### Creative Writing
- Temperature: 1.2
- Max Tokens: 2048
- Top P: 0.95

### Code Generation
- Temperature: 0.3
- Max Tokens: 2048
- Top P: 0.9

### General Q&A
- Temperature: 0.7
- Max Tokens: 1024
- Top P: 1.0

### Brainstorming
- Temperature: 1.5
- Max Tokens: 1024
- Top P: 1.0

## 📚 Available Models

| ID | Name | Size | Best For |
|----|------|------|----------|
| `llama-3.3-70b-versatile` | Llama 3.3 70B | Large | General tasks, accuracy |
| `llama-3.1-70b-versatile` | Llama 3.1 70B | Large | Conversation, nuance |
| `llama-3.1-8b-instant` | Llama 3.1 8B | Small | Speed, real-time |

## 💾 Chat History

Stored in `chat_history.json`:
- Automatic saving after each request
- Timestamps included
- Complete prompts + responses
- Settings used saved
- Delete individual or all entries

## 🔐 Security Tips

1. Never commit `.env` with API key
2. Use different API keys for dev/production
3. Enable HTTPS in production
4. Set up rate limiting
5. Monitor API usage and costs

## 📞 Need Help?

1. Check [README.md](README.md) for setup
2. See [CONFIG.md](CONFIG.md) for customization
3. Review [DEPLOYMENT.md](DEPLOYMENT.md) for hosting
4. Check [FEATURES.md](FEATURES.md) for capabilities
5. Look at server logs for errors

## ✨ Pro Tips

- Try different model combinations
- Experiment with temperature settings
- Save interesting conversations
- Use detailed system prompts for better results
- Compare outputs to understand model differences
- Export history for analysis
- Customize default prompts in HTML

## 🎓 What to Try First

1. **System Prompt**: "You are a Python expert"
2. **User Prompt**: "How do I sort a list?"
3. **Model 1**: llama-3.3-70b-versatile
4. **Model 2**: llama-3.1-8b-instant
5. Click Send and compare responses!

---

**Happy Chatting! 🚀**

For more info, see [README.md](README.md)
