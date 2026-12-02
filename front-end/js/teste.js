const dispositivos = {};
var dispositivoAtual = null;
const totalDis = document.getElementById("total_dispositivos");
const totalAtu = document.getElementById("total_atuadores");

const aleatorio = (min, max, casas = 1) =>
  Number((Math.random() * (max - min) + min).toFixed(casas))

const inteiro = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min

const p = n => String(n).padStart(2, '0')

function dataHoraLocal(d) {
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ` +
    `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function statusDis(status) {
  if (status === "ON") {
    return true;
  } else {
    return false;
  }

}
function getRandomIntInclusive(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function animarElemento(elementos, valor) {
  if (!elementos) return console.log("elemento nao encontrado");

  const lista = elementos instanceof NodeList || Array.isArray(elementos)
    ? elementos
    : [elementos];

  lista.forEach((el) => {
    if (!el || el.tagName === "CANVAS") return;

    if (getComputedStyle(el).display === "inline") {
      el.style.display = "inline-block";
    }

    el.style.transition = "all 0.4s ease";
    el.style.transform = "scale(1.2)";
    el.style.color = "#00ff88";
    el.textContent = valor;

    setTimeout(() => {
      el.style.transform = "scale(1)";
      el.style.color = "";
    }, 400);
  });
}

function criarDispositivo(nome, dados) {
  dispositivos[nome] = new Proxy(dados, {
    set(alvo, coleta, quantidade) {
      alvo[coleta] = quantidade;
      if (dispositivoAtual === nome) {
        const elemento = document.querySelectorAll(`.${coleta}:not(#tabelaInner *)`);
        animarElemento(elemento, quantidade);
      }
      return true;
    }
  });

  contagemDispositivos();
}

function gerarLeitura(nome) {
  const dados = dispositivos[nome];
  if (!dados) return;
  const agora = new Date()
  Object.keys(dados).forEach((chave) => {

    switch (chave) {
      case "dataHora":
        dados[chave] = dataHoraLocal(agora)
        break;
      case "timeStamp":
        dados[chave] = Math.floor(agora.getTime() / 1000);
        break;
      case "celsius":
        dados[chave].push(getRandomIntInclusive(10, 30));
        break;
      case "umidade": dados[chave].push(aleatorio(40, 95)); break;
      case "pressao": dados[chave].push(aleatorio(0.9, 1.2, 2)); break;
      case "altitude": dados[chave].push(aleatorio(700, 800)); break;
      case "luminosidade": dados[chave].push(aleatorio(0, 100)); break;
      case "velVento": dados[chave].push(aleatorio(0, 15)); break;
      case "dirVento": dados[chave].push(aleatorio(0, 360)); break;
      case "intenWifi": dados[chave].push(aleatorio(-85, -50));
        //dados[chave].push(getRandomIntInclusive(1, 3));
        break;
    }

    if (Array.isArray(dados[chave]) && dados[chave].length > 10) {
      dados[chave].shift();
    }

    const ultimoValor = ultimoValorCampo(dados[chave]); /*Array.isArray(dados[chave])
      ? dados[chave][dados[chave].length - 1]
      : dados[chave];*/


    const celulaTabela = document.querySelector(`#tabelaInner tr[data-nome="${nome}"] .${chave}`);
    if (celulaTabela && ultimoValor !== undefined) {
      animarElemento(celulaTabela, ultimoValor);
    }


    if (nome === dispositivoAtual && ultimoValor !== undefined) {
      const elemento = document.querySelectorAll(`.${chave}:not(#tabelaInner *)`);
      animarElemento(elemento, ultimoValor);
    }
  });

  if (nome === dispositivoAtual) {
    window.graficos = dados;

    if (typeof meuGrafico !== "undefined" && meuGrafico !== null) {
      const chaveAberta = meuGrafico.canvas.className.trim();
      if (dados[chaveAberta]) {
        meuGrafico.data.labels = dados[chaveAberta].map((_, index) => `Leitura ${index + 1}`);
        meuGrafico.data.datasets[0].data = dados[chaveAberta];
        meuGrafico.update();
      }
    }

    if (typeof graficoLum !== "undefined" && graficoLum !== null) {
      const chaveLum = graficoLum.canvas.className.trim();
      if (dados[chaveLum]) {
        graficoLum.data.labels = dados[chaveLum].map((_, index) => `Leitura ${index + 1}`);
        graficoLum.data.datasets[0].data = dados[chaveLum];
        graficoLum.update();
      }
    }
  }
  const resultado = {};

  Object.keys(dados).forEach((chave) => {
    resultado[chave] = Array.isArray(dados[chave])
      ? dados[chave][dados[chave].length - 1]
      : dados[chave];
  });

  return resultado;
}

function selecionar(nome) {
  const dados = dispositivos[nome];
  if (!dados) return;

  dispositivoAtual = nome;
  window.graficos = dados;

  Object.keys(dados).forEach((chave) => {
    const elemento = document.querySelectorAll(`.${chave}`);
    const ultimoValor = ultimoValorCampo(dados[chave]);
    animarElemento(elemento, ultimoValor);
  });
}

function mudar() {
  const nome = prompt("digite o nome");
  selecionar(nome);
}

function menuDispositivo() {
  const menuDisAntigo = document.querySelector(".menuDis");
  if (menuDisAntigo) {
    menuDisAntigo.remove();
  }

  const main = document.getElementsByTagName("main")[0];
  const menuDis = document.createElement("div");
  const luzMenu = document.createElement("div");
  const fechar = document.createElement("div");

  fechar.id = "fechar";
  luzMenu.id = "luzMenu";
  menuDis.className = "menuDis";

  main.append(menuDis);
  menuDis.appendChild(luzMenu);
  menuDis.appendChild(fechar);

  fechar.addEventListener("click", function () {
    menuDis.remove();
  });

  menuDis.animate(
    [
      { transform: "translateX(-200px)", opacity: 0 },
      { transform: "translateX(0px)", opacity: 1 }
    ],
    {
      duration: 800,
      easing: "ease-out",
      fill: "forwards"
    }
  );

  menuDis.insertAdjacentHTML(
    "beforeend",
    `<div class="divPaiDispo">
    <label>Nome do Dispositivo</label>
    <input type="text" name="nome" id="nomeDis" class="inputDis" placeholder="Nome do Dispositivo">
    <label>Nome do Atuador</label>
    <input type="text" name="atuador" id="nomeAtuador" class="inputDis" placeholder="Nome do Atuador">
    <label>Tipo Dispositivo</label>
    <select class="selectDis" id="tipoDispositivo">
      <option value="" >- Selecione o Dispositivo -</option>
      <option value="Gateway" >Gateway</option>
      <option value="Endpoint">Endpoint</option>
    </select>
    <label>Localização</label>
    <select  class="selectDis" id="inputLocalizacao">
      <option value="lab1">"Lab 1": </option> 
      <option value="lab2">"Lab 2": </option> 
      <option value="lab3">"Lab 3": </option> 
      <option value="lab4">"Lab 4": </option> 
      <option value="lab5">"Lab 5": </option>
      <option value="lab6">"Lab 6": </option> 
      <option value="refeitorio">"Refeitorio": </option> 
      <option value="centro-de-conectividade">"Centro de conectividade": </option> 
      <option value="patio">"Patio": </option> 
      <option value="sala1">"Sala 01": </option> 
      <option value="sala2">"Sala 02": </option>
    </select>
    <label>Status Atuador</label>
     <select class="selectDis" id="statusDisp">
     <option value="" >- Selecione o Status -</option>
      <option value="ON">ON</option>
      <option value="OFF">OFF</option>
    </select>
    <button id="btn-dis">Criar Dispositivo</button>
       <h1 id="aviso"></h1>
    </div>
    `
  );

  document.getElementById("btn-dis").addEventListener("click", () => {
    const nomeDigitado = document.getElementById("nomeDis").value.trim();
    const nomeAtuador = document.getElementById("nomeAtuador").value.trim();
    const tipoDisp = document.getElementById("tipoDispositivo").value.trim();
    const inputLocali = document.getElementById("inputLocalizacao").value.trim()
    const status = document.getElementById("statusDisp").value.trim();
    if (!nomeDigitado || !nomeAtuador || !tipoDisp || !inputLocali || !status) return alert("Algum campo esta vazio");
    let tama = Object.keys(dispositivos).length;
    statusDis(status);

    if (!inputLocali || inputLocali === "") return;
    criarDispositivo(nomeDigitado, {
      idDispositivo: [tama += 1],
      nome: nomeDigitado,
      tipo: tipoDisp,
      localizacao: inputLocali,
      nomeAtuador: nomeAtuador,
      statusAtuador: statusDis(status),
      timeStamp: '0',
      dataHora: '0',
      celsius: [],
      umidade: [],
      pressao: [],
      altitude: [],
      velVento: [],
      dirVento: [],
      intenWifi: [],
      luminosidade: [],
      idDispositivoFk: tama,
      ultimoComando: "0",
      gatewayPai: null
    });

    dispositivoAtual = nomeDigitado;
    console.log(dispositivos[dispositivoAtual]);
    gerarLeitura(nomeDigitado);
    criarTabela(nomeDigitado)

    setInterval(() => {
      gerarLeitura(nomeDigitado);
    }, 3000);

    if (typeof criarCarrossel === "function") {
      criarCarrossel();
    }
    iniciarEnvio(nomeDigitado)
    menuDis.remove();
  });
}

function contagemDispositivos() {
  const tamanho = Object.keys(dispositivos).length;
  animarElemento(totalDis, tamanho);
  animarElemento(totalAtu, tamanho);
}

function criarTabela(nome) {
  const tabelaInner = document.getElementById("tabelaInner");
  const dados = dispositivos[nome];

  tabelaInner.insertAdjacentHTML("beforeend", `
    <tr data-nome="${nome}">
      <td class="idDispositivo">${dados.idDispositivo}</td>
      <td class="nome">${dados.nome}</td>
      <td class="localizacao">${dados.localizacao}</td>
      <td class="celsius">-</td>
      <td class="umidade">-</td>
      <td class="velVento">-</td>
      <td class="intenWifi">-</td>
      <td class="dataHora">${dados.dataHora}</td>
    </tr>
  `);
}

