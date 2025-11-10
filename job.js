// Sample job data for Indian companies
const jobsData = [
    {
        id: 1,
        title: 'Senior Frontend Developer',
        company: 'Tata Consultancy Services',
        location: 'Mumbai, Maharashtra',
        type: 'Full-time',
        salary: '₹15L - ₹25L per year',
        remote: true,
        posted: '2 days ago',
        description: 'We are looking for a talented Frontend Developer to join our growing team at TCS.',
        tags: ['React', 'TypeScript', 'Node.js', 'Angular']
    },
    {
        id: 2,
        title: 'Senior Frontend Developer',
        company: 'Tata Consultancy Services',
        location: 'hydrabad, Maharashtra',
        type: 'part-time',
        salary: '₹5L - ₹10L per year',
        remote: true,
        posted: '2 days ago',
        description: 'We are looking for a talented Frontend Developer to join our growing team at TCS.',
        tags: ['React', 'TypeScript', 'Node.js', 'Angular']
    },
    {
        id: 3,
        title: 'Product Manager',
        company: 'Infosys',
        location: 'Bengaluru, Karnataka',
        type: 'Full-time',
        salary: '₹18L - ₹35L per year',
        remote: false,
        posted: '3 days ago',
        description: 'Join our product team at Infosys to help shape the future of our platform.',
        tags: ['Product Strategy', 'Agile', 'Analytics', 'Scrum']
    },
    {
        id: 4,
        title: 'AI/ML Engineer',
        company: 'Wipro',
        location: 'Hyderabad, Telangana',
        type: 'Full-time',
        salary: '₹15L - ₹28L per year',
        remote: true,
        posted: '1 week ago',
        description: 'Looking for an AI/ML Engineer to work on cutting-edge projects at Wipro.',
        tags: ['Python', 'Machine Learning', 'TensorFlow', 'Deep Learning']
    },
    {
        id: 5,
        title: 'Backend Developer',
        company: 'HCL Technologies',
        location: 'Chennai, Tamil Nadu',
        type: 'Full-time',
        salary: '₹8L - ₹18L per year',
        remote: true,
        posted: '4 days ago',
        description: 'Join our backend team at HCL to build scalable systems.',
        tags: ['Java', 'Spring Boot', 'Microservices', 'AWS']
    },
    {
        id: 6,
        title: 'Digital Marketing Specialist',
        company: 'Reliance Industries',
        location: 'Delhi NCR',
        type: 'Full-time',
        salary: '₹6L - ₹12L per year',
        remote: false,
        posted: '5 days ago',
        description: 'Help us grow our brand and reach new customers at Reliance.',
        tags: ['Digital Marketing', 'SEO', 'Social Media', 'Content Marketing']
    },
    {
        id: 7,
        title: 'DevOps Engineer',
        company: 'Tech Mahindra',
        location: 'Pune, Maharashtra',
        type: 'Full-time',
        salary: '₹10L - ₹20L per year',
        remote: true,
        posted: '1 week ago',
        description: 'Build and maintain our cloud infrastructure at Tech Mahindra.',
        tags: ['AWS', 'Kubernetes', 'Docker', 'Terraform']
    }
];

// Import Firebase functions
import { getJobs } from './db.js';

// Initialize application
document.addEventListener('DOMContentLoaded', async function() {
    await initializeApp();
});

function initializeApp() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Load initial jobs
    displayJobs(jobsData);

    // Setup event listeners
    setupEventListeners();
    
    // Add entrance animations
    addEntranceAnimations();
}

function setupEventListeners() {
    // Search form submission
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }

    // Filter checkboxes
    const filterCheckboxes = document.querySelectorAll('input[type="checkbox"]');
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', handleFilterChange);
    });

    // Location filter
    const locationFilter = document.getElementById('locationFilter');
    if (locationFilter) {
        locationFilter.addEventListener('change', handleFilterChange);
    }

    // Salary range slider
    const salaryRange = document.getElementById('salaryRange');
    if (salaryRange) {
        salaryRange.addEventListener('input', updateSalaryDisplay);
        salaryRange.addEventListener('change', handleFilterChange);
    }
    
    // Add smooth scroll for navigation
    setupSmoothScroll();
}

function setupSmoothScroll() {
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
}

