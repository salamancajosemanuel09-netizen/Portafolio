const seccion1 = document.querySelector('.seccion-1');
const seccion2 = document.querySelector('.seccion-2');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      seccion1.classList.add('oculto');
    } else {
      seccion1.classList.remove('oculto');
    }
  });
}, {
  threshold: 0.2
});

observer.observe(seccion2);