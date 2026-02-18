# CORS Bypass Implementation

## Overview
This project uses a Next.js API route proxy to bypass CORS (Cross-Origin Resource Sharing) restrictions when making requests to external APIs.

## How It Works

### Before (Direct Client-Side Request)
```
Browser → External API ❌ (CORS Error)
```

### After (Proxy Pattern)
```
Browser → Next.js API Route → External API ✅
```

## Implementation Details

### 1. API Route Proxy
**File:** `app/api/auth/login/route.js`

- Acts as a server-side proxy
- Forwards requests to the external API
- Adds CORS headers to responses
- Handles OPTIONS preflight requests

### 2. Client Component Update
**File:** `app/signin/page.js`

- Changed from: `fetch(https://api-reqruitment.tkilocal.biz.id/auth/login)`
- Changed to: `fetch(/api/auth/login)`
- API route handles the actual external request

## Benefits

✅ **Bypasses CORS restrictions** - Server-to-server requests aren't subject to CORS
✅ **Secure** - External API URL stays on the server (not exposed in client code)
✅ **Flexible** - Easy to add logging, caching, or request/response transformations
✅ **Works everywhere** - No browser limitations in development or production
✅ **Standard Next.js pattern** - Follows Next.js App Router conventions

## Adding New API Endpoints

To add more proxied endpoints, follow this pattern:

```javascript
// app/api/YOUR_ENDPOINT/route.js
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    
    const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;
    
    const response = await fetch(`${API_BASE}/YOUR_ENDPOINT`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}
```

## Environment Variables

The proxy uses the `NEXT_PUBLIC_API_BASE_URL` environment variable. Make sure to:

1. Set it in your `.env.local` for local development
2. Configure it in Vercel Dashboard for production

Example:
```env
NEXT_PUBLIC_API_BASE_URL=https://api-reqruitment.tkilocal.biz.id
```

## Alternative Approaches

If the proxy approach doesn't work for your use case, consider:

1. **Configure CORS on the external API** - Add your domain to the API's allowed origins
2. **Use a browser extension** - For development only (not production-ready)
3. **Configure Next.js rewrites** - Use `next.config.js` for simpler proxying

## Testing

Test the CORS bypass:

```bash
# Start development server
npm run dev

# Navigate to http://localhost:3000/signin
# Try to sign in - requests should work without CORS errors
```

## Security Considerations

- ✅ API proxy runs server-side (secure)
- ✅ External API URL not exposed to browser
- ✅ Can add authentication headers on the server
- ✅ Can implement rate limiting on the proxy
- ⚠️ Ensure your external API uses HTTPS
- ⚠️ Implement proper error handling in production
- ⚠️ Consider adding API key authentication if needed

## Troubleshooting

### Still getting CORS errors?
1. Check that you're using `/api/` routes, not direct external URLs
2. Verify the API route exists and is accessible
3. Check browser console for specific error messages
4. Ensure the external API is reachable from the server

### Proxy not working?
1. Check `NEXT_PUBLIC_API_BASE_URL` is set correctly
2. Verify the external API endpoint is valid
3. Check server logs for errors
4. Test the external API directly (curl/Postman)

## Additional Resources

- [Next.js Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [MDN CORS Documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [Next.js Rewrites](https://nextjs.org/docs/app/api-reference/next-config-js/rewrites)