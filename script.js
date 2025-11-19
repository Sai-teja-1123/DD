// Signup Modal Functionality
const signupBtn = document.querySelector('.signup-btn');
const modal = document.getElementById('signupModal');
const closeBtn = document.querySelector('.close-btn');
const signupForm = document.getElementById('signupForm');

// Open modal when signup button is clicked
signupBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
});

// Close modal when X is clicked
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside the modal content
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Handle form submission
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const mobile = document.getElementById('mobile').value;
    
    // Here you would typically send the data to a server
    // For now, we'll just show an alert
    alert(`Thank you ${name}! We'll contact you at ${mobile} soon.`);
    
    // Reset form and close modal
    signupForm.reset();
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

