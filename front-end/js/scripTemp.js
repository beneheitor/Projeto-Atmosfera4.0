const viewport = document.querySelector("#carrossel");
const carrossel = document.querySelector("#carrossel-inner");
const temperatura = document.getElementById('temperatura');
const root = document.documentElement;
const dashboard = document.getElementById('dashboard');

const INTERVALO = 2500;
const DURACAO = 500;

// Variáveis dinâmicas (mudam quando você adiciona um dispositivo)
let itens = [];
let TOTAL = 0;
let i = 0;
let animando = false;
let timer;

function criarCarrossel() {
  parar(); // Para o timer antigo para não encavalar animações
  carrossel.innerHTML = ""; // Limpa tudo antes de montar de novo (evita duplicados)

  // 1. Insere os originais
  Object.keys(dispositivos).forEach((chave) => {
    const dados = dispositivos[chave]
    carrossel.insertAdjacentHTML(
      "beforeend",
      `<div class="locais" data-chave="${chave}"> ${chave} ${dados['localizacao']}</div>`
      
    );
  });

  const originais = [...carrossel.querySelectorAll(".locais")];
  TOTAL = originais.length;

  if (TOTAL === 0) return;

  // 2. Cria os clones apenas se houver mais de 1 dispositivo
  if (TOTAL > 0) {
    originais.forEach((el) => carrossel.appendChild(el.cloneNode(true)));
    [...originais].reverse().forEach((el) => carrossel.prepend(el.cloneNode(true)));
    i = TOTAL; // Começa no primeiro item original do meio
  } else {
    i = 0; // Se só tiver 1, centraliza nele sem clonar
  }

  // 3. Atualiza a lista global com TODOS (originais + clones)
  itens = [...carrossel.querySelectorAll(".locais")];

  render(false);
  iniciar();
}

// Delegação de eventos (funciona para elementos criados no futuro)
carrossel.addEventListener("click", (e) => {
  const itemClicado = e.target.closest(".locais");
  if (itemClicado) {
    selecionar(itemClicado.dataset.chave);
  }
});

const getPasso = () => {
  if (!itens.length) return 0;
  const gap = parseFloat(getComputedStyle(carrossel).columnGap) || 0;
  return itens[0].offsetWidth + gap;
};

const render = (comTransicao = true) => {
  if (!itens.length) return;
  const passo = getPasso();
  const offset = viewport.offsetWidth / 2 - itens[0].offsetWidth / 2;
  carrossel.style.transition = comTransicao ? `transform ${DURACAO}ms ease` : "none";
  carrossel.style.transform = `translateX(${offset - i * passo}px)`;

  itens.forEach((el, idx) => el.classList.toggle("ativo", idx === i));
};

const proximo = () => {
  if (animando || TOTAL <= 1) return;
  animando = true;
  i++;
  render();
};

carrossel.addEventListener("transitionend", (e) => {
  if (e.target !== carrossel) return;
  if (i >= TOTAL * 2) i -= TOTAL;
  else if (i < TOTAL) i += TOTAL;

  render(false);
  void carrossel.offsetWidth;
  animando = false;
});

const iniciar = () => {
  parar();
  if (TOTAL > 1) timer = setInterval(proximo, INTERVALO);
};

const parar = () => clearInterval(timer);

viewport.addEventListener("mouseenter", parar);
viewport.addEventListener("mouseleave", iniciar);
window.addEventListener("resize", () => render(false));

render(false);
iniciar();


function mudarCor(botao) {

  const locais = [...carrossel.querySelectorAll(".locais")];
  
  switch (botao) {
    case 1:

      root.style.setProperty("--corTemp1", "rgb(250, 192, 144)");
      root.style.setProperty("--corTemp2", "rgb(252, 165, 108)");
      root.style.setProperty("--corTemp3", "rgb(250, 116, 59)");
      root.style.setProperty("--corTemp4", "rgb(248, 91, 24)");
      root.style.setProperty("--corLocal", "#ffb880")
      temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
      temperatura.style.boxShadow = " 0px 0px 694px 8px rgba(255, 153, 1, 0.801)"
     
     
      break;
    case 2:

      root.style.setProperty("--corTemp1", "hsl(187, 49%, 83%)");
      root.style.setProperty("--corTemp2", "hsl(188.3, 58.8%, 68.6%)");
      root.style.setProperty("--corTemp3", "hsl(204.8, 66.1%, 64.1%)");
      root.style.setProperty("--corTemp4", "hsl(212.3, 76.3%, 46.3%)");
      root.style.setProperty("--corLocal", "#65c3ee")
      temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
      temperatura.style.boxShadow = " 0px 0px 694px 8px hsl(187, 49%, 83%)"
      
      break;
    case 3:
      root.style.setProperty("--corTemp1", "hsl(229, 97%, 74%)");
      root.style.setProperty("--corTemp2", "hsl(229, 63%, 61%)");
      root.style.setProperty("--corTemp3", "hsl(228, 61%, 40%)");
      root.style.setProperty("--corTemp4", "hsl(229, 75%, 22%)");
      root.style.setProperty("--corLocal", "#3153ee");
      temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
      temperatura.style.boxShadow = " 0px 0px 694px 8px hsl(229, 97%, 74%)"
     
    
      break;
    case 4:
      root.style.setProperty("--corTemp1", "hsl(244, 83%, 36%)");
      root.style.setProperty("--corTemp2", "hsl(244, 83%, 36%)");
      root.style.setProperty("--corTemp3", "hsl(244, 75%, 25%)");
      root.style.setProperty("--corTemp4", "hsl(244, 89%, 17%)");
      root.style.setProperty("--corLocal", "#1a10a7");
      temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
      temperatura.style.boxShadow = " 0px 0px 694px 8px hsl(244, 83%, 36%)"
     
      break;
   
  }
}

  
let x = 0;

/*setInterval(() => {
  x++;
  console.log(x);
  mudarCor(x);

  if (x >= 4) {
    x = 0; 
  }
}, 2000);
*/
