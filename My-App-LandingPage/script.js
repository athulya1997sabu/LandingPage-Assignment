document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const cardsRow = document.querySelector('.cards-row');

  if (prevBtn && nextBtn && cardsRow) {
    prevBtn.addEventListener('click', () => {
      cardsRow.scrollBy({ left: -320, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      cardsRow.scrollBy({ left: 320, behavior: 'smooth' });
    });
  }
});
