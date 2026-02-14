
// Theme Path Configuration
const themePath = typeof themeData !== 'undefined' ? themeData.templateUrl : '';

// Preloader Logic
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            setTimeout(() => preloader.remove(), 1000);
        }, 1000);
    }
});

// Theme Toggle Logic
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

const updateTheme = (theme) => {
    body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    const icon = document.querySelector('.mode-icon');
    if (icon) icon.textContent = theme === 'light' ? '🌙' : '☀️';
};

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        const current = body.getAttribute('data-theme');
        updateTheme(current === 'light' ? 'dark' : 'light');
        if (typeof initOverrides === 'function') initOverrides();
        if (body.classList.contains('design-mode')) {
            if (typeof activateDesignMode === 'function') activateDesignMode();
            const label = document.getElementById('design-theme-label');
            if (label) label.textContent = `${body.getAttribute('data-theme')} mode active`;
        }
    });
}

const savedTheme = localStorage.getItem('theme') || 'light';
updateTheme(savedTheme);

// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobile-menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        mainNav.classList.toggle('active');
        body.classList.toggle('nav-open');
    });
}

document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        mainNav.classList.remove('active');
        body.classList.remove('nav-open');
    });
});

// Reveal on Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('reveal-visible');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, section').forEach(el => observer.observe(el));

// Scroll Sequence Logic (Optimized for Lite Version: 67 frames)
const canvas = document.querySelector('.hero-canvas');
const context = canvas ? canvas.getContext('2d') : null;
const frameCount = 67; // Updated for lite version

const getFramePath = (index) => {
    const base = themePath || '';
    const separator = base ? '/' : '';
    return `${base}${separator}components/hero/cup of coffee in/cup of coffee in/frame-${index.toString().padStart(3, '0')}.jpg`;
};

const images = [];
const coffeeSequence = {
    frame: 0
};

const preloadImages = () => {
    if (!canvas) return;
    let loadedCount = 0;
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = getFramePath(i);
        img.onload = () => {
            loadedCount++;
            if (i === 1) render();
        };
        images.push(img);
    }
};

function render() {
    if (!canvas || !context) return;
    const img = images[coffeeSequence.frame];
    if (!img || !img.complete) return;

    const canvasAspect = canvas.width / canvas.height;
    const imgAspect = img.width / img.height;
    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasAspect > imgAspect) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgAspect;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
    } else {
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgAspect;
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
    }

    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

if (canvas) {
    preloadImages();
    const updateCanvasSize = () => {
        canvas.width = window.innerWidth;
        const heroEl = document.querySelector('.hero');
        if (heroEl) {
            canvas.height = heroEl.clientHeight;
            render();
        }
    };
    window.addEventListener('resize', updateCanvasSize);
    updateCanvasSize();
}

// Parallax Effects on Scroll
let lastScrollTop = 0;
const header = document.querySelector('.main-header');
const scrollBar = document.querySelector('.scroll-progress-bar');
const scrollThreshold = 10;

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const winHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollBar) {
        const scrolledPercent = (scrolled / winHeight) * 100;
        scrollBar.style.width = scrolledPercent + '%';
    }

    if (header && Math.abs(lastScrollTop - scrolled) > scrollThreshold) {
        if (scrolled > lastScrollTop && scrolled > 100) {
            header.classList.add('nav-up');
        } else {
            header.classList.remove('nav-up');
        }
        lastScrollTop = scrolled;
    }

    const heroContainer = document.querySelector('.hero-sequence-container');
    if (heroContainer) {
        const containerTop = heroContainer.offsetTop;
        const containerHeight = heroContainer.offsetHeight - window.innerHeight;
        const relativeScroll = scrolled - containerTop;

        const scrollFraction = Math.max(0, Math.min(relativeScroll / containerHeight, 1));
        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(scrollFraction * frameCount)
        );

        coffeeSequence.frame = frameIndex;
        requestAnimationFrame(render);

        const content = document.querySelector('.hero-content');
        if (content) {
            const fadeStart = 0.1;
            const fadeEnd = 0.8;
            const fadeFraction = Math.max(0, Math.min((scrollFraction - fadeStart) / (fadeEnd - fadeStart), 1));
            content.style.opacity = 1 - fadeFraction;
            content.style.transform = `translateY(${fadeFraction * -50}px)`;
        }
    }
});

