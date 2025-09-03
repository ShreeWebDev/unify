# Environment Variables Configuration Guide

This guide covers how to set up environment variables for your UnifyServices project across different deployment platforms.

## Required Environment Variables

### Google AI Integration

```env
# Required for AI functionality
GOOGLE_GENAI_API_KEY=your_google_ai_api_key_here

# Optional: Specify model (defaults to gemini-2.0-flash)
GOOGLE_GENAI_MODEL=googleai/gemini-2.0-flash
```

### Application Settings

```env
# Environment
NODE_ENV=production

# Site URL (for absolute URLs)
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Contact form settings (if using external service)
NEXT_PUBLIC_CONTACT_EMAIL=contact@unifyservices.com

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Getting Google AI API Key

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the "Generative AI API"

### Step 2: Create API Key

1. Navigate to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the generated API key
4. (Recommended) Restrict the API key to specific APIs

### Step 3: Configure API Restrictions

1. Click on your API key to edit
2. Under "API restrictions", select "Restrict key"
3. Choose "Generative AI API"
4. Save the changes

## Platform-Specific Configuration

### Azure Static Web Apps

#### Via Azure Portal

1. Go to your Static Web App resource
2. Click "Configuration" in the left menu
3. Click "Add" under "Application settings"
4. Add each environment variable:
   - Name: `GOOGLE_GENAI_API_KEY`
   - Value: Your API key

#### Via Azure CLI

```bash
# Set environment variables
az staticwebapp appsettings set \
  --name unifyservices-webapp \
  --setting-names GOOGLE_GENAI_API_KEY=your_api_key_here
```

### Azure Container Apps

#### Using Secrets (Recommended)

```bash
# Create secret
az containerapp secret set \
  --name unifyservices-app \
  --resource-group unifyservices-rg \
  --secrets google-api-key=your_api_key_here

# Update app to use secret
az containerapp update \
  --name unifyservices-app \
  --resource-group unifyservices-rg \
  --set-env-vars GOOGLE_GENAI_API_KEY=secretref:google-api-key
```

#### Using Environment Variables

```bash
az containerapp update \
  --name unifyservices-app \
  --resource-group unifyservices-rg \
  --set-env-vars \
    GOOGLE_GENAI_API_KEY=your_api_key_here \
    NODE_ENV=production \
    NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Vercel

#### Via Vercel Dashboard

1. Go to your project in Vercel Dashboard
2. Navigate to "Settings" > "Environment Variables"
3. Add variables:
   - Name: `GOOGLE_GENAI_API_KEY`
   - Value: Your API key
   - Environments: Production, Preview, Development

#### Via Vercel CLI

```bash
# Add environment variable
vercel env add GOOGLE_GENAI_API_KEY
# Enter your API key when prompted
# Select environments: Production, Preview, Development

# Pull environment variables for local development
vercel env pull .env.local
```

### Railway

#### Via Railway Dashboard

1. Go to your project in Railway
2. Click on "Variables" tab
3. Add environment variables:
   - `GOOGLE_GENAI_API_KEY`: Your API key
   - `NODE_ENV`: production

#### Via Railway CLI

```bash
# Set environment variable
railway variables set GOOGLE_GENAI_API_KEY=your_api_key_here
```

### Azure App Service

#### Via Azure Portal

1. Go to your App Service resource
2. Click "Configuration" in the left menu
3. Under "Application settings", click "New application setting"
4. Add each variable

#### Via Azure CLI

```bash
az webapp config appsettings set \
  --resource-group unifyservices-rg \
  --name unifyservices-webapp \
  --settings \
    GOOGLE_GENAI_API_KEY=your_api_key_here \
    NODE_ENV=production
```

## Local Development Setup

### Create .env.local File

Create `.env.local` in your project root:

```env
# Google AI API Key
GOOGLE_GENAI_API_KEY=your_api_key_here

# Development settings
NODE_ENV=development
NEXT_PUBLIC_SITE_URL=http://localhost:9002

# Optional: Enable debug logging
DEBUG=genkit*
```

### Add to .gitignore

Ensure your `.gitignore` includes:

```gitignore
# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Vercel
.vercel

# Azure
.azure
```

## Environment Variable Validation

### Add Runtime Validation

Create `src/lib/env.ts`:

```typescript
import { z } from 'zod';

const envSchema = z.object({
  GOOGLE_GENAI_API_KEY: z.string().min(1, 'Google AI API key is required'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
});

export const env = envSchema.parse({
  GOOGLE_GENAI_API_KEY: process.env.GOOGLE_GENAI_API_KEY,
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

export type Env = z.infer<typeof envSchema>;
```

### Use in AI Configuration

Update `src/ai/genkit.ts`:

```typescript
import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import { env } from '@/lib/env';

if (!env.GOOGLE_GENAI_API_KEY) {
  throw new Error('GOOGLE_GENAI_API_KEY environment variable is required');
}

export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.0-flash',
});
```

## Security Best Practices

### 1. API Key Restrictions

- Restrict API keys to specific APIs
- Set up IP restrictions if possible
- Rotate keys regularly

### 2. Environment Separation

- Use different API keys for development/production
- Never commit API keys to version control
- Use secrets management for production

### 3. Access Control

- Limit who can access environment variables
- Use role-based access control
- Monitor API key usage

## Troubleshooting

### Common Issues

1. **API Key Not Working**
   ```bash
   # Check if API key is set
   echo $GOOGLE_GENAI_API_KEY
   
   # Verify API is enabled in Google Cloud Console
   ```

2. **Environment Variables Not Loading**
   ```bash
   # Restart your development server
   npm run dev
   
   # Check Next.js environment variable naming
   # Public vars must start with NEXT_PUBLIC_
   ```

3. **Build Failures**
   ```bash
   # Ensure all required env vars are set in deployment platform
   # Check build logs for missing variables
   ```

### Testing Environment Variables

Create a test API route `src/app/api/test-env/route.ts`:

```typescript
import { NextResponse } from 'next/server';

export async function GET() {
  const hasApiKey = !!process.env.GOOGLE_GENAI_API_KEY;
  
  return NextResponse.json({
    hasApiKey,
    nodeEnv: process.env.NODE_ENV,
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  });
}
```

Access `/api/test-env` to verify your environment variables are properly configured.

## Summary

Proper environment variable configuration is crucial for:
- Google AI API functionality
- Security of sensitive data
- Platform-specific deployments
- Local development setup

Choose the configuration method that matches your deployment platform and follow security best practices to protect your API keys.