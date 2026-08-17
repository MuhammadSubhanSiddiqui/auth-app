# Deployment Guide

This guide covers deploying the frontend to Vercel and the backend to Railway.

## Frontend Deployment (Vercel)

### Prerequisites
- Vercel account
- GitHub/GitLab/Bitbucket repository connected to Vercel

### Steps
1. Push your code to a Git repository
2. In Vercel dashboard:
   - Click "New Project"
   - Import your repository
   - Vercel should auto-detect it's a Vite/React project
3. Configure project settings:
   - **Framework**: Vite (should be auto-detected)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**:
     - `VITE_API_URL`: https://your-backend-url.railway.app/api
       *(Replace with your actual Railway backend URL)*
4. Click "Deploy"
5. Vercel will provide a frontend URL (e.g., https://your-project.vercel.app)

### Important Notes
- Ensure `client/.env` is **not** committed (add to `.gitignore`)
- Set `VITE_API_URL` in Vercel project settings, not in `.env`
- After deployment, update backend CORS to allow Vercel frontend URL
- Vercel automatically creates preview deployments for pull requests

## Backend Deployment (Railway)

### Prerequisites
- Railway account
- MongoDB database (MongoDB Atlas recommended)
- Email service credentials (for nodemailer)

### Steps
1. Create MongoDB database:
   - Use MongoDB Atlas (free tier available)
   - Create cluster, database user, and whitelist Railway IP
   - Get connection string: `mongodb+srv://<username>:<password>@cluster0.mongodb.net/<dbname>?retryWrites=true&w=majority`
2. Set up email service:
   - For Gmail: Enable 2FA and generate App Password
   - Or use other SMTP service (SendGrid, Mailgun, etc.)
3. Push code to Git repository
4. In Railway dashboard:
   - Click "New Project"
   - Select "Deploy from GitHub/GitLab/Bitbucket"
   - Connect your repository
5. Railway should auto-detect Node.js project
6. Configure environment variables in Railway:
   - `PORT`: Railway provides automatically (do not set manually)
   - `CLIENT_URL`: https://your-frontend-url.vercel.app
   - `JWT_SECRET`: Generate strong secret (use `openssl rand -hex 32`)
   - `NODE_ENV`: production
   - `SENDER_EMAIL`: Your email address (e.g., yourname@gmail.com)
   - `EMAIL_PASSWORD`: App password or SMTP password
   - `MONGODB_URI`: Your MongoDB connection string
7. Set build/deploy settings:
   - **Build Command**: `npm install` (Railway runs this automatically)
   - **Start Command**: `npm start` (or `npm run server` if preferred)
8. Click "Deploy"
9. Railway will provide a backend URL (e.g., https://your-project.up.railway.app)

### Important Notes
- Railway provides PORT automatically - do not hardcode port in server.js
- Backend CORS must include Vercel frontend URL:
  ```javascript
  // In server.js
  const allowedOrigins = [
    'https://your-frontend-url.vercel.app',
    process.env.CLIENT_URL
  ].filter(Boolean)
  ```
- Test email configuration after deployment
- Monitor logs in Railway dashboard for deployment issues
- Set up MongoDB Atlas network access to allow Railway IP addresses

## Environment Variable Mapping

| Variable | Vercel (Frontend) | Railway (Backend) | Notes |
|----------|-------------------|-------------------|-------|
| `VITE_API_URL` | Set in Vercel Settings | Not used | Points to backend API |
| `PORT` | Not used | Auto-provided by Railway | Do not set manually |
| `CLIENT_URL` | Not used | Set to Vercel URL | Used for CORS |
| `JWT_SECRET` | Not used | Set in Railway | Must match across deploys |
| `NODE_ENV` | Not used | Set to `production` | |
| `SENDER_EMAIL` | Not used | Set in Railway | Email sender address |
| `EMAIL_PASSWORD` | Not used | Set in Railway | App password or SMTP pass |
| `MONGODB_URI` | Not used | Set in Railway | MongoDB connection string |

## Post-Deployment Checklist

### Frontend
- [ ] Verify site loads at Vercel URL
- [ ] Check console for mixed content errors (HTTP vs HTTPS)
- [ ] Test registration/login flow
- [ ] Verify email OTPs are received

### Backend
- [ ] Verify API health check: `GET https://your-backend-url.railway.app/api/`
- [ ] Test registration endpoint
- [ ] Verify MongoDB connection in Railway logs
- [ ] Check email logs for successful sends
- [ ] Test CORS with actual frontend URL

### Integration
- [ ] Frontend API calls point to correct backend URL
- [ ] Authentication cookies work across domains
- [ ] Password reset flow completes successfully
- [ ] Email verification works end-to-end

## Troubleshooting

### Common Frontend Issues
- **Blank screen**: Check Vercel build logs for Vite errors
- **API calls failing**: Verify `VITE_API_URL` is set correctly in Vercel settings
- **CORS errors**: Ensure backend allows your Vercel URL

### Common Backend Issues
- **Application error**: Check Railway logs for startup errors
- **MongoDB connection failed**: Verify connection string and network access
- **Email not sending**: Check credentials and service provider limits
- **Port already in use**: Do not set PORT manually - Railway provides it

### Database Connection
If using MongoDB Atlas:
1. Whitelist Railway IP addresses in Atlas Network Access
2. Use correct authentication database in connection string
3. Test connection with MongoDB Compass first

### Email Service (Gmail)
1. Enable 2FA on Google account
2. Generate App Password (not regular password)
3. Use App Password as `EMAIL_PASSWORD`
4. Allow less secure apps if needed (not recommended but sometimes required)

## Zero-Downtime Deployments
Both platforms support zero-downtime deployments:
- Vercel: Atomic swaps between deployments
- Railway: Health checks ensure new instances are ready before routing traffic

## Rollback Procedures
- Vercel: Use "Rollback" button in deployment dashboard
- Railway: Use "Rollback" button or redeploy previous commit