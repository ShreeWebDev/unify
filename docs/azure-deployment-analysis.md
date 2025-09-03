# Azure Deployment Analysis & Solutions

## Current Issues with Azure Static Web Apps

### Server-Side Dependencies
Your project currently has the following server-side components that are incompatible with Azure Static Web Apps:

1. **Google AI Integration (`@genkit-ai/googleai`)**
   - Requires Node.js runtime for API calls
   - Needs environment variables for API keys
   - Server actions in `src/app/actions.ts`

2. **AI Flow Processing (`src/ai/flows/service-advisor.ts`)**
   - Uses Genkit AI flows that require server execution
   - Processes user input through Google's Gemini 2.0 Flash model

3. **Next.js Server Actions**
   - `getServiceRecommendations` function in `actions.ts`
   - Requires server-side processing for form handling

## Solution Options

### Option 1: Azure Static Web Apps + Azure Functions (Recommended)

**Pros:**
- Keeps your current Azure Static Web Apps setup
- Minimal code changes required
- Serverless scaling
- Integrated with your existing workflow

**Implementation:**
1. Convert server actions to Azure Functions
2. Create API endpoints for AI functionality
3. Update frontend to call API endpoints instead of server actions

**Required Changes:**
- Create `api/` folder with Azure Functions
- Modify AI advisor component to use fetch calls
- Add environment variables to Azure Static Web Apps

### Option 2: Azure Container Apps

**Pros:**
- Full Node.js runtime support
- No code changes required
- Supports all Next.js features
- Better for complex server-side logic

**Cons:**
- More expensive than Static Web Apps
- Requires containerization
- More complex deployment setup

### Option 3: Vercel Deployment

**Pros:**
- Native Next.js support
- Built-in serverless functions
- Zero configuration for server actions
- Excellent developer experience

**Cons:**
- Moves away from Azure ecosystem
- May require DNS changes

### Option 4: Static Fallback (Quick Fix)

**Pros:**
- Immediate deployment capability
- No server dependencies
- Works with current Azure Static Web Apps

**Cons:**
- Loses AI functionality
- Reduced user experience
- Manual service recommendations

## Recommended Implementation Plan

### Phase 1: Immediate Fix (Static Fallback)
1. Disable server actions temporarily
2. Use predefined recommendation logic
3. Deploy to Azure Static Web Apps successfully

### Phase 2: Azure Functions Integration
1. Create Azure Functions for AI processing
2. Set up Google AI API keys in Azure
3. Update frontend to use API calls
4. Test and deploy complete solution

## Environment Variables Required

```env
GOOGLE_GENAI_API_KEY=your_google_ai_api_key
NEXT_PUBLIC_API_BASE_URL=https://your-static-web-app.azurestaticapps.net
```

## Next Steps

1. Choose your preferred deployment strategy
2. Implement the static fallback for immediate deployment
3. Plan the Azure Functions migration for full functionality
4. Set up proper environment variable management

This analysis provides multiple paths forward, allowing you to deploy immediately while planning for full functionality restoration.