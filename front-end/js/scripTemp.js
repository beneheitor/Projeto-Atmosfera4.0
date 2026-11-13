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



const temperatura = document.getElementById('temperatura');
const locais = document.querySelectorAll('.locais');
const root = document.documentElement;
const dashboard = document.getElementById('dashboard');
function mudarCor(botao) {

  switch (botao) {
    case 1:

      root.style.setProperty("--corTemp1", "rgb(250, 192, 144)");
      root.style.setProperty("--corTemp2", "rgb(252, 165, 108)");
      root.style.setProperty("--corTemp3", "rgb(250, 116, 59)");
      root.style.setProperty("--corTemp4", "rgb(248, 91, 24)");
      temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
      temperatura.style.boxShadow = " 0px 0px 694px 8px rgba(255, 153, 1, 0.801)"
      locais.forEach((element) => element.style.background = "#ffb880");
      itens.forEach((element) => element.style.background = "#ffb880");
     
      break;
    case 2:

      root.style.setProperty("--corTemp1", "hsl(187, 49%, 83%)");
      root.style.setProperty("--corTemp2", "hsl(188.3, 58.8%, 68.6%)");
      root.style.setProperty("--corTemp3", "hsl(204.8, 66.1%, 64.1%)");
      root.style.setProperty("--corTemp4", "hsl(212.3, 76.3%, 46.3%)");
      temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
      temperatura.style.boxShadow = " 0px 0px 694px 8px hsl(187, 49%, 83%)"
      locais.forEach((element) => element.style.background = "#65c3ee");
      itens.forEach((element) => element.style.background = "#65c3ee");
      
      break;
    case 3:
      root.style.setProperty("--corTemp1", "hsl(229, 97%, 74%)");
      root.style.setProperty("--corTemp2", "hsl(229, 63%, 61%)");
      root.style.setProperty("--corTemp3", "hsl(228, 61%, 40%)");
      root.style.setProperty("--corTemp4", "hsl(229, 75%, 22%)");
      temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
      temperatura.style.boxShadow = " 0px 0px 694px 8px hsl(229, 97%, 74%)"
      locais.forEach((element) => element.style.background = "#3153ee");
      itens.forEach((element) => element.style.background = "#3153ee")
    
      break;
    case 4:
      root.style.setProperty("--corTemp1", "hsl(244, 83%, 36%)");
      root.style.setProperty("--corTemp2", "hsl(244, 83%, 36%)");
      root.style.setProperty("--corTemp3", "hsl(244, 75%, 25%)");
      root.style.setProperty("--corTemp4", "hsl(244, 89%, 17%)");
      temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
      temperatura.style.boxShadow = " 0px 0px 694px 8px hsl(244, 83%, 36%)"
      locais.forEach((element) => element.style.background = "#1a10a7");
      itens.forEach((element) => element.style.background = "#1a10a7")
         dashboard.style.backgroundImage = "linear-gradient(#141414, #313131), linear-gradient(-30deg, rgb(0, 0, 0) 27%, var(--corTemp4) 100%)"
         
      break;
   
  }
}
  
let x = 0;

const intervalo = setInterval(() => {
  x++;
  console.log(x);
  mudarCor(x);

  if (x >= 4) {
    clearInterval(intervalo); // Para quando chegar no 4
  }
}, 3000);

