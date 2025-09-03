# Azure Static Web Apps Deployment Configuration

## Overview

This document provides step-by-step instructions for deploying your Next.js project to Azure Static Web Apps after resolving the server-side dependency issues.

## Prerequisites

- Azure account with active subscription
- GitHub repository with your project code
- Azure CLI installed (optional)

## Deployment Steps

### 1. Prepare Your Project

Ensure your project is ready for static deployment:

```bash
# Build the project to verify it works
npm run build

# Check for any build errors
npm run lint
npm run typecheck
```

### 2. Create Azure Static Web App

#### Option A: Azure Portal

1. Go to [Azure Portal](https://portal.azure.com)
2. Click "Create a resource"
3. Search for "Static Web Apps"
4. Click "Create"
5. Fill in the details:
   - **Subscription**: Your Azure subscription
   - **Resource Group**: Create new or use existing
   - **Name**: `unifyservices-webapp` (or your preferred name)
   - **Plan Type**: Free (for development) or Standard (for production)
   - **Region**: Choose closest to your users
   - **Source**: GitHub
   - **GitHub Account**: Connect your GitHub account
   - **Repository**: Select your repository
   - **Branch**: `main` or `master`
   - **Build Presets**: Next.js
   - **App Location**: `/` (root)
   - **API Location**: Leave empty (no API for static version)
   - **Output Location**: `out` (for static export) or `.next` (for standard build)

#### Option B: Azure CLI

```bash
# Login to Azure
az login

# Create resource group
az group create --name unifyservices-rg --location "East US"

# Create static web app
az staticwebapp create \
  --name unifyservices-webapp \
  --resource-group unifyservices-rg \
  --source https://github.com/yourusername/your-repo \
  --location "East US" \
  --branch main \
  --app-location "/" \
  --output-location ".next"
```

### 3. Configure Build Settings

Azure will automatically create a GitHub Actions workflow file at `.github/workflows/azure-static-web-apps-<random-name>.yml`.

Update the workflow if needed:

```yaml
name: Azure Static Web Apps CI/CD

on:
  push:
    branches:
      - main
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches:
      - main

jobs:
  build_and_deploy_job:
    if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
    runs-on: ubuntu-latest
    name: Build and Deploy Job
    steps:
      - uses: actions/checkout@v3
        with:
          submodules: true
      - name: Build And Deploy
        id: builddeploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: "upload"
          app_location: "/"
          api_location: ""
          output_location: ".next"
          app_build_command: "npm run build"
          api_build_command: ""

  close_pull_request_job:
    if: github.event_name == 'pull_request' && github.event.action == 'closed'
    runs-on: ubuntu-latest
    name: Close Pull Request Job
    steps:
      - name: Close Pull Request
        id: closepullrequest
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          action: "close"
```

### 4. Update Next.js Configuration

Update your `next.config.ts` for static export compatibility:

```typescript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Enable static export
  distDir: '.next',
  trailingSlash: true,
  images: {
    unoptimized: true, // Required for static export
    domains: ['placehold.co', 'example.com'], // Add your image domains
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

### 5. Configure Static Web App Settings

Create `staticwebapp.config.json` in your project root:

```json
{
  "routes": [
    {
      "route": "/api/*",
      "allowedRoles": ["anonymous"]
    },
    {
      "route": "/*",
      "serve": "/index.html",
      "statusCode": 200
    }
  ],
  "navigationFallback": {
    "rewrite": "/index.html",
    "exclude": ["/images/*.{png,jpg,gif,ico,svg}", "/css/*"]
  },
  "mimeTypes": {
    ".json": "application/json"
  },
  "globalHeaders": {
    "Cache-Control": "no-cache"
  }
}
```

### 6. Environment Variables (if needed)

In Azure Portal:
1. Go to your Static Web App resource
2. Click "Configuration" in the left menu
3. Add application settings:
   - `NEXT_PUBLIC_SITE_URL`: Your site URL
   - Any other public environment variables

### 7. Custom Domain (Optional)

1. In Azure Portal, go to your Static Web App
2. Click "Custom domains" in the left menu
3. Click "Add"
4. Enter your domain name
5. Follow the DNS configuration instructions

## Troubleshooting

### Common Issues

1. **Build Failures**
   - Check the GitHub Actions logs
   - Ensure all dependencies are in `package.json`
   - Verify Node.js version compatibility

2. **Routing Issues**
   - Update `staticwebapp.config.json`
   - Ensure `trailingSlash: true` in Next.js config

3. **Image Loading Issues**
   - Set `images.unoptimized: true` in Next.js config
   - Use relative paths for local images

### Useful Commands

```bash
# Test static export locally
npm run build
npx serve .next

# Check Azure CLI static web app status
az staticwebapp show --name unifyservices-webapp --resource-group unifyservices-rg

# View deployment logs
az staticwebapp logs show --name unifyservices-webapp --resource-group unifyservices-rg
```

## Next Steps

1. Deploy the static version to verify everything works
2. Plan Azure Functions integration for AI functionality
3. Set up monitoring and analytics
4. Configure custom domain and SSL

Your project should now deploy successfully to Azure Static Web Apps with the static AI advisor functionality.