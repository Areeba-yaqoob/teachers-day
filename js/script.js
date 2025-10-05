// Section Navigation
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(sec => sec.classList.remove('active'));

    // Show selected section
    document.getElementById(sectionId).classList.add('active');

    // Update active button
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active'); // Assuming button click

    // Trigger animations on show
    if (sectionId === 'message') {
        startTyping();
    } else if (sectionId === 'ending') {
        triggerConfetti(); // Optional: Confetti is CSS-based, but we can add JS particles if needed
    }
}

// Typing Effect for Message Section
function startTyping() {
    const text = "You are not just a Teacher; you are the spark that ignited my love for coding and web development. Your patience, wisdom, and kindness have shaped me into who I am today. I have no words to express my gratitude , You were the only motivator , supporter , when i was nothing and had no support—Jzakallah for being the best mentor! 😊🙏 From the bottom of my heart, Happy Teacher's Day! 🎉";
    const typingElement = document.getElementById('typingText');
    typingElement.textContent = ''; // Clear
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            typingElement.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50); // Typing speed (tech-like)
        }
    }

    typeWriter();
}

// Background Music Toggle
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');

musicToggle.addEventListener('click', () => {
    if (bgMusic.src && bgMusic.src !== '') { // Check if music file exists
        if (bgMusic.paused) {
            bgMusic.play();
            musicToggle.textContent = '🔇 Pause Music';
        } else {
            bgMusic.pause();
            musicToggle.textContent = '🎵 Play Music';
        }
    } else {
        alert('Add a music file to assets/music.mp3 for background music! 🎼');
        musicToggle.style.display = 'none';
    }
});

// Confetti Trigger (Enhances CSS animation with JS particles for fun)
function triggerConfetti() {
    // Simple JS confetti: Create floating emojis
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.textContent = '🎉';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 5000); // Remove after animation
        }, i * 300);
    }   
}