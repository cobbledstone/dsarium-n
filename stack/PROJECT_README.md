# DSArium - Merged Authentication & Avatar Selection

## Project Structure

This project combines authentication (login/signup) with avatar/theme selection for the DSArium game.

### Files Overview

#### Authentication Pages
- **login.html** - Login and signup page (entry point)
- **login-styles.css** - Styling for authentication pages
- **login-script.js** - Authentication logic with localStorage session management

#### Avatar Selection Pages
- **index.html** - Main avatar/theme selection page (requires authentication)
- **style.css** - Styling for avatar selection page
- **script.js** - Avatar selection logic with authentication check

#### Theme-Specific Pages
- **island-map.html** - Island theme page
- **island-script.js** - Island theme logic
- **island-style.css** - Island theme styling

## User Flow

1. **Start**: User opens `login.html`
2. **Authentication**: User can either:
   - Sign up with username and password
   - Log in with existing credentials
3. **Session Storage**: Upon successful login/signup, credentials are stored in localStorage
4. **Redirect**: User is automatically redirected to `index.html` (avatar selection)
5. **Avatar Selection**: User chooses their realm/theme
6. **Logout**: User can click the LOGOUT button to return to login page

## Features

### Authentication System
- Client-side validation
- Password confirmation for signup
- Session management using localStorage
- Automatic redirect after successful authentication
- Pixel-art themed UI with retro gaming aesthetic

### Avatar Selection
- 4 theme options: Island, Space, Tokyo Nightlife, Barbie Dreamworld
- Authentication check on page load
- Username display in header
- Logout functionality
- Interactive knight character
- Retro sound effects
- 90s gaming aesthetic with CRT overlay

### Security Notes
- Currently uses localStorage for session management (client-side only)
- For production, implement proper backend authentication with JWT tokens or sessions
- Add password hashing and secure API endpoints

## How to Use

1. Open `login.html` in your browser
2. Create an account or log in
3. You'll be redirected to the avatar selection page
4. Choose your theme/realm
5. Click LOGOUT to return to login page

## Future Enhancements
- Backend API integration
- Password recovery functionality
- User profile management
- Theme persistence across sessions
- Multi-factor authentication
