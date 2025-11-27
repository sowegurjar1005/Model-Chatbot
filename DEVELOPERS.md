# Developer Guide

## Architecture Overview

```
┌─────────────────────────────────────────┐
│         User Browser (Frontend)          │
│  ┌───────────────────────────────────┐  │
│  │  HTML/CSS/JavaScript              │  │
│  │  - UI Components                  │  │
│  │  - User Input Handling            │  │
│  │  - Response Display               │  │
│  │  - History Management             │  │
│  └───────────────────────────────────┘  │
└──────────────┬──────────────────────────┘
               │ HTTP/JSON
┌──────────────▼──────────────────────────┐
│      Express.js Backend Server           │
│  ┌───────────────────────────────────┐  │
│  │  API Endpoints                    │  │
│  │  - /api/chat (POST)               │  │
│  │  - /api/models (GET)              │  │
│  │  - /api/history (GET/DELETE)      │  │
│  └───────────────────────────────────┘  │
└──────────────┬──────────────────────────┘
               │ API Calls
       ┌───────▼───────────┐
       │   Groq API        │
       │  (Multiple Models)│
       └───────┬───────────┘
               │
       ┌───────▼───────────┐
       │  AI Model Output  │
       │  (Responses)      │
       └───────────────────┘
```

## File Descriptions

### `server.js`
- Express.js application setup
- CORS and middleware configuration
- Chat API endpoint with parallel model calls
- History file management (load/save)
- Error handling and logging

**Key Functions:**
- `loadHistory()` - Load chat_history.json
- `saveHistory(history)` - Save to chat_history.json
- `GET /api/models` - Return available models
- `POST /api/chat` - Process user input, call Groq, save history
- `GET /api/history` - Retrieve saved chats
- `DELETE /api/history/:id` - Remove specific chat

### `public/index.html`
- Single-page HTML application
- CSS styling with gradients and animations
- Form controls (textareas, selectors, sliders)
- Dual output panels structure
- History display section

**Sections:**
- Header with title
- Main layout: Control panel + Output area
- Control Panel: All settings and buttons
- Output Area: Two response display panels
- History Section: Chat history list

### `public/script.js`
- Client-side JavaScript logic
- Event listeners and handlers
- API communication
- DOM manipulation
- Data persistence interaction

**Key Functions:**
- `loadModels()` - Fetch and populate model dropdowns
- `setupEventListeners()` - Attach event handlers
- `sendMessage()` - Submit request to backend
- `loadHistory()` - Fetch and display chat history
- `deleteHistoryEntry(id)` - Remove specific chat
- `clearForm()` - Reset UI
- `escapeHtml(str)` - Prevent XSS attacks

### `chat_history.json`
- JSON file storing all conversations
- Format: Array of chat objects
- Auto-created on first save
- Location: Project root directory

**Structure:**
```json
[
  {
    "id": "timestamp_ms",
    "timestamp": "ISO_date_string",
    "systemPrompt": "string",
    "userPrompt": "string",
    "model1": "model_id",
    "model2": "model_id",
    "reply1": "response_text",
    "reply2": "response_text",
    "settings": { "temperature": 0.7, "max_tokens": 1024, "top_p": 1.0 }
  }
]
```

## Data Flow

### 1. User Submits Message
```
User Input → sendMessage() → Collect form values → Validate input
```

### 2. API Request
```
fetch('/api/chat') → POST request → JSON body with prompts/models/settings
```

### 3. Backend Processing
```
Express receives → Validate input → Create message array → Call Groq API (parallel)
```

### 4. Groq API Calls
```
Model 1 Request → Groq API → Response → Extract text
Model 2 Request → Groq API → Response → Extract text
(Both in parallel)
```

### 5. History Saving
```
Combine responses → Add metadata → Save to chat_history.json → Return to frontend
```

### 6. Frontend Display
```
Receive responses → Update DOM → Display in output panels → Update history list
```

## Environment Variables

```env
GROQ_API_KEY=your_api_key           # Required: Groq authentication
PORT=3000                           # Optional: Server port (default 3000)
NODE_ENV=development                # Optional: Environment mode
DEBUG=false                          # Optional: Enable detailed logging
```

## Dependencies

### Production
- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variables
- `groq-sdk` - Groq API client

