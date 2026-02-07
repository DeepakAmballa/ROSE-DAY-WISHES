// ===== ROSE DAY QUOTES ARRAY =====
const quotes = [
    "You are the rose my heart chose 🌹❤️",
    "Every rose reminds me of you — beautiful and unforgettable.",
    "One rose, one heart, one love — you 💖",
    "My love for you blooms endlessly 🌹✨",
    "I don't need a garden, I have you 🌹🥹",
    "A rose for today, my love for forever ❤️🌹"
];

let currentQuoteIndex = 0;

// ===== ROTATE QUOTES AUTOMATICALLY =====
function rotateQuotes() {
    const quoteElement = document.getElementById('rotatingQuote');
    
    setInterval(() => {
        // Fade out
        quoteElement.style.opacity = '0';
        quoteElement.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            // Change quote
            currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
            quoteElement.textContent = quotes[currentQuoteIndex];
            
            // Fade in
            quoteElement.style.opacity = '1';
            quoteElement.style.transform = 'translateY(0)';
        }, 500);
        
    }, 4000); // Change every 4 seconds
}

// ===== TYPING ANIMATION FOR MAIN MESSAGE =====
function typeMessage() {
    const messageElement = document.getElementById('loveMessage');
    const fullMessage = `Happy Rose Day, my love 🌹❤️
Just like a rose, you fill my life with color, warmth, and beauty.
Every smile of yours feels like a fresh bloom in my heart.
Today, I send you this rose as a promise of love, care, and forever 💕🥹`;
    
    let index = 0;
    messageElement.innerHTML = '';
    
    function type() {
        if (index < fullMessage.length) {
            const char = fullMessage.charAt(index);
            messageElement.innerHTML += char === '\n' ? '<br>' : char;
            index++;
            setTimeout(type, 50); // Typing speed
        }
    }
    
    // Start typing after a short delay
    setTimeout(type, 1000);
}

// ===== FLOATING ROSE PETALS =====
function createFloatingPetals() {
    const petalsContainer = document.getElementById('petalsContainer');
    const petalEmojis = ['🌹', '🌸', '💐', '🌺'];
    
    function createPetal() {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
        
        // Random position
        petal.style.left = Math.random() * 100 + '%';
        
        // Random animation duration
        const duration = Math.random() * 5 + 8; // 8-13 seconds
        petal.style.animationDuration = duration + 's';
        
        // Random delay
        petal.style.animationDelay = Math.random() * 5 + 's';
        
        petalsContainer.appendChild(petal);
        
        // Remove petal after animation
        setTimeout(() => {
            petal.remove();
        }, (duration + 5) * 1000);
    }
    
    // Create initial petals
    for (let i = 0; i < 15; i++) {
        setTimeout(createPetal, i * 500);
    }
    
    // Continuously create new petals
    setInterval(createPetal, 2000);
}

// ===== HEART BURST ON CLICK =====
function setupHeartBurst() {
    document.addEventListener('click', (e) => {
        createHeartBurst(e.clientX, e.clientY);
    });
}

function createHeartBurst(x, y) {
    const heartsContainer = document.getElementById('heartsContainer');
    const heartCount = 8;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '❤️';
        
        // Position at click location
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        
        // Random spread
        const angle = (360 / heartCount) * i;
        const distance = Math.random() * 50 + 30;
        heart.style.setProperty('--tx', Math.cos(angle * Math.PI / 180) * distance + 'px');
        heart.style.setProperty('--ty', Math.sin(angle * Math.PI / 180) * distance + 'px');
        
        heartsContainer.appendChild(heart);
        
        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
}

// ===== SPARKLES EFFECT =====
function createSparkles() {
    const sparklesContainer = document.getElementById('sparkles');
    
    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        
        // Random position
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        
        // Random delay and duration
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        sparkle.style.animationDuration = (Math.random() * 1 + 1) + 's';
        
        sparklesContainer.appendChild(sparkle);
        
        // Remove after animation
        setTimeout(() => {
            sparkle.remove();
        }, 3000);
    }
    
    // Create initial sparkles
    for (let i = 0; i < 30; i++) {
        setTimeout(createSparkle, i * 100);
    }
    
    // Continuously create sparkles
    setInterval(createSparkle, 500);
}

// ===== SMOOTH TRANSITIONS FOR QUOTE =====
function setupQuoteTransitions() {
    const quoteElement = document.getElementById('rotatingQuote');
    quoteElement.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
}

// ===== INITIALIZE EVERYTHING ON PAGE LOAD =====
window.addEventListener('DOMContentLoaded', () => {
    // Uncomment the line below if you want typing animation instead of fade-in
    // typeMessage();
    
    // Setup quote rotation
    setupQuoteTransitions();
    rotateQuotes();
    
    // Create floating petals
    createFloatingPetals();
    
    // Setup click heart burst
    setupHeartBurst();
    
    // Create sparkles
    createSparkles();
});

// ===== HOVER EFFECTS FOR CARDS =====
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.message-card, .quote-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Create mini hearts around card on hover
            const rect = card.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            
            // Create 3 small hearts
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    const randomX = x + (Math.random() - 0.5) * 100;
                    const randomY = y + (Math.random() - 0.5) * 100;
                    createSingleHeart(randomX, randomY);
                }, i * 100);
            }
        });
    });
});

// Helper function to create single heart
function createSingleHeart(x, y) {
    const heartsContainer = document.getElementById('heartsContainer');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '💕';
    heart.style.fontSize = '1rem';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
}