// Cursor Interaction
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX - window.innerWidth / 2) / 100;
    const y = (e.clientY - window.innerHeight / 2) / 100;
    const container = document.querySelector('.hero-content');
    if (container) {
        container.style.transform = `translate(${x}px, ${y}px)`;
    }
});

// FULL DESIGN MODE LOGIC
const activateDesignMode = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const isEditMode = urlParams.get('edit') === 'true' || window.location.hash === '#edit';

    if (isEditMode) {
        document.body.classList.add('design-mode');
        if (!document.querySelector('.edit-mode-indicator')) {
            const indicator = document.createElement('div');
            indicator.className = 'edit-mode-indicator';
            indicator.innerHTML = '<span>DESIGN MODE ACTIVE</span>';
            document.body.appendChild(indicator);
        }
        if (!document.querySelector('.design-panel')) {
            const panel = document.createElement('div');
            panel.className = 'design-panel';
            panel.innerHTML = `
                <div class="design-panel-header">
                    <div>
                        <h4 style="margin: 0; text-transform: uppercase; letter-spacing: 0.1em; color: var(--color-accent);">Design Pro</h4>
                        <small id="design-theme-label" style="color: rgba(255,255,255,0.6); font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; font-size: 0.65rem;"></small>
                    </div>
                    <button id="close-design" aria-label="Close" style="background: rgba(255,255,255,0.1); border: none; color: white; width: 30px; height: 30px; border-radius: 50%; cursor: pointer;">&times;</button>
                </div>
                <div class="design-tabs" style="display: flex; gap: 10px; margin-bottom: 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;">
                    <span class="design-tab active" data-tab="colors" style="font-size: 0.7rem; font-weight: 800; cursor: pointer; opacity: 1; color: var(--color-accent);">COLORS</span>
                    <span class="design-tab" data-tab="sections" style="font-size: 0.7rem; font-weight: 800; cursor: pointer; opacity: 0.5;">SECTIONS</span>
                    <span class="design-tab" data-tab="images" style="font-size: 0.7rem; font-weight: 800; cursor: pointer; opacity: 0.5;">IMAGES</span>
                </div>
                <div id="design-tab-content"></div>
                <div id="selected-text-group" class="selected-element-group" style="display: none; background: rgba(255,255,255,0.05); padding: 1.5rem; border-radius: 15px; border: 1px solid rgba(255,255,255,0.1); margin: 1rem 0; flex-direction: column; gap: 1rem;">
                    <label style="color: var(--color-accent); font-size: 0.7rem; font-weight: 800; letter-spacing: 1px;">SELECTED ELEMENT</label>
                    <div class="picker-row">
                        <div class="picker-item" id="item-selected-text">
                            <input type="color" id="picker-selected-text" title="Text Color">
                            <span>COLOR</span>
                        </div>
                        <div class="picker-item" id="item-selected-hover">
                            <input type="color" id="picker-selected-hover" title="Hover Color">
                            <span>HOVER</span>
                        </div>
                        <div class="picker-item" id="item-section-bg">
                            <input type="color" id="picker-section-bg" title="Section BG">
                            <span>SECTION</span>
                        </div>
                        <div class="picker-item" id="item-section-hover" style="display: none;">
                            <input type="color" id="picker-section-hover-local" title="Section Hover">
                            <span>GLOW</span>
                        </div>
                    </div>
                </div>
                <div class="panel-footer" style="display: flex; gap: 10px; margin-top: 2rem;">
                    <button id="reset-design" class="btn-design-secondary" style="flex: 1; padding: 1rem; border-radius: 10px; border: 1px solid #ff4444; background: none; color: #ff4444; cursor: pointer; font-weight: 800; font-size: 0.7rem;">RESET ALL</button>
                    <button id="save-design" class="btn-design-primary" style="flex: 1; padding: 1rem; border-radius: 10px; border: none; background: var(--color-secondary); color: var(--color-primary); cursor: pointer; font-weight: 800; font-size: 0.7rem;">FINISH DESIGN</button>
                </div>
            `;
            document.body.appendChild(panel);

            const contentArea = document.getElementById('design-tab-content');
            const tabs = document.querySelectorAll('.design-tab');

            const switchTab = (tabName) => {
                tabs.forEach(t => {
                    t.classList.remove('active');
                    t.style.opacity = '0.5';
                    t.style.color = 'white';
                });
                const activeTab = Array.from(tabs).find(t => t.dataset.tab === tabName);
                activeTab.classList.add('active');
                activeTab.style.opacity = '1';
                activeTab.style.color = 'var(--color-accent)';

                if (tabName === 'colors') {
                    contentArea.innerHTML = `
                        <div class="control-group">
                            <label>Global Colors</label>
                            <div class="picker-row" style="display: flex; gap: 10px; margin-top: 10px;">
                                <div class="picker-item"><input type="color" id="picker-bg" title="Background"><span>BG</span></div>
                                <div class="picker-item"><input type="color" id="picker-accent" title="Accent"><span>ACCENT</span></div>
                                <div class="picker-item"><input type="color" id="picker-hero-overlay" title="Hero Overlay"><span>HERO</span></div>
                            </div>
                        </div>
                    `;
                    initColorPickers();
                } else if (tabName === 'sections') {
                    contentArea.innerHTML = `
                        <div class="control-group">
                            <label>Section Appearance</label>
                            <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 10px;">
                                <div style="display: flex; justify-content: space-between; align-items: center;"><span>Our Story</span><input type="color" id="picker-section-about"></div>
                                <div style="display: flex; justify-content: space-between; align-items: center;"><span>Menu</span><input type="color" id="picker-section-menu"></div>
                                <div style="display: flex; justify-content: space-between; align-items: center;"><span>Contact</span><input type="color" id="picker-section-contact"></div>
                            </div>
                        </div>
                    `;
                    initSectionPickers();
                } else if (tabName === 'images') {
                    contentArea.innerHTML = `
                        <div class="control-group">
                            <label>Visual Media</label>
                            <p style="font-size: 0.7rem; opacity: 0.6; margin-top: 10px;">Click any image on the site to replace it with a local upload.</p>
                            <button id="reset-images" style="width: 100%; margin-top: 15px; padding: 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.05); color: #ff4444; font-size: 0.65rem; font-weight: 800; cursor: pointer;">CLEAR ALL SAVED IMAGES</button>
                        </div>
                    `;
                    document.getElementById('reset-images').onclick = () => {
                        if (confirm('Reset all custom images?')) {
                            Object.keys(localStorage).forEach(key => {
                                if (key.startsWith('edit-img')) localStorage.removeItem(key);
                            });
                            location.reload();
                        }
                    };
                }
            };

            tabs.forEach(t => t.onclick = () => switchTab(t.dataset.tab));
            switchTab('colors');

            document.getElementById('close-design').onclick = () => { window.location.hash = ''; activateDesignMode(); };
            document.getElementById('save-design').onclick = () => { window.location.hash = ''; activateDesignMode(); };
            document.getElementById('reset-design').onclick = () => { if (confirm('Reset all design data?')) { localStorage.clear(); location.reload(); } };

            const editableTextSelector = 'h1, h2, h3, h4, p, span, strong, .logo-part, .main-nav a, .btn, .line, .line-alt';
            const allPossible = document.querySelectorAll(editableTextSelector);
            const editableText = Array.from(allPossible).filter(el => {
                return !Array.from(el.children).some(child => child.matches(editableTextSelector));
            });

            const selectedTextGroup = document.getElementById('selected-text-group');
            const selectedPicker = document.getElementById('picker-selected-text');
            const selectedHoverPicker = document.getElementById('picker-selected-hover');
            const sectionBgPicker = document.getElementById('picker-section-bg');
            let currentFocusedElement = null;
            let currentFocusedSection = null;

            const showSaved = () => {
                let indicator = document.getElementById('save-status');
                if (!indicator) {
                    indicator = document.createElement('div');
                    indicator.id = 'save-status';
                    indicator.style.cssText = 'position: fixed; top: 100px; right: 40px; color: var(--color-accent); font-weight: 800; font-size: 0.7rem; z-index: 10001; pointer-events: none; opacity: 0; transition: opacity 0.3s;';
                    indicator.innerHTML = 'CHANGES SAVED ✓';
                    document.body.appendChild(indicator);
                }
                indicator.style.opacity = '1';
                setTimeout(() => indicator.style.opacity = '0', 2000);
            };

            editableText.forEach((el, index) => {
                el.contentEditable = "true";
                el.style.pointerEvents = "auto";
                el.addEventListener('input', () => {
                    const currentTheme = body.getAttribute('data-theme') || 'light';
                    localStorage.setItem(`edit-content-${window.location.pathname}-${index}-${currentTheme}`, el.innerHTML);
                    showSaved();
                });
                el.addEventListener('click', (e) => {
                    if (!document.body.classList.contains('design-mode')) return;
                    e.stopPropagation();
                    if (el.tagName === 'A') e.preventDefault();
                    el.focus();
                    document.querySelectorAll('.editing-now').forEach(en => en.classList.remove('editing-now'));
                    document.querySelectorAll('.editing-section').forEach(es => es.classList.remove('editing-section'));
                    el.classList.add('editing-now');
                    currentFocusedElement = el;
                    selectedPicker.value = rgbToHex(window.getComputedStyle(el).color);
                    const customHover = el.style.getPropertyValue('--custom-hover-color');
                    selectedHoverPicker.value = customHover ? rgbToHex(customHover) : '#c48c31';
                    currentFocusedSection = el.closest('section, header, footer');
                    if (currentFocusedSection) {
                        currentFocusedSection.classList.add('editing-section');
                        sectionBgPicker.value = rgbToHex(window.getComputedStyle(currentFocusedSection).backgroundColor);
                    }
                    selectedTextGroup.style.display = 'flex';
                    document.getElementById('item-selected-text').style.display = 'flex';
                    document.getElementById('item-selected-hover').style.display = 'flex';
                });
            });

            document.querySelectorAll('section, header, footer').forEach(sec => {
                sec.addEventListener('click', (e) => {
                    if (!document.body.classList.contains('design-mode')) return;
                    if (e.target.isContentEditable) return;
                    e.stopPropagation();
                    document.querySelectorAll('.editing-now').forEach(en => en.classList.remove('editing-now'));
                    document.querySelectorAll('.editing-section').forEach(es => es.classList.remove('editing-section'));
                    sec.classList.add('editing-section');
                    currentFocusedSection = sec;
                    currentFocusedElement = null;
                    sectionBgPicker.value = rgbToHex(window.getComputedStyle(sec).backgroundColor);
                    selectedTextGroup.style.display = 'flex';
                    document.getElementById('item-selected-text').style.display = 'none';
                    document.getElementById('item-selected-hover').style.display = 'none';
                });
            });

            selectedPicker.addEventListener('input', (e) => {
                if (currentFocusedElement) {
                    const color = e.target.value;
                    currentFocusedElement.style.setProperty('color', color, 'important');
                    const index = Array.from(document.querySelectorAll(editableTextSelector)).indexOf(currentFocusedElement);
                    const currentTheme = body.getAttribute('data-theme') || 'light';
                    localStorage.setItem(`edit-color-${window.location.pathname}-${index}-${currentTheme}`, color);
                }
            });

            selectedHoverPicker.addEventListener('input', (e) => {
                if (currentFocusedElement) {
                    const color = e.target.value;
                    currentFocusedElement.style.setProperty('--custom-hover-color', color);
                    currentFocusedElement.setAttribute('data-custom-hover', 'true');
                    const index = Array.from(editableText).indexOf(currentFocusedElement);
                    const currentTheme = body.getAttribute('data-theme') || 'light';
                    localStorage.setItem(`edit-hover-${window.location.pathname}-${index}-${currentTheme}`, color);
                }
            });

            sectionBgPicker.addEventListener('input', (e) => {
                if (currentFocusedSection) {
                    const color = e.target.value;
                    currentFocusedSection.style.backgroundColor = color;
                    const theme = body.getAttribute('data-theme') || 'light';
                    const id = currentFocusedSection.id || (currentFocusedSection.tagName === 'HEADER' ? 'header' : currentFocusedSection.tagName === 'FOOTER' ? 'footer' : 'hero');
                    localStorage.setItem(`edit-section-bg-${window.location.pathname}-${id}-${theme}`, color);
                }
            });

            const editableImages = document.querySelectorAll('img:not(.logo-img)');
            let fileInput = document.getElementById('design-file-input');
            if (!fileInput) {
                fileInput = document.createElement('input');
                fileInput.type = 'file';
                fileInput.id = 'design-file-input';
                fileInput.accept = 'image/*';
                fileInput.style.display = 'none';
                document.body.appendChild(fileInput);
            }

            editableImages.forEach((img, index) => {
                img.classList.add('img-editable');
                const trigger = img.parentElement;
                if (trigger) {
                    trigger.style.cursor = 'pointer';
                    trigger.onclick = (e) => {
                        if (!document.body.classList.contains('design-mode')) return;
                        e.preventDefault(); e.stopPropagation();
                        fileInput.onchange = (event) => {
                            const file = event.target.files[0];
                            if (file && file.size <= 2 * 1024 * 1024) {
                                const reader = new FileReader();
                                reader.onload = (re) => {
                                    img.src = re.target.result;
                                    const theme = body.getAttribute('data-theme') || 'light';
                                    localStorage.setItem(`edit-img-${window.location.pathname}-${index}-${theme}`, re.target.result);
                                    showSaved();
                                };
                                reader.readAsDataURL(file);
                            }
                        };
                        fileInput.click();
                    };
                }
            });

            if (!document.getElementById('edit-style-runtime')) {
                const s = document.createElement('style');
                s.id = 'edit-style-runtime';
                s.innerHTML = `
                    .editing-now { outline: 2px solid var(--color-secondary) !important; outline-offset: 4px; border-radius: 4px; }
                    .editing-section { outline: 3px solid var(--color-accent) !important; outline-offset: -3px; }
                    .img-editable:hover { outline: 2px dashed var(--color-accent); outline-offset: 2px; }
                    [data-custom-hover]:hover { color: var(--custom-hover-color) !important; }
                `;
                document.head.appendChild(s);
            }
        }
    } else {
        document.body.classList.remove('design-mode');
        document.querySelectorAll('.edit-mode-indicator, .design-panel, #save-status').forEach(e => e.remove());
        document.querySelectorAll('[contenteditable="true"]').forEach(el => el.contentEditable = "false");
        document.querySelectorAll('.img-editable').forEach(el => el.classList.remove('img-editable'));
        const runtimeStyle = document.getElementById('edit-style-runtime');
        if (runtimeStyle) runtimeStyle.remove();
    }
};

