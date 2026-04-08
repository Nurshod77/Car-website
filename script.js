// JavaScript for interactive elements
        document.addEventListener('DOMContentLoaded', function() {
            // Car buttons functionality
            const carButtons = document.querySelectorAll('.car-button');
            carButtons.forEach(button => {
                button.addEventListener('click', function() {
                    if (this.classList.contains('car-details-btn')) {
                        alert('Mashina haqida batafsil ma\'lumot oynasi ochiladi!');
                    } else if (this.classList.contains('car-buy-btn')) {
                        alert('Mashina sotib olish oynasi ochiladi! Tez orada siz bilan bog\'lanamiz.');
                    }
                });
            });
            
            // Search functionality
            const searchButton = document.querySelector('.search-button button');
            searchButton.addEventListener('click', function() {
                const brand = document.getElementById('brand').value;
                const model = document.getElementById('model').value;
                const price = document.getElementById('price').value;
                const year = document.getElementById('year').value;
                
                alert('“' + brand + ' ' + model + '” ' + price + ' narx oralig‘i, ' + year + ' yil mashinalari bo‘yicha qidiruv natijalari');
            });
            
            // Auth buttons functionality
            const authButtons = document.querySelectorAll('.auth-buttons button');
            authButtons.forEach(button => {
                button.addEventListener('click', function() {
                    if (this.textContent === 'Kirish') {
                        alert('Kirish oynasi ochiladi');
                    } else {
                        alert('Roʻyxatdan oʻtish oynasi ochiladi');
                    }
                });
            });
            
            // Header icons functionality
            const headerIcons = document.querySelectorAll('.search-icon, .user-icon, .cart-icon');
            headerIcons.forEach(icon => {
                icon.addEventListener('click', function() {
                    if (this.classList.contains('search-icon')) {
                        alert('Qidiruv paneli ochiladi');
                    } else if (this.classList.contains('user-icon')) {
                        alert('Shaxsiy kabinet ochiladi');
                    } else if (this.classList.contains('cart-icon')) {
                        alert('Savatdagi mahsulotlar ko‘rsatiladi');
                    }
                });
            });
            
            // Sell car button functionality
            const sellCarButton = document.querySelector('.sell-car .btn');
            sellCarButton.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Mashina sotish bo‘limi ochiladi');
            });
            
            // Animation on scroll
            const animateOnScroll = function() {
                const elements = document.querySelectorAll('.feature-card, .car-card, .testimonial-card, .step');
                
                elements.forEach(element => {
                    const position = element.getBoundingClientRect();
                    
                    if (position.top < window.innerHeight - 100) {
                        element.style.opacity = 1;
                        element.style.transform = 'translateY(0)';
                    }
                });
            };
            
            // Initialize elements for animation
            const animatedElements = document.querySelectorAll('.feature-card, .car-card, .testimonial-card, .step');
            animatedElements.forEach(element => {
                element.style.opacity = 0;
                element.style.transform = 'translateY(50px)';
                element.style.transition = 'all 0.8s ease';
            });
            
            window.addEventListener('scroll', animateOnScroll);
            // Initial check
            animateOnScroll();
        });