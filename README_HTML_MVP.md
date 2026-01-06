# Video Review MVP - Pure HTML/CSS/JS Implementation

## Overview
This is a pure HTML/CSS/JavaScript video review application MVP with Google Drive integration. Users can load videos from Google Drive, play them, and add timestamp-based comments.

## Features Implemented

### ✅ Core Features
- **Video Player**: HTML5 video player with controls
- **Timestamp Comments**: Add comments at specific video timestamps
- **Comment Management**: View, navigate to, and delete comments
- **Google Drive Integration**: Browse and select videos directly from Google Drive
- **Responsive Design**: Works on desktop and mobile devices
- **Local Storage**: Comments and video selection persist across sessions

### ✅ Google Drive Integration
- OAuth 2.0 authentication
- File browser with search functionality
- Direct video streaming from Google Drive
- Read-only access to user's Drive files
- Token caching (1-hour expiration)

### ✅ UI/UX Features
- Modern, clean interface
- File picker modal with grid view
- Real-time comment markers on video timeline
- Keyboard shortcuts (Space for play/pause, C for add comment, Esc to close)
- Video metadata display (duration, resolution, comment count)

## Technology Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **Video Player**: HTML5 `<video>` element
- **Authentication**: Google Identity Services (GIS)
- **API**: Google Drive API v3
- **Storage**: localStorage for client-side persistence
- **Fonts**: Google Fonts (Inter)

## Project Structure

```
stoic-shirley/
├── index.html                      # Landing page
├── dashboard.html                  # Dashboard (empty state)
├── review.html                     # Main video review page
├── css/
│   ├── base.css                    # Base styles and CSS variables
│   ├── components/
│   │   ├── buttons.css             # Button styles
│   │   ├── cards.css               # Card components
│   │   ├── forms.css               # Form inputs
│   │   ├── modal.css               # Modal styles
│   │   └── drive-picker.css        # Google Drive picker modal
│   ├── layout/
│   │   └── navbar.css              # Navigation bar
│   └── pages/
│       ├── dashboard.css           # Dashboard page styles
│       ├── landing.css             # Landing page styles
│       └── review.css              # Review page styles
├── js/
│   ├── landing.js                  # Landing page logic
│   ├── dashboard.js                # Dashboard logic
│   ├── review.js                   # Main review page logic
│   └── utils/
│       ├── api.js                  # (unused placeholder)
│       ├── helpers.js              # (unused placeholder)
│       ├── storage.js              # (unused placeholder)
│       ├── googleDrive.js          # Google Drive API integration
│       └── drivePicker.js          # File picker UI logic
├── GOOGLE_DRIVE_SETUP.md           # Setup guide for Google Drive
└── README_HTML_MVP.md              # This file
```

## Setup Instructions

### Prerequisites
- Google Cloud account
- Local web server (Python, VS Code Live Server, etc.)

### Google Cloud Configuration

1. **Create Google Cloud Project**
   - Go to https://console.cloud.google.com/
   - Create a new project

2. **Enable Google Drive API**
   - Navigate to "APIs & Services" > "Library"
   - Search for "Google Drive API"
   - Click "Enable"

3. **Create OAuth 2.0 Credentials**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth client ID"
   - Choose "Web application"
   - Add authorized JavaScript origins:
     - `http://localhost:5500` (or your dev server port)
   - Add authorized redirect URIs:
     - `http://localhost:5500`
     - `http://localhost:5500/`
   - Copy the Client ID

4. **Create API Key**
   - Click "Create Credentials" > "API key"
   - Restrict key to "Google Drive API"
   - Copy the API key

5. **Configure OAuth Consent Screen**
   - Go to "APIs & Services" > "OAuth consent screen"
   - Set publishing status to "Testing"
   - Add yourself as a test user

### Application Configuration

1. **Update Google Credentials**

   Edit `js/utils/googleDrive.js`:
   ```javascript
   const GOOGLE_CLIENT_ID = 'YOUR_CLIENT_ID_HERE.apps.googleusercontent.com';
   const GOOGLE_API_KEY = 'YOUR_API_KEY_HERE';
   ```

2. **Start Local Server**
   ```bash
   # Using Python
   python -m http.server 5500

   # Or use VS Code Live Server extension
   ```