const rgbToHex = (rgb) => {
    if (!rgb || rgb.startsWith('rgba(0, 0, 0, 0)')) return '#000000';
    const vals = rgb.match(/\d+/g);
    if (!vals) return '#000000';
    return "#" + vals.slice(0, 3).map(x => parseInt(x).toString(16).padStart(2, '0')).join("");
};

const initColorPickers = () => {
    const root = document.documentElement;
    [{ id: 'picker-bg', var: '--color-bg' }, { id: 'picker-accent', var: '--color-secondary' }, { id: 'picker-hero-overlay', var: '--hero-overlay-color' }].forEach(p => {
        const el = document.getElementById(p.id);
        if (!el) return;
        el.oninput = (e) => {
            const val = e.target.value;
            root.style.setProperty(p.var, val);
            const theme = body.getAttribute('data-theme') || 'light';
            localStorage.setItem(`bespoke-style-${p.var}-${theme}`, val);
        };
    });
};

const initSectionPickers = () => {
    ['about', 'menu', 'contact'].forEach(id => {
        const el = document.getElementById(`picker-section-${id}`);
        const sec = document.getElementById(id);
        if (!el || !sec) return;
        el.oninput = (e) => {
            const color = e.target.value;
            sec.style.backgroundColor = color;
            const theme = body.getAttribute('data-theme') || 'light';
            localStorage.setItem(`edit-section-bg-${window.location.pathname}-${id}-${theme}`, color);
        };
    });
};

