document.addEventListener('DOMContentLoaded', () => {

    // 1. Health Condition Alert System
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const condition = card.getAttribute('data-condition');
            // This acts as a placeholder for navigation
            alert(`Welcome to SamiraNutrition.\n\nOpening the expert guide for: ${condition}.\nThis section will provide detailed dietary protocols and meal plans.`);
        });
    });

    // 2. Form Submission Handling
    const emailForm = document.getElementById('emailForm');
    
    emailForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailForm.querySelector('input').value;
        
        // Visual feedback for user
        const btn = emailForm.querySelector('.btn');
        btn.innerText = "Subscribing...";
        
        setTimeout(() => {
            alert(`Thank you for joining SamiraNutrition! We have sent a welcome gift to ${email}.`);
            btn.innerText = "Join Now";
            emailForm.reset();
        }, 1000);
    });

    // 3. Navbar Styling on Scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 80) {
            nav.style.padding = '0.8rem 8%';
            nav.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            nav.style.padding = '1.5rem 8%';
            nav.style.background = 'white';
        }
    });
});