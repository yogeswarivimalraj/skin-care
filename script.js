
    function setActive(element) {
      // Remove 'active' from all links
      document.querySelectorAll('.navbar a').forEach(a => a.classList.remove('active'));
      
      // Add 'active' to clicked link
      element.classList.add('active');
      
      // Scroll smoothly to the section
      const target = element.getAttribute('href');
      document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
    }
  
    function navigateToDescription() {
  // Navigate to cleanser description page
  window.location.href = "cleanser-description.html";
}
