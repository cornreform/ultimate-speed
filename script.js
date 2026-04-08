/**
 * Ultimate Speed Limited - Main JavaScript
 * Ambient Luxury EV Website
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMobileMenu();
    initScrollAnimations();
    initVehicleGrid();
    initStatsCounter();
    initContactForm();
});

// ================================================
// Navigation
// ================================================

function initNavigation() {
    const nav = document.getElementById('nav');
    if (!nav) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}

// ================================================
// Mobile Menu
// ================================================

function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileMenu');
    const closeBtn = document.getElementById('mobileMenuClose');
    const links = menu.querySelectorAll('a');

    if (!toggle || !menu) return;

    const openMenu = () => {
        menu.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        menu.classList.remove('active');
        document.body.style.overflow = '';
    };

    toggle.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    
    links.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// ================================================
// Scroll Animations
// ================================================

function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        }
    );

    elements.forEach(el => observer.observe(el));
}

// ================================================
// Vehicle Grid
// ================================================

function initVehicleGrid() {
    const grid = document.getElementById('vehicleGrid');
    if (!grid) return;

    // Sample vehicle data
    const vehicles = [
        {
            id: 'VEH-001',
            brand: 'Toyota',
            model: 'bZ4X',
            year: 2023,
            price: 'HK$289,000',
            type: 'suv',
            specs: ['續航510km', '四驅', '全景天窗'],
            badge: 'NEW',
            image: 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800&q=80'
        },
        {
            id: 'VEH-002',
            brand: 'Lexus',
            model: 'RZ',
            year: 2023,
            price: 'HK$425,000',
            type: 'suv',
            specs: ['續航450km', '雙馬達', 'Mark Levinson'],
            badge: null,
            image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80'
        },
        {
            id: 'VEH-003',
            brand: 'Nissan',
            model: 'Ariya',
            year: 2023,
            price: 'HK$319,000',
            type: 'suv',
            specs: ['續航480km', 'e-4ORCE', 'ProPILOT'],
            badge: null,
            image: 'https://images.unsplash.com/photo-16146444772-0b3e9b56f5b3?w=800&q=80'
        },
        {
            id: 'VEH-004',
            brand: 'Toyota',
            model: 'bZ4X',
            year: 2024,
            price: 'HK$315,000',
            type: 'sedan',
            specs: ['續航500km', '單摩打', 'XLE配置'],
            badge: 'NEW',
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80'
        },
        {
            id: 'VEH-005',
            brand: 'Mazda',
            model: 'MX-30',
            year: 2023,
            price: 'HK$265,000',
            type: 'sedan',
            specs: ['續航256km', '對開門', 'eco內飾'],
            badge: null,
            image: 'https://images.unsplash.com/photo-1612825173281-9a193378527e?w=800&q=80'
        },
        {
            id: 'VEH-006',
            brand: 'Subaru',
            model: 'Solterra',
            year: 2023,
            price: 'HK$359,000',
            type: 'suv',
            specs: ['續航465km', '四驅', 'X-MODE'],
            badge: null,
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
        }
    ];

    // Render vehicles
    const renderVehicles = (filter = 'all') => {
        const filtered = filter === 'all' 
            ? vehicles 
            : vehicles.filter(v => v.type === filter);
        
        grid.innerHTML = filtered.map((v, i) => `
            <div class="vehicle-card animate-on-scroll" data-id="${v.id}" style="transition-delay: ${i * 100}ms">
                <div class="vehicle-image">
                    <img src="${v.image}" alt="${v.brand} ${v.model}" loading="lazy">
                    ${v.badge ? `<span class="vehicle-badge ${v.badge === 'SOLD' ? 'sold' : ''}">${v.badge}</span>` : ''}
                </div>
                <div class="vehicle-content">
                    <h3 class="vehicle-title">${v.year} ${v.brand} ${v.model}</h3>
                    <div class="vehicle-price">${v.price}</div>
                    <div class="vehicle-specs">
                        ${v.specs.map(s => `<span class="vehicle-spec">${s}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');

        // Re-observe new elements for scroll animation
        const newElements = grid.querySelectorAll('.animate-on-scroll');
        newElements.forEach(el => {
            el.classList.remove('visible');
            setTimeout(() => {
                const observer = new IntersectionObserver(
                    (entries) => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                entry.target.classList.add('visible');
                                observer.unobserve(entry.target);
                            }
                        });
                    },
                    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
                );
                observer.observe(el);
            }, 50);
        });
    };

    // Filter buttons
    const filters = document.querySelector('.vehicle-filters');
    if (filters) {
        filters.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                filters.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                renderVehicles(e.target.dataset.filter);
            }
        });
    }

    // Initial render
    renderVehicles();
}

// ================================================
// Stats Counter Animation
// ================================================

function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    if (!stats.length) return;

    const animateCounter = (element) => {
        const target = parseInt(element.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const update = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        };

        update();
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    stats.forEach(stat => observer.observe(stat));
}

// ================================================
// Contact Form
// ================================================

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const submitBtn = document.getElementById('submitBtn');
    const formSuccess = document.getElementById('formSuccess');
    
    const validateField = (input) => {
        const value = input.value.trim();
        const errorEl = document.getElementById(input.id + 'Error');
        let error = '';

        if (input.required && !value) {
            error = '此欄位為必填';
        } else if (input.type === 'email' && value && !isValidEmail(value)) {
            error = '請輸入有效的電郵地址';
        } else if (input.type === 'tel' && value && !isValidPhone(value)) {
            error = '請輸入有效的電話號碼';
        }

        if (error) {
            input.classList.add('error');
            input.classList.remove('valid');
        } else if (value) {
            input.classList.remove('error');
            input.classList.add('valid');
        } else {
            input.classList.remove('error', 'valid');
        }

        if (errorEl) errorEl.textContent = error;
        return !error;
    };

    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const isValidPhone = (phone) => {
        return /^[\d\s\-\+]{8,}$/.test(phone);
    };

    // Real-time validation on blur
    form.querySelectorAll('.form-input').forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });

    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate all required fields
        let isValid = true;
        form.querySelectorAll('.form-input[required]').forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) return;

        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual API call)
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Log form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            console.log('Form submitted:', data);

            // Show success message
            formSuccess.classList.add('show');
            form.reset();
            form.querySelectorAll('.form-input').forEach(input => {
                input.classList.remove('valid', 'error');
            });

            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.classList.remove('show');
            }, 5000);

        } catch (error) {
            console.error('Form submission error:', error);
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

// ================================================
// Smooth Scroll for Navigation Links
// ================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
