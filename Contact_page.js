document.addEventListener('DOMContentLoaded', function() {
    // Initialize navigation (hamburger menu)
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
    
    // Initialize footer functionality
    initializeNewsletter();
    initializeFooterLinks();
    
    // Initialize contact form validation
    setupRealTimeValidation();
    setupContactForm();
    setupFileHandling();
    setupFAQ();
});

// Contact Form Setup
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const resetBtn = document.getElementById('resetBtn');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    
    if (!contactForm) return;
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateContactForm()) {
            // Show loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                // Hide error, show success
                errorMessage.style.display = 'none';
                successMessage.style.display = 'block';
                
                // Store form data in localStorage
                const formData = new FormData(contactForm);
                const contactData = {
                    firstName: formData.get('firstName'),
                    lastName: formData.get('lastName'),
                    email: formData.get('email'),
                    phone: formData.get('phone'),
                    subject: formData.get('subject'),
                    message: formData.get('message'),
                    newsletter: formData.get('newsletter') === 'on',
                    timestamp: new Date().toISOString()
                };
                
                let contacts = JSON.parse(localStorage.getItem('greenbite_contacts') || '[]');
                contacts.push(contactData);
                localStorage.setItem('greenbite_contacts', JSON.stringify(contacts));
                
                // Reset form
                contactForm.reset();
                clearAllErrors();
                
                // Remove loading state
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                
                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth' });
                
            }, 2000);
        }
    });
    
    // Reset button
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            clearAllErrors();
            successMessage.style.display = 'none';
            errorMessage.style.display = 'none';
        });
    }
}

// Form Validation
function setupRealTimeValidation() {
    const fields = {
        firstName: {
            validate: (value) => {
                if (!value.trim()) return 'First name is required';
                if (value.trim().length < 2) return 'First name must be at least 2 characters';
                if (value.trim().length > 50) return 'First name must be less than 50 characters';
                return '';
            }
        },
        lastName: {
            validate: (value) => {
                if (!value.trim()) return 'Last name is required';
                if (value.trim().length < 2) return 'Last name must be at least 2 characters';
                if (value.trim().length > 50) return 'Last name must be less than 50 characters';
                return '';
            }
        },
        email: {
            validate: (value) => {
                if (!value.trim()) return 'Email is required';
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) return 'Please enter a valid email address';
                return '';
            }
        },
        phone: {
            validate: (value) => {
                if (value.trim() && value.trim().length < 10) return 'Phone number must be at least 10 digits';
                return '';
            }
        },
        subject: {
            validate: (value) => {
                if (!value) return 'Please select a subject';
                return '';
            }
        },
        message: {
            validate: (value) => {
                if (!value.trim()) return 'Message is required';
                if (value.trim().length < 10) return 'Message must be at least 10 characters';
                if (value.trim().length > 1000) return 'Message must be less than 1000 characters';
                return '';
            }
        },
        privacy: {
            validate: (element) => {
                if (!element.checked) return 'You must agree to the privacy policy';
                return '';
            }
        }
    };
    
    // Setup real-time validation for each field
    Object.keys(fields).forEach(fieldName => {
        const element = document.getElementById(fieldName);
        if (element) {
            const validator = fields[fieldName];
            
            element.addEventListener('blur', () => {
                let error = '';
                if (fieldName === 'privacy') {
                    error = validator.validate(element);
                } else {
                    error = validator.validate(element.value);
                }
                
                if (error) {
                    showFieldError(fieldName, error);
                } else {
                    clearFieldError(fieldName);
                }
            });
            
            if (fieldName !== 'privacy') {
                element.addEventListener('input', () => {
                    if (hasFieldError(fieldName)) {
                        const error = validator.validate(element.value);
                        if (!error) {
                            clearFieldError(fieldName);
                        }
                    }
                });
            }
        }
    });
}

function validateContactForm() {
    const fields = ['firstName', 'lastName', 'email', 'phone', 'subject', 'message'];
    let isValid = true;
    
    // Validate text fields
    fields.forEach(fieldName => {
        const element = document.getElementById(fieldName);
        if (element) {
            const error = getFieldValidationError(fieldName, element.value);
            if (error) {
                showFieldError(fieldName, error);
                isValid = false;
            } else {
                clearFieldError(fieldName);
            }
        }
    });
    
    // Validate privacy checkbox
    const privacyElement = document.getElementById('privacy');
    if (privacyElement && !privacyElement.checked) {
        showFieldError('privacy', 'You must agree to the privacy policy');
        isValid = false;
    } else {
        clearFieldError('privacy');
    }
    
    return isValid;
}

