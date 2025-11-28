# Login Troubleshooting Guide

If clicking "Sign in" does nothing, follow these steps:

## Step 1: Check Browser Console

1. Open your browser's Developer Tools (F12)
2. Go to the **Console** tab
3. Try to login again
4. Look for any error messages (red text)

**Common errors:**
- `Failed to fetch` - Server might not be running
- `Network error` - Check if server is accessible
- `CORS error` - Configuration issue

## Step 2: Check Network Tab

1. In Developer Tools, go to **Network** tab
2. Try to login again
3. Look for a request to `/api/auth/login`
4. Click on it and check:
   - **Status**: Should be 200 (success) or 401/500 (error)
   - **Response**: See what the server returned
   - **Headers**: Check if cookies are being set

## Step 3: Check Server Logs

Look at your terminal where `npm run dev` is running. You should see:
- `Login attempt received`
- `Database connected`
- `User lookup: Found` or `Not found`
- `Password verification: Valid` or `Invalid`

## Step 4: Verify Environment Variables

Make sure `.env.local` exists and has:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ALLOW_REGISTRATION=false
```

## Step 5: Verify Admin User Exists

Check if your admin user was created correctly:

1. Connect to MongoDB (using MongoDB Compass or mongo shell)
2. Check the `users` collection
3. Verify:
   - Email matches what you're using
   - Password is hashed (long string)
   - Role is "admin"

## Step 6: Test API Directly

Try calling the API directly using curl or Postman:

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@example.com\",\"password\":\"admin123\"}" \
  -v
```

The `-v` flag will show you the full response including cookies.

## Common Issues & Solutions

### Issue: "Nothing happens" when clicking button
**Solution**: Check browser console for JavaScript errors. Make sure React is loading properly.

### Issue: "Failed to fetch"
**Solution**: 
- Make sure server is running (`npm run dev`)
- Check if server is on port 3000
- Try accessing http://localhost:3000/api/auth/login directly

### Issue: "Invalid credentials"
**Solution**:
- Double-check email and password
- Verify user exists in database
- Check if password was hashed correctly during registration

### Issue: Login succeeds but redirect doesn't work
**Solution**:
- Check browser console for navigation errors
- Try manually going to `/dashboard`
- Check if middleware is blocking access

### Issue: Cookies not being set
**Solution**:
- Check if you're on `localhost` (cookies work better on localhost)
- Check browser settings - cookies might be blocked
- Try in incognito/private mode
- Check if `secure: true` is causing issues (should be false in development)

## Quick Test

Run this in browser console on the login page:

```javascript
fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'admin@example.com', password: 'admin123' }),
  credentials: 'include'
})
.then(r => {
  console.log('Status:', r.status);
  return r.json();
})
.then(data => console.log('Response:', data))
.catch(err => console.error('Error:', err));
```

This will show you exactly what's happening with the login request.

