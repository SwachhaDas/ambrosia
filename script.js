// ========== PRELOADER ==========
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    const loadingText = document.querySelector('.loading-text');
    
    // Animate loading text characters
    const chars = loadingText.querySelectorAll('.char');
    chars.forEach((char, index) => {
        char.style.setProperty('--char-index', index);
        char.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Hide preloader after 2 seconds
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
            
            // Initialize all animations after preloader
            initAllAnimations();
        }, 500);
    }, 2000);
});

// ========== INITIALIZE ALL ANIMATIONS ==========
function initAllAnimations() {
    initNavigation();
    initMenuFilter();
    initReservationForm();
    initCounters();
    initScrollAnimations();
    initThemeToggle();
    initQuickView();
    initCurrentYear();
}

// ========== MOBILE NAVIGATION ==========
function initNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    mobileToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Toggle body scroll
        document.body.style.overflow = 
            this.classList.contains('active') ? 'hidden' : 'auto';
    });
    
    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
    
    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function activateNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', activateNavLink);
}

// ========== MENU FILTERING ==========
function initMenuFilter() {
    const filterTabs = document.querySelectorAll('.category-tab');
    const menuItems = document.querySelectorAll('.menu-item');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            const filter = this.getAttribute('data-category');
            
            // Filter menu items
            menuItems.forEach(item => {
                const categories = item.getAttribute('data-category');
                
                if (filter === 'all' || categories.includes(filter)) {
                    item.style.display = 'block';
                    
                    // Animation for showing
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    // Animation for hiding
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ========== RESERVATION FORM ==========
function initReservationForm() {
    const royalForm = document.getElementById('royalForm');
    
    if (royalForm) {
        // Set minimum date to today
        const dateInput = document.getElementById('date');
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        dateInput.value = today;
        
        // Set minimum time to current time
        const timeInput = document.getElementById('time');
        const now = new Date();
        const currentHour = now.getHours().toString().padStart(2, '0');
        const currentMinute = now.getMinutes().toString().padStart(2, '0');
        timeInput.min = `${currentHour}:${currentMinute}`;
        timeInput.value = `${currentHour}:${currentMinute}`;
        
        // Form submission
        royalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = document.getElementById('name').value;
            
            // Create royal confirmation modal
            const modal = document.createElement('div');
            modal.className = 'royal-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-crown">
                        <i class="fas fa-crown"></i>
                    </div>
                    <h3>Royal Confirmation!</h3>
                    <p>Your Majesty <span class="royal-name">${name}</span>,</p>
                    <p>Your royal table has been secured. Our butler will contact you shortly for confirmation.</p>
                    <button class="modal-close">
                        <i class="fas fa-times"></i> Dismiss
                    </button>
                </div>
            `;
            
            // Style modal
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                backdrop-filter: blur(10px);
            `;
            
            const modalContent = modal.querySelector('.modal-content');
            modalContent.style.cssText = `
                background: linear-gradient(135deg, #0a0a0a, #1a1a1a);
                border: 2px solid var(--royal-gold);
                border-radius: 20px;
                padding: 50px;
                text-align: center;
                max-width: 500px;
                width: 90%;
                box-shadow: 0 20px 60px rgba(128, 0, 32, 0.5);
                animation: modalAppear 0.5s ease-out;
            `;
            
            // Add CSS animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes modalAppear {
                    0% { opacity: 0; transform: scale(0.8) translateY(-50px); }
                    100% { opacity: 1; transform: scale(1) translateY(0); }
                }
            `;
            document.head.appendChild(style);
            
            modal.querySelector('.modal-crown').style.cssText = `
                font-size: 4rem;
                color: var(--royal-gold);
                margin-bottom: 20px;
                animation: crownBounce 2s ease-in-out infinite;
            `;
            
            modal.querySelector('h3').style.cssText = `
                color: var(--royal-ivory);
                font-size: 2rem;
                margin-bottom: 20px;
                font-family: 'Cormorant Garamond', serif;
            `;
            
            modal.querySelectorAll('p').forEach(p => {
                p.style.cssText = `
                    color: var(--royal-silver);
                    margin-bottom: 15px;
                    line-height: 1.6;
                `;
            });
            
            modal.querySelector('.royal-name').style.cssText = `
                color: var(--royal-gold);
                font-weight: bold;
            `;
            
            modal.querySelector('.modal-close').style.cssText = `
                background: linear-gradient(45deg, var(--royal-burgundy), var(--royal-purple));
                color: var(--royal-ivory);
                border: 2px solid var(--royal-gold);
                padding: 12px 30px;
                border-radius: 30px;
                font-weight: 600;
                cursor: pointer;
                margin-top: 20px;
                display: inline-flex;
                align-items: center;
                gap: 10px;
                transition: all 0.3s;
            `;
            
            document.body.appendChild(modal);
            
            // Close modal
            modal.querySelector('.modal-close').addEventListener('click', () => {
                modal.style.opacity = '0';
                modal.style.transform = 'scale(0.9)';
                
                setTimeout(() => {
                    modal.remove();
                    style.remove();
                }, 300);
            });
            
            // Close on background click
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.querySelector('.modal-close').click();
                }
            });
            
            // Reset form
            royalForm.reset();
            dateInput.value = today;
            timeInput.value = `${currentHour}:${currentMinute}`;
            
            // Auto close after 10 seconds
            setTimeout(() => {
                if (modal.parentNode) {
                    modal.querySelector('.modal-close').click();
                }
            }, 10000);
        });
    }
}

// ========== ANIMATED COUNTERS ==========
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target + (target >= 1000 ? '+' : '+');
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current) + (target >= 1000 ? '+' : '+');
                    }
                }, 16);
                
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.menu-item, .stat-card, .feature, .gallery-item, .contact-item'
    );
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
}

// ========== THEME TOGGLE ==========
function initThemeToggle() {
    const themeBtn = document.querySelector('.royal-theme');
    
    if (themeBtn) {
        themeBtn.addEventListener('click', function() {
            document.body.classList.toggle('light-royal');
            
            // Change icon
            const icon = this.querySelector('i');
            if (document.body.classList.contains('light-royal')) {
                icon.classList.remove('fa-palette');
                icon.classList.add('fa-moon');
                
                // Add light theme styles
                const lightStyles = `
                    body.light-royal {
                        background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%);
                        color: #333;
                    }
                    
                    body.light-royal .royal-nav {
                        background: rgba(255, 255, 255, 0.95);
                        border-bottom-color: rgba(212, 175, 55, 0.3);
                    }
                    
                    body.light-royal .nav-link {
                        color: #333;
                    }
                    
                    body.light-royal .section-title {
                        color: #222;
                    }
                `;
                
                let styleTag = document.getElementById('light-theme-styles');
                if (!styleTag) {
                    styleTag = document.createElement('style');
                    styleTag.id = 'light-theme-styles';
                    styleTag.textContent = lightStyles;
                    document.head.appendChild(styleTag);
                }
            } else {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-palette');
                
                // Remove light theme styles
                const styleTag = document.getElementById('light-theme-styles');
                if (styleTag) {
                    styleTag.remove();
                }
            }
        });
    }
}

// ========== QUICK VIEW MODAL ==========
function initQuickView() {
    const quickViewBtns = document.querySelectorAll('.quick-view');
    
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const menuItem = this.closest('.menu-item');
            const title = menuItem.querySelector('h3').textContent;
            const price = menuItem.querySelector('.item-price').textContent;
            const description = menuItem.querySelector('p').textContent;
            const imageSrc = menuItem.querySelector('img').src;
            
            // Create quick view modal
            const modal = document.createElement('div');
            modal.className = 'quick-modal';
            modal.innerHTML = `
                <div class="quick-content">
                    <button class="quick-close">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="quick-image">
                        <img src="${imageSrc}" alt="${title}">
                    </div>
                    <div class="quick-details">
                        <h3>${title}</h3>
                        <div class="quick-price">${price}</div>
                        <p>${description}</p>
                        <div class="quick-actions">
                            <button class="quick-order">
                                <i class="fas fa-crown"></i> Order Now
                            </button>
                            <button class="quick-call">
                                <i class="fas fa-phone"></i> Call to Order
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // Style modal
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                backdrop-filter: blur(10px);
                animation: fadeIn 0.3s ease;
            `;
            
            // Close modal
            modal.querySelector('.quick-close').addEventListener('click', () => {
                modal.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => modal.remove(), 300);
            });
            
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.querySelector('.quick-close').click();
                }
            });
            
            // Order button action
            modal.querySelector('.quick-order').addEventListener('click', () => {
                alert(`Order placed for ${title}!`);
                modal.querySelector('.quick-close').click();
            });
            
            // Call button action
            modal.querySelector('.quick-call').addEventListener('click', () => {
                window.location.href = 'tel:+880173143670';
            });
        });
    });
}

// ========== CURRENT YEAR IN FOOTER ==========
function initCurrentYear() {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

// ========== ROYAL ACTIONS ==========
document.addEventListener('DOMContentLoaded', function() {
    // Call button
    const callBtn = document.querySelector('.royal-call-btn');
    if (callBtn) {
        callBtn.addEventListener('click', () => {
            window.location.href = 'tel:+880173143670';
        });
    }
    
    // WhatsApp button
    const whatsappBtn = document.querySelector('.royal-whatsapp');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', () => {
            window.open('https://wa.me/880173143670', '_blank');
        });
    }
    
    // Initialize floating delicacies animation
    const delicacies = document.querySelectorAll('.delicacy');
    delicacies.forEach((delicacy, index) => {
        delicacy.style.setProperty('--i', index + 1);
    });
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.royal-nav');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.backdropFilter = 'blur(15px)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.royal-nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ========== CONSOLE GREETING ==========
console.log('%c👑 AMBROSIA RESTAURANT 👑', 'color: #FFD700; font-size: 24px; font-weight: bold;');
console.log('%cWelcome to Royal Fine Dining Experience', 'color: #D4AF37; font-size: 16px;');
console.log('%c📍 Dhaka, Bangladesh | 📞 +88-01713143670', 'color: #C0C0C0;');