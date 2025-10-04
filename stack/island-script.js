// Island Map Script - 90s Pixelated Game

// Sound effects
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

// Location data - EASILY EDITABLE
const locations = {
    beach: {
        name: 'CRYSTAL BEACH',
        description: 'A peaceful beach with crystal clear waters. Perfect for beginners! Watch out for aggressive crabs.',
        difficulty: 'Easy',
        enemies: 'Crabs, Seagulls, Starfish',
        rewards: '100 Gold, Beach Sword, Shell Shield',
        unlocked: true,
        nextPage: 'beach-level.html' // Add your level page here
    },
    jungle: {
        name: 'MYSTIC JUNGLE',
        description: 'Dense jungle filled with mysterious creatures and ancient ruins. Beware of poisonous plants!',
        difficulty: 'Medium',
        enemies: 'Monkeys, Snakes, Panthers',
        rewards: '250 Gold, Jungle Blade, Vine Armor',
        unlocked: true,
        nextPage: 'jungle-level.html'
    },
    volcano: {
        name: 'FIRE VOLCANO',
        description: 'A treacherous volcanic mountain with rivers of lava. Only brave knights dare enter!',
        difficulty: 'Hard',
        enemies: 'Fire Elementals, Lava Golems',
        rewards: '500 Gold, Flame Sword, Fire Resistance Ring',
        unlocked: false,
        nextPage: 'volcano-level.html'
    },
    temple: {
        name: 'ANCIENT TEMPLE',
        description: 'Mysterious temple ruins guarded by ancient spirits. Solve puzzles to progress.',
        difficulty: 'Hard',
        enemies: 'Stone Guardians, Mummies, Spirits',
        rewards: '750 Gold, Sacred Blade, Ancient Armor',
        unlocked: false,
        nextPage: 'temple-level.html'
    },
    cave: {
        name: 'CRYSTAL CAVES',
        description: 'Underground caverns filled with precious crystals and dangerous creatures lurking in shadows.',
        difficulty: 'Very Hard',
        enemies: 'Cave Trolls, Bats, Crystal Spiders',
        rewards: '1000 Gold, Crystal Sword, Diamond Shield',
        unlocked: false,
        nextPage: 'cave-level.html'
    },
    boss: {
        name: 'ISLAND GUARDIAN',
        description: 'The final challenge! Face the legendary Island Guardian in an epic battle for ultimate glory!',
        difficulty: 'BOSS',
        enemies: 'Island Guardian (Boss)',
        rewards: '5000 Gold, Legendary Sword, Island Crown',
        unlocked: false,
        nextPage: 'boss-level.html'
    }
};

// DOM Elements
const mapLocations = document.querySelectorAll('.map-location');
const modal = document.getElementById('locationModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalDifficulty = document.getElementById('modalDifficulty');
const modalEnemies = document.getElementById('modalEnemies');
const modalRewards = document.getElementById('modalRewards');
const enterBtn = document.getElementById('enterBtn');
const cancelBtn = document.getElementById('cancelBtn');
const infoBox = document.getElementById('infoBox');
const infoTitle = document.getElementById('infoTitle');
const infoText = document.getElementById('infoText');

let selectedLocation = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeMap();
    setupEventListeners();
    loadPlayerProgress();
});

function initializeMap() {
    // Play entrance sound
    playRetroSound(330, 0.2);
    setTimeout(() => playRetroSound(440, 0.2), 100);
    setTimeout(() => playRetroSound(550, 0.3), 200);
    
    // Animate stats
    setTimeout(() => {
        document.querySelector('.mini-fill.hp').style.width = '100%';
        document.querySelector('.mini-fill.mp').style.width = '100%';
    }, 500);
}

function setupEventListeners() {
    // Map location clicks
    mapLocations.forEach(location => {
        location.addEventListener('mouseenter', () => {
            const locationType = location.dataset.location;
            const locData = locations[locationType];
            
            if (locData.unlocked) {
                playRetroSound(330, 0.1);
                updateInfoBox(locData.name, locData.description);
            } else {
                updateInfoBox('LOCKED', 'Complete previous areas to unlock this location!');
            }
        });
        
        location.addEventListener('mouseleave', () => {
            updateInfoBox('Welcome to Island Realm!', 'Select a location to begin your adventure. Complete areas to unlock new zones!');
        });
        
        location.addEventListener('click', () => {
            const locationType = location.dataset.location;
            const locData = locations[locationType];
            
            if (locData.unlocked) {
                handleLocationSelection(locationType);
            } else {
                playRetroSound(220, 0.3);
                showLockedMessage();
            }
        });
    });
    
    // Modal buttons
    enterBtn.addEventListener('click', handleEnter);
    cancelBtn.addEventListener('click', handleCancel);
    
    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            handleCancel();
        }
        if (e.key === 'Enter' && modal.classList.contains('active')) {
            handleEnter();
        }
    });
}

function updateInfoBox(title, text) {
    infoTitle.textContent = title;
    infoText.textContent = text;
}

