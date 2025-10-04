// 90s Pixelated Game - Theme Selection Script

// Sound effects (using Web Audio API for retro sounds)
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playRetroSound(frequency, duration, type = 'square') {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

// Theme data
const themes = {
    island: {
        name: 'Island Realm',
        description: 'Venture into tropical paradise filled with ancient mysteries!',
        nextPage: 'island-map.html'
    },
    space: {
        name: 'Space Realm',
        description: 'Explore the cosmic frontier and battle alien forces!',
        nextPage: 'space-map.html'
    },
    tokyo: {
        name: 'Tokyo Nightlife Realm',
        description: 'Navigate neon-lit streets and uncover urban legends!',
        nextPage: 'tokyo-map.html'
    },
    barbie: {
        name: 'Barbie Dreamworld Realm',
        description: 'Enter a magical pink paradise of fashion and fun!',
        nextPage: 'barbie-map.html'
    }
};

// DOM Elements
const themeCards = document.querySelectorAll('.theme-card');
const modal = document.getElementById('confirmModal');
const modalText = document.getElementById('modalText');
const confirmBtn = document.getElementById('confirmBtn');
const cancelBtn = document.getElementById('cancelBtn');
const speechBubble = document.getElementById('speechBubble');
const knightSprite = document.getElementById('knightSprite');

let selectedTheme = null;

// Check if user is authenticated
function checkAuthentication() {
    const isAuthenticated = localStorage.getItem('dsarium_authenticated');
    const username = localStorage.getItem('dsarium_user');
    
    if (!isAuthenticated || isAuthenticated !== 'true') {
        // Redirect to login page if not authenticated
        window.location.href = 'login.html';
        return;
    }
    
    // Display username
    const usernameDisplay = document.getElementById('usernameDisplay');
    if (usernameDisplay && username) {
        usernameDisplay.textContent = username;
    }
}

// Logout functionality
function handleLogout() {
    // Clear authentication
    localStorage.removeItem('dsarium_authenticated');
    localStorage.removeItem('dsarium_user');
    
    // Play logout sound
    playRetroSound(220, 0.3);
    
    // Redirect to login page
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 300);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();
    initializeGame();
    setupEventListeners();
    animateKnight();
});

function initializeGame() {
    // Play startup sound
    playRetroSound(440, 0.2);
    setTimeout(() => playRetroSound(550, 0.2), 100);
    setTimeout(() => playRetroSound(660, 0.3), 200);
    
    // Animate stats bars
    setTimeout(() => {
        document.querySelector('.hp-fill').style.width = '100%';
        document.querySelector('.mp-fill').style.width = '100%';
    }, 500);
}

function setupEventListeners() {
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            playRetroSound(330, 0.15);
            handleLogout();
        });
    }
    
    // Theme card hover effects
    themeCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            playRetroSound(330, 0.1);
            const theme = card.dataset.theme;
            updateSpeechBubble(themes[theme].description);
        });
        
        card.addEventListener('mouseleave', () => {
            updateSpeechBubble('Greetings, brave adventurer! Choose thy realm wisely...');
        });
        
        card.addEventListener('click', () => {
            handleThemeSelection(card.dataset.theme);
        });
    });
    
    // Modal buttons
    confirmBtn.addEventListener('click', () => {
        handleConfirm();
    });
    
    cancelBtn.addEventListener('click', () => {
        handleCancel();
    });
    
    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal.classList.contains('active')) {
                handleCancel();
            }
        }
        if (e.key === 'Enter' && modal.classList.contains('active')) {
            handleConfirm();
        }
    });
}

function updateSpeechBubble(text) {
    speechBubble.textContent = text;
    speechBubble.style.animation = 'none';
    setTimeout(() => {
        speechBubble.style.animation = 'bubblePop 0.5s ease-out';
    }, 10);
}

