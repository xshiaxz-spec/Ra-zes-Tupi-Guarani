const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let slideAtual = 0;

function mostrarSlide(index) {
  slides.forEach((slide) => {
    slide.classList.remove("ativo");
  });

  slides[index].classList.add("ativo");
}

nextBtn.addEventListener("click", () => {
  slideAtual = slideAtual + 1;

  if (slideAtual >= slides.length) {
    slideAtual = 0;
  }

  mostrarSlide(slideAtual);
});

prevBtn.addEventListener("click", () => {
  slideAtual = slideAtual - 1;

  if (slideAtual < 0) {
    slideAtual = slides.length - 1;
  }

  mostrarSlide(slideAtual);
});