function handleSearch(event) {
    event.preventDefault();
    
    const jobTitle = document.getElementById('jobTitle').value.toLowerCase();
    const location = document.getElementById('location').value.toLowerCase();
    
    // Add search animation
    addSearchAnimation();
    
    const filteredJobs = jobsData.filter(job => {
        const matchesTitle = job.title.toLowerCase().includes(jobTitle) || 
                           job.company.toLowerCase().includes(jobTitle) ||
                           job.tags.some(tag => tag.toLowerCase().includes(jobTitle));
        const matchesLocation = !location || 
                            job.location.toLowerCase().includes(location) ||
                            (location === 'remote' && job.remote);
        
        return matchesTitle && matchesLocation;
    });
    
    // Simulate loading and show results
    setTimeout(() => {
        displayJobs(filteredJobs);
        removeSearchAnimation();
    }, 800);
}

function addSearchAnimation() {
    const jobListings = document.getElementById('jobListings');
    if (jobListings) {
        jobListings.style.opacity = '0.5';
        jobListings.style.transform = 'scale(0.98)';
    }
}

function removeSearchAnimation() {
    const jobListings = document.getElementById('jobListings');
    if (jobListings) {
        jobListings.style.opacity = '1';
        jobListings.style.transform = 'scale(1)';
    }
}

function handleFilterChange() {
    const activeFilters = getActiveFilters();
    
    // Add filter animation
    addFilterAnimation();
    
    const filteredJobs = jobsData.filter(job => {
        // Check job type filter
        if (activeFilters.types.length > 0) {
            const jobTypeMatch = activeFilters.types.some(type => 
                job.type.toLowerCase().includes(type.toLowerCase())
            );
            if (!jobTypeMatch) return false;
        }
        
        // Check branch filter
        if (activeFilters.branches.length > 0) {
            const hasRelevantTag = activeFilters.branches.some(branch => 
                job.tags.some(tag => tag.toLowerCase().includes(branch.toLowerCase()))
            );
            if (!hasRelevantTag) return false;
        }
        
        // Check location filter
        if (activeFilters.location) {
            const locationMatch = job.location.toLowerCase().includes(activeFilters.location.toLowerCase()) ||
                              (activeFilters.location === 'remote' && job.remote);
            if (!locationMatch) return false;
        }
        
        // Check salary filter
        if (activeFilters.salary) {
            const jobSalaryMin = parseSalary(job.salary);
            if (jobSalaryMin < activeFilters.salary) return false;
        }
        
        return true;
    });
    
    // Simulate loading and show results
    setTimeout(() => {
        displayJobs(filteredJobs);
        removeFilterAnimation();
    }, 600);
}

function addFilterAnimation() {
    const filters = document.querySelector('.filters');
    if (filters) {
        filters.style.transform = 'scale(1.02)';
        filters.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
    }
}

function removeFilterAnimation() {
    const filters = document.querySelector('.filters');
    if (filters) {
        filters.style.transform = 'scale(1)';
        filters.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
    }
}

function getActiveFilters() {
    const filters = {
        types: [],
        branches: [],
        location: '',
        salary: null
    };
    
    // Get job type filters
    const typeCheckboxes = document.querySelectorAll('input[name="type"]:checked');
    typeCheckboxes.forEach(checkbox => {
        filters.types.push(checkbox.value.toLowerCase());
    });
    
    // Get branch filters
    const branchCheckboxes = document.querySelectorAll('input[name="branch"]:checked');
    branchCheckboxes.forEach(checkbox => {
        filters.branches.push(checkbox.value.toLowerCase());
    });
    
    // Get location filter
    const locationSelect = document.getElementById('locationFilter');
    if (locationSelect && locationSelect.value) {
        filters.location = locationSelect.value;
    }
    
    // Get salary filter
    const salaryRange = document.getElementById('salaryRange');
    if (salaryRange) {
        filters.salary = parseInt(salaryRange.value);
    }
    
    return filters;
}

function parseSalary(salaryString) {
    // Extract minimum salary from string like "₹15L - ₹25L per year"
    const match = salaryString.match(/₹(\d+)L/);
    return match ? parseInt(match[1]) * 100000 : 0;
}

function updateSalaryDisplay() {
    const salaryRange = document.getElementById('salaryRange');
    const currentValue = document.querySelector('.current-value');
    
    if (salaryRange && currentValue) {
        const value = parseInt(salaryRange.value);
        const lakhs = Math.round(value / 100000);
        currentValue.textContent = `₹${lakhs}L`;
        
        // Add animation effect
        currentValue.style.transform = 'scale(1.2)';
        setTimeout(() => {
            currentValue.style.transform = 'scale(1)';
        }, 200);
    }
}

