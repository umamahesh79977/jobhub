// Global variables
let jobData = {
    responsibilities: [],
    benefits: [],
    qualifications: [],
    preferred: [],
    skills: []
};

// Initialize form
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    setupEventListeners();
});

function initializeForm() {
    // Set minimum date for deadline
    const deadlineInput = document.getElementById('deadline');
    if (deadlineInput) {
        const today = new Date().toISOString().split('T')[0];
        deadlineInput.min = today;
    }

    // Initialize character counters
    setupCharCounter('jobSummary', 'summaryCount', 300);
    setupCharCounter('jobDescription', 'descCount', 2000);
}

function setupCharCounter(textareaId, counterId, maxLength) {
    const textarea = document.getElementById(textareaId);
    const counter = document.getElementById(counterId);
    
    if (textarea && counter) {
        textarea.addEventListener('input', function() {
            const count = this.value.length;
            counter.textContent = count;
            
            if (count > maxLength * 0.9) {
                counter.style.color = 'var(--warning-color)';
            }
            if (count > maxLength) {
                counter.style.color = 'var(--danger-color)';
            }
        });
    }
}

function setupEventListeners() {
    // Form submission
    const form = document.getElementById('jobPostingForm');
    form.addEventListener('submit', handleFormSubmit);

    // Skills input
    const skillsInput = document.getElementById('skillsInput');
    if (skillsInput) {
        skillsInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                addSkill();
            }
        });
    }

    // Add enter key support for form submission
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'Enter') {
            e.preventDefault();
            previewJob();
        }
    });
}

// Dynamic list management
function addItem(listType) {
    const container = document.getElementById(listType + 'List');
    const item = createListItem(listType);
    container.appendChild(item);
}

function removeItem(button, listType) {
    const item = button.closest('.list-item');
    const container = document.getElementById(listType + 'List');
    
    // Keep at least one item
    if (container.children.length > 1) {
        item.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => item.remove(), 300);
    }
}

function createListItem(listType) {
    const div = document.createElement('div');
    div.className = 'list-item';
    
    const inputClass = listType.slice(0, -1) + '-input';
    const placeholder = getPlaceholder(listType);
    
    div.innerHTML = `
        <input type="text" class="${inputClass}" placeholder="${placeholder}">
        <button type="button" class="btn-remove" onclick="removeItem(this, '${listType}')">
            <i class="fas fa-times"></i>
        </button>
    `;
    return div;
}

function getPlaceholder(listType) {
    const placeholders = {
        responsibilities: 'Enter a key responsibility',
        benefits: 'e.g., Competitive salary, Health insurance',
        qualifications: 'e.g., 5+ years of experience',
        preferred: 'e.g., Experience with TypeScript'
    };
    return placeholders[listType] || 'Enter item';
}

// Skills management
function addSkill() {
    const input = document.getElementById('skillsInput');
    const skill = input.value.trim();
    
    if (skill && !jobData.skills.includes(skill)) {
        jobData.skills.push(skill);
        renderSkills();
        input.value = '';
        
        // Remove error state if present
        document.querySelector('.skills-input-container').closest('.form-group').classList.remove('error');
    }
}

function removeSkill(skill) {
    jobData.skills = jobData.skills.filter(s => s !== skill);
    renderSkills();
}

function renderSkills() {
    const container = document.getElementById('skillsTags');
    container.innerHTML = jobData.skills.map(skill => `
        <span class="tag">
            ${skill}
            <span class="tag-remove" onclick="removeSkill('${skill}')">&times;</span>
        </span>
    `).join('');
}