function getFieldValidationError(fieldName, value) {
    switch (fieldName) {
        case 'firstName':
        case 'lastName':
            if (!value.trim()) return `${fieldName === 'firstName' ? 'First' : 'Last'} name is required`;
            if (value.trim().length < 2) return `${fieldName === 'firstName' ? 'First' : 'Last'} name must be at least 2 characters`;
            if (value.trim().length > 50) return `${fieldName === 'firstName' ? 'First' : 'Last'} name must be less than 50 characters`;
            return '';
        case 'email':
            if (!value.trim()) return 'Email is required';
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) return 'Please enter a valid email address';
            return '';
        case 'phone':
            if (value.trim() && value.trim().length < 10) return 'Phone number must be at least 10 digits';
            return '';
        case 'subject':
            if (!value) return 'Please select a subject';
            return '';
        case 'message':
            if (!value.trim()) return 'Message is required';
            if (value.trim().length < 10) return 'Message must be at least 10 characters';
            if (value.trim().length > 1000) return 'Message must be less than 1000 characters';
            return '';
        default:
            return '';
    }
}

function showFieldError(fieldName, message) {
    const errorElement = document.getElementById(fieldName + 'Error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('visible');
    }
}

function clearFieldError(fieldName) {
    const errorElement = document.getElementById(fieldName + 'Error');
    if (errorElement) {
        errorElement.classList.remove('visible');
    }
}

function hasFieldError(fieldName) {
    const errorElement = document.getElementById(fieldName + 'Error');
    return errorElement && errorElement.classList.contains('visible');
}

function clearAllErrors() {
    document.querySelectorAll('.form-error').forEach(error => {
        error.classList.remove('visible');
    });
}

// File Handling
function setupFileHandling() {
    const fileInput = document.getElementById('attachment');
    const fileList = document.getElementById('fileList');
    const fileContainer = document.querySelector('.file-input-container');
    
    if (!fileInput || !fileList || !fileContainer) return;
    
    let selectedFiles = [];
    
    fileInput.addEventListener('change', function(e) {
        handleFileSelection(e.target.files);
    });
    
    // Drag and drop
    fileContainer.addEventListener('dragover', function(e) {
        e.preventDefault();
        fileContainer.classList.add('dragover');
    });
    
    fileContainer.addEventListener('dragleave', function(e) {
        e.preventDefault();
        fileContainer.classList.remove('dragover');
    });
    
    fileContainer.addEventListener('drop', function(e) {
        e.preventDefault();
        fileContainer.classList.remove('dragover');
        handleFileSelection(e.dataTransfer.files);
    });
    
    function handleFileSelection(files) {
        for (let file of files) {
            if (file.size > 5 * 1024 * 1024) {
                alert(`File ${file.name} is too large. Maximum size is 5MB.`);
                continue;
            }
            
            const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowedTypes.includes(file.type)) {
                alert(`File ${file.name} is not supported. Please use JPG, PNG, PDF, DOC, or DOCX files.`);
                continue;
            }
            
            selectedFiles.push(file);
        }
        
        updateFileList();
    }
    
    function updateFileList() {
        fileList.innerHTML = '';
        
        selectedFiles.forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <span class="file-item-name">${file.name}</span>
                <span class="file-item-size">${formatFileSize(file.size)}</span>
                <button type="button" class="file-item-remove" data-index="${index}">×</button>
            `;
            fileList.appendChild(fileItem);
        });
        
        // Add remove listeners
        fileList.querySelectorAll('.file-item-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                selectedFiles.splice(index, 1);
                updateFileList();
            });
        });
    }
    
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
}

// FAQ Functionality
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                });
                
                // Toggle current item
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });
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
            const subscribers = getStoredEmails();
            
            if (subscribers.includes(email)) {
                showMessage('You are already subscribed to our newsletter!', 'error');
            } else {
                subscribers.push({
                    email: email,
                    subscribed: new Date().toISOString(),
                    status: 'active'
                });
                
                try {
                    localStorage.setItem('greenbite_newsletter_subscribers', JSON.stringify(subscribers));
                    showMessage('Welcome to the GreenBite family! Check your email for a confirmation.', 'success');
                    emailInput.value = '';
                    celebrateSubscription();
                } catch (error) {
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
        
        if (parsed.length > 0 && typeof parsed[0] === 'string') {
            return parsed.map(email => ({
                email: email,
                subscribed: new Date().toISOString(),
                status: 'active'
            }));
        }
        
        return parsed.map(subscriber => 
            typeof subscriber === 'string' ? subscriber : subscriber.email
        );
    } catch (error) {
        return [];
    }
}

function celebrateSubscription() {
    const form = document.getElementById('newsletterForm');
    const btn = document.querySelector('.newsletter-btn');
    
    if (form && btn) {
        btn.style.transform = 'scale(0.95)';
        btn.style.background = 'linear-gradient(135deg, #16a34a, #22c55e)';
        
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
            btn.style.background = '';
        }, 200);
        
        form.style.transform = 'scale(1.02)';
        form.style.transition = 'transform 0.3s ease';
        
        setTimeout(() => {
            form.style.transform = 'scale(1)';
        }, 300);
    }
}

// Footer links functionality
function initializeFooterLinks() {
    const newsletterLink = document.getElementById('scrollToNewsletter');
    
    if (newsletterLink) {
        newsletterLink.addEventListener('click', function(e) {
            e.preventDefault();
            const newsletterSection = document.querySelector('.footer-newsletter');
            
            if (newsletterSection) {
                newsletterSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
                
                const emailInput = document.getElementById('newsletterEmail');
                if (emailInput) {
                    setTimeout(() => {
                        emailInput.focus();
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