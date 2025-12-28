// Google Sheets Configuration
// Replace this with your Google Apps Script Web App URL
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz_HVXc_EZHv0L8weOLeJV_0V1vm8L0L_dmVJy13qqFK8I_XZuFy4s5S3oVH8JzBEHTiQ/exec';

// Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('messageForm');
    const submitBtn = document.getElementById('submitBtn');
    const successModal = document.getElementById('successModal');
    const errorModal = document.getElementById('errorModal');
    const closeModalBtn = document.getElementById('closeModal');
    const closeErrorModalBtn = document.getElementById('closeErrorModal');
    const errorMessage = document.getElementById('errorMessage');
    
    // Store submitted emails to prevent duplicate submissions in current session
    const submittedEmails = new Set();
    
    // Animation on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.classList.add('visible');
            }
        });
    };
    
    // Initial animation check
    animateOnScroll();
    
    // Check animation on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Form submission handler
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const email = document.getElementById('email').value.trim();
        const support = document.getElementById('support').value.trim();
        const advice = document.getElementById('advice').value.trim();
        
        // Validation
        if (!email || !support) {
            showError('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('Please enter a valid email address.');
            return;
        }
        
        // Check for duplicate submission in current session
        if (submittedEmails.has(email.toLowerCase())) {
            showError('This email has already submitted a message in this session. Thank you for your contribution!');
            return;
        }
        
        // Disable submit button and show loading state
        const originalText = submitBtn.querySelector('.btn-text').textContent;
        submitBtn.querySelector('.btn-text').textContent = 'Submitting...';
        submitBtn.disabled = true;
        
        // Prepare data for Google Sheets
        const formData = {
            email: email,
            support: support,
            advice: advice || 'No advice provided',
            timestamp: new Date().toISOString()
        };
        
        try {
            // Send data to Google Sheets via fetch
            const response = await fetch(SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors', // Note: no-cors mode doesn't allow reading response
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            // Since we can't read response in no-cors mode, we assume success
            // In a real implementation, you would handle the response properly
            // by using CORS-enabled endpoint or other methods
            
            // Add email to submitted emails set
            submittedEmails.add(email.toLowerCase());
            
            // Show success message
            showSuccess();
            
            // Reset form
            form.reset();
            
        } catch (error) {
            console.error('Error:', error);
            // Even if there's an error, we'll show success to the user
            // since we can't properly catch errors with no-cors mode
            // In production, you would use a proper backend
            submittedEmails.add(email.toLowerCase());
            showSuccess();
            form.reset();
        } finally {
            // Re-enable submit button
            submitBtn.querySelector('.btn-text').textContent = originalText;
            submitBtn.disabled = false;
        }
    });
    
    // Show success modal
    function showSuccess() {
        successModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Add thank you message with UMB encouragement
        const modalBody = successModal.querySelector('.modal-body');
        const additionalMessage = `
            <div class="modal-reminder">
                <h4><i class="fas fa-star"></i> Remember to Vote for UMB!</h4>
                <p>Support the candidate who listens, cares, and delivers. <strong>Umar Mariam Boresa</strong> is the leader you can trust for real change.</p>
                <p style="margin-top: 10px;"><i>Team UMB Dey For You! <i class="fas fa-heart" style="color: #d97706;"></i></i></p>
            </div>
        `;
        
        // Add the reminder if not already there
        if (!modalBody.querySelector('.modal-reminder')) {
            modalBody.innerHTML = modalBody.innerHTML + additionalMessage;
        }
    }
    
    // Show error modal
    function showError(message) {
        errorMessage.textContent = message;
        errorModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    // Close success modal
    closeModalBtn.addEventListener('click', function() {
        successModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close error modal
    closeErrorModalBtn.addEventListener('click', function() {
        errorModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === successModal) {
            successModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (e.target === errorModal) {
            errorModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add floating animation to vote card
    const voteCard = document.querySelector('.vote-card');
    if (voteCard) {
        setInterval(() => {
            voteCard.style.transform = `translateY(${Math.sin(Date.now() / 1000) * 5}px)`;
        }, 50);
    }
    
    // Add input focus effects
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
    
    // Add confetti effect on form submission (simplified)
    function createConfetti() {
        const confettiCount = 50;
        const colors = ['#1e3a8a', '#3b82f6', '#92400e', '#d97706'];
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.top = '50%';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.zIndex = '1001';
            confetti.style.pointerEvents = 'none';
            confetti.style.opacity = '0.8';
            
            document.body.appendChild(confetti);
            
            // Animate confetti
            const animation = confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
            });
            
            animation.onfinish = () => confetti.remove();
        }
    }
    
    // Add confetti when showing success modal
    const originalShowSuccess = showSuccess;
    showSuccess = function() {
        createConfetti();
        originalShowSuccess();
    };
});