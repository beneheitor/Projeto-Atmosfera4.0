

function mostrarNaTela(registro) {
    umidadeht.textContent = registro.umidade
    pressaoht.textContent = registro.pressao
    altitudeht.textContent = registro.altitude
    velVentoht.textContent = registro.velocidade_vento
    dirVentoht.textContent = registro.direcao_vento
    intensidadeWifiht.textContent = registro.intensidade_wifi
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



function gerarLeitur() {
    const agora = new Date()
    return {
        time_stamp: Math.floor(agora.getTime() / 1000),
        data_hora: dataHoraLocal(agora),
        temperatura: aleatorio(20, 38),
        umidade: aleatorio(40, 95),
        pressao: aleatorio(0.9, 1.2, 2),
        altitude: aleatorio(700, 800),
        luminosidade: aleatorio(0, 100),
        velocidade_vento: aleatorio(0, 15),
        direcao_vento: aleatorio(0, 360),
        intensidade_wifi: aleatorio(-85, -50),
        id_dispositivo_fk: inteiro(1, 3)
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
    nome: String(dados.nome ?? nome),
    tipo: String(dados.tipo ?? ""),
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
    gatewayPai: String(ultimoValorCampo(dados.gatewayPai, 0))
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
async function iniciarEnvio(nome) {
    try {
        await enviarDados(nome)
    } finally {
        setTimeout(iniciarEnvio, 30000)
    }
}

/*TEMPERATURA DA CIDADE MAIS QUENTE DO BRASIL PARA SIMULAR DADO*/ 
async function temperatura() {
    const url = "https://radarmeteorologico.com.br/api/v1/temperaturas?limite=1"
    try{
        const response = await fetch(url)
        const resultado = await response.json()

        temperatura.textContent = resultado.temperatura
        
    } catch(erro){
        console.erro("Erro: ", erro)
    }
}