// File upload
function handleFileUpload(input) {
    const file = input.files[0];
    if (file) {
        if (file.size > 10 * 1024 * 1024) {
            showToast('File size must be less than 10MB');
            input.value = '';
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('logoPreview');
            preview.innerHTML = `<img src="${e.target.result}" alt="Company Logo">`;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

// Form validation
function validateForm() {
    let isValid = true;
    
    // Reset errors
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });
    
    // Validate required fields
    const requiredFields = document.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.closest('.form-group').classList.add('error');
            isValid = false;
        }
    });
    
    // Validate email
    const email = document.getElementById('applicationEmail');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        email.closest('.form-group').classList.add('error');
        isValid = false;
    }
    
    // Validate skills
    if (jobData.skills.length === 0) {
        document.querySelector('.skills-input-container').closest('.form-group').classList.add('error');
        isValid = false;
    }
    
    // Validate salary range
    const minSalary = document.getElementById('minSalary');
    const maxSalary = document.getElementById('maxSalary');
    if (minSalary.value && maxSalary.value && 
        parseInt(minSalary.value) > parseInt(maxSalary.value)) {
        maxSalary.closest('.form-group').classList.add('error');
        showToast('Maximum salary should be greater than minimum salary');
        isValid = false;
    }
    
    return isValid;
}

// Form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        showToast('Please fill in all required fields correctly', 'error');
        return;
    }
    
    // Show preview before submitting
    previewJob();
}

function collectJobData() {
    // Basic info
    jobData.jobTitle = document.getElementById('jobTitle').value;
    jobData.companyName = document.getElementById('companyName').value;
    jobData.department = document.getElementById('department').value;
    jobData.jobCategory = document.getElementById('jobCategory').value;
    jobData.employmentType = document.getElementById('employmentType').value;
    jobData.location = document.getElementById('location').value;
    jobData.workType = document.getElementById('workType').value;
    jobData.experienceLevel = document.getElementById('experienceLevel').value;
    jobData.vacancies = document.getElementById('vacancies').value;
    jobData.deadline = document.getElementById('deadline').value;
    
    // Description
    jobData.jobSummary = document.getElementById('jobSummary').value;
    jobData.jobDescription = document.getElementById('jobDescription').value;
    jobData.responsibilities = Array.from(document.querySelectorAll('.responsibility-input'))
        .map(input => input.value.trim())
        .filter(value => value);
    jobData.benefits = Array.from(document.querySelectorAll('.benefit-input'))
        .map(input => input.value.trim())
        .filter(value => value);
    
    // Requirements
    jobData.education = document.getElementById('education').value;
    jobData.qualifications = Array.from(document.querySelectorAll('.qualification-input'))
        .map(input => input.value.trim())
        .filter(value => value);
    jobData.preferred = Array.from(document.querySelectorAll('.preferred-input'))
        .map(input => input.value.trim())
        .filter(value => value);
    
    // Compensation
    jobData.minSalary = document.getElementById('minSalary').value;
    jobData.maxSalary = document.getElementById('maxSalary').value;
    jobData.salaryPeriod = document.getElementById('salaryPeriod').value;
    jobData.showSalary = document.getElementById('showSalary').checked;
    
    // Application
    jobData.applicationEmail = document.getElementById('applicationEmail').value;
    jobData.applicationUrl = document.getElementById('applicationUrl').value;
    jobData.companyWebsite = document.getElementById('companyWebsite').value;
    jobData.companySize = document.getElementById('companySize').value;
    jobData.featured = document.getElementById('featured').checked;
    jobData.urgent = document.getElementById('urgent').checked;
    
    return jobData;
}

