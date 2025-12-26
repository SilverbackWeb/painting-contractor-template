/* ==========================================
   PAINTING TEMPLATE - MAIN JS
   Loads config and populates all content
   ========================================== */

document.addEventListener('DOMContentLoaded', async () => {
    // Load configuration
    const config = await loadConfig();
    if (!config) return;

    // Apply theme and colors
    applyTheme(config.theme);

    // Populate all sections
    populateSEO(config.seo, config.business);
    populateNavbar(config.business, config.logo);
    populateHero(config.hero, config.business);
    populateServices(config.services);
    populateAbout(config.about);
    populateGallery(config.gallery);
    populateTestimonials(config.testimonials);
    populateServiceAreas(config.serviceAreas);
    populateFAQ(config.faq);
    populateContact(config.contact, config.business);
    populateFooter(config.footer, config.business);

    // Initialize interactions
    initNavbar();
    initFAQ();
    initForm();
});

/* ==========================================
   CONFIG LOADER
   ========================================== */

async function loadConfig() {
    try {
        const response = await fetch('site-config.json');
        return await response.json();
    } catch (error) {
        console.error('Error loading config:', error);
        return null;
    }
}

/* ==========================================
   THEME APPLICATION
   ========================================== */

function applyTheme(theme) {
    const root = document.documentElement;

    // Set theme mode
    if (theme.mode === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
    }

    // Set CSS variables from config
    root.style.setProperty('--primary', theme.primaryColor);
    root.style.setProperty('--secondary', theme.secondaryColor);
    root.style.setProperty('--accent', theme.accentColor);

    if (theme.mode === 'dark') {
        root.style.setProperty('--bg', theme.darkBg);
        root.style.setProperty('--text', theme.darkText);
    } else {
        root.style.setProperty('--bg', theme.lightBg);
        root.style.setProperty('--text', theme.lightText);
    }
}

/* ==========================================
   SECTION POPULATORS
   ========================================== */

function populateSEO(seo, business) {
    document.getElementById('page-title').textContent = seo.title;
    document.getElementById('meta-description').setAttribute('content', seo.description);
    document.getElementById('meta-keywords').setAttribute('content', seo.keywords);
}

function populateNavbar(business, logo) {
    const navLogo = document.getElementById('nav-logo');
    navLogo.src = logo.path;
    navLogo.alt = logo.alt;
    document.getElementById('nav-business-name').textContent = business.name;
}

function populateHero(hero, business) {
    document.getElementById('hero-headline').textContent = hero.headline;
    document.getElementById('hero-subheadline').textContent = hero.subheadline;
    document.getElementById('hero-cta').textContent = hero.ctaText;

    // Phone button
    const phoneBtn = document.getElementById('hero-phone');
    phoneBtn.href = `tel:${business.phone.replace(/[^0-9]/g, '')}`;
    phoneBtn.querySelector('span').textContent = business.phone;

    // Background image
    if (hero.backgroundImage) {
        document.getElementById('hero').style.backgroundImage = `url(${hero.backgroundImage})`;
    }
}

function populateServices(services) {
    const grid = document.getElementById('services-grid');
    grid.innerHTML = '';

    const icons = {
        interior: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
        exterior: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>',
        cabinet: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>',
        deck: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>',
        commercial: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12" y2="18"></line><path d="M9 6h6"></path><path d="M9 10h6"></path><path d="M9 14h6"></path></svg>',
        color: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="10.5" r="2.5"></circle><circle cx="8.5" cy="7.5" r="2.5"></circle><circle cx="6.5" cy="12.5" r="2.5"></circle><path d="M12 22c5 0 8-4 8-9.5S17.5 2 12 2 2 6.5 2 12.5c0 3 2.5 5.5 5.5 5.5.8 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1-.2-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H12c2.8 0 5-2.2 5-5"></path></svg>'
    };

    services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <div class="service-icon">
                ${icons[service.icon] || icons.interior}
            </div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;
        grid.appendChild(card);
    });
}

function populateAbout(about) {
    document.getElementById('about-headline').textContent = about.headline;
    document.getElementById('about-description').textContent = about.description;

    // About image
    if (about.image) {
        document.getElementById('about-image').src = about.image;
    }

    const featuresList = document.getElementById('about-features');
    featuresList.innerHTML = '';

    about.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });
}

function populateGallery(gallery) {
    document.getElementById('gallery-headline').textContent = gallery.headline;

    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = '';

    gallery.images.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item placeholder';
        item.innerHTML = `
            <img src="${image.src}" alt="${image.alt}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span>Image ${index + 1}</span>';">
        `;
        grid.appendChild(item);
    });
}

function populateTestimonials(testimonials) {
    const grid = document.getElementById('testimonials-grid');
    grid.innerHTML = '';

    testimonials.forEach(testimonial => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        card.innerHTML = `
            <div class="testimonial-stars">${'★'.repeat(testimonial.rating)}</div>
            <blockquote>"${testimonial.quote}"</blockquote>
            <div class="testimonial-author">${testimonial.name}</div>
            <div class="testimonial-location">${testimonial.location}</div>
        `;
        grid.appendChild(card);
    });
}

function populateServiceAreas(serviceAreas) {
    document.getElementById('areas-headline').textContent = serviceAreas.headline;

    const list = document.getElementById('areas-list');
    list.innerHTML = '';

    serviceAreas.areas.forEach(area => {
        const tag = document.createElement('span');
        tag.className = 'area-tag';
        tag.textContent = area;
        list.appendChild(tag);
    });
}

function populateFAQ(faq) {
    const list = document.getElementById('faq-list');
    list.innerHTML = '';

    faq.forEach((item, index) => {
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.innerHTML = `
            <button class="faq-question" data-index="${index}">
                <span>${item.question}</span>
                <span class="faq-icon">+</span>
            </button>
            <div class="faq-answer">
                <p>${item.answer}</p>
            </div>
        `;
        list.appendChild(faqItem);
    });
}

function populateContact(contact, business) {
    document.getElementById('contact-headline').textContent = contact.headline;
    document.getElementById('contact-subheadline').textContent = contact.subheadline;

    const phoneLink = document.getElementById('contact-phone');
    phoneLink.href = `tel:${business.phone.replace(/[^0-9]/g, '')}`;
    phoneLink.textContent = business.phone;

    const emailLink = document.getElementById('contact-email');
    emailLink.href = `mailto:${business.email}`;
    emailLink.textContent = business.email;

    document.getElementById('contact-address').textContent =
        `${business.address}, ${business.city}, ${business.state} ${business.zip}`;
}

function populateFooter(footer, business) {
    document.getElementById('footer-business-name').textContent = business.name;
    document.getElementById('footer-tagline').textContent = business.tagline;
    document.getElementById('footer-year').textContent = footer.year;
    document.getElementById('footer-copyright-name').textContent = footer.copyright;
}

/* ==========================================
   INTERACTIONS
   ========================================== */

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

function initFAQ() {
    const faqList = document.getElementById('faq-list');

    faqList.addEventListener('click', (e) => {
        const button = e.target.closest('.faq-question');
        if (!button) return;

        const faqItem = button.parentElement;
        const wasActive = faqItem.classList.contains('active');

        // Close all
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });

        // Open clicked if it wasn't active
        if (!wasActive) {
            faqItem.classList.add('active');
        }
    });
}

function initForm() {
    const form = document.getElementById('contact-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Placeholder - replace with JotForm or actual submission
        alert('Form submitted! (This is a placeholder. Replace with JotForm embed for production.)');
        form.reset();
    });
}
