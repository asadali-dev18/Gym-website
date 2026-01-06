// Sab animated elements select karo
const animatedElements = document.querySelectorAll(".animate");

// Observer options
const options = {
  threshold: 0.2 // 20% element visible ho to trigger
};

// Observer function
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");

      // Ek dafa animation ke baad observer hata do
      observer.unobserve(entry.target);
    }
  });
}, options);

// Har element ko observe karo
animatedElements.forEach(el => {
  observer.observe(el);
});