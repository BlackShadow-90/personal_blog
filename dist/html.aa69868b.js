// Main JS for Personal Blog — navigation, accessibility, and forms
(function() {
    const qs = (s, r = document)=>r.querySelector(s);
    const qsa = (s, r = document)=>Array.from(r.querySelectorAll(s));
    // Footer year
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    // Mobile navigation toggle
    const header = qs('.site-header');
    const nav = qs('.nav', header);
    const toggle = qs('.menu-toggle', header);
    if (nav && toggle) toggle.addEventListener('click', ()=>{
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        // Focus the first link when opening on mobile for accessibility
        if (isOpen) {
            const firstLink = qs('a', nav);
            firstLink && firstLink.focus();
        }
    });
    // Auto-highlight current nav link (fallback if aria-current not set)
    try {
        const path = location.pathname.split('/').pop() || 'index.html';
        qsa('.nav a').forEach((a)=>{
            const href = a.getAttribute('href');
            if (href && href.endsWith(path)) a.setAttribute('aria-current', 'page');
            else if (a.hasAttribute('aria-current')) a.removeAttribute('aria-current');
        });
    } catch  {}
    // Smooth scroll for in-page anchors
    qsa('a[href^="#"]').forEach((a)=>{
        a.addEventListener('click', (e)=>{
            const id = a.getAttribute('href');
            if (!id || id === '#' || id.length < 2) return;
            const target = qs(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Optional: focus the section for a11y
                if (target.tabIndex === -1) target.focus({
                    preventScroll: true
                });
            }
        });
    });
    // Newsletter form (front-end only)
    const form = qs('#newsletter-form');
    const email = qs('#email');
    const msg = qs('#form-msg');
    if (form && email && msg) form.addEventListener('submit', (e)=>{
        e.preventDefault();
        const val = email.value.trim();
        const ok = /.+@.+\..+/.test(val);
        if (!ok) {
            msg.textContent = 'Please enter a valid email address.';
            msg.style.color = 'var(--danger)';
            email.focus();
            return;
        }
        // Simulate async submission
        msg.textContent = "Subscribing\u2026";
        msg.style.color = 'var(--muted)';
        setTimeout(()=>{
            msg.textContent = 'Thank you! Please check your inbox to confirm.';
            msg.style.color = 'var(--success)';
            form.reset();
        }, 700);
    });
    // Console hint
    console.log('Personal Blog ready.');
})();

//# sourceMappingURL=html.aa69868b.js.map
