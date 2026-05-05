// script.js

document.addEventListener('DOMContentLoaded', () => {
  // Add smooth scrolling to all links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // Optional: Add an interaction for the "Call me" button
  const callBtn = document.querySelector('.call-btn');
  if (callBtn) {
    callBtn.addEventListener('click', () => {
      console.log('Call button clicked!');
      // window.location.href = 'tel:+1234567890';
    });
  }
});