### Development (Optional)
- `nodemon` - Auto-restart on file changes
- `dotenv-cli` - CLI for .env files

## Adding New Features

### Add a New API Endpoint

```javascript
app.get("/api/newfeature", (req, res) => {
  try {
    const result = doSomething();
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
```

### Add a New Model

1. Update `server.js`:
```javascript
const AVAILABLE_MODELS = [
  "existing-model",
  "new-model-id"  // Add here
];
```

2. Models auto-populate in frontend dropdown

### Add a New Control

1. Add HTML input in `index.html`:
```html
<div class="form-group">
  <label for="newControl">New Setting</label>
  <input type="range" id="newControl" min="0" max="10" value="5" />
</div>
```

2. Add event listener in `script.js`:
```javascript
document.getElementById("newControl").addEventListener("input", (e) => {
  // Handle change
});
```

3. Pass value in API request:
```javascript
const newValue = document.getElementById("newControl").value;
body: JSON.stringify({ ..., newControl: newValue })
```

## Error Handling

### Frontend
```javascript
try {
  const res = await fetch("/api/chat", { ... });
  const data = await res.json();
  if (!res.ok) {
    output.textContent = "Error: " + data.error;
  }
} catch (err) {
  output.textContent = "Error: " + err.message;
}
```

### Backend
```javascript
try {
  // Process request
  res.json({ reply1, reply2 });
} catch (err) {
  console.error("Chat error:", err);
  res.status(500).json({ error: err.message });
}
```

## Testing

### Manual Testing Checklist
- [ ] Models load correctly
- [ ] Can submit message
- [ ] Both models generate responses
- [ ] History saves correctly
- [ ] Can delete history entry
- [ ] Can clear all history
- [ ] Settings sliders work
- [ ] UI responsive on mobile
- [ ] Error handling works
- [ ] XSS protection (test with `<script>`)

### Example Test Cases

```javascript
// Test 1: Simple query
systemPrompt: "You are helpful"
userPrompt: "What is 2+2?"
// Expected: Both models respond with "4"

// Test 2: Complex query
systemPrompt: "You are a JavaScript expert"
userPrompt: "How do I async/await?"
// Expected: Both models give detailed code examples

// Test 3: Edge case - empty prompt
userPrompt: ""
// Expected: Error message about empty prompt

// Test 4: History persistence
// Send message → Reload page → Check history still there
// Expected: Chat entry visible in history
```

## Performance Optimization

### Frontend
- Minimize DOM manipulations
- Debounce slider inputs
- Cache frequently used selectors
- Use async/await properly

### Backend
- Parallel model calls with Promise.all()
- Efficient file I/O
- Error handling without blocking
- Proper middleware ordering

### Potential Improvements
1. Add response caching
2. Implement WebSocket for streaming
3. Use database instead of JSON
4. Add rate limiting
5. Compress responses
6. Implement lazy loading for history

## Debugging

### Browser Console
```javascript
// Check API calls
fetch('/api/models').then(r => r.json()).then(console.log)

// Inspect current state
console.log({
  systemPrompt: document.getElementById('systemPrompt').value,
  userPrompt: document.getElementById('userPrompt').value,
  model1: document.getElementById('model1').value,
  model2: document.getElementById('model2').value
})
```

### Server Logs
```bash
# Run with verbose logging
node server.js

# Or start with debug enabled
DEBUG=* npm start
```

### Network Tab
- Check API requests in browser DevTools
- Inspect request/response payloads
- Monitor network timing
- Verify CORS headers

## Deployment Checklist

- [ ] API key in .env (not hardcoded)
- [ ] Error handling complete
- [ ] CORS configured properly
- [ ] HTML escaped to prevent XSS
- [ ] Rate limiting implemented
- [ ] HTTPS enabled (production)
- [ ] Logging configured
- [ ] Monitoring set up
- [ ] Backups configured
- [ ] Performance optimized

## Contributing Guidelines

1. Fork the project
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Commit with clear messages
6. Push to branch
7. Create pull request

## Resources

- [Express.js Docs](https://expressjs.com/)
- [Groq API Docs](https://console.groq.com/docs)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Node.js Docs](https://nodejs.org/docs/)

---

**Happy developing! 🚀**
