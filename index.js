// ===== COUNTDOWN TIMER LOGIC =====
// This function calculates the time remaining until midnight on January 1, 2026
function updateCountdown() {
    // Get current date and time
    const now = new Date();
    
    // Target date: January 1, 2026 at 00:00:00
    const targetDate = new Date('2026-01-01T00:00:00').getTime();
    
    // Calculate the difference in milliseconds
    const timeRemaining = targetDate - now.getTime();

    // Convert milliseconds to different time units
    // 1000 ms = 1 second
    const seconds = Math.floor((timeRemaining / 1000) % 60);
    
    // 1000 ms * 60 = 1 minute
    const minutes = Math.floor((timeRemaining / 1000 / 60) % 60);
    
    // 1000 ms * 60 * 60 = 1 hour
    const hours = Math.floor((timeRemaining / 1000 / 60 / 60) % 24);
    
    // 1000 ms * 60 * 60 * 24 = 1 day
    const days = Math.floor(timeRemaining / 1000 / 60 / 60 / 24);

    // Update the HTML elements with calculated values
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

    // Check if countdown has reached zero (New Year has arrived!)
    if (timeRemaining < 0) {
        // Stop the countdown
        clearInterval(countdownInterval);
        
        // Reset all counters to 00
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        
        // Show the celebration message
        document.getElementById('message').style.opacity = '1';
        
        // Trigger confetti animation
        createConfetti();
    }
}

// ===== CONFETTI ANIMATION =====
// Creates falling confetti pieces for celebration effect
function createConfetti() {
    const container = document.getElementById('confetti-container');
    
    // Create 50 confetti pieces
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Random colors for confetti pieces
        const colors = ['#667eea', '#764ba2', '#ff6b6b', '#4ecdc4', '#ffe66d', '#a8e6cf'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.backgroundColor = randomColor;
        
        // Random horizontal position across the screen width
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        
        // Random delay before animation starts (staggered effect)
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        
        // Add confetti to the page
        container.appendChild(confetti);
        
        // Remove confetti element after animation finishes (cleanup)
        setTimeout(() => {
            confetti.remove();
        }, 3500);
    }
}

// ===== SHARE FUNCTIONALITY =====
// Share countdown link via WhatsApp
function shareWhatsApp() {
    const text = "🎉 Join me for the New Year Countdown to 2026! Let's celebrate together!";
    const url = `https://wa.me/?text=${encodeURIComponent(text + ' ' + window.location.href)}`;
    window.open(url, '_blank');
}

// Share countdown link via Facebook
function shareFacebook() {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    window.open(url, '_blank', 'width=600,height=400');
}

// Share countdown link via Twitter
function shareTwitter() {
    const text = "🎉 Countdown to 2026! Join me in welcoming the new year with excitement!";
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`;
    window.open(url, '_blank');
}

// Copy the countdown link to clipboard
function copyLink() {
    // Get the current page URL
    const url = window.location.href;
    
    // Copy to clipboard using the modern Clipboard API
    navigator.clipboard.writeText(url).then(() => {
        // Show confirmation message
        alert('Link copied to clipboard! Share it with your friends and family. 🎉');
    }).catch(() => {
        // Fallback for older browsers
        alert('Link: ' + url);
    });
}

// ===== INITIALIZE ON PAGE LOAD =====
// Run updateCountdown immediately when page loads
updateCountdown();

// Set up interval to update countdown every 1000 milliseconds (1 second)
const countdownInterval = setInterval(updateCountdown, 1000);

// Optional: Add a small animation effect when confetti is created
document.addEventListener('DOMContentLoaded', () => {
    // Check if it's New Year's Eve or very close to midnight
    const now = new Date();
    const targetDate = new Date('2026-01-01T00:00:00');
    const timeUntilNewYear = targetDate - now;
    
    // If less than 30 seconds until New Year, show confetti immediately
    if (timeUntilNewYear < 30000) {
        createConfetti();
    }
});
