// Variables globales
let currentTestimonial = 0;
let testimonialInterval;
const testimonials = document.querySelectorAll('.testimonial');
const totalTestimonials = testimonials.length;

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initTestimonialSlider();
    initFAQ();
    initPortfolioModal();
    initContactForm();
    initScrollEffects();
});

// Navegación
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.getElementById('header');

    // Toggle menú móvil
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show');
            
            // Cambiar ícono del botón
            const icon = navToggle.querySelector('svg path');
            if (navMenu.classList.contains('show')) {
                icon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
                navToggle.setAttribute('aria-label', 'Cerrar menú');
            } else {
                icon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
                navToggle.setAttribute('aria-label', 'Abrir menú');
            }
        });
    }

    // Cerrar menú al hacer click en enlaces
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('show')) {
                navMenu.classList.remove('show');
                const icon = navToggle.querySelector('svg path');
                icon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
                navToggle.setAttribute('aria-label', 'Abrir menú');
            }
        });
    });

    // Scroll suave para enlaces de ancla
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Ajuste para header fijo
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Efectos del header al hacer scroll
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
    });
}

// Slider de testimonios
function initTestimonialSlider() {
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    
    if (!prevBtn || !nextBtn || testimonials.length === 0) return;

    // Mostrar el primer testimonio
    showTestimonial(0);
    
    // Controles manuales
    prevBtn.addEventListener('click', () => {
        stopAutoAdvance();
        showPreviousTestimonial();
        startAutoAdvance();
    });
    
    nextBtn.addEventListener('click', () => {
        stopAutoAdvance();
        showNextTestimonial();
        startAutoAdvance();
    });
    
    // Auto-avance
    startAutoAdvance();
    
    // Pausar en hover
    const sliderContainer = document.querySelector('.testimonials-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopAutoAdvance);
        sliderContainer.addEventListener('mouseleave', startAutoAdvance);
    }
}

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.toggle('active', i === index);
    });
    currentTestimonial = index;
}

function showNextTestimonial() {
    const nextIndex = (currentTestimonial + 1) % totalTestimonials;
    showTestimonial(nextIndex);
}

function showPreviousTestimonial() {
    const prevIndex = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    showTestimonial(prevIndex);
}

function startAutoAdvance() {
    stopAutoAdvance();
    testimonialInterval = setInterval(showNextTestimonial, 6000);
}

function stopAutoAdvance() {
    if (testimonialInterval) {
        clearInterval(testimonialInterval);
        testimonialInterval = null;
    }
}

// FAQ Accordion
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const isExpanded = question.getAttribute('aria-expanded') === 'true';
            
            // Cerrar todas las demás preguntas
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question) {
                    const otherItem = otherQuestion.parentElement;
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    otherAnswer.classList.remove('active');
                    otherAnswer.style.maxHeight = '0';
                }
            });
            
            // Toggle la pregunta actual
            question.setAttribute('aria-expanded', !isExpanded);
            if (!isExpanded) {
                faqAnswer.classList.add('active');
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            } else {
                faqAnswer.classList.remove('active');
                faqAnswer.style.maxHeight = '0';
            }
        });
    });
}

