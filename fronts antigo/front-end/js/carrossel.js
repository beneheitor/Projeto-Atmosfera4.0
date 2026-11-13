/*const carrossel = document.querySelector("#carrossel-inner")
const divsPassa = document.querySelectorAll('.locais')

let i = 0

divsPassa.forEach((div) => {
    carrossel.appendChild(div.cloneNode(true));
});


const updateCarrosel = () => {
    carrossel.style.transition = "transform 0.5s ease";
    carrossel.style.transform = `translateX(-${i * 35}%)`

}


setInterval(() => {
    i++;
    updateCarrosel()
    if (i === divsPassa.length) {
        setTimeout(() => {
            carrossel.style.transition = "none";
            i = 0;
            carrossel.style.transform = "translateX(0)";
        }, 500);
    }
}, 2500)*/

const viewport = document.querySelector("#carrossel");        
const carrossel = document.querySelector("#carrossel-inner");
const originais = [...carrossel.querySelectorAll(".locais")];

const TOTAL = originais.length;
const INTERVALO = 2500;
const DURACAO = 500;

// Clona o conjunto antes e depois, para sempre haver itens dos dois lados do centro
originais.forEach((el) => carrossel.appendChild(el.cloneNode(true)));
[...originais].reverse().forEach((el) => carrossel.prepend(el.cloneNode(true)));

const itens = [...carrossel.querySelectorAll(".locais")];

let i = TOTAL;            // começa no primeiro item "real" (depois do bloco clonado à esquerda)
let animando = false;
let timer;

const getPasso = () => {
  const gap = parseFloat(getComputedStyle(carrossel).columnGap) || 0;
  return itens[0].offsetWidth + gap;
};

const render = (comTransicao = true) => {
  const passo = getPasso();
  const offset = viewport.offsetWidth / 2 - itens[0].offsetWidth / 2; // centraliza
  carrossel.style.transition = comTransicao ? `transform ${DURACAO}ms ease` : "none";
  carrossel.style.transform = `translateX(${offset - i * passo}px)`;

  itens.forEach((el, idx) => el.classList.toggle("ativo", idx === i));
};

const proximo = () => {
  if (animando) return;
  animando = true;
  i++;
  render();
};

// Reset invisível: quando a transição termina, se estiver em um clone, salta para o equivalente real
carrossel.addEventListener("transitionend", (e) => {
  if (e.target !== carrossel) return;
  if (i >= TOTAL * 2) i -= TOTAL;
  else if (i < TOTAL) i += TOTAL;

  render(false);
  void carrossel.offsetWidth;
  animando = false;
});

const iniciar = () => { timer = setInterval(proximo, INTERVALO); };
const parar = () => clearInterval(timer);

viewport.addEventListener("mouseenter", parar);
viewport.addEventListener("mouseleave", iniciar);
window.addEventListener("resize", () => render(false));

render(false);
iniciar();