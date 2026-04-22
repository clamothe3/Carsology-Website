const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
    });
});

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.style.borderBottomColor = 'rgba(255,255,255,0.12)';
    } else {
        navbar.style.borderBottomColor = 'rgba(255,255,255,0.07)';
    }
});

// ── SMOOTH PAGE TRANSITIONS ───────────────────────────────
const overlay = document.createElement('div');
overlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: #0f0f0f;
    z-index: 99999;
    opacity: 1;
    transition: opacity 0.4s ease;
    pointer-events: none;
`;
document.body.appendChild(overlay);

window.addEventListener('load', () => {
    setTimeout(() => { overlay.style.opacity = '0'; }, 50);
});

document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('sms')) return;
    e.preventDefault();
    overlay.style.opacity = '1';
    setTimeout(() => { window.location.href = href; }, 400);
});

// ── SCROLL PROGRESS BAR ───────────────────────────────────
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    width: 0%;
    background: #e04a1f;
    z-index: 9999;
    transition: width 0.1s linear;
    border-radius: 0 2px 2px 0;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = progress + '%';
});

// ── NAV ACTIVE STATE ──────────────────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.style.color = '#e04a1f';
        link.style.fontWeight = '700';
    }
});

// ── FLOATING BOOK NOW BUTTON ──────────────────────────────
const floatBtn = document.createElement('a');
floatBtn.href = 'https://app.squareup.com/appointments/book/lhrrzlrigexgxj/LEZAG9KZXHFH5/start';
floatBtn.target = '_blank';
floatBtn.textContent = 'Book Now';
floatBtn.style.cssText = `
    position: fixed;
    bottom: 32px;
    right: 32px;
    background: #e04a1f;
    color: #fff;
    padding: 14px 24px;
    border-radius: 50px;
    font-family: 'Barlow', sans-serif;
    font-size: 0.82rem;
    font-weight: 800;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    text-decoration: none;
    z-index: 999;
    box-shadow: 0 8px 32px rgba(224,74,31,0.4);
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.3s ease, transform 0.3s ease, background 0.2s ease;
    pointer-events: none;
