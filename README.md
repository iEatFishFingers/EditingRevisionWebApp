# Video Review Platform

A modern, intuitive video review platform with timestamp-based commenting. Built for video editors, content creators, and production teams to collaborate seamlessly on video projects.

## Features

- **Timestamp Comments**: Leave precise feedback at exact moments in videos
- **Team Collaboration**: Work together in real-time with your production team
- **Project Management**: Organize multiple video projects with ease
- **Modern UI**: Dark theme with red and blue accent colors
- **Responsive Design**: Mobile-first approach, works on all devices
- **Accessible**: ARIA labels, keyboard navigation, and screen reader support

## Tech Stack

- **Frontend**: Pure HTML5, CSS3, and JavaScript (ES6+)
- **Fonts**: Inter (Google Fonts)
- **Icons**: Custom SVG icons
- **Design**: Mobile-first responsive design

## Project Structure

```
EditingRevisionWebApp/
├── index.html              # Landing/Login page
├── dashboard.html          # Dashboard page
├── README.md               # This file
│
├── css/
│   ├── base.css           # Design system & base styles
│   ├── components/        # Reusable UI components
│   │   ├── buttons.css
│   │   ├── forms.css
│   │   ├── modal.css
│   │   └── cards.css
│   ├── layout/            # Layout-specific styles
│   │   └── navbar.css
│   └── pages/             # Page-specific styles
│       ├── landing.css
│       └── dashboard.css
│
├── js/
│   ├── landing.js         # Landing page logic
│   ├── dashboard.js       # Dashboard page logic
│   ├── components/        # Reusable JS components
│   └── utils/             # Utility functions
│       ├── api.js         # API communication
│       ├── storage.js     # Local storage utilities
│       └── helpers.js     # Helper functions
│
└── assets/
    ├── images/            # Image assets
    └── fonts/             # Custom fonts (if any)
```

## Design System

### Color Palette

```css
/* Dark & Bold Theme */
--color-primary: #0A0E27;          /* Deep navy/dark background */
--color-primary-light: #1a1f3a;    /* Lighter dark for cards */
--color-secondary: #151b3d;        /* Secondary dark */

/* Accent Colors */
--color-accent: #ef4444;           /* Electric red */
--color-accent-dark: #dc2626;      /* Darker red */
--color-accent-light: #f87171;     /* Lighter red */
--color-blue: #3b82f6;             /* Bright blue */

/* Text Colors */
--color-text: #e2e8f0;             /* Light text */
--color-text-light: #94a3b8;       /* Muted text */
```

### Typography

- **Font Family**: Inter, system fonts
- **Headings**: 24px - 40px, Bold (700)
- **Body Text**: 16px, Regular (400)
- **Small Text**: 14px

### Spacing Scale

```css
--space-xs: 4px
--space-sm: 8px
--space-md: 16px
--space-lg: 24px
--space-xl: 32px
--space-2xl: 48px
--space-3xl: 64px
--space-4xl: 96px
```

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd EditingRevisionWebApp
```

2. Open in your browser:
   - Simply open `index.html` in your web browser
   - Or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server
```

3. Navigate to `http://localhost:8000` in your browser

### Demo Credentials

For the landing page demo login:
- **Email**: demo@example.com
- **Password**: password

## Pages

### 1. Landing/Login Page (`index.html`)
- Hero section with compelling copy
- Feature highlights
- Login modal with form validation
- Responsive navigation

### 2. Dashboard (`dashboard.html`)
- Sidebar navigation
- Statistics cards
- Recent projects grid
- Mobile-responsive layout

### 3. Coming Soon
- Project Overview Page
- Video Review Page
- User Profile Page

## Components

### Buttons
```html
<button class="btn btn-primary">Primary Button</button>
<button class="btn btn-secondary">Secondary Button</button>
<button class="btn btn-outline">Outline Button</button>
<button class="btn btn-primary btn-large">Large Button</button>
```

### Forms
```html
<div class="form-group">
    <label for="email" class="form-label">Email</label>
    <input type="email" id="email" class="form-input" placeholder="you@example.com">
</div>
```

### Cards
```html
<div class="card">
    <h3 class="card-title">Card Title</h3>
    <p class="card-body">Card content goes here.</p>
</div>
```

### Modal
```html
<div class="modal" id="myModal">
    <div class="modal-overlay"></div>
    <div class="modal-content">
        <button class="modal-close">×</button>
        <div class="modal-header">
            <h2 class="modal-title">Modal Title</h2>
        </div>
        <div class="modal-body">
            <!-- Content -->
        </div>
    </div>
</div>
```

## JavaScript Utilities

### API Calls
```javascript
import { get, post, put, del } from './js/utils/api.js';

// GET request
const { data } = await get('/projects');

// POST request
const { data } = await post('/projects', { name: 'New Project' });
```

### Local Storage
```javascript
import { setItem, getItem } from './js/utils/storage.js';

// Save data
setItem('user', { name: 'John Doe', email: 'john@example.com' });

// Retrieve data
const user = getItem('user');
```

### Helpers
```javascript
import { debounce, formatDate, formatDuration } from './js/utils/helpers.js';

// Debounce function
const debouncedSearch = debounce((query) => {
    console.log('Searching for:', query);
}, 300);

// Format date
const formatted = formatDate(new Date(), 'short'); // "Jan 15, 2025"

// Format duration
const time = formatDuration(125); // "2:05"
```

## Development Guidelines

### CSS Best Practices

1. Use CSS variables from `base.css`
2. Follow mobile-first approach
3. Use BEM naming convention for custom components
4. Keep specificity low
5. Use component-based architecture

### JavaScript Best Practices

1. Use ES6+ features
2. Keep functions small and focused
3. Use async/await for asynchronous code
4. Add comments for complex logic
5. Handle errors gracefully

### Accessibility

1. Use semantic HTML elements
2. Add ARIA labels where needed
3. Ensure keyboard navigation works
4. Maintain sufficient color contrast
5. Test with screen readers

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy loading for images
- Efficient CSS with minimal redundancy
- Debounced event handlers
- Optimized animations
- Reduced render-blocking resources

## Future Enhancements

- [ ] Backend API integration
- [ ] Video player component
- [ ] Real-time commenting system
- [ ] User authentication
- [ ] File upload functionality
- [ ] Dark/light mode toggle
- [ ] Export comments to PDF
- [ ] Email notifications
- [ ] Team management features
- [ ] Version control for videos

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ for video creators and production teams**
