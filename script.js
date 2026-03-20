// Typewriter effect
const typewriterElement = document.getElementById('typewriter');
const text = "Full-Stack Developer & Data Analytics Enthusiast";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        typewriterElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    }
}

// Status cycling
const statuses = [
    "Building innovative solutions",
    "Exploring cutting-edge technologies", 
    "Available for collaborations",
    "Crafting digital experiences"
];
let statusIndex = 0;
const statusElement = document.querySelector('.status');

function changeStatus() {
    statusElement.innerHTML = '<span class="status-dot"></span>' + statuses[statusIndex];
    statusIndex = (statusIndex + 1) % statuses.length;
}

// Start typewriter when page loads
window.addEventListener('load', () => {
    typewriterElement.innerHTML = '';
    typeWriter();
    // Start status cycling after typewriter finishes
    setTimeout(() => {
        setInterval(changeStatus, 4000);
    }, text.length * 100 + 1000);
});

// Scroll reveal animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});