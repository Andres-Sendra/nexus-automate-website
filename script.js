/* ================================================
   NEXUS AUTOMATE — Animation Engine v3
   Safe Pattern: gsap.fromTo() everywhere
   Elements NEVER stuck invisible — guaranteed
   ================================================ */
gsap.registerPlugin(ScrollTrigger);

// ========== LENIS SMOOTH SCROLL ==========
const lenis = new Lenis({
    duration: 1.2,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -80, duration: 1.5 }); }
    });
});

// ========== GLOBAL SAFETY NET ==========
// After 4 seconds, force ANY element still invisible back to full opacity
// This is the ultimate fallback if ANY animation gets stuck
setTimeout(() => {
    const selectors = [
        '.arch-chip', '.arch-cap-card', '.arch-hero-card', '.arch-hero-metric',
        '.arch-infra-item', '.comp-item', '.comp-col', '.comp-row-label',
        '.pricing-card', '.process-card', '.work-card', '.service-card',
        '.deliverable-item', '.pain-card', '.testimonial-card',
        '.feature-card', '.trust-logo-item', '.metric-item', '.faq-item',
        '.pricing-list li', '.footer-col', '.footer-brand'
    ];
    document.querySelectorAll(selectors.join(',')).forEach(el => {
        const computed = window.getComputedStyle(el);
        if (parseFloat(computed.opacity) < 0.05) {
            gsap.set(el, { clearProps: 'all' });
        }
    });
}, 4000);

// ========== CUSTOM CURSOR ==========
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
if (window.matchMedia('(hover:hover)').matches && dot && ring) {
    let mx = 0, my = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    gsap.ticker.add(() => {
        gsap.set(dot, { x: mx, y: my });
        gsap.to(ring, { x: mx, y: my, duration: 0.35, ease: 'power2.out' });
    });
    const hoverEls = 'a,button,.service-card,.work-card,.pricing-card,.testimonial-card,.feature-card,.process-card,.pain-card,.deliverable-item,input,select,textarea';
    document.querySelectorAll(hoverEls).forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(dot, { scale: 3, duration: 0.3 });
            gsap.to(ring, { width: 60, height: 60, borderColor: 'rgba(0,128,255,1)', duration: 0.3 });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(dot, { scale: 1, duration: 0.3 });
            gsap.to(ring, { width: 40, height: 40, borderColor: 'rgba(0,128,255,0.5)', duration: 0.3 });
        });
    });
}

// ========== NAVBAR ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    if (mobileMenu.classList.contains('open')) {
        lenis.stop();
        gsap.fromTo(mobileMenu.querySelectorAll('a'),
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.06, duration: 0.5, ease: 'power3.out' }
        );
    } else { lenis.start(); }
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    lenis.start();
}));

// Active nav link highlight
const pageSections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    pageSections.forEach(sec => {
        const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
        if (link) {
            link.style.color = (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) ? '#fff' : '';
        }
    });
}, { passive: true });

