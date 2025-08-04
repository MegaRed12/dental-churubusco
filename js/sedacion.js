// Activación del acordeón FAQ
document.querySelectorAll('.faq-question').forEach((button, index) => {
    button.addEventListener('click', () => {
    const faqItem = button.parentElement;
    faqItem.classList.toggle('active');
});   
if (index === 0) {
    button.parentElement.classList.add('active');
}
});
  // Slider de Opiniones
  let currentIndex = 0;
  const opiniones = document.querySelectorAll('.opinion-item');
  const totalOpiniones = opiniones.length;

  function changeOpinion() {
    opiniones.forEach((opinion, index) => {
      opinion.style.transform = `translateX(-${currentIndex * 100}%)`;
    });
  }

  // Cambia la opinión cada 3 segundos
  setInterval(() => {
    currentIndex = (currentIndex + 1) % totalOpiniones;
    changeOpinion();
  }, 3000); // Cambia cada 3 segundos