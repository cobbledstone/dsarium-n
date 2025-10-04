# DSArium - React Edition

A gamified journey through Data Structures with a retro 90s gaming aesthetic, built with React and Vite.

## Features

- 🎮 **Retro Gaming UI** - 90s pixel-art aesthetic with CRT effects
- 🔐 **Authentication System** - Login/Signup with localStorage session management
- 🎭 **Avatar Selection** - Choose from 4 mystical realms (Island, Space, Tokyo, Barbie)
- 🔊 **Retro Sound Effects** - Web Audio API for authentic 8-bit sounds
- 🎨 **Animated Characters** - Pixel knight with bouncing animations
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🛡️ **Protected Routes** - Secure navigation with authentication checks

## Tech Stack

- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **CSS3** - Styling with animations
- **Web Audio API** - Retro sound effects
- **LocalStorage** - Session management

## Project Structure

```
dsarium-avatar/
├── src/
│   ├── components/
│   │   ├── Login.jsx              # Authentication page
│   │   ├── Login.css
│   │   ├── AvatarSelection.jsx    # Theme selection page
│   │   ├── AvatarSelection.css
│   │   ├── IslandMap.jsx          # Island realm (placeholder)
│   │   ├── IslandMap.css
│   │   └── ProtectedRoute.jsx     # Route guard component
│   ├── context/
│   │   └── AuthContext.jsx        # Authentication context provider
│   ├── App.jsx                    # Main app with routing
│   ├── App.css
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── vite.config.js                 # Vite configuration
└── README.md                      # This file
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## User Flow

1. **Login/Signup** (`/login`)
   - Create account or login with existing credentials
   - Minimum 3 characters for username
   - Minimum 6 characters for password
   - Password confirmation for signup

2. **Avatar Selection** (`/avatar`)
   - Protected route - requires authentication
   - Choose from 4 themed realms
   - Interactive knight character with speech bubbles
   - Retro sound effects on hover and click
   - Stats bar (HP, MP, Gold)
   - Logout button in header

3. **Theme Pages** (e.g., `/island`)
   - Protected routes for each theme
   - Currently showing "Coming Soon" placeholders
   - Ready for game content implementation

## Authentication

The app uses React Context API for state management and localStorage for persistence:

- **Login:** Stores username and authentication flag
- **Logout:** Clears session data
- **Protected Routes:** Automatically redirect to login if not authenticated
- **Session Persistence:** Maintains login across page refreshes

## Customization

### Adding New Themes

1. Add theme data in `AvatarSelection.jsx`:
```javascript
const themes = {
  newtheme: {
    name: 'New Theme Name',
    description: 'Theme description',
    nextPage: '/newtheme'
  }
}
```

2. Add theme card in JSX
3. Create corresponding route in `App.jsx`
4. Add theme-specific CSS classes

### Modifying Sounds

Edit the `playRetroSound()` function in `AvatarSelection.jsx`:
```javascript
playRetroSound(frequency, duration, type)
```

### Styling

- Global styles: `src/index.css`
- Component styles: Individual `.css` files
- Press Start 2P font for retro aesthetic

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

Note: Web Audio API requires user interaction before playing sounds.

## Future Enhancements

- [ ] Backend API integration
- [ ] Real authentication with JWT
- [ ] Password recovery
- [ ] User profiles and progress tracking
- [ ] Actual game content for each theme
- [ ] Leaderboards
- [ ] Achievements system
- [ ] Sound toggle option
- [ ] Theme customization

## Development Notes

- Uses Vite for fast HMR (Hot Module Replacement)
- ESLint configured for code quality
- Component-based architecture
- Context API for global state
- CSS animations for retro effects

## License

MIT License - Feel free to use for learning and personal projects

## Credits

- Font: Press Start 2P (Google Fonts)
- Design: 90s retro gaming aesthetic
- Built with ❤️ using React

---

**Happy Coding! 🎮✨**
