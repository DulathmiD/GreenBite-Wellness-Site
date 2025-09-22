let currentQuoteIndex = 0;
let currentTipSet = 0;
let tipSets = [];

// Health tips data 
const healthTipsData = [
    {
        icon: "💧",
        title: "Stay Hydrated",
        content: "Drink at least 8 glasses of water daily. Proper hydration boosts energy, improves skin health, and aids digestion.",
        meta: "Hydration Tip"
    },
    {
        icon: "🥗",
        title: "Eat the Rainbow",
        content: "Include colorful fruits and vegetables in every meal. Different colors provide different nutrients your body needs.",
        meta: "Nutrition Tip"
    },
    {
        icon: "🚶‍♀️",
        title: "Move Every Hour",
        content: "Take a 5-minute walk every hour. Regular movement improves circulation and reduces the risk of chronic diseases.",
        meta: "Fitness Tip"
    },
    {
        icon: "😴",
        title: "Prioritize Sleep",
        content: "Aim for 7-9 hours of quality sleep. Good sleep strengthens immunity and improves mental clarity.",
        meta: "Wellness Tip"
    },
    {
        icon: "🧘‍♀️",
        title: "Practice Mindfulness",
        content: "Take 10 minutes daily for deep breathing or meditation. Mindfulness reduces stress and improves focus.",
        meta: "Mental Health Tip"
    },
    {
        icon: "🥜",
        title: "Healthy Snacking",
        content: "Choose nuts, fruits, or yogurt over processed snacks. Healthy snacks maintain energy levels throughout the day.",
        meta: "Nutrition Tip"
    },
    {
        icon: "☀️",
        title: "Get Sunlight",
        content: "Spend 15-20 minutes in sunlight daily. Sunlight helps your body produce vitamin D and improves mood.",
        meta: "Wellness Tip"
    },
    {
        icon: "🍯",
        title: "Natural Sweeteners",
        content: "Replace refined sugar with honey, dates, or maple syrup. Natural sweeteners provide minerals and antioxidants.",
        meta: "Nutrition Tip"
    },
    {
        icon: "💪",
        title: "Strength Training",
        content: "Include strength exercises 2-3 times per week. Building muscle improves metabolism and bone health.",
        meta: "Fitness Tip"
    }
];

// Health quotes for rotation
const healthQuotes = [
    "Your health is your wealth - invest in it daily",
    "Small healthy choices lead to big life changes",
    "Nourish your body, nurture your soul",
    "Every meal is a new opportunity to fuel your best self",
    "Healthy living is a journey, not a destination"
];

// Utility function to get day of year
function getDayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeHeroQuotes();
    initializeHealthTips();
    initializeNewsletter();
    initializeScrollEffects();
    initializeAnimations();
    initializeFooterLinks();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Hero quotes rotation
function initializeHeroQuotes() {
    const quotes = document.querySelectorAll('.quote');
    
    if (quotes.length === 0) return;
    
    function rotateQuotes() {
        quotes[currentQuoteIndex].classList.remove('active');
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        quotes[currentQuoteIndex].classList.add('active');
    }
    
    // Rotate quotes every 4 seconds
    setInterval(rotateQuotes, 4000);
}

// Health tips functionality
function initializeHealthTips() {
    generateTipSets();
    displayCurrentTips();
    setupTipNavigation();
}

function generateTipSets() {
    // Create sets of 3 tips each
    for (let i = 0; i < healthTipsData.length; i += 3) {
        tipSets.push(healthTipsData.slice(i, i + 3));
    }
    
    // Use day of year to determine which set to show initially
    const dayOfYear = getDayOfYear();
    currentTipSet = dayOfYear % tipSets.length;
}

function displayCurrentTips() {
    const tipsContainer = document.getElementById('healthTips');
    const indicatorsContainer = document.getElementById('tipIndicators');
    
    if (!tipsContainer || !tipSets.length) return;
    
    // Clear existing content
    tipsContainer.innerHTML = '';
    indicatorsContainer.innerHTML = '';
    
    // Display current tip set
    const currentTips = tipSets[currentTipSet];
    currentTips.forEach(tip => {
        const tipCard = createTipCard(tip);
        tipsContainer.appendChild(tipCard);
    });
    
    // Create indicators
    tipSets.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.className = `tip-indicator ${index === currentTipSet ? 'active' : ''}`;
        indicator.addEventListener('click', () => switchToTipSet(index));
        indicatorsContainer.appendChild(indicator);
    });
    
    // Add fade-in animation
    setTimeout(() => {
        tipsContainer.classList.add('fade-in-up');
    }, 100);
}

function createTipCard(tip) {
    const card = document.createElement('div');
    card.className = 'tip-card';
    card.innerHTML = `
        <div class="tip-icon">${tip.icon}</div>
        <h3 class="tip-title">${tip.title}</h3>
        <p class="tip-content">${tip.content}</p>
        <div class="tip-meta">${tip.meta}</div>
    `;
    return card;
}

function setupTipNavigation() {
    const prevBtn = document.getElementById('prevTip');
    const nextBtn = document.getElementById('nextTip');
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            currentTipSet = currentTipSet > 0 ? currentTipSet - 1 : tipSets.length - 1;
            displayCurrentTips();
        });
        
        nextBtn.addEventListener('click', () => {
            currentTipSet = (currentTipSet + 1) % tipSets.length;
            displayCurrentTips();
        });
    }
}

