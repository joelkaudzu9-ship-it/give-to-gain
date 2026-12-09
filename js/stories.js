/* ============================================
   STORIES — testimonies, impact, videos, photos
   Reads window.GTG_CONTENT (see js/content.js)
   ============================================ */
(function () {
    'use strict';

    const DEMO = new URLSearchParams(location.search).has('demo');
    const real = window.GTG_CONTENT || {};
    const EVENTS = ['Premed Welcoming Function', 'Conversations That Count'];

    function svgPhoto(label, a, b) {
        const s = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><text x="600" y="410" text-anchor="middle" font-family="Georgia,serif" font-size="54" fill="rgba(255,255,255,.85)">${label}</text></svg>`;
        return 'data:image/svg+xml;utf8,' + encodeURIComponent(s);
    }

    const demo = {
        impact: [
            { figure: 'K00,000', title: 'SAMPLE — Meals for a small group', text: 'Replace with a real highlight from a past event.', event: EVENTS[0] },
            { figure: '000', title: 'SAMPLE — Students welcomed', text: 'Real numbers only, please.', event: EVENTS[0] },
            { figure: 'K00,000', title: 'SAMPLE — Venue for a day', text: 'What the gift financed and who it reached.', event: EVENTS[1] }
        ],
        testimonies: [
            { quote: 'SAMPLE TESTIMONY — replace with a real one. "I walked in not knowing anyone, and I walked out with a family."', name: 'Sample Student', detail: 'Year 1', event: EVENTS[0] },
            { quote: 'SAMPLE TESTIMONY — replace with a real one. "That conversation gave me words for something I had carried alone for months."', name: 'Sample Student', detail: 'Year 2', event: EVENTS[1] },
            { quote: 'SAMPLE TESTIMONY — replace with a real one. "I did not expect medicine and faith to be talked about in the same room."', name: 'Sample Student', detail: 'Year 1', event: EVENTS[1] }
        ],
        videos: [
            { title: 'SAMPLE — Opening worship', event: EVENTS[0], url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10', end: 40 },
            { title: 'SAMPLE — Panel highlights', event: EVENTS[1], url: 'https://youtu.be/dQw4w9WgXcQ?t=60' }
        ],
        photos: [
            { src: svgPhoto('Sample photo 1', '#F97316', '#7c2d12'), alt: 'Sample photo', caption: 'Sample caption', event: EVENTS[0] },
            { src: svgPhoto('Sample photo 2', '#EF4444', '#450a0a'), alt: 'Sample photo', event: EVENTS[1] },
            { src: svgPhoto('Sample photo 3', '#FACC15', '#713f12'), alt: 'Sample photo', caption: 'Sample caption', event: EVENTS[0] },
            { src: svgPhoto('Sample photo 4', '#FB923C', '#1c1917'), alt: 'Sample photo', event: EVENTS[1] }
        ]
    };

    const hasReal = ['impact', 'testimonies', 'videos', 'photos'].some(k => (real[k] || []).length);
    const C = (DEMO && !hasReal) ? demo : real;
    const impact = C.impact || [], testimonies = C.testimonies || [], videos = C.videos || [], photos = C.photos || [];

    const $ = (id) => document.getElementById(id);
    const section = $('stories');
    if (!section) return;
    if (!(impact.length || testimonies.length || videos.length || photos.length)) return;

    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }

    /* ---------- YouTube helpers ---------- */
    function parseTime(t) {
        if (!t) return 0;
        if (/^\d+$/.test(t)) return +t;
        const m = /(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/.exec(t) || [];
        return (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0);
    }
    function parseYouTube(input) {
        if (!input) return null;
        let id = null, start = 0;
        try {
            const u = new URL(input);
            if (u.hostname.includes('youtu.be')) id = u.pathname.slice(1);
            else if (u.pathname.startsWith('/embed/') || u.pathname.startsWith('/shorts/') || u.pathname.startsWith('/live/')) id = u.pathname.split('/')[2];
            else id = u.searchParams.get('v');
            start = parseTime(u.searchParams.get('t') || u.searchParams.get('start'));
        } catch (e) {
            id = input; // bare ID
        }
        return id && /^[\w-]{6,}$/.test(id) ? { id, start } : null;
    }
    function ytEmbed(v, start, end) {
        const p = new URLSearchParams({ autoplay: '1', rel: '0', modestbranding: '1', playsinline: '1' });
        if (start) p.set('start', start);
        if (end) p.set('end', end);
        return `https://www.youtube-nocookie.com/embed/${v}?${p}`;
    }
    function mediaFor(item) {
        if (item.src) return { type: 'file', src: item.src, poster: item.poster || '' };
        const yt = parseYouTube(item.url || item.youtube);
        if (!yt) return null;
        const start = item.start != null ? parseTime(String(item.start)) : yt.start;
        return { type: 'yt', id: yt.id, start, end: item.end || 0, poster: `https://i.ytimg.com/vi/${yt.id}/hqdefault.jpg` };
    }

    /* ---------- Lightbox (video + photo) ---------- */
    const lb = $('lightbox'), lbStage = $('lightboxStage'), lbCap = $('lightboxCaption');
    const lbClose = $('lightboxClose'), lbPrev = $('lightboxPrev'), lbNext = $('lightboxNext');
    let lbReturnFocus = null, lbPhotos = [], lbIndex = 0;

    function openLightbox() {
        lbReturnFocus = document.activeElement;
        lb.hidden = false;
        document.body.classList.add('lb-open');
        requestAnimationFrame(() => lb.classList.add('open'));
        lbClose.focus();
    }
    function closeLightbox() {
        lb.classList.remove('open');
        lb.hidden = true;
        lbStage.replaceChildren(); // stops any playing video
        lbCap.textContent = '';
        document.body.classList.remove('lb-open');
        if (lbReturnFocus && lbReturnFocus.focus) lbReturnFocus.focus();
    }
    function playMedia(m, title) {
        lbStage.replaceChildren();
        lbPrev.hidden = lbNext.hidden = true;
        lbStage.className = 'lightbox-stage is-video';
        if (m.type === 'yt') {
            const f = document.createElement('iframe');
            f.src = ytEmbed(m.id, m.start, m.end);
            f.title = title || 'Video';
            f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
            f.allowFullscreen = true;
            lbStage.appendChild(f);
        } else {
            const v = document.createElement('video');
            v.src = m.src; v.controls = true; v.autoplay = true; v.playsInline = true;
            if (m.poster) v.poster = m.poster;
            lbStage.appendChild(v);
        }
        lbCap.textContent = title || '';
        openLightbox();
    }
    function showPhoto(i) {
        lbIndex = (i + lbPhotos.length) % lbPhotos.length;
        const p = lbPhotos[lbIndex];
        const img = document.createElement('img');
        img.src = p.src; img.alt = p.alt || p.caption || 'Event photo';
        lbStage.className = 'lightbox-stage is-photo';
        lbStage.replaceChildren(img);
        lbCap.textContent = p.caption || '';
        const multi = lbPhotos.length > 1;
        lbPrev.hidden = lbNext.hidden = !multi;
    }
    function openPhotos(list, i) {
        lbPhotos = list;
        showPhoto(i);
        openLightbox();
    }

    lbClose.addEventListener('click', closeLightbox);
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target === lbStage) closeLightbox(); });
    lbPrev.addEventListener('click', () => showPhoto(lbIndex - 1));
    lbNext.addEventListener('click', () => showPhoto(lbIndex + 1));
    document.addEventListener('keydown', (e) => {
        if (lb.hidden) return;
        if (e.key === 'Escape') { e.stopImmediatePropagation(); closeLightbox(); }
        else if (!lbPrev.hidden && e.key === 'ArrowLeft') showPhoto(lbIndex - 1);
        else if (!lbNext.hidden && e.key === 'ArrowRight') showPhoto(lbIndex + 1);
        else if (e.key === 'Tab') { // keep focus inside dialog
            const f = [...lb.querySelectorAll('button:not([hidden])')];
            if (!f.length) return;
            const first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    }, true);
    // swipe on photos
    let sx = null;
    lbStage.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lbStage.addEventListener('touchend', (e) => {
        if (sx == null || !lbStage.classList.contains('is-photo')) return;
        const dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 50) showPhoto(lbIndex + (dx < 0 ? 1 : -1));
        sx = null;
    }, { passive: true });

    /* ---------- Impact ---------- */
    if (impact.length) {
        const grid = $('impactGrid');
        impact.forEach(it => {
            const card = el('div', 'impact-card reveal');
            if (it.figure) card.appendChild(el('div', 'impact-figure', it.figure));
            card.appendChild(el('h4', 'impact-title', it.title || ''));
            if (it.text) card.appendChild(el('p', 'impact-text', it.text));
            if (it.event) card.appendChild(el('span', 'event-chip', it.event));
            grid.appendChild(card);
        });
        $('impactBlock').hidden = false;
    }

    /* ---------- Testimonies ---------- */
    if (testimonies.length) {
        const track = $('testimonyTrack');
        testimonies.forEach(t => {
            const card = el('figure', 'testimony-card');
            card.setAttribute('tabindex', '0');
            card.appendChild(el('span', 'quote-mark', '“'));
            card.appendChild(el('blockquote', 'testimony-quote', t.quote || ''));
            const foot = el('figcaption', 'testimony-foot');
            const initials = (t.name || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
            foot.appendChild(el('span', 'avatar', initials));
            const who = el('div', 'testimony-who');
            who.appendChild(el('strong', null, t.name || 'Anonymous'));
            const sub = [t.detail, t.event].filter(Boolean).join(' · ');
            if (sub) who.appendChild(el('span', null, sub));
            foot.appendChild(who);
            card.appendChild(foot);
            const m = t.video ? mediaFor({ url: t.video }) : null;
            if (m) {
                const b = el('button', 'watch-btn', '▶ Watch');
                b.type = 'button';
                b.addEventListener('click', () => playMedia(m, (t.name || '') + ' — testimony'));
                card.appendChild(b);
            }
            track.appendChild(card);
        });
        const step = () => Math.min(track.clientWidth * 0.9, 420);
        $('testimonyPrev').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
        $('testimonyNext').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
        if (testimonies.length < 2) $('testimonyControls').hidden = true;
        $('testimonyBlock').hidden = false;
    }

    /* ---------- Media (filter tabs + videos + photos) ---------- */
    if (videos.length || photos.length) {
        const vGrid = $('videoGrid'), pGrid = $('photoGrid'), tabs = $('eventTabs');
        const evs = [...new Set([...videos, ...photos].map(x => x.event).filter(Boolean))];
        let active = 'All';

        function render() {
            const keep = (x) => active === 'All' || x.event === active;
            vGrid.replaceChildren();
            const vs = videos.filter(keep);
            vs.forEach(v => {
                const m = mediaFor(v);
                if (!m) return;
                const b = el('button', 'video-card');
                b.type = 'button';
                b.setAttribute('aria-label', 'Play video: ' + (v.title || 'Event video'));
                const thumb = el('span', 'video-thumb');
                if (m.poster) thumb.style.backgroundImage = `url("${m.poster}")`;
                thumb.appendChild(el('span', 'play-ring', '▶'));
                b.appendChild(thumb);
                const meta = el('span', 'video-meta');
                meta.appendChild(el('strong', null, v.title || 'Event video'));
                if (v.event) meta.appendChild(el('em', null, v.event));
                b.appendChild(meta);
                b.addEventListener('click', () => playMedia(m, v.title));
                vGrid.appendChild(b);
            });
            $('videoBlock').hidden = !vGrid.children.length;

            pGrid.replaceChildren();
            const ps = photos.filter(keep);
            ps.forEach((p, i) => {
                const b = el('button', 'photo-tile');
                b.type = 'button';
                b.setAttribute('aria-label', 'View photo: ' + (p.caption || p.alt || i + 1));
                const img = document.createElement('img');
                img.src = p.src; img.alt = p.alt || p.caption || 'Event photo'; img.loading = 'lazy'; img.decoding = 'async';
                b.appendChild(img);
                b.addEventListener('click', () => openPhotos(ps, i));
                pGrid.appendChild(b);
            });
            $('photoBlock').hidden = !pGrid.children.length;
        }

        if (evs.length > 1) {
            ['All', ...evs].forEach(name => {
                const b = el('button', 'tab' + (name === 'All' ? ' active' : ''), name);
                b.type = 'button';
                b.setAttribute('aria-pressed', name === 'All');
                b.addEventListener('click', () => {
                    active = name;
                    [...tabs.children].forEach(c => { const on = c === b; c.classList.toggle('active', on); c.setAttribute('aria-pressed', on); });
                    render();
                });
                tabs.appendChild(b);
            });
            tabs.hidden = false;
        }
        render();
        $('mediaBlock').hidden = false;
    }

    /* reveal-on-scroll for dynamically added nodes */
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
        es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: 0.1 }) : null;
    section.querySelectorAll('.impact-card.reveal').forEach(n => io ? io.observe(n) : n.classList.add('visible'));

    section.hidden = false;
    document.querySelectorAll('[data-needs-stories]').forEach(n => { n.hidden = false; });
    if (DEMO && !hasReal) {
        const note = el('p', 'demo-note', 'Demo mode: sample content shown. Add real items in js/content.js.');
        section.querySelector('.section-header').appendChild(note);
    }
})();