// ========== HERO ENTRANCE ==========
const heroTl = gsap.timeline({ delay: 0.2 });
heroTl
    .fromTo('.navbar',
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
    .fromTo('.hero-tag-row',
        { y: 20, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.3')
    .fromTo('.hero-glow-1',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 0.35, duration: 1.5, ease: 'power2.out' }, 0)
    .fromTo('.hero-glow-2',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 0.15, duration: 1.5, ease: 'power2.out' }, 0.3);
document.querySelectorAll('.word').forEach((word, i) => {
    heroTl.fromTo(word,
        { y: '110%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 0.7, ease: 'power3.out',
          onComplete: function() { gsap.set(word, { clearProps: 'transform' }); }
        },
        0.5 + i * 0.05
    );
});

heroTl
    .fromTo('.hero-body',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.2')
    .fromTo('.hero-buttons .btn-primary',
        { y: 20, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.3')
    .fromTo('.hero-buttons .btn-outline',
        { y: 20, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.4')
    .fromTo('.sep-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: 'power2.out' }, '-=0.4');

// ========== HERO PARALLAX ==========
gsap.to('.hero-glow-1', {
    y: 350, x: -100, rotation: 20,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
});
gsap.to('.hero-glow-2', {
    y: 250, x: 80, rotation: -15,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
});
gsap.to('.hero-grid', {
    y: 180, opacity: 0, scale: 1.1,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: '60% top', scrub: 1 }
});
gsap.to('.hero-content', {
    y: -120, opacity: 0, scale: 0.96,
    scrollTrigger: { trigger: '.hero', start: '20% top', end: '80% top', scrub: 1 }
});

// ========== FLOATING HERO PARTICLES ==========
(function() {
    const bg = document.querySelector('.hero-bg-layer');
    if (!bg) return;
    for (let i = 0; i < 35; i++) {
        const p = document.createElement('div');
        const size = Math.random() * 3 + 1;
        p.style.cssText = `position:absolute;width:${size}px;height:${size}px;background:rgba(${Math.random() > 0.5 ? '0,128,255' : '79,26,214'},${Math.random() * 0.4 + 0.05});border-radius:50%;top:${Math.random() * 100}%;left:${Math.random() * 100}%;pointer-events:none;`;
        bg.appendChild(p);
        gsap.to(p, {
            y: `random(-140,140)`, x: `random(-70,70)`, opacity: `random(0,0.6)`,
            duration: `random(6,14)`, repeat: -1, yoyo: true, ease: 'sine.inOut',
            delay: Math.random() * 5
        });
    }
})();

// ========== SECTION HEADERS — SAFE fromTo ==========
document.querySelectorAll('.section-header').forEach(h => {
    ScrollTrigger.create({
        trigger: h, start: 'top 82%', once: true,
        onEnter: () => {
            const tag = h.querySelector('.highlight-tag');
            const title = h.querySelector('.section-heading');
            const sub = h.querySelector('.section-sub');
            if (tag) gsap.fromTo(tag,
                { y: 20, opacity: 0, scale: 0.85 },
                { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' });
            if (title) gsap.fromTo(title,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.15 });
            if (sub) gsap.fromTo(sub,
                { y: 25, opacity: 0, filter: 'blur(5px)' },
                { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out', delay: 0.3 });
        }
    });
});

// ========== TRUST BAR — SAFE fromTo ==========
ScrollTrigger.create({
    trigger: '.trust-bar', start: 'top 92%', once: true,
    onEnter: () => {
        gsap.fromTo('.trust-label',
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
        gsap.fromTo('.trust-logo-item',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 0.45, stagger: 0.06, duration: 0.5, ease: 'power3.out', delay: 0.15 });
    }
});

// ========== METRICS BAR COUNTER ==========
ScrollTrigger.create({
    trigger: '.metrics-bar', start: 'top 90%', once: true,
    onEnter: () => {
        gsap.fromTo('.metrics-bar',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
        gsap.fromTo('.metric-item',
            { y: 15, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power3.out', delay: 0.15 });

        // Count-up animation
        document.querySelectorAll('.metric-value').forEach(el => {
            const target = parseFloat(el.dataset.target);
            const decimals = parseInt(el.dataset.decimals || '0');
            const obj = { val: 0 };
            gsap.to(obj, {
                val: target, duration: 2.2, ease: 'power2.out', delay: 0.4,
                onUpdate() {
                    el.textContent = decimals > 0
                        ? obj.val.toFixed(decimals)
                        : Math.round(obj.val).toLocaleString();
                }
            });
        });
    }
});

// ========== ABOUT — SAFE fromTo ==========
ScrollTrigger.create({
    trigger: '.about-section', start: 'top 78%', once: true,
    onEnter: () => {
        gsap.fromTo('.dotted-tag', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' });
        gsap.fromTo('.about-left .section-heading', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 });
        gsap.fromTo('.about-left .blue-underline', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', duration: 0.6, ease: 'power3.out', delay: 0.4 });
        gsap.fromTo('.reveal-text-block p', { y: 25, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out', delay: 0.3 });
        gsap.fromTo('.about-left .btn-primary', { y: 20, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)', delay: 0.7 });
        gsap.fromTo('.orbit-visual', { scale: 0.7, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: 0, duration: 1.2, ease: 'power3.out', delay: 0.2 });
        gsap.fromTo('.orbit-node', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'back.out(2)', delay: 0.8 });
        gsap.fromTo('.orbit-center', { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(2)', delay: 0.6 });
    }
});
gsap.to('.orbit-visual', {
    y: -50, rotation: 8,
    scrollTrigger: { trigger: '.about-section', start: 'top bottom', end: 'bottom top', scrub: 2 }
});

// ========== PAIN POINTS — SAFE fromTo ==========
gsap.utils.toArray('.pain-card').forEach((card, i) => {
    ScrollTrigger.create({
        trigger: card, start: 'top 86%', once: true,
        onEnter: () => {
            gsap.fromTo(card,
                { y: 60, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out', delay: i * 0.12 });
            const icon = card.querySelector('.pain-icon');
            const h3 = card.querySelector('h3');
            const p = card.querySelector('p');
            const stat = card.querySelector('.pain-stat');
            if (icon) gsap.fromTo(icon, { scale: 0, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)', delay: 0.2 + i * 0.12 });
            if (h3) gsap.fromTo(h3, { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.35 + i * 0.12 });
            if (p) gsap.fromTo(p, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.45 + i * 0.12 });
            if (stat) gsap.fromTo(stat, { y: 10, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out', delay: 0.55 + i * 0.12 });
        }
    });
});

// ========== FEATURES — SAFE fromTo ==========
ScrollTrigger.create({
    trigger: '.features-section', start: 'top 78%', once: true,
    onEnter: () => {
        gsap.fromTo('.feature-main-card', { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' });
        gsap.fromTo('.api-line', { opacity: 0 }, { opacity: 0.4, stagger: 0.2, duration: 0.6, delay: 0.5 });
        gsap.fromTo('.feature-card', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out', delay: 0.3 });
    }
});

// ========== SERVICE CARDS — SAFE fromTo per card ==========
gsap.utils.toArray('.service-card').forEach((card, i) => {
    ScrollTrigger.create({
        trigger: card, start: 'top 88%', once: true,
        onEnter: () => {
            gsap.fromTo(card,
                { y: 80, opacity: 0, rotationX: 10, scale: 0.93 },
                { y: 0, opacity: 1, rotationX: 0, scale: 1, duration: 0.9, delay: i * 0.08, ease: 'power3.out' });
        }
    });
    // Mouse glow effect
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const glow = card.querySelector('.service-card-glow');
        if (glow) glow.style.background = `radial-gradient(280px circle at ${e.clientX - r.left}px ${e.clientY - r.top}px, rgba(0,128,255,0.12), transparent 60%)`;
    });
    card.addEventListener('mouseleave', () => {
        const glow = card.querySelector('.service-card-glow');
        if (glow) glow.style.background = 'none';
    });
});

// ========== LIVE DEMO TYPING ==========
(function() {
    const body = document.getElementById('terminalBody');
    if (!body) return;
    const seq = [
        { type: 'command', text: 'nexus analyze --customer-behavior --real-time' },
        { type: 'response', text: '> Connecting to 8 distributed AI agents...' },
        { type: 'success',  text: '> Agents online. Analyzing 12,847 active sessions.' },
        { type: 'response', text: '> Emotion tracking: 94.2% confidence score' },
        { type: 'response', text: '> Funnel analysis: 3 bottlenecks identified' },
        { type: 'highlight',text: '> Abandonment prediction: 847 at-risk customers flagged' },
        { type: 'success',  text: '> Interventions deployed in 87ms. 383% conversion lift.' },
        { type: 'blank',    text: '' },
        { type: 'command',  text: 'nexus query --rag "latest infrastructure status"' },
        { type: 'response', text: '> 13-technique RAG pipeline activated' },
        { type: 'response', text: '> Searching: PostgreSQL + Neo4j + Qdrant + Elasticsearch' },
        { type: 'response', text: '> HyDE + Multi-Query + GraphRAG + Semantic Cache' },
        { type: 'highlight',text: '> Retrieved 42 relevant documents (relevance: 0.94)' },
        { type: 'success',  text: '> Response generated in 210ms. Context: 128K tokens.' },
    ];
    let running = false;

    function runDemo() {
        if (running) return;
        running = true;
        body.innerHTML = '';
        let li = 0, ci = 0, curEl = null, cursorEl = null;

        function mkLine(item) {
            const line = document.createElement('div');
            if (item.type === 'blank') { line.style.height = '12px'; body.appendChild(line); return null; }
            if (item.type === 'command') {
                line.className = 'terminal-line';
                line.innerHTML = '<span class="terminal-prompt">$</span><span class="terminal-command"></span>';
                cursorEl = document.createElement('span');
                cursorEl.className = 'terminal-cursor';
                cursorEl.textContent = '|';
                line.appendChild(cursorEl);
            } else {
                const cls = { success: 'terminal-success', highlight: 'terminal-highlight', response: 'terminal-response' }[item.type] || 'terminal-response';
                line.className = cls;
            }
            body.appendChild(line);
            body.scrollTop = body.scrollHeight;
            return line;
        }

        function tick() {
            if (li >= seq.length) { setTimeout(() => { running = false; runDemo(); }, 4000); return; }
            const item = seq[li];
            if (item.type === 'blank') { mkLine(item); li++; ci = 0; setTimeout(tick, 200); return; }
            if (!curEl) curEl = mkLine(item);
            if (item.type === 'command') {
                const span = curEl.querySelector('.terminal-command');
                if (ci < item.text.length) { span.textContent += item.text[ci++]; body.scrollTop = body.scrollHeight; setTimeout(tick, 35 + Math.random() * 25); }
                else { if (cursorEl) cursorEl.remove(); cursorEl = null; li++; ci = 0; curEl = null; setTimeout(tick, 500); }
            } else {
                curEl.textContent = item.text;
                gsap.fromTo(curEl, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' });
                body.scrollTop = body.scrollHeight;
                li++; ci = 0; curEl = null; setTimeout(tick, 280 + Math.random() * 180);
            }
        }
        tick();
    }
    ScrollTrigger.create({ trigger: '.demo-section', start: 'top 75%', once: false, onEnter: runDemo });
})();

// ========== ARCHITECTURE — SAFE fromTo ==========
ScrollTrigger.create({
    trigger: '.architecture-section', start: 'top 78%', once: true,
    onEnter: () => {
        gsap.fromTo('.arch-glow', { scale: 0, opacity: 0 }, { scale: 1, opacity: 0.6, duration: 1.5, ease: 'power2.out' });
        gsap.fromTo('.arch-tier',
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.12, duration: 0.75, ease: 'power3.out', delay: 0.1 });
        gsap.fromTo('.arch-pipe',
            { scaleY: 0, opacity: 0 },
            { scaleY: 1, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power3.out', delay: 0.3 });
        // CRITICAL: chips use fromTo — end state opacity:1 is GUARANTEED
        gsap.fromTo('.arch-chip',
            { scale: 0.6, opacity: 0 },
            { scale: 1, opacity: 1, stagger: 0.025, duration: 0.4, ease: 'back.out(1.7)', delay: 0.5 });
    }
});
document.querySelectorAll('.arch-tier').forEach(tier => {
    tier.addEventListener('mouseenter', () => {
        gsap.to(tier.querySelectorAll('.arch-chip-dot'), { scale: 1.5, opacity: 1, duration: 0.3, stagger: 0.02, ease: 'power2.out' });
    });
    tier.addEventListener('mouseleave', () => {
        gsap.to(tier.querySelectorAll('.arch-chip-dot'), { scale: 1, opacity: 0.5, duration: 0.3, ease: 'power2.out' });
    });
});

// ========== WORK CARDS — SAFE fromTo per card ==========
gsap.utils.toArray('.work-card').forEach((card, i) => {
    ScrollTrigger.create({
        trigger: card, start: 'top 86%', once: true,
        onEnter: () => {
            gsap.fromTo(card,
                { y: 70, opacity: 0, scale: 0.91 },
                { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out', delay: i * 0.12 });
            const info = card.querySelector('.work-card-info');
            if (info) gsap.fromTo(info,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: i * 0.12 + 0.4 });
        }
    });
    const img = card.querySelector('.work-card-img');
    if (img) gsap.to(img, { y: -25, scale: 1.06, scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 2 } });
});

// ========== TICKER ==========
ScrollTrigger.create({
    trigger: '.ticker-section', start: 'top 90%', once: true,
    onEnter: () => gsap.fromTo('.ticker-section', { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
});

// ========== PRICING CARDS — SAFE fromTo per card ==========
gsap.utils.toArray('.pricing-card').forEach((card, i) => {
    const priceEl = card.querySelector('.price-value');
    const origText = priceEl ? priceEl.textContent.trim() : '';
    ScrollTrigger.create({
        trigger: card, start: 'top 86%', once: true,
        onEnter: () => {
            gsap.fromTo(card,
                { y: 80, opacity: 0, rotationY: i === 0 ? -8 : i === 2 ? 8 : 0, scale: 0.92 },
                { y: 0, opacity: 1, rotationY: 0, scale: 1, duration: 0.9, ease: 'power3.out', delay: i * 0.15 });

            // Count-up for numeric prices
            if (priceEl && /^\d/.test(origText)) {
                const num = parseInt(origText.replace(/,/g, ''));
                if (!isNaN(num) && num > 0) {
                    const obj = { val: 0 };
                    gsap.to(obj, {
                        val: num, duration: 1.8, ease: 'power2.out', delay: i * 0.15 + 0.6,
                        onUpdate() { priceEl.textContent = Math.round(obj.val).toLocaleString(); },
                        onComplete() { priceEl.textContent = origText; }
                    });
                }
            }

            // List items stagger in
            gsap.fromTo(card.querySelectorAll('.pricing-list li'),
                { x: -15, opacity: 0 },
                { x: 0, opacity: 1, stagger: 0.05, duration: 0.35, ease: 'power2.out', delay: i * 0.15 + 0.7 });
            // Guarantee badge
            const guarantee = card.querySelector('.pricing-guarantee');
            if (guarantee) gsap.fromTo(guarantee, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.7)', delay: i * 0.15 + 0.8 });
        }
    });
});
// Featured card glow pulse
const featuredCard = document.querySelector('.pricing-card-featured');
if (featuredCard) gsap.to(featuredCard, { boxShadow: '0 0 60px rgba(0,128,255,0.14)', duration: 2.5, yoyo: true, repeat: -1, ease: 'sine.inOut' });

// ========== PROCESS CARDS — SAFE fromTo ==========
gsap.utils.toArray('.process-card').forEach((card, i) => {
    ScrollTrigger.create({
        trigger: card, start: 'top 86%', once: true,
        onEnter: () => {
            gsap.fromTo(card,
                { y: 60, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out', delay: i * 0.15 });
            const num = card.querySelector('.process-num');
            const tl = card.querySelector('.process-timeline');
            const h3 = card.querySelector('h3');
            const p = card.querySelector('p');
            if (num) gsap.fromTo(num, { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(2)', delay: 0.2 + i * 0.15 });
            if (tl) gsap.fromTo(tl, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', delay: 0.35 + i * 0.15 });
            if (h3) gsap.fromTo(h3, { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.4 + i * 0.15 });
            if (p) gsap.fromTo(p, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.5 + i * 0.15 });
        }
    });
});

// ========== DELIVERABLES — SAFE fromTo per item ==========
gsap.utils.toArray('.deliverable-item').forEach((item, i) => {
    ScrollTrigger.create({
        trigger: item, start: 'top 88%', once: true,
        onEnter: () => {
            gsap.fromTo(item,
                { y: 50, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.7, delay: i * 0.08, ease: 'power3.out' });
        }
    });
});

// ========== CTA SECTION ==========
gsap.to('.cta-glow', {
    y: -100, scale: 1.4, rotation: 25,
    scrollTrigger: { trigger: '.cta-section', start: 'top bottom', end: 'bottom top', scrub: 1.5 }
});
ScrollTrigger.create({
    trigger: '.cta-section', start: 'top 75%', once: true,
    onEnter: () => {
        gsap.fromTo('.cta-heading', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
            onComplete: () => gsap.set('.cta-heading', { clearProps: 'transform' }) });
        gsap.fromTo('.cta-sub', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.2 });
        gsap.fromTo('.cta-content .btn-primary', { y: 20, opacity: 0, scale: 0.85 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', delay: 0.45 });
        gsap.fromTo('.cta-content .btn-outline', { y: 20, opacity: 0, scale: 0.85 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', delay: 0.55 });
        gsap.fromTo('.cta-trust-note', { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 0.8 });
    }
});

// ========== COMPARISON — SINGLE ANIMATION, SAFE fromTo ==========
// One animation handles all 4 columns — no duplicate triggers
ScrollTrigger.create({
    trigger: '.comparison-section', start: 'top 78%', once: true,
    onEnter: () => {
        // Columns slide in with stagger
        gsap.fromTo('.comp-col',
            { y: 50, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.7, ease: 'power3.out' });
        // Row labels fade in
        gsap.fromTo('.comp-row-label',
            { opacity: 0 },
            { opacity: 1, stagger: 0.02, duration: 0.4, ease: 'power2.out', delay: 0.4 });
        // All comp items fly in
        gsap.fromTo('.comp-item',
            { x: -12, opacity: 0 },
            { x: 0, opacity: 1, stagger: 0.025, duration: 0.35, ease: 'power3.out', delay: 0.5 });
        // Pulse-glow the Nexus column
        setTimeout(() => {
            gsap.fromTo('.comp-col-new',
                { boxShadow: '0 0 0px rgba(0,128,255,0)' },
                { boxShadow: '0 0 50px rgba(0,128,255,0.1)', duration: 1.5, ease: 'power2.out' });
        }, 1400);
    }
});

// ========== TESTIMONIALS — SAFE fromTo ==========
gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
    ScrollTrigger.create({
        trigger: card, start: 'top 86%', once: true,
        onEnter: () => {
            gsap.fromTo(card,
                { y: 50, opacity: 0, rotationX: 8, scale: 0.96 },
                { y: 0, opacity: 1, rotationX: 0, scale: 1, duration: 0.8, ease: 'power3.out', delay: i * 0.1 });
            const stars = card.querySelector('.stars');
            const text = card.querySelector('.testimonial-text');
            const author = card.querySelector('.testimonial-author');
            if (stars) gsap.fromTo(stars, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', delay: 0.3 + i * 0.1 });
            if (text) gsap.fromTo(text, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.4 + i * 0.1 });
            if (author) gsap.fromTo(author, { x: -15, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out', delay: 0.6 + i * 0.1 });
        }
    });
});

// ========== FAQ ACCORDION ==========
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const wasActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
        if (!wasActive) item.classList.add('active');
    });
});
ScrollTrigger.create({
    trigger: '.faq-section', start: 'top 78%', once: true,
    onEnter: () => gsap.fromTo('.faq-item',
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.07, duration: 0.5, ease: 'power3.out', delay: 0.2 })
});

// ========== CONTACT — SAFE fromTo ==========
ScrollTrigger.create({
    trigger: '.contact-cta-section', start: 'top 78%', once: true,
    onEnter: () => {
        gsap.fromTo('.contact-cta-left .highlight-tag', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' });
        gsap.fromTo('.contact-cta-left .section-heading', { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.1 });
        gsap.fromTo('.contact-cta-left p', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.2 });
        gsap.fromTo('.contact-info-item', { x: -20, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power3.out', delay: 0.4 });
        gsap.fromTo('.contact-cta-right', { y: 50, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out', delay: 0.2 });
        gsap.fromTo('.form-group', { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.4, ease: 'power3.out', delay: 0.6 });
        gsap.fromTo('.contact-form .btn-primary', { y: 15, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)', delay: 1 });
    }
});

// ========== FOOTER — SAFE fromTo ==========
ScrollTrigger.create({
    trigger: '.footer', start: 'top 92%', once: true,
    onEnter: () => {
        gsap.fromTo('.footer-brand', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
        gsap.fromTo('.footer-col', { y: 25, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: 'power3.out', delay: 0.15 });
        gsap.fromTo('.footer-newsletter', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.3 });
        gsap.fromTo('.footer-bottom', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.4 });
        gsap.fromTo('.footer-socials a', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.06, duration: 0.35, ease: 'back.out(2)', delay: 0.55 });
    }
});

// ========== 3D TILT ON ALL CARDS ==========
document.querySelectorAll('.service-card,.work-card,.pricing-card,.testimonial-card,.feature-card,.process-card,.deliverable-item,.arch-tier,.pain-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, { rotationX: y * -6, rotationY: x * 6, transformPerspective: 800, duration: 0.4, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6, ease: 'power3.out' });
    });
});

// ========== UNIVERSAL MOUSE GLOW (all non-service cards) ==========
document.querySelectorAll('.pricing-card,.work-card,.testimonial-card,.feature-card,.process-card,.pain-card,.deliverable-item').forEach(card => {
    const glow = document.createElement('div');
    glow.style.cssText = 'position:absolute;inset:0;opacity:0;transition:opacity 0.4s;pointer-events:none;border-radius:inherit;z-index:0;';
    if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
    card.style.overflow = 'hidden';
    card.prepend(glow);
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        glow.style.background = `radial-gradient(300px circle at ${e.clientX - r.left}px ${e.clientY - r.top}px, rgba(0,128,255,0.07), transparent 60%)`;
        glow.style.opacity = '1';
    });
    card.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
});

// ========== MAGNETIC BUTTONS ==========
document.querySelectorAll('.btn-primary,.nav-cta-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        gsap.to(btn, { x: x * 0.2, y: y * 0.2, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.5)' }));
});

// ========== SECTION BORDER GLOW ON SCROLL ==========
document.querySelectorAll('.about-section,.services-section,.pricing-section,.faq-section,.comparison-section,.architecture-section').forEach(sec => {
    gsap.fromTo(sec, { borderTopColor: 'rgba(255,255,255,0.07)' }, {
        borderTopColor: 'rgba(0,128,255,0.25)',
        scrollTrigger: { trigger: sec, start: 'top 80%', end: 'top 30%', scrub: 1 }
    });
});

// ========== SCROLL PROGRESS BAR ==========
const scrollProgress = document.getElementById('scrollProgress');
if (scrollProgress) {
    window.addEventListener('scroll', () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    }, { passive: true });
}

// ========== FLOATING BACKGROUND ORBS (section ambiance) ==========
['services-section', 'pricing-section', 'comparison-section', 'testimonials-section'].forEach((cls, idx) => {
    const sec = document.querySelector('.' + cls);
    if (!sec) return;
    const orb = document.createElement('div');
    orb.className = 'section-orb';
    orb.style.cssText = `position:absolute;width:600px;height:600px;border-radius:50%;pointer-events:none;z-index:0;filter:blur(140px);opacity:0.05;background:radial-gradient(circle,${idx % 2 === 0 ? '#0080FF,#4F1AD6' : '#4F1AD6,#0080FF'});top:50%;left:${idx % 2 === 0 ? '30%' : '60%'};transform:translate(-50%,-50%);`;
    sec.style.position = 'relative';
    sec.style.overflow = 'hidden';
    sec.prepend(orb);
    gsap.to(orb, {
        x: idx % 2 === 0 ? 80 : -80, y: -60, scale: 1.2,
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 3 }
    });
});

// ========== SCROLL-DRIVEN SECTION PARALLAX ==========
gsap.utils.toArray('.about-section .gradient-edge, .deliverables-section, .work-section').forEach(el => {
    gsap.to(el, { y: 30, scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 2 } });
});

// ========== NEWSLETTER FORM ==========
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        const orig = btn.innerHTML;
        btn.innerHTML = 'Subscribing...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = 'Subscribed! ✓';
            btn.style.background = '#00CC88';
            gsap.fromTo(btn, { scale: 0.9 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' });
            setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.disabled = false; e.target.reset(); }, 3000);
        }, 900);
    });
}

// ========== BLUR REVEAL (IntersectionObserver) ==========
const blurEls = document.querySelectorAll('.blur-reveal');
if (blurEls.length) {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } });
    }, { threshold: 0.15 });
    blurEls.forEach(el => obs.observe(el));
}

// ========== CONTACT FORM ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        const orig = btn.innerHTML;
        btn.innerHTML = 'Sending...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = 'Message Sent! ✓';
            btn.style.background = '#00CC88';
            gsap.fromTo(btn, { scale: 0.9 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' });
            setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.disabled = false; e.target.reset(); }, 3000);
        }, 1500);
    });
}

/* ================================================
   WOW FACTOR LAYER 2 — Maximum Visual Impact
   ================================================ */

// ========== 1. CURSOR SPOTLIGHT ==========
// Uses CSS custom properties — avoids breaking -webkit-background-clip:text on gradient-text
(function() {
    const spot = document.createElement('div');
    spot.id = 'cursor-spotlight';
    spot.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;transition:opacity 1.5s ease';
    document.body.prepend(spot);
    let tx = innerWidth / 2, ty = innerHeight / 2, cx = tx, cy = ty;
    document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
    document.addEventListener('mouseleave', () => spot.style.opacity = '0');
    document.addEventListener('mouseenter', () => spot.style.opacity = '1');
    (function tick() {
        cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
        document.documentElement.style.setProperty('--cs-x', cx.toFixed(1) + 'px');
        document.documentElement.style.setProperty('--cs-y', cy.toFixed(1) + 'px');
        requestAnimationFrame(tick);
    })();
})();

// ========== 2. AMBIENT NEURAL CANVAS ==========
// Floating connected nodes — interactive with mouse
(function() {
    const canvas = document.createElement('canvas');
    canvas.id = 'ambient-canvas';
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;';
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    let W = canvas.width = innerWidth, H = canvas.height = innerHeight;
    const isMobile = W < 768;
    const N = isMobile ? 28 : 55, CONNECT = isMobile ? 120 : 165, MR = isMobile ? 0 : 200;
    let mx = W / 2, my = H / 2;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    window.addEventListener('resize', () => { W = canvas.width = innerWidth; H = canvas.height = innerHeight; });
    const nodes = Array.from({ length: N }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.4
    }));
    (function draw() {
        ctx.clearRect(0, 0, W, H);
        nodes.forEach(n => {
            n.x += n.vx; n.y += n.vy;
            if (n.x < 0 || n.x > W) n.vx *= -1;
            if (n.y < 0 || n.y > H) n.vy *= -1;
        });
        for (let i = 0; i < N; i++) {
            for (let j = i + 1; j < N; j++) {
                const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d < CONNECT) {
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.strokeStyle = `rgba(0,128,255,${(1 - d / CONNECT) * 0.11})`;
                    ctx.lineWidth = 0.7; ctx.stroke();
                }
            }
            if (MR > 0) {
                const dx = nodes[i].x - mx, dy = nodes[i].y - my;
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d < MR) {
                    ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(mx, my);
                    ctx.strokeStyle = `rgba(0,128,255,${(1 - d / MR) * 0.3})`;
                    ctx.lineWidth = 0.9; ctx.stroke();
                }
            }
            ctx.beginPath(); ctx.arc(nodes[i].x, nodes[i].y, nodes[i].r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0,128,255,0.2)'; ctx.fill();
        }
        requestAnimationFrame(draw);
    })();
})();

