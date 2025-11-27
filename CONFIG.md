# Configuration Guide

## Environment Variables

Create a `.env` file in the project root:

```env
# Groq API Configuration
GROQ_API_KEY=gsk_YOUR_API_KEY_HERE

# Server Configuration
PORT=3000
NODE_ENV=development
```

## Default Settings

The application comes with the following defaults:

### Models
- **Model 1 (Default):** llama-3.3-70b-versatile
- **Model 2 (Default):** mixtral-8x7b-32768
- **Available:** gemma-7b-it

### Generation Parameters
- **Temperature:** 0.7 (Balanced - creative but coherent)
- **Max Tokens:** 1024 (Standard response length)
- **Top P:** 1.0 (Full diversity)

### System Prompt (Default)
```
You are a helpful, intelligent, and creative assistant.
```

## Customization

### Add More Models

Edit `server.js`, line 26:

```javascript
const AVAILABLE_MODELS = [
  "llama-3.3-70b-versatile",
  "mixtral-8x7b-32768",
  "gemma-7b-it",
  "new-model-id"  // Add your model
];
```

### Change Default Settings

In `public/index.html`, modify the HTML:

```html
<!-- System Prompt Default -->
<textarea id="systemPrompt" placeholder="...">Your default system prompt here</textarea>

<!-- Temperature Default -->
<input type="range" id="temperature" min="0" max="2" step="0.1" value="0.5" />

<!-- Max Tokens Default -->
<input type="range" id="maxTokens" min="128" max="4096" step="128" value="2048" />

<!-- Top P Default -->
<input type="range" id="topP" min="0" max="1" step="0.05" value="0.95" />
```

### Modify History Storage

Change history file location in `server.js`:

```javascript
const HISTORY_FILE = path.join(__dirname, "data", "chat_history.json");
// or use database:
// const db = require('./database');
```

## API Rate Limiting (Optional Enhancement)

To add rate limiting, install express-rate-limit:

```bash
npm install express-rate-limit
```

Add to `server.js`:

```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100                    // limit each IP to 100 requests per windowMs
});

app.post('/api/chat', limiter, async (req, res) => {
  // ... existing code
});
```

## CORS Configuration

Modify `server.js` for production:

```javascript
const cors = require('cors');

const corsOptions = {
  origin: 'https://yourdomain.com',
  optionsSuccessStatus: 200,
  credentials: true
};

app.use(cors(corsOptions));
```

## Performance Optimization

### Enable Compression

```bash
npm install compression
```

Add to `server.js`:

```javascript
import compression from 'compression';
app.use(compression());
```

### Enable HTTPS (Production)

```javascript
import https from 'https';
import fs from 'fs';

const options = {
  key: fs.readFileSync('path/to/key.pem'),
  cert: fs.readFileSync('path/to/cert.pem')
};

https.createServer(options, app).listen(PORT);
```

## Logging Configuration

Enable detailed logging:

```javascript
// In server.js
const DEBUG = process.env.DEBUG === 'true';

if (DEBUG) {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}
```

Set in `.env`:
```env
DEBUG=true
```

## Security Headers

Add security headers:

```javascript
import helmet from 'helmet';
app.use(helmet());
```

Install:
```bash
npm install helmet
```

## Database Integration (Future Enhancement)

To use a database instead of JSON files:

```javascript
import sqlite3 from 'sqlite3';

const db = new sqlite3.Database(':memory:');

function saveHistory(history) {
  // Save to database instead of JSON
  db.run('INSERT INTO chats VALUES (?, ?)', [Date.now(), JSON.stringify(history)]);
}
```

---

For more information, see [README.md](README.md) and [DEPLOYMENT.md](DEPLOYMENT.md)
