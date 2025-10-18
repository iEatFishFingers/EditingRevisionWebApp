# Quick Start Guide - Frame.io Clone MVP

A minimal viable product for video review with timestamp-based comments.

## 🚀 Getting Started

### 1. Open the App
Simply open `index.html` in your web browser.

### 2. Login
- Enter any email and password (no validation for MVP)
- Click "Log In"

### 3. View Dashboard
You'll see:
- Stats overview (projects, videos, comments, team members)
- Recent projects grid
- Sidebar navigation

### 4. Open a Video Review
- Click on any project card
- This opens the video review page

## 🎬 Video Review Features

### Loading a Video
Click the **"Load Sample Video"** button to load a demo video (Big Buck Bunny).

### Adding Comments
1. **Pause the video** at the desired timestamp
2. Click the **"Add"** button in the comments sidebar
3. The current timestamp is automatically captured
4. Type your feedback
5. Click **"Post Comment"**

### Viewing Comments
- All comments appear in the sidebar, sorted by timestamp
- Each comment shows:
  - Author name and avatar
  - Timestamp link
  - Comment text
  - Time posted

### Interacting with Comments
- **Click on a comment** to jump to that timestamp in the video
- **Click "Go to time"** button to seek to the comment
- **Click "Delete"** to remove a comment
- **Visual markers** appear on the video showing comment locations

### Keyboard Shortcuts
- **Space**: Pause/Play video
- **C**: Add new comment
- **Escape**: Close comment form

## 📁 Core Features Implemented

✅ **Video Player** - HTML5 video with custom controls
✅ **Timestamp Comments** - Pin feedback to specific moments
✅ **Comment Markers** - Visual indicators on video timeline
✅ **Auto-save** - Comments persist in localStorage
✅ **Responsive Design** - Works on desktop and mobile
✅ **Dark Theme** - Modern red/blue accent colors

## 🎯 User Flow

```
Landing Page (index.html)
    ↓ [Login]
Dashboard (dashboard.html)
    ↓ [Click Project]
Video Review (review.html)
    ↓ [Add Comments, Review Feedback]
```

## 💾 Data Persistence

Comments are saved in browser localStorage:
- Key: `videoComments`
- Auto-saves when you add/delete comments
- Persists across page refreshes
- Cleared when you clear browser data

## 🔧 Technical Details

### File Structure
```
├── index.html          # Landing/Login
├── dashboard.html      # Dashboard
├── review.html         # Video review (main feature)
├── css/
│   ├── base.css       # Design system
│   ├── components/    # Reusable components
│   └── pages/         # Page-specific styles
└── js/
    ├── landing.js     # Login logic
    ├── dashboard.js   # Dashboard logic
    └── review.js      # Video review + comments
```

### Key Components

**Video Player** (`review.js`)
- Native HTML5 video element
- Custom timestamp tracking
- Click-to-comment functionality

**Comment System** (`review.js`)
- Real-time comment creation
- Timestamp synchronization
- Visual markers on video
- LocalStorage persistence

**Responsive Layout** (`review.css`)
- Split view: Video + Comments
- Mobile: Stacked layout
- Touch-friendly controls

## 🎨 Design Features

- **Dark Theme**: Professional video editing aesthetic
- **Red Accents**: Primary action color (#ef4444)
- **Blue Accents**: Secondary elements (#3b82f6)
- **Smooth Animations**: Transitions and hover effects
- **Accessible**: Keyboard navigation, ARIA labels

## 🔮 Future Enhancements

Want to extend this MVP? Consider adding:

- [ ] User authentication & backend API
- [ ] Multiple video uploads
- [ ] Real-time collaboration
- [ ] Comment replies/threads
- [ ] @mentions for team members
- [ ] Drawing tools on video frames
- [ ] Version comparison (side-by-side)
- [ ] Export comments to PDF
- [ ] Email notifications
- [ ] Approval workflows

## 🐛 Known Limitations (MVP)

- No backend - all data is local
- Single video per session
- No user management
- No video upload (uses demo video)
- Basic comment functionality only
- No real-time sync between users

## 💡 Tips

1. **Use Chrome/Edge** for best video performance
2. **Load the demo video** before adding comments
3. **Comments persist** in localStorage
4. **Mobile works** but desktop is optimal
5. **Keyboard shortcuts** speed up workflow

---

**Ready to test?** Open `index.html` and start reviewing! 🎥
