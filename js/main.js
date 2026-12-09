/* ============================================
   GIVE TO GAIN — KUHeS CHURCH
   Premium Interactions v2
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initNavScroll();
    initMobileMenu();
    initBackToTop();
    initAmountInteraction();
    initShareButtons();
    initCopyButtons();
    initSmoothScroll();
    registerServiceWorker();
    logBrand();
});

/* ============================================
   REVEAL ON SCROLL
   ============================================ */
function initRevealAnimations() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
}

/* ============================================
   NAVIGATION SCROLL EFFECT
   ============================================ */
function initNavScroll() {
    const nav = document.getElementById('navbar');
    if (!nav) return;

    let lastScrollY = 0;
    let ticking = false;

    function updateNav() {
        const scrollY = window.scrollY;

        if (scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        lastScrollY = scrollY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateNav);
            ticking = true;
        }
    }, { passive: true });
}

/* ============================================
   MOBILE MENU (HAMBURGER)
   ============================================ */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('mobileMenuOverlay');
    const links = navLinks ? navLinks.querySelectorAll('a') : [];

    if (!hamburger || !navLinks) return;

    function openMenu() {
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        navLinks.classList.add('active');
        if (overlay) overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close on overlay click
    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    // Close on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });

    // Close on resize if desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });
}

/* ============================================
   BACK TO TOP BUTTON
   ============================================ */
function initBackToTop() {
    const btn = document.getElementById('backToTopBtn');
    if (!btn) return;

    let ticking = false;

    function updateVisibility() {
        if (window.scrollY > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateVisibility);
            ticking = true;
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ============================================
   AMOUNT INTERACTION
   ============================================ */
function initAmountInteraction() {
    const amountBtns = document.querySelectorAll('.amount-btn');
    const customInput = document.getElementById('customAmount');
    const confirmationDiv = document.getElementById('amountConfirmation');

    if (!amountBtns.length && !customInput) return;

    function showConfirmation(amount, scroll = true) {
        if (!confirmationDiv) return;
        const numAmount = parseInt(String(amount).replace(/[,\s]/g, ''), 10);
        if (isNaN(numAmount) || numAmount <= 0) return;

        const formatted = numAmount.toLocaleString('en-US');
        let message = '';

        if (numAmount <= 2000) {
            message = `Beautiful. <strong>K${formatted}</strong> — every seed counts. Send it through any channel below, and watch what God does with it.`;
        } else if (numAmount <= 10000) {
            message = `Wonderful. <strong>K${formatted}</strong> — that's a generous seed. Send it through any channel below, and watch what God does with it.`;
        } else if (numAmount <= 50000) {
            message = `Amazing. <strong>K${formatted}</strong> — that's a multiplier. Send it through any channel below, and watch what God does with it.`;
        } else {
            message = `Incredible. <strong>K${formatted}</strong> — that shifts what's possible. Send it through any channel below, and watch what God does with it.`;
        }

        confirmationDiv.innerHTML = `<div class="confirmation-message">${message}</div>`;

        if (!scroll) return;
        setTimeout(() => {
            const yOffset = -80;
            const y = confirmationDiv.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }, 150);
    }

    amountBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            amountBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            if (customInput) customInput.value = '';
            const amount = btn.getAttribute('data-amount');
            if (amount) showConfirmation(amount);
            if (navigator.vibrate) navigator.vibrate(10);
        });
    });

    if (customInput) {
        let debounceTimer;

        customInput.addEventListener('input', () => {
            amountBtns.forEach(b => b.classList.remove('selected'));
        });

        customInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const amount = customInput.value;
                if (amount && parseInt(amount) > 0) {
                    clearTimeout(debounceTimer);
                    showConfirmation(amount);
                    customInput.blur();
                }
            }
        });

        customInput.addEventListener('blur', () => {
            clearTimeout(debounceTimer);
            const amount = customInput.value;
            if (amount && parseInt(amount) > 0) {
                showConfirmation(amount, false);
            }
        });

        // Prevent non-numeric paste
        customInput.addEventListener('paste', (e) => {
            const pastedData = (e.clipboardData?.getData('text') || '').replace(/[,\s]/g, '').replace(/^K/i, '');
            e.preventDefault();
            if (/^\d+$/.test(pastedData)) {
                customInput.value = pastedData;
                customInput.dispatchEvent(new Event('input'));
            }
        });
    }
}

/* ============================================
   COPY BUTTONS
   ============================================ */