// ========== 3. SPARKLE BURST on CTA clicks ==========
function spawnSparkles(x, y) {
    const palette = ['#0080FF', '#fff', '#4F1AD6', '#7B2FFF', '#00C8FF'];
    for (let i = 0; i < 18; i++) {
        const el = document.createElement('div');
        const sz = Math.random() * 5 + 2, isSquare = Math.random() > 0.6;
        el.style.cssText = `position:fixed;width:${sz}px;height:${sz}px;border-radius:${isSquare ? '2px' : '50%'};background:${palette[Math.floor(Math.random() * palette.length)]};pointer-events:none;z-index:9999;left:${x}px;top:${y}px;transform:translate(-50%,-50%)`;
        document.body.appendChild(el);
        const angle = (i / 18) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 45 + Math.random() * 70;
        gsap.to(el, {
            x: Math.cos(angle) * dist, y: Math.sin(angle) * dist,
            opacity: 0, scale: 0, rotation: Math.random() * 360,
            duration: 0.45 + Math.random() * 0.35, ease: 'power2.out',
            onComplete: () => el.remove()
        });
    }
}
document.querySelectorAll('.btn-primary, .btn-outline, .nav-cta-btn').forEach(btn =>
    btn.addEventListener('click', e => spawnSparkles(e.clientX, e.clientY))
);

