// ========================================
// ANIMATE NUMBERS WITH SCRAMBLE EFFECT
// ========================================

function animateNumber(element, target) {
    const duration = 2500; // Total animation time
    const scrambleDuration = 800; // Time for scramble effect
    const countDuration = duration - scrambleDuration; // Time for actual counting
    
    let currentNumber = 0;
    const isPercentage = element.nextElementSibling && element.nextElementSibling.textContent === '%';
    
    // Phase 1: Scramble effect
    const scrambleInterval = setInterval(() => {
        if (isPercentage) {
            currentNumber = Math.floor(Math.random() * 100);
        } else {
            currentNumber = Math.floor(Math.random() * (target * 1.5));
        }
        element.textContent = currentNumber.toLocaleString();
    }, 50);
    
    // Phase 2: Count up to target after scramble
    setTimeout(() => {
        clearInterval(scrambleInterval);
        
        const startTime = Date.now();
        const startNumber = 0;
        
        const countUp = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / countDuration, 1);
            
            // Cubic easing for smooth animation
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            currentNumber = Math.floor(startNumber + (target - startNumber) * easeProgress);
            
            element.textContent = currentNumber.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(countUp);
            } else {
                element.textContent = target.toLocaleString();
            }
        };
        
        countUp();
    }, scrambleDuration);
}

// ========================================
// NAVBAR FUNCTIONALITY
// ========================================

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active link highlighting based on scroll position
function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (correspondingLink) {
                correspondingLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// =================================
// MODAL (Unlock Photo in Hero)
// =================================

const unlockPhoto = document.getElementById('unlockPhoto');
const unlockModal = document.getElementById('unlockModal');
const quizModal = document.getElementById('quizModal');
const modalClose = document.getElementById('modalClose');
const quizClose = document.getElementById('quizClose');
const hireBtn = document.getElementById('hireBtn');
const quizBtn = document.getElementById('quizBtn');
const submitQuiz = document.getElementById('submitQuiz');
const backToUnlock = document.getElementById('backToUnlock');
const quizAnswer = document.getElementById('quizAnswer');
const quizFeedback = document.getElementById('quizFeedback');

// Open unlock modal when clicking the photo circle in hero
unlockPhoto.addEventListener('click', () => {
    unlockModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close modals
function closeModal() {
    unlockModal.classList.remove('active');
    quizModal.classList.remove('active');
    document.body.style.overflow = '';
    quizAnswer.value = '';
    quizFeedback.textContent = '';
    quizFeedback.className = 'quiz-feedback';
}

modalClose.addEventListener('click', closeModal);
quizClose.addEventListener('click', closeModal);

// Close modal when clicking overlay background
unlockModal.addEventListener('click', (e) => {
    if (e.target === unlockModal) closeModal();
});

quizModal.addEventListener('click', (e) => {
    if (e.target === quizModal) closeModal();
});

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Hire Me button - redirect to contact section
hireBtn.addEventListener('click', function() {
    closeModal();
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
});

// Quiz button - open quiz modal
quizBtn.addEventListener('click', function() {
    unlockModal.classList.remove('active');
    quizModal.classList.add('active');
});

// Back to unlock button
backToUnlock.addEventListener('click', function() {
    quizModal.classList.remove('active');
    unlockModal.classList.add('active');
});

// Submit quiz answer
submitQuiz.addEventListener('click', function() {
    const answer = quizAnswer.value.trim();
    
    if (answer === '1932') {
        // Correct answer - redirect to success page
        quizFeedback.textContent = 'Correct! Redirecting...';
        quizFeedback.className = 'quiz-feedback correct';
        
        setTimeout(() => {
            window.location.href = 'success.html';
        }, 1500);
        
    } else {
        // Wrong answer
        quizFeedback.textContent = 'Sorry, wrong answer. Try again!';
        quizFeedback.className = 'quiz-feedback incorrect';
        quizAnswer.value = '';
    }
});

// Allow Enter key to submit quiz
quizAnswer.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        submitQuiz.click();
    }
});

// ========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            const delay = element.dataset.delay || 0;
            
            setTimeout(() => {
                element.classList.add('animate');
                
                // Trigger number animation for stat cards
                if (element.classList.contains('stat-card')) {
                    const numberElement = element.querySelector('.stat-number');
                    const target = parseInt(numberElement.dataset.target);
                    if (numberElement && target) {
                        animateNumber(numberElement, target);
                    }
                }
            }, delay);
            
            observer.unobserve(element);
        }
    });
}, observerOptions);

// Observe all elements with animation class
document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// ========================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// PARALLAX EFFECT FOR HERO
// ========================================

let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-image');
    
    parallaxElements.forEach(element => {
        const speed = 0.3;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
    
    ticking = false;
}
// ========================================
// EDUCATION CARDS ANIMATION
// ========================================

function animateEducationCards() {
    const educationCards = document.querySelectorAll('.education-card');
    
    const educationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 200);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    educationCards.forEach(card => educationObserver.observe(card));
}

function requestParallaxUpdate() {
    if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
    }
}

window.addEventListener('scroll', requestParallaxUpdate);

// ========================================
// PAGE LOAD ANIMATION
// ========================================

window.addEventListener('load', () => {
    // Animate hero elements on page load
    const heroElements = document.querySelectorAll('.hero .animate-on-scroll');
    heroElements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('animate');
        }, index * 200);
    });
     animateEducationCards();
});