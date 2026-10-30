const grafico = document.getElementById('graficos')
const umidadeht = document.getElementById('umidade')
const pressaoht = document.getElementById('pressao')
const altitudeht = document.getElementById('altitude')
const velVentoht = document.getElementById('velVento')
const dirVentoht = document.getElementById('dirVento')
const intensidadeWifiht = document.getElementById('intenWifi')


function limparFormulario() {
    umidadeht.innerHTML = ''
    pressaoht.innerHTML = ''
    altitudeht.innerHTML = ''
    velVentoht.innerHTML = ''
    dirVentoht.innerHTML = ''
    intensidadeWifiht = ''
}





async function carregarDados() {
    limparFormulario()
    try {
        const response = await fetch("api/atmosfera4")
        const registros = await response.json()
        console.log(registros)
        for (const registro of registros) {
            umidadeht.innerText = registro.umidade
            pressaoht.innerText = registro.pressao
            altitudeht.innerText = registro.altitude
            velVentoht.innerText = registro.velocidade_vento
            dirVentoht.innerText = registro.direcao_vento
            intensidadeWifiht.innerText = registro.intensidade_wifi
        }
    } catch (erro) {
        console.error("Erro ao carregar dados: ", erro)
    }

}

let timestamp = "1792153889"
let dataHora = "2025-10-29 09:28:11";
let temperatura = 33.2;
let umidade = 89.0;
let pressao = 1.1;
let altitude = 750.5;
let luminosidade = 55.1;
let velocidade_vento = 5.5;
let direcao_vento = 87.3;
let intensidade_wifi = -63.2;
let id_dispositivo_fk = 1;


async function enviarDados() {
    try {
        const dados = {
            timestamp: timestamp,
            dataHora: dataHora,
            temperatura: temperatura,
            umidade: umidade,
            pressao: pressao,
            altitude: altitude,
            luminosidade: luminosidade,
            velocidade_vento: velocidade_vento,
            direcao_vento: direcao_vento,
            intensidade_wifi: intensidade_wifi,
            id_dispositivo_fk: id_dispositivo_fk
        };
        const response = await fetch("api/atmosfera4", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        })
        const resultado = await response.json();
        if (response.ok) {
            console.log("Dados cadastrados com sucesso!", resultado);
        } else {
            console.error("Erro ao cadastrar:", resultado);
        }
    } catch (erro) {
        console.error("Erro: ", erro)
    }
}


async function iniciarEnvio() {
    await enviarDados();

    setTimeout(iniciarEnvio, 5000);
}


carregarDados()
iniciarEnvio()