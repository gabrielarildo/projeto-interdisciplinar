// Função simples para a busca
document.querySelector('.search-bar button').addEventListener('click', () => {
  const input = document.querySelector('.search-bar input');
  let query = input.value.trim();
  if (query.length > 0) {
    alert(`Você pesquisou por: "${query}"`);
  } else {
    alert("Por favor, digite algo para pesquisar.");
  }
  input.value = "";
});

// Newsletter submit - só para exemplo
document.getElementById('newsletter-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const emailInput = this.querySelector('input[type="email"]');
  if (emailInput.value.trim() !== "") {
    alert(`Obrigado pelo cadastro, ${emailInput.value.trim()}`);
    emailInput.value = "";
  }
});

// Função para o carrossel
const slides = document.querySelectorAll('.slide');
let index = 0;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[i].classList.add('active');
}

// Troca automática
setInterval(() => {
  index = (index + 1) % slides.length;
  showSlide(index);
}, 2500);