`;
document.body.appendChild(floatBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        floatBtn.style.opacity = '1';
        floatBtn.style.transform = 'translateY(0)';
        floatBtn.style.pointerEvents = 'auto';
    } else {
        floatBtn.style.opacity = '0';
        floatBtn.style.transform = 'translateY(20px)';
        floatBtn.style.pointerEvents = 'none';
    }
});

floatBtn.addEventListener('mouseenter', () => { floatBtn.style.background = '#b83a14'; });
floatBtn.addEventListener('mouseleave', () => { floatBtn.style.background = '#e04a1f'; });



// ── TYPING ANIMATION ──────────────────────────────────────
const eyebrow = document.querySelector('.hero-eyebrow');
if (eyebrow) {
    const text = eyebrow.textContent;
    eyebrow.textContent = '';
    eyebrow.style.opacity = '1';
    let i = 0;
    const type = () => {
        if (i < text.length) {
            eyebrow.textContent += text[i];
            i++;
            setTimeout(type, 40);
        }
    };
    setTimeout(type, 300);
}

// ── HERO TEXT SPLIT ANIMATION ─────────────────────────────
const heroH1 = document.querySelector('.hero-left h1, .tt-hero-content h1, .vw-hero-content h1, .wt-hero h1');
if (heroH1) {
    const words = heroH1.innerText.split(/(\s+|\n)/);
    heroH1.innerHTML = words.map(word => {
        if (word.trim() === '') return word === '\n' ? '<br>' : ' ';
        return `<span class="hero-word" style="display:inline-block;overflow:hidden;"><span style="display:inline-block;transform:translateY(100%);opacity:0;transition:transform 0.6s cubic-bezier(0.16,1,0.3,1),opacity 0.6s ease;">${word}</span></span>`;
    }).join('');

    setTimeout(() => {
        heroH1.querySelectorAll('.hero-word span').forEach((span, i) => {
            setTimeout(() => {
                span.style.transform = 'translateY(0)';
                span.style.opacity = '1';
            }, i * 80);
        });
    }, 500);
}

// ── REVIEW CAROUSEL ───────────────────────────────────────
const track = document.querySelector('.review-track');
const dotsContainer = document.getElementById('review-dots');

if (track && dotsContainer) {
    const cards = Array.from(track.children);
    let current = 0;

    const dots = cards.map((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'review-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
        return dot;
    });

    function goTo(index) {
        current = index;
        track.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    setInterval(() => goTo((current + 1) % cards.length), 4000);
}

// ── SCROLL REVEAL ─────────────────────────────────────────
const revealConfig = [
    { selector: '.hero-eyebrow, .hero-sub, .hero-btns, .why-label', from: 'bottom', delay: 0 },
    { selector: '.why-card', from: 'bottom', stagger: true },
    { selector: '.section-heading, .eyebrow, .film-types h2, .packages h2, .wrap-services h2, .finish-options h2, .wrap-choice h2, .why-tesla-text h2, .why-wrap-text h2', from: 'bottom', delay: 0 },
    { selector: '.service-card', from: 'bottom', stagger: true },
    { selector: '.gallery-item', from: 'bottom', stagger: true },
    { selector: '.review-card', from: 'bottom', stagger: true },
    { selector: '.film-card', from: 'bottom', stagger: true },
    { selector: '.film-option-card', from: 'bottom', stagger: true },
    { selector: '.package-card', from: 'bottom', stagger: true },
    { selector: '.coverage-card', from: 'right', stagger: true },
    { selector: '.model-card', from: 'bottom', stagger: true },
    { selector: '.windshield-bullet, .why-bullet, .windshield-text p', from: 'right', stagger: true },
    { selector: '.faq-item', from: 'bottom', stagger: true },
    { selector: '.why-item, .why-wrap-item', from: 'left', stagger: true },
    { selector: '.wrap-service-card', from: 'bottom', stagger: true },
    { selector: '.finish-card', from: 'bottom', stagger: true },
    { selector: '.wrap-choice-card', from: 'right', stagger: true },
    { selector: '.why-tesla-img, .why-wrap-img, .about-img, .windshield-img, .why-carsology-img', from: 'left', delay: 0 },
    { selector: '.quote-inner, .tesla-quote .inner, .wrap-quote .inner', from: 'bottom', delay: 0 },
    { selector: '.footer-col', from: 'bottom', stagger: true },
];

function getTransform(from) {
    if (from === 'bottom') return 'translateY(32px)';
    if (from === 'left') return 'translateX(-32px)';
    if (from === 'right') return 'translateX(32px)';
    return 'translateY(32px)';
}

const observed = new Set();

revealConfig.forEach(({ selector, from, stagger, delay }) => {
    document.querySelectorAll(selector).forEach((el, i) => {
        if (observed.has(el)) return;
        observed.add(el);

        const baseDelay = stagger ? i * 80 : (delay || 0);
        el.style.opacity = '0';
        el.style.transform = getTransform(from);
        el.style.transition = `opacity 0.65s ease ${baseDelay}ms, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${baseDelay}ms`;

        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translate(0)';
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        obs.observe(el);
    });
});

// ── COUNTER ANIMATION ─────────────────────────────────────
const ratingText = document.querySelector('.rating-text');
if (ratingText) {
    const target = 80;
    let counted = false;

    const countObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                counted = true;
                let count = 0;
                const interval = setInterval(() => {
                    count++;
                    ratingText.textContent = `5.0 Rating • ${count}+ Google Reviews`;
                    if (count >= target) clearInterval(interval);
                }, 20);
            }
        });
    }, { threshold: 0.5 });

    countObs.observe(ratingText);
}

// ── MAGNETIC BUTTONS ──────────────────────────────────────
document.querySelectorAll('.btn-primary, .btn-outline, .btn-hero-white, .btn-hero-ghost, .btn-form-primary, .btn-tesla-primary, .btn-wrap-primary').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        btn.style.transition = 'transform 0.1s ease';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
        btn.style.transition = 'transform 0.4s cubic-bezier(0.16,1,0.3,1)';
    });
});

// ── IMAGE SHINE EFFECT ────────────────────────────────────
document.querySelectorAll('.service-card, .gallery-item, .film-card, .finish-card').forEach(card => {
    const shine = document.createElement('div');
    shine.style.cssText = `
        position: absolute;
        top: 0; left: -100%;
        width: 60%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
        transform: skewX(-20deg);
        transition: left 0.5s ease;
        pointer-events: none;
    `;
    card.style.position = 'relative';
    card.style.overflow = 'hidden';
    card.appendChild(shine);

    card.addEventListener('mouseenter', () => { shine.style.left = '150%'; });
    card.addEventListener('mouseleave', () => {
        shine.style.left = '-100%';
        shine.style.transition = 'none';
        setTimeout(() => shine.style.transition = 'left 0.5s ease', 10);
    });
});

// ── EXIT INTENT POPUP ─────────────────────────────────────
let exitShown = false;

const exitPopup = document.createElement('div');
exitPopup.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.75);
    z-index: 99998;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease;
    backdrop-filter: blur(6px);
`;