function previewJob() {
    const data = collectJobData();
    
    const modal = document.getElementById('previewModal');
    const content = document.getElementById('previewContent');
    
    content.innerHTML = `
        <div class="preview-section">
            <h3>${data.jobTitle}</h3>
            <p><strong>Company:</strong> ${data.companyName}</p>
            <p><strong>Location:</strong> ${data.location} (${data.workType})</p>
            <p><strong>Type:</strong> ${data.employmentType} • ${data.experienceLevel}</p>
            ${data.department ? `<p><strong>Department:</strong> ${data.department}</p>` : ''}
            ${data.vacancies ? `<p><strong>Vacancies:</strong> ${data.vacancies}</p>` : ''}
        </div>
        
        <div class="preview-section">
            <h3>Summary</h3>
            <p>${data.jobSummary}</p>
        </div>
        
        <div class="preview-section">
            <h3>Description</h3>
            <p>${data.jobDescription}</p>
        </div>
        
        ${data.responsibilities.length > 0 ? `
        <div class="preview-section">
            <h3>Key Responsibilities</h3>
            <ul class="preview-list">
                ${data.responsibilities.map(r => `<li>${r}</li>`).join('')}
            </ul>
        </div>
        ` : ''}
        
        ${data.skills.length > 0 ? `
        <div class="preview-section">
            <h3>Required Skills</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                ${data.skills.map(skill => `<span class="tag">${skill}</span>`).join('')}
            </div>
        </div>
        ` : ''}
        
        ${data.qualifications.length > 0 ? `
        <div class="preview-section">
            <h3>Qualifications</h3>
            <ul class="preview-list">
                ${data.qualifications.map(q => `<li>${q}</li>`).join('')}
            </ul>
        </div>
        ` : ''}
        
        ${data.benefits.length > 0 ? `
        <div class="preview-section">
            <h3>What We Offer</h3>
            <ul class="preview-list">
                ${data.benefits.map(b => `<li>${b}</li>`).join('')}
            </ul>
        </div>
        ` : ''}
        
        ${data.minSalary && data.maxSalary ? `
        <div class="preview-section">
            <h3>Compensation</h3>
            <p>$${parseInt(data.minSalary).toLocaleString()} - $${parseInt(data.maxSalary).toLocaleString()} per ${data.salaryPeriod}</p>
        </div>
        ` : ''}
        
        <div class="preview-section">
            <h3>How to Apply</h3>
            <p><strong>Email:</strong> ${data.applicationEmail}</p>
            ${data.applicationUrl ? `<p><strong>Apply Online:</strong> <a href="${data.applicationUrl}" target="_blank">${data.applicationUrl}</a></p>` : ''}
            ${data.deadline ? `<p><strong>Deadline:</strong> ${new Date(data.deadline).toLocaleDateString()}</p>` : ''}
        </div>
    `;
    
    modal.classList.add('active');
}

function closePreview() {
    document.getElementById('previewModal').classList.remove('active');
}

function confirmPost() {
    closePreview();
    
    // Show loading state
    showToast('Posting job...', 'info');
    
    // Simulate API call
    setTimeout(() => {
        // Generate job ID
        const jobId = 'JOB-' + new Date().getFullYear() + '-' + 
                     String(Math.floor(Math.random() * 1000)).padStart(3, '0');
        
        // Update success modal
        document.getElementById('jobId').textContent = jobId;
        document.getElementById('postedDate').textContent = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // Show success modal
        document.getElementById('successModal').classList.add('active');
        
        // Reset form
        resetForm();
        
        // Show success toast
        showToast('Job posted successfully!');
    }, 2000);
}

function saveDraft() {
    const data = collectJobData();
    
    // Save to localStorage
    localStorage.setItem('jobDraft', JSON.stringify(data));
    
    showToast('Draft saved successfully');
}

function resetForm() {
    // Reset form data
    jobData = {
        responsibilities: [],
        benefits: [],
        qualifications: [],
        preferred: [],
        skills: []
    };
    
    // Reset form fields
    document.getElementById('jobPostingForm').reset();
    
    // Reset dynamic lists
    document.getElementById('responsibilitiesList').innerHTML = createListItem('responsibilities').outerHTML;
    document.getElementById('benefitsList').innerHTML = createListItem('benefits').outerHTML;
    document.getElementById('qualificationsList').innerHTML = createListItem('qualifications').outerHTML;
    document.getElementById('preferredList').innerHTML = createListItem('preferred').outerHTML;
    
    // Reset skills
    renderSkills();
    
    // Reset file preview
    document.getElementById('logoPreview').innerHTML = '';
    document.getElementById('logoPreview').style.display = 'none';
    
    // Reset character counters
    document.getElementById('summaryCount').textContent = '0';
    document.getElementById('descCount').textContent = '0';
}

function viewJob() {
    const jobId = document.getElementById('jobId').textContent;
    // In a real application, this would navigate to the job posting
    window.open(`/jobs/${jobId}`, '_blank');
}

function postAnother() {
    document.getElementById('successModal').classList.remove('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Add CSS animation for fadeOut
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.8); }
    }
`;
document.head.appendChild(style);``