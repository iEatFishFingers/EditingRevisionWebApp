# Google Drive Integration Setup Guide

This guide will walk you through setting up Google Drive integration for your Video Review MVP application.

## Overview

Your application now includes:
- ✅ Google Drive authentication (OAuth 2.0)
- ✅ Video file browser/picker UI
- ✅ Direct video streaming from Google Drive
- ✅ Token management with localStorage caching

## Step 1: Create Google Cloud Project

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/

2. **Create a new project**
   - Click "Select a project" at the top
   - Click "NEW PROJECT"
   - Name it something like "VideoReview App"
   - Click "CREATE"

3. **Wait for project creation**
   - You'll see a notification when it's ready
   - Make sure your new project is selected

## Step 2: Enable Google Drive API

1. **Navigate to APIs & Services**
   - In the left sidebar, click "APIs & Services" > "Library"

2. **Search for Google Drive API**
   - Type "Google Drive API" in the search bar
   - Click on "Google Drive API" from the results

3. **Enable the API**
   - Click the blue "ENABLE" button
   - Wait for it to complete

## Step 3: Create OAuth 2.0 Credentials

1. **Go to Credentials page**
   - Click "APIs & Services" > "Credentials" in the left sidebar

2. **Configure OAuth consent screen** (if prompted)
   - Click "CONFIGURE CONSENT SCREEN"
   - Choose "External" (unless you have a Google Workspace)
   - Fill in required fields:
     - App name: "VideoReview"
     - User support email: Your email
     - Developer contact: Your email
   - Click "SAVE AND CONTINUE"
   - Skip "Scopes" for now (click "SAVE AND CONTINUE")
   - Add yourself as a test user
   - Click "SAVE AND CONTINUE"

3. **Create OAuth Client ID**
   - Click "CREATE CREDENTIALS" > "OAuth client ID"
   - Choose "Web application" as the application type
   - Name it "VideoReview Web Client"

4. **Add Authorized JavaScript origins**
   Add these origins (adjust ports based on your dev server):
   ```
   http://localhost:5500
   http://localhost:8080
   http://127.0.0.1:5500
   http://127.0.0.1:8080
   ```

   Later, add your production domain:
   ```
   https://yourdomain.com
   ```

5. **Add Authorized redirect URIs**
   Add the same URLs as above:
   ```
   http://localhost:5500
   http://localhost:8080
   http://127.0.0.1:5500
   http://127.0.0.1:8080
   ```

6. **Create the credentials**
   - Click "CREATE"
   - **IMPORTANT**: Copy your Client ID - it will look like:
     ```
     123456789-abcdefghijklmnop.apps.googleusercontent.com
     ```

## Step 4: Add Client ID to Your Application

1. **Open the file**: `js/utils/googleDrive.js`

2. **Find this line** (around line 6):
   ```javascript
   const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com';
   ```

3. **Replace with your actual Client ID**:
   ```javascript
   const GOOGLE_CLIENT_ID = '123456789-abcdefghijklmnop.apps.googleusercontent.com';
   ```

4. **Save the file**

## Step 5: Test the Integration

1. **Start your local web server**
   - If using VS Code Live Server: Right-click `review.html` and select "Open with Live Server"
   - Or use Python: `python -m http.server 8080`
   - Or any other local web server

2. **Open the application**
   - Navigate to `review.html` in your browser

3. **Test the Google Drive integration**
   - Click "Load from Google Drive" button
   - Click "Connect Google Drive"
   - You should see a Google sign-in popup
   - Sign in with your Google account
   - Grant permissions to access Drive
   - You should see your video files listed!

4. **Select a video**
   - Click on any video file in the picker
   - Click "Select Video"
   - The video should load and start playing!

## How It Works

### File Structure
```
js/
├── utils/
│   ├── googleDrive.js    # Core Drive API integration
│   ├── drivePicker.js    # File picker UI logic
│   └── ...
├── review.js             # Main review page logic
└── ...

css/
├── components/
│   ├── drive-picker.css  # File picker styling
│   └── ...
└── ...
```

### Authentication Flow
1. User clicks "Connect Google Drive"
2. Google OAuth popup appears
3. User signs in and grants permissions
4. Access token is received and cached
5. Token is stored in localStorage (valid for 1 hour)
6. Drive API calls use this token

### Video Streaming
1. User selects a video from the picker
2. File ID is extracted
3. Streaming URL is generated: `https://www.googleapis.com/drive/v3/files/{fileId}?alt=media&access_token={token}`
4. Video player loads the URL
5. Video streams directly from Google Drive!

## Important Notes

### Security
- ✅ Only asks for read-only access (`drive.readonly` scope)
- ✅ Access tokens expire after 1 hour
- ✅ Tokens are stored in localStorage (client-side only)
- ⚠️ Don't commit your Client ID to public repositories (though it's not a secret, it's tied to your domain)

### File Access
- Users can only access their own Google Drive files
- No need to make files public or share them
- Videos stream with proper authentication

### Limitations
- Token expires after 1 hour (user needs to re-authenticate)
- Large videos may take time to buffer
- Some very large files may have streaming restrictions

## Troubleshooting

### "Redirect URI mismatch" error
- Make sure your authorized origins and redirect URIs match exactly
- Check the port number matches (5500, 8080, etc.)
- Try using `127.0.0.1` instead of `localhost` or vice versa

### "Access blocked" error
- Make sure you enabled the Google Drive API
- Check that you added yourself as a test user in OAuth consent screen

### Videos don't load
- Check browser console for errors
- Make sure the file is actually a video (not a folder or document)
- Try with a smaller video file first
- Check that the access token is valid

### "API not loaded" message
- Make sure you have internet connection
- Check that Google API scripts are loading (check Network tab)
- Try refreshing the page

## Next Steps

### For Production
1. **Get your OAuth app verified by Google**
   - Required if you want more than 100 users
   - Submit for verification in Google Cloud Console

2. **Add your production domain**
   - Add to authorized origins and redirect URIs
   - Update in Google Cloud Console

3. **Implement refresh tokens** (optional)
   - For longer sessions without re-authentication
   - Requires server-side token management

### Feature Enhancements
- Add folder browsing
- Add video thumbnails preview
- Add upload functionality
- Add video format filtering
- Add sorting options (date, name, size)

## Support

If you encounter issues:
1. Check the browser console for errors
2. Verify all setup steps were completed
3. Check that the Client ID is correct
4. Ensure the Google Drive API is enabled
5. Make sure you're using the correct port/domain

---

**You're all set!** 🎉 Your application can now load videos directly from Google Drive.
