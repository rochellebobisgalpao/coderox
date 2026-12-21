// ============================================
// PORTFOLIO WEBSITE - COMPLETE JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    'use strict';

    // Offset for the top header on tablet/mobile. On desktop the header is a
    // left sidebar (full height), so no vertical offset is needed.
    function getHeaderOffset() {
        const h = document.querySelector('header');
        if (!h) return 0;
        return h.offsetHeight > window.innerHeight * 0.5 ? 0 : h.offsetHeight;
    }
    
    // ==========================================
    // 1. FOOTER YEAR
    // ==========================================
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ==========================================
    // 2. SCROLL PROGRESS BAR
    // ==========================================
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            progressBar.style.width = progress + '%';
        });
    }

    // ==========================================
    // 3. BACK TO TOP BUTTON
    // ==========================================
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // 4. THEME TOGGLE (Dark/Light Mode)
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
        
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
        
        function updateThemeIcon(theme) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = theme === 'light' ? 'bx bx-sun' : 'bx bx-moon';
            }
        }
    }

    // ==========================================
    // 5. MOBILE MENU TOGGLE
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (menuToggle && nav) {
        new MutationObserver(() => {
            menuToggle.setAttribute('aria-expanded', String(nav.classList.contains('active')));
        }).observe(nav, { attributes: true, attributeFilter: ['class'] });

        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
            document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
        });
        
        document.addEventListener('click', (e) => {
            if (nav.classList.contains('active') && 
                !nav.contains(e.target) && 
                !menuToggle.contains(e.target)) {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('active')) {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // ==========================================
    // 6. TYPING ANIMATION
    // ==========================================
    const roles = [
        'Front-End Developer ',
        'UI/UX Designer ', 
        'Web Developer '
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    const typingElement = document.getElementById('typing-text');
    
    function typeEffect() {
        if (!typingElement) return;
        
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex--);
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex++);
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2500);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeEffect, 500);
        } else {
            const speed = isDeleting ? 30 : 60;
            setTimeout(typeEffect, speed);
        }
    }
    
    typeEffect();

    // ==========================================
    // 7. SMOOTH SCROLLING
    // ==========================================
    const menuLinks = document.querySelectorAll('.menu-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = getHeaderOffset();
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu pagkatapos mag-click
            if (nav && nav.classList.contains('active')) {
                nav.classList.remove('active');
                if (menuToggle) menuToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // ==========================================
    // 8. RESUME TABS
    // ==========================================
    const resumeBtns = document.querySelectorAll('.resume-btn');
    const resumeDetails = document.querySelectorAll('.resume-detail');
    
    function switchResumeTab(targetId) {
        resumeBtns.forEach(btn => { btn.classList.remove('active'); btn.setAttribute('aria-selected', 'false'); });
        resumeDetails.forEach(detail => detail.classList.remove('active'));
        
        const activeBtn = Array.from(resumeBtns).find(btn => 
            btn.getAttribute('data-target') === targetId
        );
        if (activeBtn) { activeBtn.classList.add('active'); activeBtn.setAttribute('aria-selected', 'true'); }
        
        const activeDetail = document.getElementById(targetId);
        if (activeDetail) activeDetail.classList.add('active');
    }
    
    resumeBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            if (targetId) switchResumeTab(targetId);
        });
    });

    switchResumeTab('experience');

    // ==========================================
    // 9. SKILL BAR ANIMATION
    // ==========================================
    function animateSkillBars() {
        const skillLevels = document.querySelectorAll('.skill-level');
        skillLevels.forEach(level => {
            const width = level.getAttribute('data-width');
            if (width) {
                level.style.width = width + '%';
            }
        });
    }
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }

    // ==========================================
    // 11. DOWNLOAD CV
    // ==========================================
    const downloadCvButton = document.getElementById('download-cv');
    if (downloadCvButton) {
        downloadCvButton.addEventListener('click', (e) => {
            e.preventDefault();
            
            const cvContent = `ROCHELLE B GALPAO
Front-End Developer

CONTACT
Email: rochellebobisgalpao@gmail.com
Phone: (+63) 9922349306
Location: Urbiztondo, Pangasinan, Philippines

EDUCATION
Pangasinan State University - San Carlos Campus (2024 - Present)
Bachelor of Science in Information Technology, Major in Web and Mobile Application Development

Real National High School (2019 - 2021)
Senior High School - Information and Communications Technology Strand

SKILLS
- HTML5 & CSS3 (90%)
- JavaScript ES6+ (85%)
- React.js (75%)
- Responsive Design (90%)
- UI/UX Design (80%)
- Team Collaboration, Problem Solving, Communication

EXPERIENCE
Freelance Web Developer (2023 - Present)
- Creating responsive websites for small businesses and personal projects

Student Developer (2022 - 2023)
- Developed web applications for academic projects
- Collaborated on team-based development projects
`;
            
            const blob = new Blob([cvContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Rochelle_Galpao_CV.txt';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            showNotification('CV download started! Thank you for your interest.', 'success');
        });
    }

    // ==========================================
    // 12. HIRE ME BUTTON
    // ==========================================
    const hireMeButton = document.getElementById('hire-me');
    if (hireMeButton) {
        hireMeButton.addEventListener('click', (e) => {
            e.preventDefault();
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                const headerHeight = getHeaderOffset();
                window.scrollTo({
                    top: contactSection.offsetTop - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    }

    // ==========================================
    // 13. SERVICE BUTTONS
    // ==========================================
    const serviceBtns = document.querySelectorAll('.service-btn');
    serviceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const service = btn.getAttribute('data-service');
            const serviceTitles = {
                'web-development': 'Web Development',
                'ui-ux-design': 'UI/UX Design',
                'graphic-design': 'Graphic Design',
                'seo': 'SEO Optimization'
            };
            const title = serviceTitles[service] || 'this service';
            showNotification(`Let me tell you more about my ${title} services! I'd be happy to discuss how I can help you with your project.`, 'info');
        });
    });

    // ==========================================
    // 14. CONTACT FORM
    // ==========================================
    // Get a free access key at https://web3forms.com (enter your email, paste the key below).
    // Until a key is set, the form opens the visitor's email app instead.
    const FORM_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';
    const CONTACT_EMAIL = 'rochellebobisgalpao@gmail.com';

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const data = new FormData(contactForm);
            if (data.get('botcheck')) return; // spam trap

            const name = (data.get('name') || '').trim();
            const email = (data.get('email') || '').trim();
            const phone = (data.get('phone') || '').trim();
            const subject = (data.get('subject') || '').trim();
            const message = (data.get('message') || '').trim();

            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }

            if (FORM_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
                const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || '-'}\n\n${message}`;
                window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                showNotification('Opening your email app so you can send the message.', 'info');
                return;
            }

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            try {
                const res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify({ access_key: FORM_ACCESS_KEY, name, email, phone, subject, message })
                });
                const result = await res.json();
                if (!res.ok || !result.success) throw new Error(result.message || 'Request failed');
                showNotification(`Thank you, ${name}! Your message was sent.`, 'success');
                contactForm.reset();
            } catch (err) {
                showNotification(`The message could not be sent. Please email ${CONTACT_EMAIL} directly.`, 'error');
            } finally {
                submitBtn.disabled = false;
            }
        });
    }

    // ==========================================
    // 15. NOTIFICATION (toast, always visible)
    // ==========================================
    function showNotification(message, type = 'info') {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        clearTimeout(toast._timeout);
        toast._timeout = setTimeout(() => { toast.className = 'toast'; }, 6000);
    }

    // ==========================================
    // 16. ACTIVE NAVIGATION HIGHLIGHTING
    // ==========================================
    function updateActiveNav() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav a');
        const header = document.querySelector('header');
        if (!header) return;
        
        const headerHeight = getHeaderOffset();
        let current = '';
        const scrollPosition = window.scrollY + headerHeight + 50;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    window.addEventListener('load', updateActiveNav);

    // ==========================================
    // 17. TOUCH DEVICE DETECTION
    // ==========================================
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        document.body.classList.add('touch-device');
    }

}); // End DOMContentLoaded