async function displayJobs(filters = {}) {
    const jobListings = document.getElementById('jobListings');
    const result = await getJobs(filters);
    if (!result.success) {
        console.error('Error loading jobs:', result.error);
        return;
    }
    const jobs = result.data;
    
    if (!jobListings) return;
    
    if (jobs.length === 0) {
        jobListings.innerHTML = `
            <div class="no-jobs-found" data-aos="fade-up">
                <i class="fas fa-search"></i>
                <h3>No jobs found</h3>
                <p>Try adjusting your filters or search terms</p>
                <button class="btn-apply" onclick="resetFilters()">Reset Filters</button>
            </div>
        `;
        return;
    }
    
    const jobsHTML = jobs.map(job => createJobCard(job)).join('');
    jobListings.innerHTML = jobsHTML;
    
    // Re-initialize AOS for new elements
    setTimeout(() => {
        AOS.refresh();
        addCardHoverEffects();
    }, 100);
}

function createJobCard(job) {
    return `
        <article class="job-card" data-aos="fade-up" data-aos-delay="${Math.random() * 200}">
            <div class="job-header">
                <div>
                    <h3 class="job-title">${job.title}</h3>
                    <div class="company-name">${job.company}</div>
                    <div class="job-meta">
                        <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                        <span><i class="fas fa-briefcase"></i> ${job.type}</span>
                        <span><i class="fas fa-clock"></i> ${job.posted}</span>
                        ${job.remote ? '<span><i class="fas fa-home"></i> Remote</span>' : ''}
                    </div>
                </div>
            </div>
            <div class="job-description">
                <p>${job.description}</p>
            </div>
            <div class="job-tags">
                ${job.tags.map(tag => `<span class="job-tag">${tag}</span>`).join('')}
            </div>
            <div class="job-footer">
                <div class="job-salary">${job.salary}</div>
                <button class="btn-apply" onclick="applyForJob(${job.id})">
                    Apply Now
                </button>
            </div>
        </article>
    `;
}

function applyForJob(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    if (job) {
        showApplicationModal(job);
    }
}

function showApplicationModal(job) {
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.innerHTML = `
        <div class="modal-content" data-aos="fade-up">
            <div class="modal-header">
                <h3>Apply for ${job.title}</h3>
                <button class="modal-close" onclick="closeModal()">×</button>
            </div>
            <div class="modal-body">
                <form id="applicationForm">
                    <div class="form-group">
                        <label for="name">Full Name *</label>
                        <input type="text" id="name" name="name" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email Address *</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="phone">Phone Number *</label>
                        <input type="tel" id="phone" name="phone" required>
                    </div>
                    <div class="form-group">
                        <label for="experience">Experience</label>
                        <select id="experience" name="experience">
                            <option value="">Select Experience</option>
                            <option value="fresher">Fresher</option>
                            <option value="0-2">0-2 years</option>
                            <option value="2-5">2-5 years</option>
                            <option value="5-10">5-10 years</option>
                            <option value="10+">10+ years</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="resume">Upload Resume *</label>
                        <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" required>
                    </div>
                    <div class="form-group">
                        <label for="coverLetter">Cover Letter</label>
                        <textarea id="coverLetter" name="coverLetter" rows="4" placeholder="Tell us why you're interested in this position..."></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                        <button type="submit" class="btn-primary">Submit Application</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    // Add modal styles
    addModalStyles();
    
    // Add modal to body
    document.body.appendChild(modalOverlay);
    
    // Setup form submission
    const applicationForm = document.getElementById('applicationForm');
    if (applicationForm) {
        applicationForm.addEventListener('submit', handleApplicationSubmit);
    }
    
    // Add entrance animation
    setTimeout(() => {
        AOS.refresh();
    }, 100);
}

function addModalStyles() {
    const modalStyles = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            backdrop-filter: blur(5px);
            animation: modalFadeIn 0.3s ease;
        }
        
        @keyframes modalFadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }
        
        .modal-content {
            background: white;
            border-radius: 20px;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            animation: modalSlideUp 0.4s ease;
        }
        
        @keyframes modalSlideUp {
            0% { 
                opacity: 0;
                transform: translateY(50px) scale(0.9);
            }
            100% { 
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 2px solid #e1e8ed;
        }
        
        .modal-header h3 {
            color: #333;
            font-size: 1.3rem;
            font-weight: 600;
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #666;
            padding: 0.5rem;
            border-radius: 50%;
            transition: all 0.3s ease;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-close:hover {
            background: #f0f0f0;
            color: #f5576c;
            transform: rotate(90deg);
        }
        
        .form-group {
            margin-bottom: 1.5rem;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
            color: #333;
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 0.8rem;
            border: 2px solid #e1e8ed;
            border-radius: 10px;
            font-size: 1rem;
            outline: none;
            transition: all 0.3s ease;
            background: #f8f9fa;
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            border-color: #667eea;
            box-shadow: 0 0 15px rgba(102,126,234,0.2);
            background: white;
        }
        
        .form-group textarea {
            resize: vertical;
            min-height: 100px;
        }
        
        .form-actions {
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
            margin-top: 2rem;
            padding-top: 1rem;
            border-top: 2px solid #e1e8ed;
        }
        
        .btn-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 0.8rem 1.5rem;
            border-radius: 25px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .btn-primary:hover {
            transform: translateY(-2px) scale(1.05);
            box-shadow: 0 8px 20px rgba(102,126,234,0.4);
        }
        
        .btn-secondary {
            background: #e1e8ed;
            color: #333;
            border: none;
            padding: 0.8rem 1.5rem;
            border-radius: 25px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .btn-secondary:hover {
            background: #d1d8e0;
            transform: translateY(-2px);
        }
    `;
    
    // Add styles to head
    const styleSheet = document.createElement('style');
    styleSheet.textContent = modalStyles;
    document.head.appendChild(styleSheet);
}

