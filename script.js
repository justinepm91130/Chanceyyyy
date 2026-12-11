const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section, .identity-strip article, .relation-list article, .gallery-card")
  .forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