const initOverrides = () => {
    const theme = body.getAttribute('data-theme') || 'light';
    const root = document.documentElement;
    ['--color-bg', '--color-secondary', '--hero-overlay-color'].forEach(v => {
        const saved = localStorage.getItem(`bespoke-style-${v}-${theme}`);
        if (saved) root.style.setProperty(v, saved);
    });
    const editableTextSelector = 'h1, h2, h3, h4, p, span, strong, .logo-part, .main-nav a, .btn, .line, .line-alt';
    document.querySelectorAll(editableTextSelector).forEach((el, index) => {
        const color = localStorage.getItem(`edit-color-${window.location.pathname}-${index}-${theme}`);
        if (color) el.style.setProperty('color', color, 'important');
        const content = localStorage.getItem(`edit-content-${window.location.pathname}-${index}-${theme}`);
        if (content) el.innerHTML = content;
        const hover = localStorage.getItem(`edit-hover-${window.location.pathname}-${index}-${theme}`);
        if (hover) {
            el.style.setProperty('--custom-hover-color', hover);
            el.setAttribute('data-custom-hover', 'true');
        }
    });
    document.querySelectorAll('section, header, footer').forEach(sec => {
        const id = sec.id || (sec.tagName === 'HEADER' ? 'header' : sec.tagName === 'FOOTER' ? 'footer' : 'hero');
        const bg = localStorage.getItem(`edit-section-bg-${window.location.pathname}-${id}-${theme}`);
        if (bg) sec.style.backgroundColor = bg;
    });
    document.querySelectorAll('img:not(.logo-img)').forEach((img, index) => {
        const saved = localStorage.getItem(`edit-img-${window.location.pathname}-${index}-${theme}`);
        if (saved) img.src = saved;
    });
};

window.addEventListener('hashchange', activateDesignMode);
initOverrides();
activateDesignMode();

const initCursor = () => {
    if (document.querySelector('.custom-cursor-dot')) return;
    const dot = document.createElement('div');
    dot.className = 'custom-cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'custom-cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    body.classList.add('has-custom-cursor');
    window.addEventListener('mousemove', (e) => {
        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';
        ring.style.left = e.clientX + 'px';
        ring.style.top = e.clientY + 'px';
    });
    const updateHovers = () => {
        document.querySelectorAll('a, button, .btn, .img-editable, [contenteditable="true"]').forEach(t => {
            t.onmouseenter = () => ring.classList.add('hover-link');
            t.onmouseleave = () => ring.classList.remove('hover-link');
        });
    };
    updateHovers();
    setInterval(updateHovers, 2000);
};
initCursor();