exitPopup.innerHTML = `
    <div style="
        background: #1a1a1a;
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 20px;
        padding: 48px 52px;
        max-width: 500px;
        width: 90%;
        position: relative;
        transform: translateY(20px);
        transition: transform 0.3s ease;
        text-align: center;
    ">
        <button id="exit-close" style="
            position: absolute;
            top: 16px; right: 20px;
            background: none;
            border: none;
            color: rgba(255,255,255,0.4);
            font-size: 1.4rem;
            cursor: pointer;
            line-height: 1;
        ">&times;</button>
        <p style="font-size:0.72rem;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#e04a1f;margin-bottom:12px;font-family:'Barlow',sans-serif;">Wait — Before You Go</p>
        <h2 style="font-family:'Barlow',sans-serif;font-weight:900;font-size:2rem;text-transform:uppercase;color:#fff;line-height:1;margin-bottom:16px;">Get a Free Quote<br>Before You Leave</h2>
        <p style="font-size:0.92rem;color:rgba(255,255,255,0.6);line-height:1.65;margin-bottom:32px;font-family:'Barlow',sans-serif;">Tell us your vehicle and what service you're interested in. We'll get back to you fast with pricing and availability.</p>
        <div style="display:flex;flex-direction:column;gap:12px;">
            <a href="contact.html" id="exit-cta" style="
                background: #e04a1f;
                color: #fff;
                padding: 16px 28px;
                border-radius: 8px;
                font-family: 'Barlow', sans-serif;
                font-size: 0.85rem;
                font-weight: 800;
                letter-spacing: 1.5px;
                text-transform: uppercase;
                text-decoration: none;
                display: block;
                transition: background 0.2s ease;
            ">Get My Free Quote</a>
            <a href="https://app.squareup.com/appointments/book/lhrrzlrigexgxj/LEZAG9KZXHFH5/start" target="_blank" style="
                background: transparent;
                color: #fff;
                padding: 16px 28px;
                border-radius: 8px;
                font-family: 'Barlow', sans-serif;
                font-size: 0.85rem;
                font-weight: 800;
                letter-spacing: 1.5px;
                text-transform: uppercase;
                text-decoration: none;
                display: block;
                border: 1.5px solid rgba(255,255,255,0.2);
                transition: border-color 0.2s ease;
            ">Book an Appointment</a>
            <button id="exit-dismiss" style="
                background: none;
                border: none;
                color: rgba(255,255,255,0.3);
                font-family: 'Barlow', sans-serif;
                font-size: 0.8rem;
                cursor: pointer;
                margin-top: 4px;
            ">No thanks, I'll pass</button>
        </div>
    </div>
`;

document.body.appendChild(exitPopup);

function showExitPopup() {
    if (exitShown) return;
    exitShown = true;
    exitPopup.style.opacity = '1';
    exitPopup.style.pointerEvents = 'auto';
    exitPopup.querySelector('div').style.transform = 'translateY(0)';
}

function hideExitPopup() {
    exitPopup.style.opacity = '0';
    exitPopup.style.pointerEvents = 'none';
    exitPopup.querySelector('div').style.transform = 'translateY(20px)';
}

document.addEventListener('mouseleave', (e) => {
    if (e.clientY < 10) showExitPopup();
});

document.getElementById('exit-close').addEventListener('click', hideExitPopup);
document.getElementById('exit-dismiss').addEventListener('click', hideExitPopup);
document.getElementById('exit-cta').addEventListener('click', hideExitPopup);

exitPopup.addEventListener('click', (e) => {
    if (e.target === exitPopup) hideExitPopup();
});