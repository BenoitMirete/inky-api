# Vercel Deployment Guide for Inky API

This guide will walk you through setting up automatic deployment of your NestJS API to Vercel using GitHub Actions.

## Prerequisites

- GitHub repository with your code
- Vercel account (free tier available)
- GitHub repository with Actions enabled

## Step 1: Create Vercel Account and Project

### 1.1 Sign up for Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up with your GitHub account
3. Complete the onboarding process

### 1.2 Create a New Project
1. In your Vercel dashboard, click **"New Project"**
2. Import your GitHub repository
3. Configure the project settings:
   - **Framework Preset**: Other
   - **Root Directory**: Leave as default (`.`)
   - **Build Command**: `pnpm build:vercel`
   - **Output Directory**: `dist`
   - **Install Command**: `pnpm install`

### 1.3 Get Vercel Credentials
After creating the project, you'll need to get these values:

1. **Vercel Token**:
   - Go to [Vercel Account Settings](https://vercel.com/account/tokens)
   - Click **"Create Token"**
   - Name it "GitHub Actions"
   - Copy the token (you'll need this for GitHub secrets)

2. **Organization ID**:
   - Go to [Vercel Team Settings](https://vercel.com/account/team)
   - Copy your **Team ID** (this is your org ID)

3. **Project ID**:
   - In your project dashboard, go to **Settings** → **General**
   - Copy the **Project ID**

## Step 2: Configure GitHub Secrets

### 2.1 Add Repository Secrets
1. Go to your GitHub repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **"New repository secret"**
4. Add the following secrets:

| Secret Name | Value | Description |
|-------------|-------|-------------|
| `VERCEL_TOKEN` | Your Vercel token | Authentication token for Vercel API |
| `VERCEL_ORG_ID` | Your team/org ID | Vercel organization ID |
| `VERCEL_PROJECT_ID` | Your project ID | Vercel project ID |

## Step 3: Configure Vercel Project Settings

### 3.1 Environment Variables
In your Vercel project dashboard:

1. Go to **Settings** → **Environment Variables**
2. Add any environment variables your app needs:
   ```
   NODE_ENV=production
   PORT=3000
   ```

### 3.2 Build Settings
1. Go to **Settings** → **General**
2. Update the following settings:
   - **Build Command**: `pnpm build:vercel`
   - **Output Directory**: `dist`
   - **Install Command**: `pnpm install`
   - **Node.js Version**: `20.x`

### 3.3 Domain Settings (Optional)
1. Go to **Settings** → **Domains**
2. Add your custom domain if you have one
3. Configure DNS settings as instructed

## Step 4: Test the Deployment

### 4.1 Manual Test
1. Push your code to the `main` branch
2. Check the GitHub Actions tab in your repository
3. The deploy workflow should run automatically
4. Check your Vercel dashboard for the deployment status

### 4.2 Verify API Endpoints
Once deployed, test your API endpoints:

```bash
# Test the welcome endpoint
curl https://your-app-name.vercel.app/

# Test the health endpoint
curl https://your-app-name.vercel.app/health
```

## Step 5: Configure Automatic Deployments

### 5.1 Branch Protection (Recommended)
1. Go to your GitHub repository
2. Navigate to **Settings** → **Branches**
3. Add a rule for the `main` branch:
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date before merging
   - Select the CI workflow as required

### 5.2 Preview Deployments
- Every pull request will automatically create a preview deployment
- Preview URLs will be available in the PR comments
- Production deployments only happen when merging to `main`

## Step 6: Monitoring and Logs

### 6.1 Vercel Dashboard
- **Deployments**: View all deployments and their status
- **Functions**: Monitor serverless function performance
- **Analytics**: View traffic and performance metrics

### 6.2 GitHub Actions
- **Actions Tab**: View all workflow runs
- **Logs**: Detailed logs for each step
- **Artifacts**: Download build artifacts if needed

## Troubleshooting

### Common Issues

#### Build Failures
- Check the build logs in GitHub Actions
- Ensure all dependencies are in `package.json`
- Verify the build command is correct

#### Environment Variables
- Make sure all required environment variables are set in Vercel
- Check that variable names match your code

#### Function Timeout
- Vercel has a 30-second timeout for serverless functions
- Consider optimizing your API endpoints
- Use caching for expensive operations

#### CORS Issues
- Add CORS configuration to your NestJS app
- Configure allowed origins in your environment variables

### Debug Commands

```bash
# Test build locally
pnpm build:vercel

# Test the built application
cd dist && node main.js

# Check Vercel CLI (optional)
npx vercel --version
```

## Environment-Specific Configuration

### Development
- Use `pnpm start:dev` for local development
- Environment variables in `.env.local`

### Production
- Automatic deployment on `main` branch push
- Environment variables configured in Vercel dashboard
- Production optimizations enabled

## Security Considerations

1. **Environment Variables**: Never commit sensitive data to the repository
2. **API Keys**: Store in Vercel environment variables
3. **CORS**: Configure appropriate CORS settings
4. **Rate Limiting**: Consider implementing rate limiting for production

## Performance Optimization

1. **Caching**: Implement appropriate caching strategies
2. **Database**: Use connection pooling for database connections
3. **Static Assets**: Serve static assets from CDN
4. **Monitoring**: Set up monitoring and alerting

## Support

- **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **GitHub Actions**: [docs.github.com/actions](https://docs.github.com/en/actions)
- **NestJS Deployment**: [docs.nestjs.com/deployment](https://docs.nestjs.com/deployment)

## Next Steps

1. Set up monitoring and alerting
2. Configure custom domain
3. Set up staging environment
4. Implement database connections
5. Add authentication and authorization
6. Set up API documentation
