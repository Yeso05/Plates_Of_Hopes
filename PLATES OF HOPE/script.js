// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    }
});

// Intersection Observer for animations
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

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .role-card, .step');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Counter animation for hero stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// Animate counters when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.textContent);
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// Button click animations
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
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

// Add ripple effect styles
const style = document.createElement('style');
style.textContent = `
    .btn-primary, .btn-secondary, .btn-outline {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax effect for floating cards
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        card.style.transform = `translateY(${yPos}px)`;
    });
});

// Scroll to features function
function scrollToFeatures() {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
        featuresSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Login Page Functions
let selectedRole = '';

function selectRole(role) {
    selectedRole = role;
    
    // Remove selected class from all options
    document.querySelectorAll('.role-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selected class to clicked option
    event.currentTarget.classList.add('selected');
    
    // Update form content
    updateFormContent(role);
    
    // Show login form
    document.getElementById('loginFormContainer').style.display = 'block';
    document.getElementById('registrationFormContainer').style.display = 'none';
    document.getElementById('successMessage').style.display = 'none';
}

function updateFormContent(role) {
    const roleNames = {
        'organization': 'Organization',
        'donor': 'Donor',
        'acceptor': 'Acceptor'
    };
    
    const roleDescriptions = {
        'organization': 'Manage and coordinate food redistribution in your network',
        'donor': 'Share surplus food and help reduce waste in your community',
        'acceptor': 'Request food support and connect with nearby donors'
    };
    
    document.getElementById('selectedRole').textContent = roleNames[role];
    document.getElementById('regSelectedRole').textContent = roleNames[role];
    document.getElementById('formDescription').textContent = roleDescriptions[role];
    document.getElementById('regFormDescription').textContent = `Create your ${roleNames[role].toLowerCase()} account to start making a difference`;
}

function showRegistration() {
    document.getElementById('loginFormContainer').style.display = 'none';
    document.getElementById('registrationFormContainer').style.display = 'block';
    document.getElementById('successMessage').style.display = 'none';
}

function showLogin() {
    document.getElementById('loginFormContainer').style.display = 'block';
    document.getElementById('registrationFormContainer').style.display = 'none';
    document.getElementById('successMessage').style.display = 'none';
}

function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const loginData = Object.fromEntries(formData);
    
    // Simulate login process
    showLoading();
    setTimeout(() => {
        hideLoading();
        
        // Store user data in localStorage
        localStorage.setItem('currentUser', JSON.stringify({
            name: 'Demo User',
            email: loginData.email,
            role: selectedRole,
            location: 'Demo City'
        }));
        
        // Show success message
        showSuccessMessage('Login successful! Welcome to Plates of Hope.');
    }, 1500);
}

function handleRegistration(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const regData = Object.fromEntries(formData);
    
    // Validate passwords match
    if (regData.password !== regData.confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    // Simulate registration process
    showLoading();
    setTimeout(() => {
        hideLoading();
        
        // Store user data in localStorage
        localStorage.setItem('currentUser', JSON.stringify({
            name: regData.name,
            email: regData.email,
            role: selectedRole,
            location: regData.location,
            phone: regData.phone
        }));
        
        // Show success message
        showSuccessMessage(`Registration successful! Welcome to Plates of Hope as a ${selectedRole}.`);
    }, 1500);
}

function showSuccessMessage(message) {
    document.getElementById('successText').textContent = message;
    document.getElementById('loginFormContainer').style.display = 'none';
    document.getElementById('registrationFormContainer').style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';
}

function goToDashboard() {
    // For now, just show an alert since we don't have a dashboard
    alert('Dashboard functionality will be implemented in the next phase. You are now logged in!');
    
    // In a real application, you would redirect to a dashboard page
    // window.location.href = 'dashboard.html';
}

function forgotPassword() {
    alert('Password reset functionality will be implemented in the next phase.');
}

// Loading animation
function showLoading() {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-spinner"></div>
            <p>Loading...</p>
        </div>
    `;
    document.body.appendChild(loader);
}

function hideLoading() {
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.remove();
    }
}

// Add loader styles
const loaderStyle = document.createElement('style');
loaderStyle.textContent = `
    .loader {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
    }
    
    .loader-content {
        text-align: center;
    }
    
    .loader-spinner {
        width: 50px;
        height: 50px;
        border: 4px solid #f3f3f3;
        border-top: 4px solid #4a7c59;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 20px;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(loaderStyle);

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    console.log('Plates of Hope - Connecting Hearts Through Food');
    
    // Add any initialization code here
    const currentYear = new Date().getFullYear();
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        footerYear.innerHTML = footerYear.innerHTML.replace('2024', currentYear);
    }
    
    // Check for role parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const role = urlParams.get('role');
    if (role && (role === 'organization' || role === 'donor' || role === 'acceptor')) {
        selectRole(role);
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});