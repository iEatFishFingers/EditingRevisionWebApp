/**
 * Landing Page Interactions
 * Handles modal, form submission, and UI interactions
 */

// =============================================
// MODAL MANAGEMENT
// =============================================

class Modal {
    constructor(modalId) {
        this.modal = document.getElementById(modalId);
        this.overlay = document.getElementById('modalOverlay');
        this.closeBtn = document.getElementById('closeModal');

        this.init();
    }

    init() {
        // Close modal on overlay click
        if (this.overlay) {
            this.overlay.addEventListener('click', () => this.close());
        }

        // Close modal on close button click
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.close());
        }

        // Close modal on ESC key press
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen()) {
                this.close();
            }
        });
    }

    open() {
        if (this.modal) {
            this.modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scroll

            // Focus first input for accessibility
            const firstInput = this.modal.querySelector('input');
            if (firstInput) {
                setTimeout(() => firstInput.focus(), 100);
            }
        }
    }

    close() {
        if (this.modal) {
            this.modal.classList.remove('active');
            document.body.style.overflow = ''; // Restore scroll
        }
    }

    isOpen() {
        return this.modal && this.modal.classList.contains('active');
    }
}

// =============================================
// FORM VALIDATION & SUBMISSION
// =============================================

class LoginForm {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.emailInput = document.getElementById('email');
        this.passwordInput = document.getElementById('password');
        this.submitBtn = this.form?.querySelector('button[type="submit"]');

        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        // Real-time validation
        if (this.emailInput) {
            this.emailInput.addEventListener('blur', () => this.validateEmail());
        }

        if (this.passwordInput) {
            this.passwordInput.addEventListener('blur', () => this.validatePassword());
        }
    }

    validateEmail() {
        const email = this.emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            this.showError(this.emailInput, 'Email is required');
            return false;
        } else if (!emailRegex.test(email)) {
            this.showError(this.emailInput, 'Please enter a valid email');
            return false;
        } else {
            this.clearError(this.emailInput);
            return true;
        }
    }

    validatePassword() {
        const password = this.passwordInput.value;

        if (!password) {
            this.showError(this.passwordInput, 'Password is required');
            return false;
        } else if (password.length < 6) {
            this.showError(this.passwordInput, 'Password must be at least 6 characters');
            return false;
        } else {
            this.clearError(this.passwordInput);
            return true;
        }
    }

    showError(input, message) {
        // Remove any existing error
        this.clearError(input);

        // Add error styling
        input.style.borderColor = 'var(--color-error)';

        // Create and append error message
        const errorMsg = document.createElement('div');
        errorMsg.className = 'error-message';
        errorMsg.textContent = message;
        errorMsg.style.color = 'var(--color-error)';
        errorMsg.style.fontSize = 'var(--font-size-sm)';
        errorMsg.style.marginTop = 'var(--space-xs)';

        input.parentElement.appendChild(errorMsg);
    }

    clearError(input) {
        input.style.borderColor = '';
        const errorMsg = input.parentElement.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
    }

    async handleSubmit(e) {
        e.preventDefault();

        // Validate all fields
        const isEmailValid = this.validateEmail();
        const isPasswordValid = this.validatePassword();

        if (!isEmailValid || !isPasswordValid) {
            return;
        }

        // Show loading state
        this.setLoading(true);

        try {
            // Simulate API call - accept any credentials for MVP
            await new Promise(resolve => setTimeout(resolve, 500));

            // Success - redirect to dashboard
            window.location.href = 'dashboard.html';
        } catch (error) {
            // Show error message
            this.showFormError('Invalid email or password. Please try again.');
        } finally {
            this.setLoading(false);
        }
    }

    mockLogin() {
        // Simulate network delay
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const email = this.emailInput.value;
                const password = this.passwordInput.value;

                // Mock validation (replace with real authentication)
                if (email === 'demo@example.com' && password === 'password') {
                    resolve({ success: true });
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 1500);
        });
    }

    showFormError(message) {
        // Remove existing form errors
        const existingError = this.form.querySelector('.form-error');
        if (existingError) {
            existingError.remove();
        }

        // Create error element
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            padding: var(--space-md);
            background-color: rgba(231, 76, 60, 0.1);
            color: var(--color-error);
            border-radius: var(--radius-md);
            font-size: var(--font-size-sm);
            margin-bottom: var(--space-md);
            border: 1px solid var(--color-error);
        `;

        // Insert at the top of the form
        this.form.insertBefore(errorDiv, this.form.firstChild);

        // Auto-remove after 5 seconds
        setTimeout(() => errorDiv.remove(), 5000);
    }

    setLoading(isLoading) {
        if (this.submitBtn) {
            if (isLoading) {
                this.submitBtn.classList.add('loading');
                this.submitBtn.disabled = true;
            } else {
                this.submitBtn.classList.remove('loading');
                this.submitBtn.disabled = false;
            }
        }
    }
}

// =============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// =============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Ignore # only links
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =============================================
// SCROLL ANIMATION
// =============================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        observer.observe(card);
    });
}

// =============================================
// INITIALIZATION
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize modal
    const loginModal = new Modal('loginModal');

    // Initialize login form
    const loginForm = new LoginForm('loginForm');

    // Modal trigger buttons
    const loginBtn = document.getElementById('loginBtn');
    const getStartedBtn = document.getElementById('getStartedBtn');
    const signupLink = document.getElementById('signupLink');

    if (loginBtn) {
        loginBtn.addEventListener('click', () => loginModal.open());
    }

    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            // Quick access - go directly to review page for demo
            window.location.href = 'dashboard.html';
        });
    }

    if (signupLink) {
        signupLink.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Signup functionality coming soon!');
            // In production, this would open a signup modal or redirect to signup page
        });
    }

    // Initialize smooth scrolling
    initSmoothScroll();

    // Initialize scroll animations
    initScrollAnimations();

    // Log welcome message
    console.log('%c🎬 Welcome to VideoReview Platform', 'color: #16A085; font-size: 16px; font-weight: bold;');
    console.log('%cDemo credentials: demo@example.com / password', 'color: #666; font-size: 12px;');
});

// =============================================
// UTILITY FUNCTIONS
// =============================================

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export for use in other modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Modal, LoginForm };
}