function switchToTipSet(index) {
    currentTipSet = index;
    displayCurrentTips();
}

// Newsletter functionality
function initializeNewsletter() {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('newsletterEmail');
    const message = document.getElementById('newsletterMessage');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        
        if (validateEmail(email)) {
            // Get existing subscribers from localStorage
            const subscribers = getStoredEmails();
            
            if (subscribers.includes(email)) {
                showMessage('You are already subscribed to our newsletter!', 'error');
            } else {
                // Add new subscriber to localStorage
                subscribers.push({
                    email: email,
                    subscribed: new Date().toISOString(),
                    status: 'active'
                });
                
                try {
                    localStorage.setItem('greenbite_newsletter_subscribers', JSON.stringify(subscribers));
                    showMessage('Welcome to the GreenBite family! Check your email for a confirmation. 🌱', 'success');
                    emailInput.value = '';
                    
                    // Add celebration effect
                    celebrateSubscription();
                    
                    // Log success for debugging
                    console.log('Newsletter subscription successful:', email);
                    console.log('Total subscribers:', subscribers.length);
                    
                } catch (error) {
                    console.error('Error saving to localStorage:', error);
                    showMessage('Subscription successful! Thank you for joining us.', 'success');
                    emailInput.value = '';
                }
            }
        } else {
            showMessage('Please enter a valid email address.', 'error');
        }
    });
    
    function showMessage(text, type) {
        if (!message) return;
        
        message.textContent = text;
        message.className = `newsletter-message ${type}`;
        
        // Auto-hide message after 5 seconds
        setTimeout(() => {
            message.className = 'newsletter-message';
            message.textContent = '';
        }, 5000);
    }
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length > 5 && email.length < 255;
}

function getStoredEmails() {
    try {
        const stored = localStorage.getItem('greenbite_newsletter_subscribers');
        const parsed = stored ? JSON.parse(stored) : [];
        
        // Handle legacy format (array of strings) and convert to new format
        if (parsed.length > 0 && typeof parsed[0] === 'string') {
            return parsed.map(email => ({
                email: email,
                subscribed: new Date().toISOString(),
                status: 'active'
            }));
        }
        
        // Return array of email strings for comparison
        return parsed.map(subscriber => 
            typeof subscriber === 'string' ? subscriber : subscriber.email
        );
    } catch (error) {
        console.warn('Could not read from localStorage:', error);
        return [];
    }
}

function celebrateSubscription() {
    const form = document.getElementById('newsletterForm');
    const btn = document.querySelector('.newsletter-btn');
    
    if (form && btn) {
        // Button success animation
        btn.style.transform = 'scale(0.95)';
        btn.style.background = 'linear-gradient(135deg, #16a34a, #22c55e)';
        
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
            btn.style.background = '';
        }, 200);
        
        // Form celebration effect
        form.style.transform = 'scale(1.02)';
        form.style.transition = 'transform 0.3s ease';
        
        setTimeout(() => {
            form.style.transform = 'scale(1)';
        }, 300);
    }
}

// Scroll effects and animations
function initializeScrollEffects() {
    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    // Scroll reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    document.querySelectorAll('.tip-card, .section-title').forEach(el => {
        observer.observe(el);
    });
}

// Initialize various animations
function initializeAnimations() {
    // Add hover effects to cards
    document.querySelectorAll('.tip-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroImage = document.querySelector('.hero-img');
        
        if (hero && heroImage) {
            const rate = scrolled * -0.5;
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    });
    
    // Button click animations
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Utility function for reuse across pages - stores user preferences
function storeUserPreference(key, value) {
    try {
        localStorage.setItem(`greenbite_${key}`, JSON.stringify(value));
    } catch (error) {
        console.warn('Could not save to localStorage:', error);
    }
}

// Utility function for reuse across pages - gets user preferences
function getUserPreference(key, defaultValue = null) {
    try {
        const stored = localStorage.getItem(`greenbite_${key}`);
        return stored ? JSON.parse(stored) : defaultValue;
    } catch (error) {
        console.warn('Could not read from localStorage:', error);
        return defaultValue;
    }
}

// Performance optimization - lazy loading for images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('loading');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        img.classList.add('loading');
        imageObserver.observe(img);
    });
}

// Call lazy loading on DOM content loaded
document.addEventListener('DOMContentLoaded', initializeLazyLoading);

// Footer links functionality
function initializeFooterLinks() {
    const newsletterLink = document.getElementById('scrollToNewsletter');
    
    if (newsletterLink) {
        newsletterLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Find the newsletter section in the footer
            const newsletterSection = document.querySelector('.footer-newsletter');
            
            if (newsletterSection) {
                // Smooth scroll to the newsletter section
                newsletterSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
                
                // Add a subtle highlight effect to draw attention
                const emailInput = document.getElementById('newsletterEmail');
                if (emailInput) {
                    // Focus on the email input after scrolling
                    setTimeout(() => {
                        emailInput.focus();
                        
                        // Add a subtle glow effect temporarily
                        emailInput.style.boxShadow = '0 0 0 3px rgba(74, 222, 128, 0.3)';
                        setTimeout(() => {
                            emailInput.style.boxShadow = '';
                        }, 2000);
                    }, 500);
                }
            }
        });
    }
}

// Export functions for use in other pages
window.GreenBiteUtils = {
    storeUserPreference,
    getUserPreference,
    validateEmail,
    getDayOfYear
};