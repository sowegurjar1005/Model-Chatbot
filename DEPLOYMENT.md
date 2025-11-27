# 🚀 Deployment Guide

## Quick Start (Local Development)

### Prerequisites
- Node.js v14+ installed
- Groq API Key from [console.groq.com](https://console.groq.com)

### Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set your API key in `.env`:**
   ```
   GROQ_API_KEY=your_key_here
   PORT=3000
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open browser:**
   ```
   http://localhost:3000
   ```

---

## 🐳 Docker Deployment

### Using Docker

1. **Build the image:**
   ```bash
   docker build -t groq-chatbot .
   ```

2. **Run the container:**
   ```bash
   docker run -p 3000:3000 -e GROQ_API_KEY=your_key_here groq-chatbot
   ```

### Using Docker Compose

1. **Create `.env.docker`:**
   ```
   GROQ_API_KEY=your_key_here
   PORT=3000
   ```

2. **Start the stack:**
   ```bash
   docker-compose up -d
   ```

3. **View logs:**
   ```bash
   docker-compose logs -f groq-chatbot
   ```

4. **Stop the service:**
   ```bash
   docker-compose down
   ```

---

## ☁️ Cloud Deployment

### Heroku

1. **Install Heroku CLI**

2. **Create Heroku app:**
   ```bash
   heroku create your-app-name
   ```

3. **Set environment variable:**
   ```bash
   heroku config:set GROQ_API_KEY=your_key_here
   ```

4. **Deploy:**
   ```bash
   git push heroku main
   ```

5. **Open app:**
   ```bash
   heroku open
   ```

### Vercel (Frontend) + Node Server

1. For Vercel deployment with Node backend, use serverless functions or host the Node server separately

2. Update API endpoints in `public/script.js` to point to your backend URL

### Railway.app

1. **Connect your GitHub repo**
2. **Add environment variables:**
   - `GROQ_API_KEY`
   - `PORT` (Railway will set this)
3. **Deploy automatically on push**

### Render.com

1. **Create new Web Service**
2. **Connect GitHub repository**
3. **Set environment variables:**
   - `GROQ_API_KEY`
   - `PORT=3000`
4. **Deploy**

---

## 🔒 Production Checklist

- [ ] Use environment variables for API keys (never hardcode)
- [ ] Enable HTTPS/SSL in production
- [ ] Add rate limiting to API endpoints
- [ ] Implement request validation
- [ ] Set up error logging and monitoring
- [ ] Configure CORS properly for your domain
- [ ] Enable compression for responses
- [ ] Set up database backup for chat history
- [ ] Add authentication if needed
- [ ] Monitor API usage and costs

---

## 📊 Monitoring

### Using PM2 (Recommended for VPS)

1. **Install PM2 globally:**
   ```bash
   npm install -g pm2
   ```

2. **Start with PM2:**
   ```bash
   pm2 start server.js --name groq-chatbot
   ```

3. **Monitor:**
   ```bash
   pm2 logs groq-chatbot
   pm2 status
   ```

4. **Keep alive on server restart:**
   ```bash
   pm2 startup
   pm2 save
   ```

---

## 🔧 Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `GROQ_API_KEY` | Required | Your Groq API key |
| `PORT` | 3000 | Server port |
| `NODE_ENV` | development | Environment mode |

### Customization

Edit `server.js` to:
- Add more models to `AVAILABLE_MODELS`
- Change history file location
- Modify request/response handling

---

## 🆘 Troubleshooting

**Port already in use:**
```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows
```

**Out of memory:**
- Increase Node.js memory: `NODE_OPTIONS=--max-old-space-size=2048 npm start`

**High latency:**
- Check Groq API status
- Consider enabling response caching
- Use CDN for static assets

---

## 📈 Performance Tips

1. **Enable gzip compression:**
   ```javascript
   import compression from 'compression';
   app.use(compression());
   ```

2. **Add caching headers:**
   ```javascript
   app.use(express.static('public', { maxAge: '1d' }));
   ```

3. **Optimize database queries** (if migrating to database)

4. **Use load balancer** for high traffic

---

## 🆘 Need Help?

- Check application logs
- Review Groq API documentation
- Verify environment variables are set
- Ensure API key is valid and has quota
- Check network connectivity
