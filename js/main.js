/**
 * Vlastimir Krstonošić - Portfolio JavaScript
 * 2015 Era Web Development Style
 * Pure ES5 JavaScript, jQuery-friendly
 */

// ===== DOCUMENT READY ===== 
// Using jQuery's document ready (2015 standard)
// If jQuery not available, use DOMContentLoaded fallback

if (typeof jQuery !== 'undefined') {
    jQuery(function($) {
        initNavigation();
        initMobileMenu();
        initSmoothScroll();
    });
} else {
    document.addEventListener('DOMContentLoaded', function() {
        initNavigation();
        initMobileMenu();
        initSmoothScroll();
    });
}

// ===== NAVIGATION ===== 
function initNavigation() {
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        var navLinks = document.querySelector('.nav-links');
        var menuToggle = document.querySelector('.menu-toggle');
        
        if (!navLinks || !menuToggle) return;
        
        if (!hasParent(e.target, '.navbar-container')) {
            navLinks.classList.remove('mobile-open');
            menuToggle.innerHTML = '&#9776;';
        }
    });
}

// Helper function to check if element has parent with selector
function hasParent(element, selector) {
    while (element) {
        if (element.webkitMatchesSelector && element.webkitMatchesSelector(selector)) {
            return true;
        }
        element = element.parentNode;
    }
    return false;
}

// ===== MOBILE MENU ===== 
function initMobileMenu() {
    var menuToggle = document.querySelector('.menu-toggle');
    var navLinks = document.querySelector('.nav-links');
    
    if (!menuToggle || !navLinks) return;
    
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('mobile-open');
        
        // Change hamburger to X and back
        if (navLinks.classList.contains('mobile-open')) {
            menuToggle.innerHTML = '&times;';
        } else {
            menuToggle.innerHTML = '&#9776;';
        }
    });
    
    // Close menu when clicking a link
    var links = navLinks.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
        links[i].addEventListener('click', function() {
            navLinks.classList.remove('mobile-open');
            menuToggle.innerHTML = '&#9776;';
        });
    }
}

// ===== SMOOTH SCROLL ===== 
function initSmoothScroll() {
    // Handle anchor links for smooth scrolling
    var anchors = document.querySelectorAll('a[href^="#"]');
    
    for (var i = 0; i < anchors.length; i++) {
        anchors[i].addEventListener('click', function(e) {
            // Skip if it's a link to another page
            if (this.host !== window.location.host && this.href.indexOf('#') > -1) return;
            
            var targetId = this.getAttribute('href');
            var targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                var navHeight = document.querySelector('.navbar') ? document.querySelector('.navbar').offsetHeight : 0;
                var targetPosition = targetElement.offsetTop - navHeight;
                
                // Simple scroll (2015 style - no smooth behavior polyfill)
                window.scrollTo(0, targetPosition);
            }
        });
    }
}

// ===== 404 PAGE ===== 
if (document.querySelector('.error-page')) {
    // Add go back button functionality
    var goBackBtn = document.querySelector('.go-back');
    var goHomeBtn = document.querySelector('.go-home');
    
    if (goBackBtn) {
        goBackBtn.addEventListener('click', function() {
            window.history.back();
        });
    }
    
    if (goHomeBtn) {
        goHomeBtn.addEventListener('click', function() {
            window.location.href = '/index.html';
        });
    }
}

// ===== COPY TO CLIPBOARD ===== 
function copyToClipboard(text) {
    // Create a temporary textarea
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'absolute';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    
    // Select and copy
    textarea.select();
    var success = document.execCommand('copy');
    
    // Clean up
    document.body.removeChild(textarea);
    
    return success;
}

// ===== UTILITY FUNCTIONS ===== 

// Debounce function for performance
function debounce(func, wait) {
    var timeout;
    return function() {
        var context = this, args = arguments;
        var later = function() {
            clearTimeout(timeout);
            func.apply(context, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    var inThrottle;
    return function() {
        var context = this, args = arguments;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(function() { inThrottle = false; }, limit);
        }
    };
}

// ===== SCROLL EFFECTS ===== 
// Subtle shadow on navbar when scrolling
window.addEventListener('scroll', throttle(function() {
    var navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.08)';
    }
}, 100));

// ===== KEYBOARD NAVIGATION ===== 
document.addEventListener('keydown', function(e) {
    // Close mobile menu with Escape key
    if (e.key === 'Escape' || e.keyCode === 27) {
        var navLinks = document.querySelector('.nav-links');
        var menuToggle = document.querySelector('.menu-toggle');
        
        if (navLinks && navLinks.classList.contains('mobile-open')) {
            navLinks.classList.remove('mobile-open');
            if (menuToggle) menuToggle.innerHTML = '&#9776;';
        }
    }
});

// ===== CONSOLE EASTER EGG ===== 
console.log('%c Vlastimir Krstonošić ', 'background: #337ab7; color: #fff; font-size: 20px; padding: 10px;');
console.log('%c Linux Systems & Cybersecurity Specialist ', 'color: #286090; font-size: 14px;');
console.log('%c Welcome to my portfolio! ', 'color: #1a237e; font-size: 12px;');
