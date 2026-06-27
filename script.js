// 1. Password Verification Engine
const correctPassword = "love";
const lockScreen = document.getElementById('lockScreen');
const mainWebsite = document.getElementById('mainWebsite');
const passwordInput = document.getElementById('passwordInput');
const loginBtn = document.getElementById('loginBtn');
const errorMessage = document.getElementById('errorMessage');

function verifyPassword() {
    if (passwordInput.value === correctPassword) {
        lockScreen.classList.add('hidden');
        mainWebsite.classList.remove('hidden');
        setTimeout(() => {
            mainWebsite.classList.add('visible');
            initCanvasParticles(); // Run particles on unlock
        }, 300);
    } else {
        errorMessage.textContent = "Wrong password ❤️";
        passwordInput.value = "";
        passwordInput.focus();
        // Reset animation trigger
        errorMessage.style.animation = 'none';
        errorMessage.offsetHeight; // trigger reflow
        errorMessage.style.animation = null;
    }
}

loginBtn.addEventListener('click', verifyPassword);
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') verifyPassword();
});

// 3. Audio Controller Architecture
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play().then(() => {
            musicToggle.classList.add('playing');
            musicToggle.querySelector('.icon').textContent = '⏸️';
        }).catch(err => console.log("Audio play blocked: ", err));
    } else {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.querySelector('.icon').textContent = '🎵';
    }
});

// 4. Precision Love Counter Engine
const anniversaryDate = new Date("December 7, 2025 00:00:00").getTime();

function updateLoveCounter() {
    const now = new Date().getTime();
    const difference = now - anniversaryDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}
setInterval(updateLoveCounter, 1000);
updateLoveCounter();

// 5. Interactive Fullscreen Lightbox Engine
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.querySelector('.lightbox-close');

document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
    });
});

lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg && e.target !== lightboxClose) {
        lightbox.classList.remove('active');
    }
});

// 6. Interactive Envelope & Typewriter Animation Engine
const envelope = document.getElementById('envelope');
const letterText = `Dear Gogo,\n\nFrom the moment you entered my life, everything became brighter.\n\nYou are my peace, my happiness, and the most beautiful chapter of my story.\n\nEvery picture here reminds me how lucky I am to have you.\n\nNo matter where life takes us, I will always choose you.\n\nI found love... and I found it in you.\n\nForever yours,\n\nAbdalrahman ❤️`;

let typewriterTriggered = false;

envelope.addEventListener('click', () => {
    if (!envelope.classList.contains('open')) {
        envelope.classList.add('open');
        if (!typewriterTriggered) {
            typewriterTriggered = true;
            setTimeout(startTypewriter, 1000);
        }
    } else {
        envelope.classList.remove('open');
    }
});

function startTypewriter() {
    const container = document.getElementById('typewriterText');
    container.textContent = "";
    let index = 0;
    
    function type() {
        if (index < letterText.length) {
            if (letterText.substring(index, index + 2) === '\n') {
                container.appendChild(document.createElement('br'));
                index += 2;
            } else {
                container.append(letterText.charAt(index));
                index++;
            }
            setTimeout(type, 35);
        }
    }
    type();
}

// 7. Intersection Observer for Scroll Animation
const scrollElements = document.querySelectorAll('.animate-on-scroll');
const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend);
};
const displayScrollElement = (element) => element.classList.add('appear');
const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 1.15)) displayScrollElement(el);
    });
};
window.addEventListener('scroll', handleScrollAnimation);
window.addEventListener('load', handleScrollAnimation);

// 8. Luxury Particle Background Engine
let canvas, ctx, particles = [];

function initCanvasParticles() {
    canvas = document.getElementById('particleCanvas');
    ctx = canvas.getContext('2d');
    resizeCanvas();
    
    window.addEventListener('resize', resizeCanvas);
    
    particles = [];
    // Spawn gold dots & hearts
    for (let i = 0; i < 65; i++) {
        particles.push(createParticle(false));
    }
    animateParticles();
}

function resizeCanvas() {
    if(canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
}

function createParticle(isHeart = false) {
    return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight + window.innerHeight, // start from bottom half/offscreen
        size: Math.random() * 3.5 + 1,
        speedY: -(Math.random() * 0.8 + 0.3),
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2,
        isHeart: Math.random() > 0.85 || isHeart,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulseDegree: Math.random() * Math.PI
    };
}

function drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size / 4);
    ctx.quadraticCurveTo(x, y, x + size / 2, y);
    ctx.quadraticCurveTo(x + size, y, x + size, y + size / 3);
    ctx.quadraticCurveTo(x + size, y + size * 2 / 3, x + size / 2, y + size);
    ctx.quadraticCurveTo(x, y + size * 2 / 3, x, y + size / 3);
    ctx.quadraticCurveTo(x, y, x - size / 2, y);
    ctx.quadraticCurveTo(x, y, x, y + size / 4);
    ctx.closePath();
    ctx.fill();
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((p, idx) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.pulseDegree += p.pulseSpeed;
        
        let currentOpacity = p.opacity + Math.sin(p.pulseDegree) * 0.15;
        if(currentOpacity < 0) currentOpacity = 0.1;
        
        if (p.isHeart) {
            ctx.fillStyle = `rgba(212, 175, 55, ${currentOpacity})`; // Subtle gold hearts
            drawHeart(ctx, p.x, p.y, p.size * 2);
        } else {
            ctx.fillStyle = `rgba(212, 175, 55, ${currentOpacity})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Reset when flowing past top screen edge
        if (p.y < -20) {
            particles[idx] = createParticle();
            particles[idx].y = window.innerHeight + 10;
        }
    });
    
    requestAnimationFrame(animateParticles);
}
