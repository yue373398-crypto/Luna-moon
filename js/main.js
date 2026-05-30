document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initLazyLoad();
    initFilter();
    initContactForm();
    initAnimations();
});

function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navbarToggle = document.querySelector('.navbar-toggle');
    const navbarLinks = document.querySelector('.navbar-links');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    navbarToggle.addEventListener('click', function() {
        navbarToggle.classList.toggle('active');
        navbarLinks.classList.toggle('active');
    });

    navbarLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            navbarToggle.classList.remove('active');
            navbarLinks.classList.remove('active');
        });
    });

    const currentPage = window.location.pathname.split('/').pop();
    navbarLinks.querySelectorAll('a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

function initLazyLoad() {
    const lazyImages = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('image-lazy');
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.01
    });

    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
}

function initFilter() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const portfolioPreview = document.querySelector('.portfolio-preview');

    if (filterTabs.length === 0 || portfolioItems.length === 0) return;

    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            const category = this.getAttribute('data-category');
            let delay = 0;
            const itemsToShow = [];

            // First pass: animate out items that don't match
            portfolioItems.forEach((item, index) => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    itemsToShow.push({ item, index });
                } else {
                    item.classList.add('filtering-out');
                    setTimeout(() => {
                        item.classList.add('hidden');
                        item.classList.remove('filtering-out');
                    }, 300);
                }
            });

            // Second pass: animate in matching items with stagger effect
            setTimeout(() => {
                itemsToShow.forEach((data, i) => {
                    setTimeout(() => {
                        data.item.classList.remove('hidden');
                        data.item.classList.add('filtering-in');
                        
                        setTimeout(() => {
                            data.item.classList.remove('filtering-in');
                        }, 500);
                    }, i * 100);
                });
            }, 150);

            // Add subtle animation to the grid
            if (portfolioPreview) {
                portfolioPreview.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    portfolioPreview.style.transform = 'scale(1)';
                }, 50);
            }
        });
    });
}

function initContactForm() {
    const form = document.querySelector('.contact-form form');
    if (!form) return;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const submitBtn = document.querySelector('.form-submit');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitBtn.innerHTML = '<span class="form-loading"><span class="loading"></span> Sending...</span>';
            submitBtn.disabled = true;

            setTimeout(() => {
                form.innerHTML = `
                    <div class="form-success animate-fadeIn">
                        <i class="fas fa-check-circle"></i>
                        <div>
                            <h4>Message Sent!</h4>
                            <p>Thank you for contacting me. I'll get back to you soon.</p>
                        </div>
                    </div>
                `;
            }, 1500);
        }
    });

    function validateForm() {
        let isValid = true;
        clearErrors();

        if (!nameInput.value.trim()) {
            showError(nameInput, 'Name is required');
            isValid = false;
        }

        if (!emailInput.value.trim()) {
            showError(emailInput, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email');
            isValid = false;
        }

        if (!subjectInput.value.trim()) {
            showError(subjectInput, 'Subject is required');
            isValid = false;
        }

        if (!messageInput.value.trim()) {
            showError(messageInput, 'Message is required');
            isValid = false;
        }

        return isValid;
    }

    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error';
        errorDiv.textContent = message;
        formGroup.appendChild(errorDiv);
        input.style.borderColor = '#EF4444';
    }

    function clearErrors() {
        document.querySelectorAll('.error').forEach(err => err.remove());
        document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
            input.style.borderColor = '';
        });
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

function initAnimations() {
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => {
        observer.observe(el);
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function openPortfolioDetail(title, description, imageSrc) {
    const modal = document.createElement('div');
    modal.className = 'portfolio-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closePortfolioModal()"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="closePortfolioModal()">
                <i class="fas fa-times"></i>
            </button>
            <img src="${imageSrc}" alt="${title}">
            <h3>${title}</h3>
            <p>${description}</p>
        </div>
    `;
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

function closePortfolioModal() {
    const modal = document.querySelector('.portfolio-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closePortfolioModal();
    }
});