# Deployment Guide - get a public URL

This project can be deployed quickly to get a publicly accessible URL. Below are several options and commands.

1) Heroku (recommended for quick public URL)

 - Create app and set env:
   - heroku create your-app-name
   - heroku config:set GROQ_API_KEY=your_key
 - Deploy (git push main or `heroku deploy` depending on flow)
 - Heroku will use the `Procfile` (web: npm start) and expose the app at https://your-app-name.herokuapp.com

2) Railway

 - Create new project on Railway and link this repo
 - Set `GROQ_API_KEY` in Railway environment variables
 - Railway will provide a public URL after deployment

3) Docker + Cloud VM (DigitalOcean, Azure, AWS)

 - Build and run:
   docker build -t groq-chatbot .
   docker run -p 3000:3000 -e GROQ_API_KEY=your_key groq-chatbot
 - Map the VM public IP and port 3000 to get a URL: http://<vm-ip>:3000

4) Local + ngrok (temporary public URL)

 - Start locally: `npm start`
 - In another terminal run: `ngrok http 3000`
 - ngrok will provide a public URL that tunnels to your local server

Notes
 - Ensure `GROQ_API_KEY` is set in environment variables for production.
 - The server binds to 0.0.0.0 by default so containers and cloud hosts can serve external traffic.
 - `NODE_ENV=production` will suppress auto-opening of a browser on start.
