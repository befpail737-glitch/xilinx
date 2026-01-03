/*
 * Xilinx Distributor Website - Main JavaScript
 * Handles interactive elements and functionality
 */

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    initializeHamburgerMenu();
    initializeScrollEffects();
});

// Navigation functionality
function initializeNavigation() {
    // Add active class to current page in navigation
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-item a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            const navItem = link.parentElement;
            navItem.classList.add('active');
        }
    });
}

// Hamburger menu functionality for mobile
function initializeHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            this.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-item a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target) || hamburger.contains(event.target);
            
            if (!isClickInsideNav && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
}

// Scroll effects
function initializeScrollEffects() {
    // Add header shadow on scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.site-header');
        if (window.scrollY > 10) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Fade in elements as they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate in
    const animateElements = document.querySelectorAll('.card, .product-card, .solution-card, .news-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Form validation utility
function validateForm(formElement) {
    let isValid = true;
    const requiredFields = formElement.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            addErrorClass(field);
        } else {
            removeErrorClass(field);
        }
        
        // Email validation
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                addErrorClass(field);
            } else {
                removeErrorClass(field);
            }
        }
    });
    
    return isValid;
}

// Add error class to field
function addErrorClass(field) {
    field.classList.add('error');
    // Add error message if not already present
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = 'This field is required';
    errorElement.style.color = '#EF4044';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '0.25rem';
    
    if (!field.parentNode.querySelector('.error-message')) {
        field.parentNode.appendChild(errorElement);
    }
}

// Remove error class from field
function removeErrorClass(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

// Handle form submission
function handleFormSubmission(formSelector, successCallback, errorCallback) {
    const form = document.querySelector(formSelector);
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(form)) {
                // In a real implementation, you would submit the form data
                // For now, we'll just show a success message
                if (successCallback) successCallback();
            } else {
                if (errorCallback) errorCallback();
            }
        });
    }
}

// Utility function to show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        color: white;
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    // Set color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#28a745';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#dc3545';
    } else {
        notification.style.backgroundColor = '#007bff';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Function to handle product filtering (for product pages)
function initializeProductFilter() {
    const filterForm = document.getElementById('product-filter-form');
    if (filterForm) {
        filterForm.addEventListener('change', function() {
            // In a real implementation, you would filter products
            // For now, we'll just log the filter change
            console.log('Filter applied');
        });
    }
}

// Function to handle search
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    
    if (searchInput && searchButton) {
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// Perform search function
function performSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            // In a real implementation, you would redirect to search results
            // For now, we'll just show a message
            console.log('Searching for:', searchTerm);
            showNotification(`Search for "${searchTerm}" initiated`, 'info');
        }
    }
}

// Export functions for use in other modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateForm,
        handleFormSubmission,
        showNotification
    };
}