document.addEventListener('DOMContentLoaded', function() {
    
    // Header scroll effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all cards with reveal class
    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });
    
    // Animate public cards
    const publicCards = document.querySelectorAll('.public-card');
    publicCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 100);
                    cardObserver.unobserve(card);
                }
            });
        }, { threshold: 0.2 });
        
        cardObserver.observe(card);
    });
    
    // Animate area cards
    const areaCards = document.querySelectorAll('.area-card');
    areaCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        
        const areaObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 150);
                    areaObserver.unobserve(card);
                }
            });
        }, { threshold: 0.15 });
        
        areaObserver.observe(card);
    });
    
    // Animate benefit cards
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        
        const benefitObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 100);
                    benefitObserver.unobserve(card);
                }
            });
        }, { threshold: 0.2 });
        
        benefitObserver.observe(card);
    });
    
    // Floating CTA visibility
    const floatingCTA = document.querySelector('.floating-cta');
    const ctaSection = document.querySelector('#cta-final');
    
    if (floatingCTA && ctaSection) {
        const updateFloatingCTA = () => {
            const ctaSectionPos = ctaSection.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (ctaSectionPos < windowHeight * 0.5) {
                floatingCTA.style.opacity = '0';
                floatingCTA.style.pointerEvents = 'none';
            } else {
                floatingCTA.style.opacity = '1';
                floatingCTA.style.pointerEvents = 'auto';
            }
        };
        
        window.addEventListener('scroll', updateFloatingCTA);
        updateFloatingCTA();
    }
    
    // Console info
    console.log('%c🎯 GestãoSaúde Landing Page', 'font-size: 16px; font-weight: bold; color: #ffff00;');
    console.log('%cVersão 2.0 - Design Premium', 'color: #64748b;');
});

window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loaded class for entrance animations
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');
    
    if (heroContent) {
        const children = heroContent.querySelectorAll('*');
        children.forEach((child, index) => {
            child.style.opacity = '0';
            child.style.transform = 'translateY(20px)';
            child.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                child.style.opacity = '';
                child.style.transform = '';
            }, 300 + (index * 100));
        });
    }
});

// Add smooth reveal for sections
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.6s ease';
        
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    sectionObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        sectionObserver.observe(section);
    });
});