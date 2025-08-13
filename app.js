// Application data
const portfolioData = {
  "profile": {
    "name": "Satwik Garje",
    "role": "Full-Stack Developer",
    "tagline": "Building elegant solutions with code and coffee.",
    "about": "I am a passionate developer with excellent skills in crafting web applications from concept to deployment. I love working across the stack and continuously learning new technologies.",
    "skills": ["JavaScript","React","Node.js","Express","MongoDB","CSS","Tailwind","Docker"]
  },
  "projects": [
    {
      "title": "PowerPulse",
      "description": "Data Visualisation Dashboard for smart energy meters using iot gateway and azure cloud services",
      "image": "img/Screenshot 2025-06-09 110400.png",
      "live": "  ",
      "repo": "https://github.com/SatwikG2003/powerpulse.git"
    },
    {
      "title": "WatchStoreApp",
      "description": "a java programing case study to gain knowledge of oops and managament systems like watch store  ",
      "image": "https://via.placeholder.com/400x250/00bfa6/ffffff?text=FitTrack",
      "live": "https://example.com/fittrack",
      "repo": "https://github.com/SatwikG2003/WatchStoreApp.git"
    }
  ],
  "contact": {
    "email": "satvikgarje2003@gmail.com",
    "socials": {
      "github": "https://github.com/SatwikG2003",
      "linkedin": "https://www.linkedin.com/in/satwik-garje-1742b5257/",
      "twitter": "https://twitter.com/janedoe"
    }
  }
};

// DOM Elements
let navToggle, navMenu, themeToggle, navLinks;

// State
let isDarkMode = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements after DOM is loaded
    navToggle = document.getElementById('nav-toggle');
    navMenu = document.getElementById('nav-menu');
    themeToggle = document.getElementById('theme-toggle');
    navLinks = document.querySelectorAll('.nav__link');
    
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupThemeToggle();
    populateSkills();
    populateProjects();
    setupScrollAnimations();
    setupSmoothScroll();
    
    // Set up image loading after a short delay to ensure DOM is ready
    setTimeout(setupImageLoading, 100);
}

// Navigation functionality
function setupNavigation() {
    if (!navToggle || !navMenu) return;
    
    // Mobile menu toggle
    navToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const isMenuOpen = navMenu.classList.contains('show');
        
        if (isMenuOpen) {
            navMenu.classList.remove('show');
            navToggle.classList.remove('active');
        } else {
            navMenu.classList.add('show');
            navToggle.classList.add('active');
        }
    });

    // Close mobile menu when nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Close mobile menu if it's open
            if (navMenu.classList.contains('show')) {
                navMenu.classList.remove('show');
                navToggle.classList.remove('active');
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu && navToggle && 
            !navMenu.contains(e.target) && 
            !navToggle.contains(e.target)) {
            navMenu.classList.remove('show');
            navToggle.classList.remove('active');
        }
    });
}

// Theme toggle functionality
function setupThemeToggle() {
    if (!themeToggle) return;
    
    themeToggle.addEventListener('click', function(e) {
        e.preventDefault();
        isDarkMode = !isDarkMode;
        
        // Toggle dark class on body
        if (isDarkMode) {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
        
        // Update theme toggle icon
        const icon = themeToggle.querySelector('.theme-toggle__icon');
        if (icon) {
            icon.textContent = isDarkMode ? '☀️' : '🌙';
        }
        
        // Update navbar background for scroll effect
        updateNavbarStyle();
    });
}

// Update navbar style based on scroll and theme
function updateNavbarStyle() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    const scrolled = window.scrollY > 0;
    
    if (scrolled) {
        header.style.backgroundColor = isDarkMode ? 
            'rgba(26, 26, 26, 0.95)' : 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = isDarkMode ? '#1a1a1a' : '#ffffff';
        header.style.backdropFilter = 'none';
    }
}

// Populate skills section
function populateSkills() {
    const skillsList = document.getElementById('skills-list');
    if (!skillsList) return;
    
    const skills = portfolioData.profile.skills;
    skillsList.innerHTML = '';
    
    skills.forEach(skill => {
        const skillItem = document.createElement('li');
        skillItem.className = 'skills__item';
        skillItem.textContent = skill;
        skillsList.appendChild(skillItem);
    });
}

// Populate projects section
function populateProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;
    
    const projects = portfolioData.projects;
    projectsGrid.innerHTML = '';
    
    projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });
}

// Create project card element
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project__card';
    
    card.innerHTML = `
        <img src="${project.image}" alt="${project.title} screenshot" class="project__image" loading="lazy">
        <div class="project__content">
            <h3 class="project__title">${project.title}</h3>
            <p class="project__description">${project.description}</p>
            <div class="project__links">
                <a href="${project.live}" target="_blank" class="project__link" rel="noopener noreferrer">
                    Live Demo
                </a>
                <a href="${project.repo}" target="_blank" class="project__link" rel="noopener noreferrer">
                    View Code
                </a>
            </div>
        </div>
    `;
    
    return card;
}

// Smooth scroll functionality
function setupSmoothScroll() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 80;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Also handle the hero CTA button
    const heroCTA = document.querySelector('.hero__cta');
    if (heroCTA) {
        heroCTA.addEventListener('click', function(e) {
            e.preventDefault();
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 80;
                const targetPosition = contactSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
}

// Scroll animations with IntersectionObserver
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Make hero section visible immediately
    const heroSection = document.querySelector('#home');
    if (heroSection) {
        heroSection.classList.add('visible');
    }
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    updateNavbarStyle();
});

// Add loading animation for project images
function setupImageLoading() {
    const images = document.querySelectorAll('.project__image');
    
    images.forEach(img => {
        img.style.opacity = '0';
        
        // Handle successful image load
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Handle image load errors
        img.addEventListener('error', function() {
            console.log('Image failed to load:', this.src);
            // Create a fallback colored placeholder
            this.src = `data:image/svg+xml;charset=UTF-8,%3Csvg width='400' height='250' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%2300bfa6'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='18' fill='white' text-anchor='middle' dominant-baseline='middle'%3E${this.alt.split(' ')[0]}%3C/text%3E%3C/svg%3E`;
            this.style.opacity = '1';
        });
        
        // If image is already cached and loaded
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
}