// Modal del portafolio
function initPortfolioModal() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const modal = document.getElementById('portfolio-modal');
    const modalClose = document.getElementById('modal-close');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    
    if (!modal) return;
    
    // Datos del portafolio
    const portfolioData = {
        1: {
            title: 'Restaurante en Providencia',
            description: 'Sitio web moderno para restaurante con menú digital, reservas online y integración con redes sociales. Aumento del 40% en reservas digitales.'
        },
        2: {
            title: 'Estudio Jurídico en Las Condes',
            description: 'Página web profesional para estudio de abogados con formulario de consultas, área de especialidades y blog legal. Incremento del 60% en consultas.'
        },
        3: {
            title: 'Clínica Dental en Ñuñoa',
            description: 'Sitio web para clínica dental con sistema de citas online, información de tratamientos y testimonios de pacientes. Duplicaron las consultas en 60 días.'
        },
        4: {
            title: 'Consultora en Santiago Centro',
            description: 'Portal corporativo para consultora empresarial con catálogo de servicios, casos de éxito y formulario de contacto especializado.'
        },
        5: {
            title: 'Tienda Online en Valparaíso',
            description: 'E-commerce completo para tienda de productos artesanales con catálogo, carrito de compras y múltiples métodos de pago.'
        },
        6: {
            title: 'Inmobiliaria en La Serena',
            description: 'Sitio web para inmobiliaria con catálogo de propiedades, filtros de búsqueda avanzados y sistema de contacto directo con agentes.'
        }
    };
    
    // Abrir modal
    portfolioItems.forEach(item => {
        item.addEventListener('click', () => {
            const portfolioId = item.dataset.portfolio;
            const img = item.querySelector('img');
            const data = portfolioData[portfolioId];
            
            if (data && img) {
                modalImage.src = img.src;
                modalImage.alt = img.alt;
                modalTitle.textContent = data.title;
                modalDescription.textContent = data.description;
                modal.classList.add('show');
                document.body.style.overflow = 'hidden';
                
                // Focus para accesibilidad
                modalClose.focus();
            }
        });
    });
    
    // Cerrar modal
    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
    
    modalClose.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
}

// Formulario de contacto
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');
    
    if (!contactForm || !successMessage) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validación básica
        const formData = new FormData(contactForm);
        const requiredFields = ['nombre', 'email', 'telefono', 'empresa', 'mensaje'];
        let isValid = true;
        let firstInvalidField = null;
        
        requiredFields.forEach(fieldName => {
            const field = contactForm.querySelector(`[name="${fieldName}"]`);
            const value = formData.get(fieldName);
            
            if (!value || value.trim() === '') {
                isValid = false;
                field.style.borderColor = '#DC2626';
                if (!firstInvalidField) {
                    firstInvalidField = field;
                }
            } else {
                field.style.borderColor = '';
            }
        });
        
        // Validación de email
        const emailField = contactForm.querySelector('[name="email"]');
        const emailValue = formData.get('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailValue && !emailRegex.test(emailValue)) {
            isValid = false;
            emailField.style.borderColor = '#DC2626';
            if (!firstInvalidField) {
                firstInvalidField = emailField;
            }
        }
        
        if (!isValid) {
            firstInvalidField?.focus();
            return;
        }
        
        // Simular envío
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Enviando...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            contactForm.style.display = 'none';
            successMessage.classList.add('show');
            
            // Resetear después de 5 segundos
            setTimeout(() => {
                contactForm.style.display = 'grid';
                contactForm.reset();
                successMessage.classList.remove('show');
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 5000);
        }, 2000);
    });
    
    // Remover error styling al escribir
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = '';
        });
    });
}

// Efectos de scroll y animaciones
function initScrollEffects() {
    // Intersection Observer para animaciones al scroll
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
    
    // Elementos a observar
    const animateElements = document.querySelectorAll('.service-card, .price-card, .process-step, .portfolio-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Utilidades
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

// Performance: Lazy loading para imágenes
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.loading = 'lazy';
    });
} else {
    // Fallback para navegadores que no soportan lazy loading nativo
    const script = document.createElement('script');
    script.src = 'https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver';
    document.head.appendChild(script);
}

// Prefetch de recursos importantes al hacer hover
const importantLinks = document.querySelectorAll('.btn-primary, .whatsapp-link');
importantLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            const target = document.querySelector(href);
            if (target) {
                target.style.willChange = 'transform';
                setTimeout(() => {
                    target.style.willChange = 'auto';
                }, 1000);
            }
        }
    });
});

// Error handling global
window.addEventListener('error', (e) => {
    console.error('Error capturado:', e.error);
    // En producción, enviar a servicio de logging
});

// Prevenir zoom accidental en iOS
document.addEventListener('touchstart', function(e) {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
});

let lastTouchEnd = 0;
document.addEventListener('touchend', function(e) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);