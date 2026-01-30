# 🚀 Quick Deployment Checklist

## Before Deployment

- [ ] All code is working locally
- [ ] Database is clean and ready
- [ ] Admin account exists in database
- [ ] Environment variables are documented

## GitHub Setup

- [ ] Create GitHub repository
- [ ] Initialize git: `git init`
- [ ] Add files: `git add .`
- [ ] Commit: `git commit -m "Initial commit"`
- [ ] Add remote: `git remote add origin YOUR_REPO_URL`
- [ ] Push: `git push -u origin main`

## Vercel Setup

- [ ] Sign up/Login to Vercel (https://vercel.com)
- [ ] Import GitHub repository
- [ ] Configure project settings
- [ ] Add environment variables:
  - `MONGODB_URI`
  - `JWT_SECRET`
  - `NEXTAUTH_SECRET`
  - `NEXTAUTH_URL` (use temporary URL first)
- [ ] Click Deploy

## Post-Deployment

- [ ] Copy Vercel deployment URL
- [ ] Update `NEXTAUTH_URL` environment variable
- [ ] Redeploy the project
- [ ] Test the live site
- [ ] Login as admin
- [ ] Create test user account
- [ ] Test all features:
  - [ ] User registration
  - [ ] User login
  - [ ] Admin login
  - [ ] Mining plans
  - [ ] Purchase flow
  - [ ] Withdrawal requests
  - [ ] Admin approval/rejection

## MongoDB Atlas Configuration

- [ ] Go to MongoDB Atlas
- [ ] Navigate to Network Access
- [ ] Add IP Address: `0.0.0.0/0` (Allow access from anywhere)
- [ ] Save changes

## Optional: Custom Domain

- [ ] Purchase domain
- [ ] Add domain in Vercel settings
- [ ] Configure DNS records
- [ ] Update `NEXTAUTH_URL` with custom domain
- [ ] Redeploy

## Environment Variables Reference

```env
MONGODB_URI=mongodb+srv://zaap_admin:Admin%40zaap123@zaap.hiqbxne.mongodb.net/investment-platform?retryWrites=true&w=majority&appName=zaap&ssl=true&tlsAllowInvalidCertificates=false

JWT_SECRET=zaap-jwt-secret-key-2024-investment-platform

NEXTAUTH_SECRET=zaap-nextauth-secret-key-2024-secure

NEXTAUTH_URL=https://your-project-name.vercel.app
```

## Quick Commands

```bash
# Check if git is initialized
git status

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Ready for deployment"

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git push -u origin main

# Install Vercel CLI (optional)
npm i -g vercel

# Deploy with CLI
vercel --prod
```

## Troubleshooting

### Build fails on Vercel
- Check build logs in Vercel dashboard
- Ensure all dependencies are in package.json
- Run `npm run build` locally to test

### Can't connect to database
- Check MongoDB Atlas Network Access
- Verify MONGODB_URI is correct
- Ensure IP whitelist includes 0.0.0.0/0

### Authentication not working
- Verify NEXTAUTH_URL matches deployment URL
- Check JWT_SECRET and NEXTAUTH_SECRET are set
- Clear browser cookies

### API routes timing out
- Check function logs in Vercel
- Optimize database queries
- Consider upgrading Vercel plan for longer timeouts

## Support Links

- Vercel Dashboard: https://vercel.com/dashboard
- MongoDB Atlas: https://cloud.mongodb.com
- GitHub: https://github.com
- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs

---

**Ready to deploy? Follow the steps above! 🎉**
