function mostrarNaTela(registro) {
  if (dispositivoAtual) return; // não sobrescreve o dispositivo selecionado

  const campos = {
    "#clima .celsius": `${registro.temperatura} °C`,
    ".coleta.umidade": registro.umidade,
    ".coleta.pressao": registro.pressao,
    ".coleta.altitude": registro.altitude,
    ".coleta.velVento": registro.velocidade_vento,
    ".coleta.dirVento": registro.direcao_vento,
    ".coleta.intenWifi": registro.intensidade_wifi
  };

  for (const [seletor, valor] of Object.entries(campos)) {
    const el = document.querySelector(seletor);
    if (el) el.textContent = valor;
  }
}

async function carregarDados() {
  try {
    const response = await fetch("/api/atmosfera4")
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const registros = await response.json()
    if (registros.length > 0) {
      mostrarNaTela(registros[registros.length - 1])
    }
  } catch (erro) {
    console.error("Erro ao carregar dados: ", erro)
  }
}

const ultimoValorCampo = (valor, padrao = 0) => {
  if (Array.isArray(valor)) {
    return valor.length > 0 ? valor[valor.length - 1] : padrao;
  }
  return valor !== undefined && valor !== null && valor !== "" ? valor : padrao;
};

async function enviarDados(nome) {
  const dados = dispositivos[nome];
  if (!dados) {
    console.error("Dispositivo não encontrado para envio:", nome);
    return;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  const params = new URLSearchParams({
    timeStamp: String(ultimoValorCampo(dados.timeStamp, Math.floor(Date.now() / 1000))),
    dataHora: String(ultimoValorCampo(dados.dataHora, dataHoraLocal(new Date()))),
    nomeDispositivo: String(dados.nome ?? nome),
    tipoDispositivo: String(dados.tipo ?? ""),
    localizacao: String(dados.localizacao ?? ""),
    nomeAtuador: String(dados.nomeAtuador ?? ""),
    ultimoComando: String(dados.ultimoComando ?? "NONE"),
    statusAtuador: String(Boolean(dados.statusAtuador)),
    celsius: String(ultimoValorCampo(dados.celsius, 0)),
    umidade: String(ultimoValorCampo(dados.umidade, 0)),
    pressao: String(ultimoValorCampo(dados.pressao, 0)),
    altitude: String(ultimoValorCampo(dados.altitude, 0)),
    luminosidade: String(ultimoValorCampo(dados.luminosidade, 0)),
    velVento: String(ultimoValorCampo(dados.velVento, 0)),
    dirVento: String(ultimoValorCampo(dados.dirVento, 0)),
    intenWifi: String(ultimoValorCampo(dados.intenWifi, 0)),
    idDispositivoFk: String(ultimoValorCampo(dados.idDispositivoFk, 1)),
    gatewayPai: String(ultimoValorCampo(dados.gatewayPai, 1))
  });

  try {
    const response = await fetch("/api/atmosfera4", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
      },
      body: params.toString(),
      signal: controller.signal
    });

    console.log("Status:", response.status);
    const resultado = await response.json().catch(() => null);

    if (response.ok) {
      console.log("Dados cadastrados com sucesso!", resultado);
    } else {
      console.error("Erro ao cadastrar:", resultado);
    }
  } catch (erro) {
    console.error("Erro na requisição:", erro);
  } finally {
    clearTimeout(timer);
  }
}

async function iniciarEnvio(nome) {
  try {
    await enviarDados(nome);
  } finally {
    setTimeout(() => iniciarEnvio(nome), 30000);
  }
}
 
carregarDados()




