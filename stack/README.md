# 🎮 Knight's Quest - 90s Pixelated Game

A retro-styled mystical fantasy game with a knight character where users can choose between different themed realms.

## 🌟 Features

- **90s Pixelated Aesthetic**: Retro CRT screen effects, pixel art styling, and nostalgic design
- **Knight Character**: Animated pixelated knight sprite with stats (HP, MP, Gold)
- **4 Theme Realms**:
  - 🏝️ **Island** - Tropical Paradise
  - 🚀 **Space** - Cosmic Adventure
  - 🌃 **Tokyo Nightlife** - Neon Dreams
  - 💖 **Barbie Dreamworld** - Pink Fantasy
- **Interactive Map System**: Island realm includes a fully functional map with multiple locations
- **Retro Sound Effects**: 8-bit style audio using Web Audio API
- **Smooth Animations**: CSS animations and transitions
- **Local Storage**: Progress saving system

## 📁 File Structure

```
stack/
├── index.html              # Main theme selection page
├── style.css              # Main page styling (90s retro theme)
├── script.js              # Main page JavaScript (theme selection logic)
├── island-map.html        # Island realm map page
├── island-style.css       # Island map styling
├── island-script.js       # Island map JavaScript (EASILY EDITABLE)
└── README.md             # This file
```

## 🎯 How to Use

1. **Open the Game**: Open `index.html` in a web browser
2. **Select a Theme**: Click on any of the 4 theme cards
3. **Confirm Selection**: A modal will appear - click YES to proceed
4. **Island Map**: Currently only the Island realm has a full map implementation

## ✏️ How to Edit the Island Map

The Island map is **fully editable**! Here's how to customize it:

### Editing Location Data

Open `island-script.js` and find the `locations` object (around line 20):

```javascript
const locations = {
    beach: {
        name: 'CRYSTAL BEACH',              // Location name
        description: '...',                  // Description text
        difficulty: 'Easy',                  // Difficulty level
        enemies: 'Crabs, Seagulls',         // Enemy list
        rewards: '100 Gold, Beach Sword',   // Rewards
        unlocked: true,                      // Is it unlocked?
        nextPage: 'beach-level.html'        // Next page URL
    },
    // Add more locations...
}
```

### Adding New Locations

1. **Add to HTML** (`island-map.html`):
```html
<div class="map-location custom-location" data-location="custom">
    <div class="location-icon">🎯</div>
    <h3 class="location-name">CUSTOM AREA</h3>
    <p class="location-level">Level 1-5</p>
    <div class="location-status unlocked">UNLOCKED</div>
</div>
```

2. **Add to JavaScript** (`island-script.js`):
```javascript
custom: {
    name: 'CUSTOM AREA',
    description: 'Your custom area description',
    difficulty: 'Medium',
    enemies: 'Custom Enemies',
    rewards: 'Custom Rewards',
    unlocked: true,
    nextPage: 'custom-level.html'
}
```

3. **Add CSS Styling** (`island-style.css`):
```css
.custom-location {
    background: linear-gradient(135deg, #your-color1 0%, #your-color2 100%);
    border-color: #your-border-color;
}
```

### Changing Colors & Themes

Edit `island-style.css`:
- **Background**: Change `.game-container` background gradient
- **Location Cards**: Edit `.map-location` styles
- **Borders**: Modify border colors in specific location classes

### Unlock Logic

In `island-script.js`, find `updateUnlockedLocations()` function:

```javascript
function updateUnlockedLocations(completedAreas) {
    // Example: Unlock volcano if jungle is completed
    if (completedAreas.includes('jungle')) {
        locations.volcano.unlocked = true;
        // Update UI...
    }
}
```

## 🎨 Customization Tips

### Change Main Theme Colors

Edit `style.css`:
```css
.pixel-title {
    color: #ffff00;  /* Change title color */
}

.theme-card {
    border: 6px solid #000;  /* Change border */
}
```

### Modify Knight Sprite

Edit `.knight-helmet`, `.knight-armor`, `.knight-shield`, `.knight-sword` classes in `style.css`

### Add Sound Effects

In JavaScript files, use:
```javascript
playRetroSound(frequency, duration, type);
// Example: playRetroSound(440, 0.2, 'square');
```

## 🎮 Debug Features

- **Press 'U'** on the Island map to unlock all areas (debug mode)
- **Konami Code** on main page: ↑↑↓↓←→←→BA for easter egg
- **Browser Console**: Shows helpful debug messages

## 🚀 Creating Other Realm Maps

To create maps for Space, Tokyo, or Barbie realms:

1. **Copy Island Files**:
   - Copy `island-map.html` → `space-map.html`
   - Copy `island-style.css` → `space-style.css`
   - Copy `island-script.js` → `space-script.js`

2. **Update References**:
   - Change CSS/JS file links in HTML
   - Update colors and themes in CSS
   - Modify location data in JavaScript

3. **Customize Theme**:
   - Space: Dark blues, purples, stars
   - Tokyo: Neon pinks, cyans, urban vibes
   - Barbie: Hot pinks, pastels, sparkles

## 🔧 Technical Details

- **No Dependencies**: Pure HTML, CSS, JavaScript
- **Responsive Design**: Works on mobile and desktop
- **Browser Compatibility**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Local Storage**: Saves progress automatically
- **Web Audio API**: Retro sound effects

## 📝 Notes

- Currently only Island realm has a full map implementation
- Other realms (Space, Tokyo, Barbie) will show alerts when selected
- All level pages (beach-level.html, etc.) need to be created
- Sound effects require user interaction to work (browser security)

## 🎯 Next Steps

1. Create individual level pages for each location
2. Implement combat system
3. Add inventory management
4. Create maps for other realms
5. Add save/load game functionality
6. Implement achievement system

---

**Enjoy your retro gaming adventure! ⚔️🎮**