// ========== 4. SECTION AMBIENT BOTTOM GLOW ==========
(function() {
    const glow = document.createElement('div');
    glow.style.cssText = 'position:fixed;bottom:-80px;left:50%;transform:translateX(-50%);width:80vw;height:420px;pointer-events:none;z-index:0;border-radius:50%;opacity:0;transition:opacity 2s ease';
    document.body.appendChild(glow);
    const map = { hero:'#0080FF',about:'#4F1AD6',features:'#0080FF',services:'#00C8FF',demo:'#4F1AD6',architecture:'#00C8FF',work:'#0080FF',pricing:'#7B2FFF',process:'#0080FF',deliverables:'#4F1AD6',testimonials:'#7B2FFF',faq:'#0080FF',contact:'#0080FF' };
    document.querySelectorAll('section[id]').forEach(sec => {
        ScrollTrigger.create({
            trigger: sec, start: 'top 55%', end: 'bottom 45%',
            onEnter: () => { const c = map[sec.id] || '#0080FF'; glow.style.background = `radial-gradient(ellipse at center,${c}22 0%,${c}08 45%,transparent 70%)`; glow.style.opacity = '1'; },
            onLeave: () => { glow.style.opacity = '0.3'; },
            onEnterBack: () => { const c = map[sec.id] || '#0080FF'; glow.style.background = `radial-gradient(ellipse at center,${c}22 0%,${c}08 45%,transparent 70%)`; glow.style.opacity = '1'; }
        });
    });
})();

