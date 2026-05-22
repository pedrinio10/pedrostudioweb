const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

        } else {

            entry.target.classList.remove('visible');

        }

    });

}, {
    threshold: 0.16
});

revealElements.forEach((el) => revealObserver.observe(el));

const parallaxElements = document.querySelectorAll('.parallax');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;

    parallaxElements.forEach((el) => {
        const speed = Number(el.dataset.speed || 0);
        el.style.translate = `0 ${scrolled * speed}px`;
    });
}, {passive: true});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
});
window.addEventListener('load', () => {

    const loader = document.getElementById('loader');

    setTimeout(() => {
        loader.classList.add('hidden');
    }, 900);

});
const progress = document.querySelector('.scroll-progress');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    progress.style.width = `${(scrolled / maxScroll) * 100}%`;
});
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');

window.addEventListener('mousemove', (event) => {

    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;

    cursorDot.style.left = `${event.clientX}px`;
    cursorDot.style.top = `${event.clientY}px`;

});

document.querySelectorAll('a, button, .service-card, .project-card').forEach((item) => {

    item.addEventListener('mouseenter', () => {
        cursor.classList.add('active');
    });

    item.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
    });

});
const spotlight = document.querySelector('.spotlight');

window.addEventListener('mousemove', (event) => {
    spotlight.style.setProperty('--x', `${event.clientX}px`);
    spotlight.style.setProperty('--y', `${event.clientY}px`);
});
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {

    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

});
const revealTexts = document.querySelectorAll('.reveal-text');

const textObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }

    });

}, {
    threshold: 0.3
});

revealTexts.forEach((text) => {
    textObserver.observe(text);
});
document.querySelectorAll('.project-card').forEach((project) => {
    project.addEventListener('mouseenter', () => {
        cursor.classList.add('project-hover');
    });

    project.addEventListener('mouseleave', () => {
        cursor.classList.remove('project-hover');
    });
});
const cursorTrail = document.querySelector('.cursor-trail');

window.addEventListener('mousemove', (event) => {

    cursorTrail.style.left = `${event.clientX}px`;
    cursorTrail.style.top = `${event.clientY}px`;

});
const hero = document.querySelector('.hero');
const heroMouseGlow = document.querySelector('.hero-mouse-glow');

hero.addEventListener('mousemove', (event) => {
    const rect = hero.getBoundingClientRect();

    heroMouseGlow.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    heroMouseGlow.style.setProperty('--my', `${event.clientY - rect.top}px`);
});
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix || "";
        let current = 0;

        const updateCounter = () => {
            current += Math.ceil(target / 45);

            if (current >= target) {
                counter.textContent = `${target}${suffix}`;
                return;
            }

            counter.textContent = `${current}${suffix}`;
            requestAnimationFrame(updateCounter);
        };

        updateCounter();
        counterObserver.unobserve(counter);
    });
}, {
    threshold: 0.7
});

counters.forEach((counter) => {
    counterObserver.observe(counter);
});
const magneticButtons = document.querySelectorAll(
    '.btn-primary, .btn-secondary, .nav-cta'
);

magneticButtons.forEach((button) => {

    button.addEventListener('mousemove', (event) => {

        const rect = button.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const moveX = (x - rect.width / 2) * 0.18;
        const moveY = (y - rect.height / 2) * 0.18;

        button.style.transform =
            `translate(${moveX}px, ${moveY}px)`;

    });

    button.addEventListener('mouseleave', () => {

        button.style.transform =
            'translate(0px, 0px)';

    });

});
let scrollTimer;

window.addEventListener('scroll', () => {

    document.body.classList.add('scrolling');

    clearTimeout(scrollTimer);

    scrollTimer = setTimeout(() => {
        document.body.classList.remove('scrolling');
    }, 120);

}, { passive: true });
const tiltCards = document.querySelectorAll('.service-card, .project-card, .stat-card, .step');

tiltCards.forEach((card) => {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isHovering = false;

    const strength = card.classList.contains('project-card') ? 7 : 6;

    function animateTilt() {
        currentX += (targetX - currentX) * 0.12;
        currentY += (targetY - currentY) * 0.12;

        card.style.transform =
            `perspective(1200px) rotateX(${currentX}deg) rotateY(${currentY}deg) translateY(${isHovering ? -8 : 0}px)`;

        if (
            Math.abs(targetX - currentX) > 0.01 ||
            Math.abs(targetY - currentY) > 0.01 ||
            isHovering
        ) {
            requestAnimationFrame(animateTilt);
        }
    }

    card.addEventListener('mouseenter', () => {
        isHovering = true;
        requestAnimationFrame(animateTilt);
    });

    card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        targetX = ((y - rect.height / 2) / rect.height) * -strength;
        targetY = ((x - rect.width / 2) / rect.width) * strength;
    });

    card.addEventListener('mouseleave', () => {
        isHovering = false;
        targetX = 0;
        targetY = 0;

        requestAnimationFrame(animateTilt);
    });
});
const glowCards = document.querySelectorAll('.service-card, .project-card, .stat-card, .step');

glowCards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();

        card.style.setProperty('--card-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--card-y', `${event.clientY - rect.top}px`);
    });
});
const clickGlow = document.querySelector('.click-glow');

window.addEventListener('click', (event) => {

    clickGlow.style.left = `${event.clientX}px`;
    clickGlow.style.top = `${event.clientY}px`;

    clickGlow.classList.remove('active');

    void clickGlow.offsetWidth;

    clickGlow.classList.add('active');

});
