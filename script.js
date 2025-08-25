// === Fade-in on Scroll + Trigger dari tombol/nav ===

document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.fade-section');
  
    // Observer
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          entry.target.classList.toggle('animate', entry.isIntersecting);// Hanya animasi 1x
        }
      });
    }, {
      threshold: 0.2 // Seperlima tinggi elemen terlihat
    });
  
    sections.forEach(section => {
      observer.observe(section);
    });
  });
  