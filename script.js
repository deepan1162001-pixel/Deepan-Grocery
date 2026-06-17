// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Add to Cart functionality
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cart = [];

addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = productCard.querySelector('.price').textContent;

        // Add to cart
        cart.push({
            name: productName,
            price: productPrice
        });

        // Show feedback
        const originalText = this.textContent;
        this.textContent = 'Added to Cart!';
        this.style.backgroundColor = '#2ecc71';

        setTimeout(() => {
            this.textContent = originalText;
            this.style.backgroundColor = '';
        }, 2000);

        console.log('Cart:', cart);
    });
});

// Contact Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = this.querySelector('input[placeholder="Your Name"]').value;
        const email = this.querySelector('input[placeholder="Your Email"]').value;
        const message = this.querySelector('textarea').value;

        // Validate
        if (name && email && message) {
            // Show success message
            alert(`Thank you ${name}! We've received your message and will get back to you soon.`);
            this.reset();
        } else {
            alert('Please fill in all fields');
        }
    });
}

// Smooth Scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards
document.querySelectorAll('.product-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// CTA Button functionality
const ctaBtn = document.querySelector('.cta-btn');
if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
        document.querySelector('#products').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// Simple shopping cart counter
function updateCartCount() {
    console.log(`Total items in cart: ${cart.length}`);
}

// Local Storage for cart persistence
function saveCart() {
    localStorage.setItem('deepanGroceryCart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('deepanGroceryCart');
    if (savedCart) {
        cart.push(...JSON.parse(savedCart));
    }
}

// Load cart on page load
window.addEventListener('load', () => {
    loadCart();
    updateCartCount();
});

// Auto-save cart on changes
addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        saveCart();
    });
});

// Responsive mobile menu styles
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-menu.active {
            display: flex !important;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background-color: #27ae60;
            flex-direction: column;
            gap: 1rem;
            padding: 20px;
        }

        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(10px, 10px);
        }

        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }

        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -7px);
        }
    }
`;
document.head.appendChild(style);