// ========== 5. SECTION SCALE ENTRANCE ==========
document.querySelectorAll('.section').forEach(sec => {
    gsap.fromTo(sec,
        { scale: 0.984 },
        { scale: 1, duration: 1.4, ease: 'power2.out',
          scrollTrigger: { trigger: sec, start: 'top 92%', once: true } }
    );
});

// ========== 6. ARCHITECTURE TIER LABEL GLITCH ==========
(function() {
    const labels = document.querySelectorAll('.arch-tier-label');
    const glyphs = '█▓░▒│╪≡⊕◈∆⟆';
    ScrollTrigger.create({
        trigger: '.architecture-section', start: 'top 72%', once: true,
        onEnter: () => {
            labels.forEach((lbl, idx) => {
                const orig = lbl.textContent;
                setTimeout(() => {
                    let f = 0;
                    const iv = setInterval(() => {
                        lbl.innerHTML = orig.split('').map((c, i) =>
                            c === ' ' ? ' ' : i < Math.floor((f / 14) * orig.length)
                                ? c
                                : `<span style="color:rgba(0,128,255,0.7);font-size:.8em">${glyphs[Math.floor(Math.random() * glyphs.length)]}</span>`
                        ).join('');
                        f++;
                        if (f > 16) { clearInterval(iv); lbl.textContent = orig; }
                    }, 40);
                }, 200 + idx * 120);
            });
        }
    });
})();

// ========== 7. ENHANCED SERVICE CARD GSAP HOVER ==========
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -14, duration: 0.4, ease: 'power2.out',
            boxShadow: '0 40px 100px rgba(0,128,255,0.15), 0 12px 40px rgba(0,0,0,0.5)' });
        const icon = card.querySelector('.service-icon-wrap');
        if (icon) gsap.to(icon, { scale: 1.12, rotation: 6, duration: 0.35, ease: 'back.out(2)' });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, duration: 0.5, ease: 'power3.out', boxShadow: 'none' });
        const icon = card.querySelector('.service-icon-wrap');
        if (icon) gsap.to(icon, { scale: 1, rotation: 0, duration: 0.4, ease: 'power3.out' });
    });
});

// ========== 8. WORK CARD IMAGE HOVER DISTORTION ==========
document.querySelectorAll('.work-card').forEach(card => {
    const img = card.querySelector('.work-card-img');
    if (!img) return;
    card.addEventListener('mouseenter', () =>
        gsap.to(img, { filter: 'saturate(1.4) brightness(1.12)', duration: 0.5, ease: 'power2.out' })
    );
    card.addEventListener('mouseleave', () =>
        gsap.to(img, { filter: 'saturate(1) brightness(1)', duration: 0.6, ease: 'power3.out' })
    );
});

