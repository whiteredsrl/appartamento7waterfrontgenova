/* ============================================
   Appartamento 7 Waterfront Genova - JavaScript
   Galleria con 22 Foto (Appartamento + Spazi Comuni)
   ============================================ */

// Array completo di 22 immagini (14 appartamento + 8 spazi comuni)
const galleryImages = [
    // APPARTAMENTO (14 foto)
    {
        src: 'https://www.genspark.ai/api/files/s/jetFCr1Y',
        alt: 'Vista mare appartamento 7 waterfront genova yacht lusso'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/fF9cVMJp',
        alt: 'Terrazza privata waterfront genova design renzo piano'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/pkVEc7Eq',
        alt: 'Soggiorno moderno divano verde acqua vista mare'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/hl1ZaLCn',
        alt: 'Zona pranzo sedie design arancioni waterfront genova'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/rzyEdoAO',
        alt: 'Tavolo pranzo lampadario design appartamento lusso genova'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/6YBDAjPE',
        alt: 'Camera matrimoniale armadio spazioso genova'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/YpeYZqH9',
        alt: 'Camera letto vista terrazza waterfront genova'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/56VittK1',
        alt: 'Camera luminosa ampie finestre appartamento moderno'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/uZv5iYr8',
        alt: 'Terrazza privata sedie rosse design waterfront genova'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/hzeNDGdT',
        alt: 'Soggiorno elegante divano verde dettaglio appartamento'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/g66beNxS',
        alt: 'Bagno moderno doppio lavabo appartamento waterfront'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/ygF2UDE5',
        alt: 'Bagno doccia design appartamento genova'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/k7x44hJ0',
        alt: 'Dettaglio tavolo decorazioni curate appartamento'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/UpsinO1I',
        alt: 'Specchio decorativo design appartamento waterfront'
    },
    // SPAZI COMUNI WATERFRONT (8 foto)
    {
        src: 'https://www.genspark.ai/api/files/s/pPZEBWrK',
        alt: 'Palestra Technogym vista mare waterfront genova'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/dN1Ml021',
        alt: 'Palestra cardio attrezzature professionali waterfront genova'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/0S7SDDHY',
        alt: 'Attrezzatura palestra pesi smith machine waterfront'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/WZMUTPu9',
        alt: 'Sala relax poltrone design waterfront genova'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/R9WNByZG',
        alt: 'Area relax vista porto turistico waterfront genova'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/fNwvrbVU',
        alt: 'Sala comune panoramica vista mare waterfront renzo piano'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/8qeRfXQ5',
        alt: 'Angolo studio smart working appartamento waterfront'
    },
    {
        src: 'https://www.genspark.ai/api/files/s/WUvIy9oK',
        alt: 'Mobile TV moderno decorazioni eleganti appartamento'
    }
];

let currentImageIndex = 0;

// ============================================
// Navigation Menu Mobile
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.getElementById('navbar');
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu on link click
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Back to top button
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Smooth scrolling for anchor links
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
});

// ============================================
// Lightbox Gallery Functions
// ============================================
function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCounter = document.getElementById('lightboxCounter');
    
    lightbox.style.display = 'block';
    lightboxImage.src = galleryImages[index].src;
    lightboxCaption.textContent = galleryImages[index].alt;
    lightboxCounter.textContent = `${index + 1} / ${galleryImages.length}`;
    
    // Prevent body scroll when lightbox is open
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none';
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
}

function changeImage(direction) {
    currentImageIndex += direction;
    
    // Loop around
    if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    }
    
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCounter = document.getElementById('lightboxCounter');
    
    lightboxImage.src = galleryImages[currentImageIndex].src;
    lightboxCaption.textContent = galleryImages[currentImageIndex].alt;
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox.style.display === 'block') {
        if (e.key === 'ArrowLeft') {
            changeImage(-1);
        } else if (e.key === 'ArrowRight') {
            changeImage(1);
        } else if (e.key === 'Escape') {
            closeLightbox();
        }
    }
});

// Click outside image to close lightbox
document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') {
        closeLightbox();
    }
});

// ============================================
// Booking Form Submission
// ============================================
document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const guests = document.getElementById('guests').value;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // Validate dates
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (checkinDate < today) {
        alert('La data di check-in non può essere nel passato');
        return;
    }
    
    if (checkoutDate <= checkinDate) {
        alert('La data di check-out deve essere successiva al check-in');
        return;
    }
    
    // Calculate nights
    const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
    
    // Create WhatsApp message
    const whatsappMessage = `
🏠 *RICHIESTA PRENOTAZIONE APPARTAMENTO 7 WATERFRONT*

📅 *Date:*
Check-in: ${new Date(checkin).toLocaleDateString('it-IT')}
Check-out: ${new Date(checkout).toLocaleDateString('it-IT')}
Notti: ${nights}

👥 *Ospiti:* ${guests}

👤 *Contatto:*
Nome: ${name}
Email: ${email}
Telefono: ${phone}

${message ? `💬 *Richieste speciali:*\n${message}` : ''}

Grazie per l'interesse nell'Appartamento 7 Waterfront Genova!
    `.trim();
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // WhatsApp number (Stefania Rocca)
    const whatsappNumber = '393357301206';
    
    // Open WhatsApp
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    
    // Optional: Reset form after submission
    // e.target.reset();
});

// ============================================
// Attractions Tabs
// ============================================
function openTab(evt, tabName) {
    // Hide all tab contents
    const tabContents = document.getElementsByClassName('tab-content');
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove('active');
    }
    
    // Remove active class from all buttons
    const tabButtons = document.getElementsByClassName('tab-btn');
    for (let i = 0; i < tabButtons.length; i++) {
        tabButtons[i].classList.remove('active');
    }
    
    // Show current tab and mark button as active
    document.getElementById(tabName).classList.add('active');
    evt.currentTarget.classList.add('active');
}

// ============================================
// Form Input Date Restrictions
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput && checkoutInput) {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        checkinInput.setAttribute('min', today);
        checkoutInput.setAttribute('min', today);
        
        // Update checkout minimum when checkin changes
        checkinInput.addEventListener('change', () => {
            const checkinDate = new Date(checkinInput.value);
            const minCheckout = new Date(checkinDate);
            minCheckout.setDate(minCheckout.getDate() + 1);
            checkoutInput.setAttribute('min', minCheckout.toISOString().split('T')[0]);
            
            // If checkout is before new minimum, reset it
            if (checkoutInput.value && new Date(checkoutInput.value) <= checkinDate) {
                checkoutInput.value = '';
            }
        });
    }
});

// ============================================
// Lazy Loading for Gallery Images
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
});

// ============================================
// Scroll Reveal Animation
// ============================================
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
    const animateElements = document.querySelectorAll(
        '.review-card, .attraction-card, .experience-card, .amenity'
    );
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ============================================
// Console Info
// ============================================
console.log('%c🏠 Appartamento 7 Waterfront Genova', 'color: #1a3a52; font-size: 20px; font-weight: bold;');
console.log('%c📸 Galleria fotografica: 22 foto totali', 'color: #d4af37; font-size: 14px;');
console.log('%c   • 14 foto appartamento', 'color: #2c5f7e; font-size: 12px;');
console.log('%c   • 8 foto spazi comuni Waterfront', 'color: #2c5f7e; font-size: 12px;');
console.log('%c✨ Design by Renzo Piano | Made with ❤️ in Genova', 'color: #636e72; font-size: 12px;');
