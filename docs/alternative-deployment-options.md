# Alternative Deployment Options

This document outlines deployment alternatives that support your project's full server-side functionality, including Google AI integration and Next.js server actions.

## Option 1: Azure Container Apps (Recommended for Azure)

### Overview
Azure Container Apps provides a fully managed serverless container service that supports your complete Next.js application with server actions.

### Pros
- Full Node.js runtime support
- No code changes required
- Automatic scaling
- Integrated with Azure ecosystem
- Supports environment variables and secrets

### Cons
- More expensive than Static Web Apps
- Requires containerization knowledge
- More complex setup

### Implementation Steps

#### 1. Create Dockerfile

Create `Dockerfile` in your project root:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the application
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

#### 2. Update Next.js Config

Update `next.config.ts` for container deployment:

```typescript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // Enable standalone output for containers
  distDir: '.next',
  images: {
    domains: ['placehold.co'],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
```

#### 3. Deploy to Azure Container Apps

```bash
# Login to Azure
az login

# Create resource group
az group create --name unifyservices-rg --location eastus

# Create container registry
az acr create --resource-group unifyservices-rg --name unifyservicesacr --sku Basic

# Build and push image
az acr build --registry unifyservicesacr --image unifyservices:latest .

# Create container app environment
az containerapp env create \
  --name unifyservices-env \
  --resource-group unifyservices-rg \
  --location eastus

# Create container app
az containerapp create \
  --name unifyservices-app \
  --resource-group unifyservices-rg \
  --environment unifyservices-env \
  --image unifyservicesacr.azurecr.io/unifyservices:latest \
  --target-port 3000 \
  --ingress 'external' \
  --registry-server unifyservicesacr.azurecr.io \
  --env-vars GOOGLE_GENAI_API_KEY=secretref:google-api-key
```

## Option 2: Vercel (Easiest Setup)

### Overview
Vercel provides native Next.js support with zero configuration for server actions and API routes.

### Pros
- Zero configuration required
- Excellent Next.js integration
- Built-in serverless functions
- Great developer experience
- Automatic deployments from Git

### Cons
- Moves away from Azure ecosystem
- Usage-based pricing can be expensive at scale
- Limited customization compared to containers

### Implementation Steps

#### 1. Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from your project directory
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name: unifyservices
# - Directory: ./
# - Override settings? No
```

#### 2. Configure Environment Variables

In Vercel Dashboard:
1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add:
   - `GOOGLE_GENAI_API_KEY`: Your Google AI API key
   - `NODE_ENV`: production

#### 3. Custom Domain (Optional)

1. In Vercel Dashboard, go to "Domains"
2. Add your custom domain
3. Configure DNS records as instructed

## Option 3: Azure App Service

### Overview
Traditional Azure App Service with full platform support.

### Pros
- Full Azure integration
- Managed platform
- Easy scaling
- Built-in monitoring

### Cons
- More expensive than Container Apps
- Less modern than containerized solutions
- Platform limitations

### Implementation Steps

#### 1. Create App Service

```bash
# Create App Service plan
az appservice plan create \
  --name unifyservices-plan \
  --resource-group unifyservices-rg \
  --sku B1 \
  --is-linux

# Create web app
az webapp create \
  --resource-group unifyservices-rg \
  --plan unifyservices-plan \
  --name unifyservices-webapp \
  --runtime "NODE|18-lts"

# Configure deployment from GitHub
az webapp deployment source config \
  --name unifyservices-webapp \
  --resource-group unifyservices-rg \
  --repo-url https://github.com/yourusername/your-repo \
  --branch main \
  --manual-integration
```

#### 2. Configure Build Settings

Add these application settings in Azure Portal:
- `SCM_DO_BUILD_DURING_DEPLOYMENT`: true
- `WEBSITE_NODE_DEFAULT_VERSION`: 18.x
- `GOOGLE_GENAI_API_KEY`: Your API key

## Option 4: Railway

### Overview
Simple deployment platform with excellent Next.js support.

### Pros
- Simple setup
- Good pricing
- Automatic deployments
- Built-in databases

### Implementation Steps

1. Connect your GitHub repository to Railway
2. Railway auto-detects Next.js and configures deployment
3. Add environment variables in Railway dashboard
4. Deploy automatically on git push

## Comparison Matrix

| Feature | Azure Container Apps | Vercel | Azure App Service | Railway |
|---------|---------------------|--------|-------------------|----------|
| Setup Complexity | Medium | Easy | Medium | Easy |
| Azure Integration | Excellent | None | Excellent | None |
| Scaling | Auto | Auto | Manual/Auto | Auto |
| Cost (Small) | $$ | $ | $$$ | $ |
| Cost (Large) | $$ | $$$ | $$$ | $$ |
| Server Actions | ✅ | ✅ | ✅ | ✅ |
| Custom Domains | ✅ | ✅ | ✅ | ✅ |
| Monitoring | Built-in | Basic | Built-in | Basic |

## Recommendation

### For Azure Ecosystem
**Azure Container Apps** - Best balance of features, cost, and Azure integration.

### For Simplicity
**Vercel** - Fastest deployment with zero configuration.

### For Budget
**Railway** - Good features at competitive pricing.

## Migration Steps

1. **Choose your platform** based on requirements
2. **Revert AI advisor changes** to use server actions
3. **Set up environment variables** for Google AI API
4. **Deploy and test** the full functionality
5. **Configure custom domain** if needed

Each option supports your complete application with Google AI integration and server actions, unlike Azure Static Web Apps.