function initCopyButtons() {
    const copyBtns = document.querySelectorAll('.copy-btn');
    const toast = document.getElementById('toast');
    if (!copyBtns.length) return;

    let toastTimeout;

    function showToast(message = 'Copied! Go with God.') {
        if (!toast) return;
        const msgSpan = toast.querySelector('.toast-message');
        if (msgSpan) msgSpan.textContent = message;
        if (toastTimeout) clearTimeout(toastTimeout);
        toast.classList.add('show');
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    copyBtns.forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            const textToCopy = btn.getAttribute('data-copy');
            if (!textToCopy) return;

            let copySuccess = false;

            try {
                await navigator.clipboard.writeText(textToCopy);
                copySuccess = true;
            } catch (err) {
                try {
                    const textarea = document.createElement('textarea');
                    textarea.value = textToCopy;
                    textarea.style.position = 'fixed';
                    textarea.style.opacity = '0';
                    textarea.style.pointerEvents = 'none';
                    document.body.appendChild(textarea);
                    textarea.select();
                    textarea.setSelectionRange(0, 99999);
                    document.execCommand('copy');
                    document.body.removeChild(textarea);
                    copySuccess = true;
                } catch (fallbackErr) {
                    showToast('Please copy the number manually');
                    return;
                }
            }

            if (copySuccess) {
                const originalHTML = btn.innerHTML;
                btn.classList.add('copied');
                btn.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span>Copied!</span>
                `;

                setTimeout(() => {
                    btn.classList.remove('copied');
                    btn.innerHTML = originalHTML;
                }, 2000);

                showToast();
                if (navigator.vibrate) navigator.vibrate([10, 30, 10]);
            }
        });
    });
}

/* ============================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();
            const navHeight = document.getElementById('navbar')?.offsetHeight || 64;
            const extraOffset = 20;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight - extraOffset;

            window.scrollTo({ top: targetPosition, behavior: 'smooth' });

            if (history.pushState) {
                history.pushState(null, null, targetId);
            }
        });
    });
}

/* ============================================
   SHARE & INVITE BUTTONS
   ============================================ */
function initShareButtons() {
    const shareBtn = document.getElementById('shareBtn');
    const copyLinkBtn = document.getElementById('copyLinkBtn');
    const confirmation = document.getElementById('inviteConfirmation');

    const pageUrl = window.location.href;
    const shareTitle = 'Give to Gain — KUHeS Church';
    const shareText = 'Help us give KUHeS Church\'s final-year students a farewell they will never forget. Give what lifts your heart.';

    function showConfirmation(message) {
        if (!confirmation) return;
        confirmation.textContent = message;
        confirmation.style.opacity = '1';
        setTimeout(() => {
            confirmation.style.opacity = '0';
        }, 3000);
    }

    // Native Share (works on mobile)
    if (shareBtn) {
        shareBtn.addEventListener('click', async () => {
            if (navigator.share) {
                try {
                    await navigator.share({
                        title: shareTitle,
                        text: shareText,
                        url: pageUrl
                    });
                    showConfirmation('Thank you for sharing! 🌟');
                } catch (err) {
                    // User cancelled — do nothing
                    if (err.name !== 'AbortError') {
                        fallbackCopy();
                    }
                }
            } else {
                fallbackCopy();
            }
        });
    }

    // Copy link button
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', fallbackCopy);
    }

    function fallbackCopy() {
        const write = navigator.clipboard ? navigator.clipboard.writeText(pageUrl) : Promise.reject();
        write.then(() => {
            showConfirmation('Link copied! Share it anywhere ✨');
        }).catch(() => {
            // Final fallback
            const textarea = document.createElement('textarea');
            textarea.value = pageUrl;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showConfirmation('Link copied! Share it anywhere ✨');
        });
    }
}
/* ============================================
   KEYBOARD ACCESSIBILITY
   ============================================ */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const confirmationDiv = document.getElementById('amountConfirmation');
        if (confirmationDiv) confirmationDiv.innerHTML = '';
        const amountBtns = document.querySelectorAll('.amount-btn');
        amountBtns.forEach(b => b.classList.remove('selected'));
        const customInput = document.getElementById('customAmount');
        if (customInput) customInput.value = '';
    }
});

/* ============================================
   BRAND CONSOLE LOG
   ============================================ */
function logBrand() {
    console.log(
        '%c Give to Gain %c KUHeS Church %c 🕊️',
        'background: #F97316; color: #000; padding: 4px 8px; font-weight: bold; border-radius: 4px 0 0 4px;',
        'background: #0f0f14; color: #fff; padding: 4px 8px; border-radius: 0 4px 4px 0;',
        'font-size: 16px;'
    );
    console.log('%cSite crafted as worship. Soli Deo gloria.', 'color: #b0b0b8; font-style: italic;');
}

/* ============================================
   SERVICE WORKER (offline fallback on slow networks)
   ============================================ */
function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    });
}
