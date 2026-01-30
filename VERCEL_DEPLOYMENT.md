# Vercel Deployment Guide

## Prerequisites
1. GitHub account
2. Vercel account (sign up at https://vercel.com)
3. MongoDB Atlas database (already set up)

## Step 1: Prepare Your Project

### 1.1 Create a `.gitignore` file (if not exists)
Make sure these are in your `.gitignore`:
```
node_modules/
.next/
.env.local
.env*.local
.vercel
```

### 1.2 Create `vercel.json` configuration
Already created in your project root.

## Step 2: Push to GitHub

### 2.1 Initialize Git (if not already done)
```bash
git init
git add .
git commit -m "Initial commit - Ready for Vercel deployment"
```

### 2.2 Create a new repository on GitHub
1. Go to https://github.com/new
2. Create a new repository (e.g., "zaap-investment-platform")
3. Don't initialize with README (you already have files)

### 2.3 Push your code
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Vercel

### 3.1 Import Project
1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub repository
4. Click "Import"

### 3.2 Configure Project
- **Framework Preset**: Next.js (auto-detected)
- **Root Directory**: ./
- **Build Command**: `npm run build` (default)
- **Output Directory**: `.next` (default)

### 3.3 Add Environment Variables
Click "Environment Variables" and add these:

```
MONGODB_URI=mongodb+srv://zaap_admin:Admin%40zaap123@zaap.hiqbxne.mongodb.net/investment-platform?retryWrites=true&w=majority&appName=zaap&ssl=true&tlsAllowInvalidCertificates=false

JWT_SECRET=zaap-jwt-secret-key-2024-investment-platform

NEXTAUTH_SECRET=zaap-nextauth-secret-key-2024-secure

NEXTAUTH_URL=https://your-project-name.vercel.app
```

**Important**: 
- For `NEXTAUTH_URL`, use your actual Vercel domain (you'll get this after first deployment)
- You can update this later in Vercel dashboard → Settings → Environment Variables

### 3.4 Deploy
1. Click "Deploy"
2. Wait for deployment to complete (2-3 minutes)
3. You'll get a URL like: `https://your-project-name.vercel.app`

## Step 4: Post-Deployment Setup

### 4.1 Update NEXTAUTH_URL
1. Copy your Vercel deployment URL
2. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
3. Update `NEXTAUTH_URL` with your actual URL
4. Redeploy (Vercel → Deployments → Click "..." → Redeploy)

### 4.2 Create Admin Account
Run this script locally to create an admin account:
```bash
node scripts/createAdmin.js
```

Or use the MongoDB Atlas interface to create an admin user directly.

### 4.3 Test Your Deployment
1. Visit your Vercel URL
2. Try registering a new user
3. Login as admin at `/admin/login`
4. Test all features

## Step 5: Custom Domain (Optional)

### 5.1 Add Custom Domain
1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `NEXTAUTH_URL` environment variable with your custom domain

## Troubleshooting

### Build Errors
- Check Vercel build logs
- Ensure all dependencies are in `package.json`
- Make sure TypeScript types are correct

### Database Connection Issues
- Verify MongoDB URI is correct
- Check MongoDB Atlas network access (allow all IPs: 0.0.0.0/0)
- Ensure MongoDB user has correct permissions

### Authentication Issues
- Verify `JWT_SECRET` and `NEXTAUTH_SECRET` are set
- Check `NEXTAUTH_URL` matches your deployment URL
- Clear browser cookies and try again

### API Route Errors
- Check Vercel function logs
- Ensure environment variables are set correctly
- Verify MongoDB connection string

## Continuous Deployment

Once set up, Vercel will automatically:
- Deploy on every push to `main` branch
- Create preview deployments for pull requests
- Run builds and tests

## Monitoring

### View Logs
- Vercel Dashboard → Your Project → Deployments → Click deployment → View Function Logs

### Analytics
- Vercel Dashboard → Your Project → Analytics

## Important Notes

1. **Environment Variables**: Never commit `.env.local` to Git
2. **MongoDB Atlas**: Ensure IP whitelist includes `0.0.0.0/0` for Vercel
3. **Serverless Functions**: API routes run as serverless functions (10-second timeout on free plan)
4. **Cold Starts**: First request may be slower due to serverless cold starts
5. **Database Connections**: MongoDB connections are pooled automatically

## Useful Commands

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy from CLI
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs

# Pull environment variables
vercel env pull
```

## Support

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- MongoDB Atlas: https://docs.atlas.mongodb.com

## Security Checklist

- [ ] Environment variables are set in Vercel (not in code)
- [ ] MongoDB Atlas IP whitelist configured
- [ ] Strong JWT_SECRET and NEXTAUTH_SECRET
- [ ] Admin credentials are secure
- [ ] HTTPS is enabled (automatic on Vercel)
- [ ] CORS is properly configured

---

**Your project is now ready for deployment! 🚀**