function handleThemeSelection(theme) {
    selectedTheme = theme;
    
    // Play selection sound
    playRetroSound(440, 0.15);
    setTimeout(() => playRetroSound(550, 0.15), 100);
    
    // Update modal
    modalText.textContent = `Enter the ${themes[theme].name}?`;
    
    // Show modal
    modal.classList.add('active');
    
    // Knight reaction
    knightSprite.style.animation = 'knightBounce 0.3s ease-out 3';
}

function handleConfirm() {
    if (!selectedTheme) return;
    
    // Play confirm sound
    playRetroSound(660, 0.2);
    setTimeout(() => playRetroSound(880, 0.3), 150);
    
    // Update speech bubble
    updateSpeechBubble(`Onwards to ${themes[selectedTheme].name}! ⚔️`);
    
    // Add loading effect
    modal.classList.remove('active');
    document.body.style.animation = 'fadeOut 1s ease-out';
    
    // Navigate to selected theme page
    setTimeout(() => {
        window.location.href = themes[selectedTheme].nextPage;
    }, 1000);
}

function handleCancel() {
    // Play cancel sound
    playRetroSound(220, 0.2);
    
    modal.classList.remove('active');
    selectedTheme = null;
    
    // Reset speech bubble
    updateSpeechBubble('Greetings, brave adventurer! Choose thy realm wisely...');
}

function animateKnight() {
    // Random knight animations
    setInterval(() => {
        const random = Math.random();
        if (random > 0.7) {
            knightSprite.style.transform = 'scaleX(-1)';
            setTimeout(() => {
                knightSprite.style.transform = 'scaleX(1)';
            }, 500);
        }
    }, 3000);
}

// Add fade out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Easter egg - Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    updateSpeechBubble('🎮 CHEAT CODE ACTIVATED! MAX STATS! 🎮');
    
    // Play victory sound
    playRetroSound(523, 0.15);
    setTimeout(() => playRetroSound(659, 0.15), 100);
    setTimeout(() => playRetroSound(784, 0.15), 200);
    setTimeout(() => playRetroSound(1047, 0.3), 300);
    
    // Max out stats
    document.querySelector('.stat-value').textContent = '9999';
    
    // Rainbow effect on title
    const title = document.querySelector('.pixel-title');
    title.style.animation = 'rainbow 2s infinite';
    
    const rainbowStyle = document.createElement('style');
    rainbowStyle.textContent = `
        @keyframes rainbow {
            0% { color: #ff0000; }
            16% { color: #ff7f00; }
            33% { color: #ffff00; }
            50% { color: #00ff00; }
            66% { color: #0000ff; }
            83% { color: #8b00ff; }
            100% { color: #ff0000; }
        }
    `;
    document.head.appendChild(rainbowStyle);
}

// Particle effects on hover
themeCards.forEach(card => {
    card.addEventListener('mouseenter', (e) => {
        createParticles(e.currentTarget);
    });
});

function createParticles(element) {
    const colors = ['#ffff00', '#ff00ff', '#00ffff', '#00ff00'];
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = rect.left + Math.random() * rect.width + 'px';
        particle.style.top = rect.top + Math.random() * rect.height + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '999';
        particle.style.border = '2px solid #000';
        
        document.body.appendChild(particle);
        
        const animation = particle.animate([
            { transform: 'translateY(0) scale(1)', opacity: 1 },
            { transform: `translateY(-${50 + Math.random() * 50}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        animation.onfinish = () => particle.remove();
    }
}

// Auto-save selection to localStorage
function saveProgress(theme) {
    localStorage.setItem('knightQuest_lastTheme', theme);
    localStorage.setItem('knightQuest_timestamp', Date.now());
}

// Load previous selection
function loadProgress() {
    const lastTheme = localStorage.getItem('knightQuest_lastTheme');
    if (lastTheme) {
        const card = document.querySelector(`[data-theme="${lastTheme}"]`);
        if (card) {
            card.style.border = '6px solid #ffff00';
        }
    }
}

loadProgress();