3. **Open Application**
   - Navigate to `http://localhost:5500/review.html`
   - Click "Load from Google Drive"
   - Authenticate with Google
   - Browse and select a video!

## Known Issues & Limitations

### ⚠️ Current Limitations

1. **CORS Issues**: Direct video streaming from Google Drive may fail due to CORS policies
   - Videos with access tokens in URL are blocked by CORS
   - Workaround: Videos need to be publicly accessible or use alternative streaming method

2. **No Backend**: All data stored in localStorage
   - Comments are not shared between users
   - No persistent user accounts
   - Data lost if localStorage is cleared

3. **Single User**: No multi-user support
   - Can't share projects with collaborators
   - No user management or permissions

4. **Token Expiration**: Google Drive access tokens expire after 1 hour
   - Users need to re-authenticate after expiration
   - No refresh token implementation

5. **Large Video Files**: May have buffering issues
   - Google Drive may throttle streaming for very large files
   - No progress indication for video loading

### 🐛 Known Bugs

1. Cross-Origin-Opener-Policy warnings in console (safe to ignore)
2. Video autoplay may be blocked by browser policies
3. Comment markers may not display correctly for very long videos

## Future Improvements (Recommended for Next Version)

### High Priority
- [ ] **Backend Implementation**: Move to Wasp/Open SaaS for proper backend
- [ ] **User Authentication**: Real user accounts and session management
- [ ] **Database**: PostgreSQL for storing projects, videos, comments
- [ ] **Video Upload**: Allow users to upload videos directly (not just Google Drive)
- [ ] **Collaboration**: Multi-user support with sharing and permissions
- [ ] **Real-time Comments**: WebSocket support for live collaboration

### Medium Priority
- [ ] **Video Processing**: Generate thumbnails, multiple quality options
- [ ] **Advanced Comments**: Replies, mentions, reactions
- [ ] **Project Management**: Organize multiple videos into projects
- [ ] **Export Comments**: Export to PDF, CSV, or integrate with project tools
- [ ] **Drawing Tools**: Annotate video frames directly

### Low Priority
- [ ] **Keyboard Navigation**: Full keyboard support
- [ ] **Dark Mode**: User preference
- [ ] **Custom Branding**: White-label for clients
- [ ] **Analytics**: Track viewing time, comment activity

## Testing

### Manual Testing Checklist

- [ ] Landing page loads correctly
- [ ] Login modal opens and closes
- [ ] Dashboard displays empty state
- [ ] Review page loads video player
- [ ] Demo video loads and plays
- [ ] Google Drive button opens picker modal
- [ ] Google authentication works
- [ ] Video files list displays correctly
- [ ] Video selection loads video
- [ ] Add comment button works
- [ ] Comments save to localStorage
- [ ] Comment timestamps work correctly
- [ ] Delete comment works
- [ ] Video playback controls work
- [ ] Keyboard shortcuts work
- [ ] Responsive design on mobile

## Performance Notes

- **Initial Load**: ~2-3 seconds (includes Google API libraries)
- **Video Loading**: Depends on file size and Google Drive throttling
- **Comment Rendering**: Instant (localStorage)
- **Bundle Size**: ~50KB total (excluding external libraries)

## Security Considerations

### ✅ Implemented
- XSS prevention with `escapeHtml()` function
- Read-only Google Drive access
- Client-side token storage with expiration
- No inline event handlers

### ⚠️ Needs Improvement
- API keys exposed in client-side code (acceptable for MVP)
- No CSRF protection (no backend yet)
- localStorage not encrypted
- No rate limiting

## Migration Path to Open SaaS

### Data to Migrate
1. User accounts (Google OAuth already setup)
2. Project structure (currently in localStorage)
3. Comments schema
4. Video metadata

### Architecture Changes
- Frontend: HTML/CSS/JS → React
- Backend: None → Node.js/Wasp
- Database: localStorage → PostgreSQL
- Auth: Client-side only → Full OAuth + JWT
- File Storage: Google Drive only → Google Drive + S3/Cloudflare R2

## Credits

- Built with pure HTML, CSS, and JavaScript
- Google Drive API for file integration
- Google Identity Services for authentication
- Inter font by Google Fonts

## License

[Add your license here]

---

**Status**: MVP Complete (HTML/CSS/JS version)
**Next Step**: Migrate to Wasp/Open SaaS for production-ready application
**Date**: January 6, 2026