function closeModal() {
    const modalOverlay = document.querySelector('.modal-overlay');
    if (modalOverlay) {
        modalOverlay.style.animation = 'modalFadeOut 0.3s ease';
        setTimeout(() => {
            modalOverlay.remove();
        }, 300);
    }
}

function handleApplicationSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const applicationData = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = event.target.querySelector('.btn-primary');
    if (submitBtn) {
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;
    }
    
    // Simulate application submission
    setTimeout(() => {
        alert('Thank you for your application! We will get back to you soon.');
        closeModal();
    }, 1500);
}

function resetFilters() {
    // Reset all filters
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => checkbox.checked = false);
    
    const locationSelect = document.getElementById('locationFilter');
    if (locationSelect) locationSelect.value = '';
    
    const salaryRange = document.getElementById('salaryRange');
    if (salaryRange) salaryRange.value = '1500000';
    
    // Reset display
    displayJobs(jobsData);
}

function addCardHoverEffects() {
    const jobCards = document.querySelectorAll('.job-card');
    jobCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function addEntranceAnimations() {
    // Add staggered entrance animations
    const elements = document.querySelectorAll('.job-card, .testimonial-card, .logo-container');
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
}

// Add no jobs found styles
const noJobsStyles = `
    .no-jobs-found {
        text-align: center;
        padding: 4rem 2rem;
        background: white;
        border-radius: 20px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        animation: fadeInUp 0.6s ease;
    }
    
    .no-jobs-found i {
        font-size: 4rem;
        color: #667eea;
        margin-bottom: 1rem;
        animation: iconBounce 2s ease-in-out infinite;
    }
    
    @keyframes iconBounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }
    
    .no-jobs-found h3 {
        font-size: 1.5rem;
        color: #333;
        margin-bottom: 1rem;
    }
    
    .no-jobs-found p {
        color: #666;
        font-size: 1.1rem;
        margin-bottom: 2rem;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = noJobsStyles;
document.head.appendChild(styleSheet);

// Add loading state
function showLoading() {
    const jobListings = document.getElementById('jobListings');
    if (jobListings) {
        jobListings.innerHTML = '<div class="loading"></div>';
    }
}

// Simulate loading delay for demo purposes
function simulateLoading() {
    showLoading();
    setTimeout(() => {
        displayJobs(jobsData);
    }, 1500);
}

// Add parallax effect to hero
function addParallaxEffect() {
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            hero.style.transform = `translateY(${parallax}px)`;
        });
    }
}

// Initialize parallax effect
window.addEventListener('load', () => {
    addParallaxEffect();
    setTimeout(() => {
        simulateLoading();
    }, 500);
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Add touch support for mobile
function addTouchSupport() {
    const jobCards = document.querySelectorAll('.job-card');
    jobCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('touchend', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize touch support
window.addEventListener('load', addTouchSupport);

// Add performance optimization
function optimizePerformance() {
    // Lazy load images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.loading = 'lazy';
    });
    
    // Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // Handle scroll events
        }, 100);
    });
}

// Initialize performance optimizations
window.addEventListener('load', optimizePerformance);