// ========== 9. ORB BREATHING ANIMATION ==========
gsap.to('.hero-glow-1', { scale: 1.22, duration: 4.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
gsap.to('.hero-glow-2', { scale: 1.18, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2 });

// ========== 10. PRICING CARD HOVER LIFT ==========
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', () => gsap.to(card, { y: -10, duration: 0.35, ease: 'power2.out' }));
    card.addEventListener('mouseleave', () => gsap.to(card, { y: 0, duration: 0.45, ease: 'power3.out' }));
});

// ========== 11. TESTIMONIAL CARD GSAP HOVER ==========
document.querySelectorAll('.testimonial-card').forEach(card => {
    card.addEventListener('mouseenter', () =>
        gsap.to(card, { y: -8, boxShadow: '0 30px 80px rgba(0,128,255,0.12), 0 0 0 1px rgba(0,128,255,0.15)', duration: 0.38, ease: 'power2.out' })
    );
    card.addEventListener('mouseleave', () =>
        gsap.to(card, { y: 0, boxShadow: 'none', duration: 0.5, ease: 'power3.out' })
    );
});

// ========== 12. PROCESS CARD HOVER — NUM GLOW ==========
document.querySelectorAll('.process-card').forEach(card => {
    const num = card.querySelector('.process-num');
    card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -7, duration: 0.35, ease: 'power2.out' });
        if (num) gsap.to(num, { scale: 1.1, color: '#0080FF', textShadow: '0 0 20px rgba(0,128,255,0.5)', duration: 0.3 });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, duration: 0.45, ease: 'power3.out' });
        if (num) gsap.to(num, { scale: 1, color: '', textShadow: 'none', duration: 0.3 });
    });
});

// ========== 13. PAIN CARD HOVER ==========
document.querySelectorAll('.pain-card').forEach(card => {
    card.addEventListener('mouseenter', () =>
        gsap.to(card, { y: -7, boxShadow: '0 25px 70px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,60,60,0.2)', duration: 0.35, ease: 'power2.out' })
    );
    card.addEventListener('mouseleave', () =>
        gsap.to(card, { y: 0, boxShadow: 'none', duration: 0.45, ease: 'power3.out' })
    );
});

// ========== 14. DELIVERABLE ITEM HOVER ==========
document.querySelectorAll('.deliverable-item').forEach(item => {
    item.addEventListener('mouseenter', () =>
        gsap.to(item, { y: -6, borderColor: 'rgba(0,128,255,0.25)', duration: 0.3, ease: 'power2.out' })
    );
    item.addEventListener('mouseleave', () =>
        gsap.to(item, { y: 0, borderColor: '', duration: 0.4, ease: 'power3.out' })
    );
});

// ========== 15. SCROLL-DRIVEN HERO TITLE DEPTH ==========
// Extra parallax layers at different Z depths
gsap.to('.hero-title', {
    y: -80, scale: 0.97,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: '50% top', scrub: 1.2 }
});
gsap.to('.hero-tag-row', {
    y: -100, opacity: 0,
    scrollTrigger: { trigger: '.hero', start: '15% top', end: '50% top', scrub: 1 }
});
gsap.to('.hero-body', {
    y: -60,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: '40% top', scrub: 1.5 }
});

// ========== 16. STAGGERED SECTION ORB PARALLAX ==========
document.querySelectorAll('.section-orb').forEach((orb, i) => {
    gsap.to(orb, {
        x: i % 2 === 0 ? 120 : -120, y: -80, rotation: i % 2 === 0 ? 15 : -15,
        scrollTrigger: { trigger: orb.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 2 + i * 0.5 }
    });
});

// ========== 17. COMPARISON NEXUS COLUMN PULSE ==========
(function() {
    const nexCol = document.querySelector('.comp-col-new');
    if (!nexCol) return;
    gsap.to(nexCol, {
        boxShadow: '0 0 80px rgba(0,128,255,0.15)',
        duration: 2.5, yoyo: true, repeat: -1, ease: 'sine.inOut'
    });
})();

// ========== 18. FAQ ITEM HOVER ==========
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('mouseenter', () =>
        gsap.to(item, { paddingLeft: '6px', borderColor: 'rgba(0,128,255,0.2)', duration: 0.25 })
    );
    item.addEventListener('mouseleave', () =>
        gsap.to(item, { paddingLeft: '', borderColor: '', duration: 0.3 })
    );
});

// ========== 19. FOOTER SOCIAL HOVER ==========
document.querySelectorAll('.footer-socials a').forEach(a => {
    a.addEventListener('mouseenter', () =>
        gsap.to(a, { y: -4, color: '#0080FF', scale: 1.2, duration: 0.25, ease: 'back.out(2)' })
    );
    a.addEventListener('mouseleave', () =>
        gsap.to(a, { y: 0, color: '', scale: 1, duration: 0.3, ease: 'power3.out' })
    );
});

// ========== 20. TRUST LOGO STAGGER HOVER ==========
document.querySelectorAll('.trust-logo-item').forEach((item, i) => {
    item.addEventListener('mouseenter', () =>
        gsap.to(item, { scale: 1.15, opacity: 1, y: -3, duration: 0.3, ease: 'back.out(2)' })
    );
    item.addEventListener('mouseleave', () =>
        gsap.to(item, { scale: 1, opacity: 0.45, y: 0, duration: 0.35, ease: 'power3.out' })
    );
});

/* ================================================
   ARCHITECTURE SECTION — Capability Showcase
   ================================================ */

// ---- Counter animation for .arch-mval elements ----
function runArchCounter(el) {
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || '0');
    const obj = { val: 0 };
    gsap.to(obj, {
        val: target, duration: 2, ease: 'power2.out',
        onUpdate: () => { el.textContent = obj.val.toFixed(decimals); },
        onComplete: () => { el.textContent = target.toFixed(decimals); }
    });
}

// ---- Hero card entrance ----
ScrollTrigger.create({
    trigger: '#archHero', start: 'top 78%', once: true,
    onEnter: () => {
        gsap.fromTo('#archHero',
            { y: 70, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out' }
        );
        gsap.fromTo('.arch-hero-card .arch-live-badge',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.7)', delay: 0.3 }
        );
        gsap.fromTo('.arch-hero-card .arch-tech-label',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.42 }
        );
        gsap.fromTo('.arch-hero-title',
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.52 }
        );
        gsap.fromTo('.arch-hero-desc',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.66 }
        );
        gsap.fromTo('.arch-hero-metric',
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.55, ease: 'power3.out', delay: 0.82 }
        );
        // Counters fire after metrics appear
        setTimeout(() => {
            document.querySelectorAll('.arch-mval').forEach(el => runArchCounter(el));
        }, 1000);
        // Agent visual entrance then orbital spin
        gsap.fromTo('#agentVisual',
            { scale: 0.5, opacity: 0 },
            {
                scale: 1, opacity: 1, duration: 1.1, ease: 'back.out(1.3)', delay: 0.55,
                onComplete: () => {
                    // Slow orbital rotation
                    gsap.to('#agentVisual', { rotation: 360, duration: 40, ease: 'none', repeat: -1 });
                    // Counter-rotate each node so letter/label stays upright in viewport
                    document.querySelectorAll('.arch-node-letter, .arch-node-lbl').forEach(el => {
                        gsap.to(el, { rotation: -360, duration: 40, ease: 'none', repeat: -1 });
                    });
                }
            }
        );
        // Agent nodes fade in (opacity only — preserves CSS transform positioning)
        gsap.fromTo('.arch-agent-node',
            { opacity: 0 },
            { opacity: 1, stagger: 0.07, duration: 0.45, ease: 'power2.out', delay: 1.05 }
        );
    }
});