function handleLocationSelection(locationType) {
    selectedLocation = locationType;
    const locData = locations[locationType];
    
    // Play selection sound
    playRetroSound(440, 0.15);
    setTimeout(() => playRetroSound(550, 0.15), 100);
    
    // Update modal content
    modalTitle.textContent = locData.name;
    modalDescription.textContent = locData.description;
    modalDifficulty.textContent = locData.difficulty;
    modalEnemies.textContent = locData.enemies;
    modalRewards.textContent = locData.rewards;
    
    // Show modal
    modal.classList.add('active');
}

function handleEnter() {
    if (!selectedLocation) return;
    
    const locData = locations[selectedLocation];
    
    // Play confirm sound
    playRetroSound(660, 0.2);
    setTimeout(() => playRetroSound(880, 0.3), 150);
    
    // Save progress
    saveProgress(selectedLocation);
    
    // Add loading effect
    modal.classList.remove('active');
    document.body.style.animation = 'fadeOut 1s ease-out';
    
    // Navigate to location page
    setTimeout(() => {
        // For now, show alert since level pages don't exist yet
        alert(`Entering ${locData.name}!\n\nThis will navigate to: ${locData.nextPage}\n\n(Create this page to continue the adventure!)`);
        document.body.style.animation = '';
    }, 1000);
}

function handleCancel() {
    // Play cancel sound
    playRetroSound(220, 0.2);
    
    modal.classList.remove('active');
    selectedLocation = null;
}

function showLockedMessage() {
    updateInfoBox('⚠️ AREA LOCKED ⚠️', 'You must complete previous areas first! Keep adventuring to unlock new locations.');
    
    // Flash the info box
    infoBox.style.animation = 'shake 0.5s ease-out';
    setTimeout(() => {
        infoBox.style.animation = '';
    }, 500);
}

// Progress Management
function saveProgress(location) {
    const progress = {
        currentLocation: location,
        timestamp: Date.now(),
        completedAreas: getCompletedAreas()
    };
    localStorage.setItem('islandRealm_progress', JSON.stringify(progress));
}

function loadPlayerProgress() {
    const saved = localStorage.getItem('islandRealm_progress');
    if (saved) {
        const progress = JSON.parse(saved);
        
        // Highlight last visited location
        const lastLocation = document.querySelector(`[data-location="${progress.currentLocation}"]`);
        if (lastLocation) {
            lastLocation.style.borderColor = '#ffff00';
        }
        
        // Update unlocked status based on progress
        // You can customize this logic
        updateUnlockedLocations(progress.completedAreas);
    }
}

function getCompletedAreas() {
    // This would track which areas the player has completed
    // For now, return empty array
    return [];
}

function updateUnlockedLocations(completedAreas) {
    // Example: Unlock volcano if jungle is completed
    if (completedAreas.includes('jungle')) {
        locations.volcano.unlocked = true;
        const volcanoCard = document.querySelector('[data-location="volcano"]');
        if (volcanoCard) {
            volcanoCard.classList.remove('locked');
            volcanoCard.querySelector('.location-status').textContent = 'UNLOCKED';
            volcanoCard.querySelector('.location-status').classList.remove('locked');
            volcanoCard.querySelector('.location-status').classList.add('unlocked');
        }
    }
    
    // Add more unlock logic here as needed
}

// Particle effects
function createParticles(element, color) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.backgroundColor = color;
        particle.style.left = rect.left + rect.width / 2 + 'px';
        particle.style.top = rect.top + rect.height / 2 + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '999';
        particle.style.border = '2px solid #000';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 8;
        const distance = 50 + Math.random() * 30;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        const animation = particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'ease-out'
        });
        
        animation.onfinish = () => particle.remove();
    }
}

// Add particle effects on location hover
mapLocations.forEach(location => {
    location.addEventListener('mouseenter', (e) => {
        const locationType = location.dataset.location;
        if (locations[locationType].unlocked) {
            const colors = {
                beach: '#00ccff',
                jungle: '#00ff00',
                volcano: '#ff6600',
                temple: '#ffff00',
                cave: '#cc00ff',
                boss: '#ff0000'
            };
            createParticles(location, colors[locationType] || '#ffffff');
        }
    });
});

// Add shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Debug mode - Press 'U' to unlock all areas
document.addEventListener('keydown', (e) => {
    if (e.key === 'u' || e.key === 'U') {
        unlockAllAreas();
    }
});

function unlockAllAreas() {
    Object.keys(locations).forEach(key => {
        locations[key].unlocked = true;
    });
    
    mapLocations.forEach(location => {
        location.classList.remove('locked');
        const status = location.querySelector('.location-status');
        status.textContent = 'UNLOCKED';
        status.classList.remove('locked');
        status.classList.add('unlocked');
    });
    
    updateInfoBox('🔓 DEBUG MODE 🔓', 'All areas unlocked! Press any location to enter.');
    
    // Play unlock sound
    playRetroSound(523, 0.15);
    setTimeout(() => playRetroSound(659, 0.15), 100);
    setTimeout(() => playRetroSound(784, 0.15), 200);
    setTimeout(() => playRetroSound(1047, 0.3), 300);
}

console.log('%c🎮 ISLAND REALM LOADED 🎮', 'color: #00ff00; font-size: 20px; font-weight: bold;');
console.log('%cPress U to unlock all areas (debug mode)', 'color: #ffff00; font-size: 14px;');
console.log('%cEdit locations object in island-script.js to customize areas!', 'color: #00ffff; font-size: 14px;');