// Hub heartbeat glow
gsap.to('.arch-agent-hub', {
    boxShadow: '0 0 0 8px rgba(0,128,255,0.1), 0 0 60px rgba(0,128,255,0.55)',
    duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2
});

// ---- Cap cards entrance ----
gsap.utils.toArray('.arch-cap-card').forEach((card, i) => {
    ScrollTrigger.create({
        trigger: card, start: 'top 85%', once: true,
        onEnter: () => {
            const colDelay = (i % 2) * 0.12;
            gsap.fromTo(card,
                { y: 48, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', delay: colDelay }
            );
            const badge = card.querySelector('.arch-live-badge');
            const label = card.querySelector('.arch-tech-label');
            const title = card.querySelector('.arch-cap-title');
            const desc  = card.querySelector('.arch-cap-desc');
            const diag  = card.querySelector('.arch-workflow-demo,.arch-rag-steps,.arch-model-stack,.arch-db-grid-mini');
            if (badge) gsap.fromTo(badge, { x: -10, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out', delay: colDelay + 0.22 });
            if (label) gsap.fromTo(label, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', delay: colDelay + 0.32 });
            if (title) gsap.fromTo(title, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: colDelay + 0.42 });
            if (desc)  gsap.fromTo(desc,  { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: colDelay + 0.52 });
            if (diag)  gsap.fromTo(diag,  { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: colDelay + 0.68 });
        }
    });
});

// ---- Infra bar entrance ----
ScrollTrigger.create({
    trigger: '.arch-infra-bar', start: 'top 88%', once: true,
    onEnter: () => {
        gsap.fromTo('.arch-infra-bar', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' });
        gsap.fromTo('.arch-infra-item', { x: -22, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.14, duration: 0.6, ease: 'power3.out', delay: 0.2 });
    }
});

// Infra icon pulse
gsap.to('.arch-infra-icon', {
    boxShadow: '0 0 22px rgba(0,128,255,0.3)', duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.6, delay: 3
});

// ---- Workflow node sequential pulse ----
(function() {
    const nodes = document.querySelectorAll('.wf-node');
    if (!nodes.length) return;
    let idx = 0;
    function pulseWF() {
        nodes.forEach(n => { n.style.boxShadow = ''; });
        const n = nodes[idx];
        gsap.fromTo(n, { scale: 1 }, { scale: 1.1, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.inOut' });
        n.style.boxShadow = '0 0 18px rgba(0,128,255,0.55)';
        idx = (idx + 1) % nodes.length;
        setTimeout(pulseWF, 700);
    }
    setTimeout(pulseWF, 2200);
})();

// ---- RAG steps — cycle active highlight ----
(function() {
    const nodes = document.querySelectorAll('.rag-node');
    if (!nodes.length) return;
    const origClass = Array.from(nodes).map(n => n.className);
    let idx = 0;
    function pulseRAG() {
        nodes.forEach((n, j) => { n.className = origClass[j]; });
        nodes[idx].classList.add('rag-active');
        idx = (idx + 1) % nodes.length;
        setTimeout(pulseRAG, 900);
    }
    setTimeout(pulseRAG, 2800);
})();

// ---- Arch cards: 3D tilt + mouse glow ----
document.querySelectorAll('.arch-cap-card, .arch-hero-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, { rotationX: y * -5, rotationY: x * 5, transformPerspective: 900, duration: 0.4, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6, ease: 'power3.out' });
    });
    // Mouse follow glow
    const glow = document.createElement('div');
    glow.style.cssText = 'position:absolute;inset:0;opacity:0;transition:opacity 0.4s;pointer-events:none;border-radius:inherit;z-index:0;';
    if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
    card.prepend(glow);
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        glow.style.background = `radial-gradient(350px circle at ${e.clientX - r.left}px ${e.clientY - r.top}px, rgba(0,128,255,0.08), transparent 60%)`;
        glow.style.opacity = '1';
    });
    card.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
});

// DB badge hover glow
document.querySelectorAll('.arch-dbbadge').forEach(badge => {
    badge.addEventListener('mouseenter', () => gsap.to(badge, { scale: 1.06, duration: 0.2, ease: 'power2.out' }));
    badge.addEventListener('mouseleave', () => gsap.to(badge, { scale: 1, duration: 0.3, ease: 'power2.out' }));
});

/* ================================================
   ROI CALCULATOR ENGINE
   PhD-validated formulas — Baymard, Forrester, Klarna S-1, McKinsey
   ================================================ */
(function roiCalc() {
    // Guard: only run if ROI section is in DOM
    if (!document.getElementById('slGmv')) return;

    // ---- Benchmark data ----
    const INDUSTRY = {
        general:     { abandon: 0.72, returnRate: 0.169 },
        fashion:     { abandon: 0.82, returnRate: 0.27  },
        electronics: { abandon: 0.74, returnRate: 0.11  },
        b2b:         { abandon: 0.78, returnRate: 0.08  },
        food:        { abandon: 0.57, returnRate: 0.03  }
    };

    // Conservative = P10 benchmarks; Median = P50; Optimistic = P90
    const SCENARIOS = {
        conservative: { cartDelta:0.03, behavLift:0.10, churnRed:0.08,  aovLift:0.06,  suppDefl:0.35, retRed:0.05, wfFactor:0.5, ragMin:20 },
        median:       { cartDelta:0.06, behavLift:0.17, churnRed:0.15,  aovLift:0.105, suppDefl:0.55, retRed:0.10, wfFactor:1.0, ragMin:45 },
        optimistic:   { cartDelta:0.10, behavLift:0.30, churnRed:0.25,  aovLift:0.25,  suppDefl:0.70, retRed:0.15, wfFactor:1.5, ragMin:75 }
    };

    let currentScenario = 'median';
    let currentIndustry = 'general';

    // ---- Format helpers ----
    function fmtEuro(v) {
        if (v >= 1e6)  return '€' + (v/1e6).toFixed(1).replace(/\.0$/,'') + 'M';
        if (v >= 1e3)  return '€' + Math.round(v/1e3) + 'K';
        return '€' + Math.round(v).toLocaleString();
    }
    function fmtNum(v) {
        if (v >= 1e6)  return (v/1e6).toFixed(1).replace(/\.0$/,'') + 'M';
        if (v >= 1e3)  return Math.round(v/1e3) + 'K';
        return Math.round(v).toLocaleString();
    }

    // ---- Read inputs ----
    function readInputs() {
        return {
            gmv:         parseFloat(document.getElementById('slGmv').value) * 1e6,
            aov:         parseFloat(document.getElementById('slAov').value),
            grossMargin: parseFloat(document.getElementById('slMargin').value) / 100,
            activeCust:  parseFloat(document.getElementById('slCust').value),
            churnRate:   parseFloat(document.getElementById('slChurn').value) / 100,
            churnCost:   parseFloat(document.getElementById('slChurnCost').value),
            monthTickets:parseFloat(document.getElementById('slTickets').value),
            ticketCost:  parseFloat(document.getElementById('slTicketCost').value),
            kw:          parseFloat(document.getElementById('slKW').value)
        };
    }

    // ---- Core calculation (research-validated formulas) ----
    function calculate(inp, sc, ind) {
        const s = SCENARIOS[sc];
        const d = INDUSTRY[ind];

        // 1. Cart Recovery — Baymard meta-analysis (70.22% global abandonment baseline)
        //    Benefit = abandoned_carts × recovery_delta × AOV × gross_margin
        const annOrders = inp.gmv / inp.aov;
        const abandoned = annOrders * d.abandon;
        const cart = abandoned * s.cartDelta * inp.aov * inp.grossMargin;

        // 2. Behavioral AI — McKinsey: 10–15% revenue lift; Forrester Bloomreach 251% ROI
        //    40% overlap discount applied vs cart recovery (shared conversion funnel)
        const behavior = inp.gmv * s.behavLift * inp.grossMargin * 0.60;

        // 3. Churn Prediction — Kumar/Hosanagar ISR 2018; Nextyn 16% relative reduction
        //    Benefit = customers × churn_rate × relative_reduction × cost_per_churned
        const churn = inp.activeCust * inp.churnRate * s.churnRed * inp.churnCost;

        // 4. Product Recommendations — Barilliance: 15% of orders influenced; Adobe/Target 10–15% AOV lift
        //    Benefit = GMV × 0.15 influenced_rate × aov_lift × gross_margin
        const rec = inp.gmv * 0.15 * s.aovLift * inp.grossMargin;

        // 5. AI Support — Klarna S-1: $39M savings, 67% deflection; MaestroQA: €8/ticket avg
        //    Benefit = (annual_tickets × deflection × cost_per_ticket) − platform_cost(€6K/yr)
        const support = Math.max(0, (inp.monthTickets * 12 * s.suppDefl * inp.ticketCost) - 6000);

        // 6. Returns Reduction — NRF 2024 avg 16.9%; McKinsey 30% all-in cost rate
        //    Benefit = GMV × return_rate × reduction_pct × 0.30 all-in_cost
        const returns = inp.gmv * d.returnRate * s.retRed * 0.30;

        // 7. Workflow Automation — McKinsey: 20–30% ops cost reduction; Deloitte: 200% yr1 ROI
        //    Base scaled: €100K benefit per €10M GMV × scenario factor
        const workflow = (inp.gmv / 10e6) * 100000 * s.wfFactor;

        // 8. RAG / Knowledge Base — McKinsey: 1.8hrs/day lost to search; IDC: 2.5hrs/day
        //    Savings = KW × hours_saved_per_day × 220 working_days × hourly_rate
        //    Hourly rate = €65K avg salary / 1,760 annual work hours
        const hourlyRate = 65000 / 1760;
        const rag = inp.kw * (s.ragMin / 60) * 220 * hourlyRate;

        const caps = { cart, behavior, churn, rec, support, returns, workflow, rag };
        const total = Object.values(caps).reduce((a, b) => a + b, 0);

        // Investment: €15K setup + €6K/yr managed
        const inv = 21000;
        const roi = ((total - inv) / inv) * 100;
        const payback = total > 0 ? (inv / (total / 12)) : 999;
        const net3yr = total * 3 - inv - 12000; // 3yrs benefit − year1 cost − 2 more years managed

        return { caps, total, roi, payback, net3yr };
    }

    // ---- Update slider fill track ----
    function updateTrack(slider) {
        const min = parseFloat(slider.min);
        const max = parseFloat(slider.max);
        const pct = ((parseFloat(slider.value) - min) / (max - min)) * 100;
        slider.style.background = `linear-gradient(90deg,#0080FF ${pct}%,rgba(255,255,255,0.08) ${pct}%)`;
    }

    // ---- Update labels ----
    function updateLabels(inp) {
        document.getElementById('valGmv').textContent = '€' + document.getElementById('slGmv').value + 'M';
        document.getElementById('valAov').textContent = '€' + inp.aov;
        document.getElementById('valMargin').textContent = document.getElementById('slMargin').value + '%';
        document.getElementById('valCust').textContent = fmtNum(inp.activeCust);
        document.getElementById('valChurn').textContent = document.getElementById('slChurn').value + '%';
        document.getElementById('valChurnCost').textContent = '€' + Math.round(inp.churnCost).toLocaleString();
        document.getElementById('valTickets').textContent = fmtNum(inp.monthTickets);
        document.getElementById('valTicketCost').textContent = '€' + inp.ticketCost;
        document.getElementById('valKW').textContent = Math.round(inp.kw);
    }

    // ---- Render results ----
    function render(result) {
        const { caps, total, roi, payback, net3yr } = result;
        const maxCap = Math.max(...Object.values(caps), 1);

        document.getElementById('roiTotalBenefit').textContent = fmtEuro(total);
        document.getElementById('roiPct').textContent = Math.round(roi) + '%';
        document.getElementById('roiPayback').textContent = payback > 24 ? '>24mo' : payback < 1 ? '<1mo' : payback.toFixed(1) + 'mo';
        document.getElementById('roi3yr').textContent = fmtEuro(net3yr);

        const bars = [
            ['cart',     'bCart',     'fCart'    ],
            ['behavior', 'bBehavior', 'fBehavior'],
            ['churn',    'bChurn',    'fChurn'   ],
            ['rec',      'bRec',      'fRec'     ],
            ['support',  'bSupport',  'fSupport' ],
            ['returns',  'bReturns',  'fReturns' ],
            ['workflow', 'bWorkflow', 'fWorkflow'],
            ['rag',      'bRag',      'fRag'     ]
        ];

        bars.forEach(([key, valId, fillId]) => {
            const v = caps[key] || 0;
            const el = document.getElementById(valId);
            const fl = document.getElementById(fillId);
            if (el) el.textContent = fmtEuro(v);
            if (fl) fl.style.width = Math.min(100, (v / maxCap) * 100) + '%';
        });
    }

    // ---- Master recalc ----
    function recalc() {
        const inp = readInputs();
        updateLabels(inp);
        document.querySelectorAll('.roi-slider').forEach(updateTrack);
        render(calculate(inp, currentScenario, currentIndustry));
    }

    // ---- Event: Scenario buttons ----
    document.querySelectorAll('.roi-scenario-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.roi-scenario-btn').forEach(b => b.classList.remove('roi-scen-active'));
            btn.classList.add('roi-scen-active');
            currentScenario = btn.dataset.scenario;
            recalc();
        });
    });

    // ---- Event: Industry buttons ----
    document.querySelectorAll('.roi-ind-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.roi-ind-btn').forEach(b => b.classList.remove('roi-ind-active'));
            btn.classList.add('roi-ind-active');
            currentIndustry = btn.dataset.ind;
            recalc();
        });
    });

    // ---- Event: Sliders ----
    document.querySelectorAll('.roi-slider').forEach(sl => sl.addEventListener('input', recalc));

    // ---- ScrollTrigger entrance animation ----
    ScrollTrigger.create({
        trigger: '.roi-section', start: 'top 78%', once: true,
        onEnter: () => {
            gsap.fromTo('.roi-scenario-btn',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.07, duration: 0.5, ease: 'power3.out', delay: 0.1 });
            gsap.fromTo('.roi-inputs-panel',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.2 });
            gsap.fromTo('.roi-hero-result',
                { y: 35, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.3 });
            gsap.fromTo('.roi-kpis-row',
                { y: 25, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.4 });
            gsap.fromTo('.roi-breakdown-panel',
                { y: 25, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.5 });
            gsap.fromTo('.roi-audit-btn',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.7)', delay: 0.65 });
            // Animate bars in after section is visible
            setTimeout(recalc, 600);
        }
    });

    // ---- Initial render (bars at 0 width on load) ----
    recalc();

})(); // end roiCalc
