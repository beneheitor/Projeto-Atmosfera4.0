const grafico = document.getElementById('graficos')
const umidadeht = document.getElementById('umidade')
const pressaoht = document.getElementById('pressao')
const altitudeht = document.getElementById('altitude')
const velVentoht = document.getElementById('velVento')
const dirVentoht = document.getElementById('dirVento')
const intensidadeWifiht = document.getElementById('intenWifi')


function limparFormulario() {
    umidadeht.innerText = ''
    pressaoht.innerText = ''
    altitudeht.innerText = ''
    velVentoht.innerText = ''
    dirVentoht.innerText = ''
    intensidadeWifiht.innerText = ''
}





async function carregarDados() {
    try {
        limparFormulario()
        const response = await fetch("/api/atmosfera4")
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

const aleatorio = (min, max, casas = 1) =>
    Number((Math.random() * (max - min) + min).toFixed(casas))

const inteiro = (min, max) =>
    Math.floor(Math.random() * (max - min + 1)) + min

const p = n => String(n).padStart(2, '0')

function dataHoraLocal(d) {
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ` +
           `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function gerarLeitura() {
    const agora = new Date()
    return {
        time_stamp: String(Math.floor(agora.getTime() / 1000)),   // string, em segundos
        data_hora: dataHoraLocal(agora),                          // "AAAA-MM-DD HH:MM:SS"
        temperatura: aleatorio(20, 38),                          // ex.: 33.2
        umidade: aleatorio(40, 95),                              // ex.: 89.0
        pressao: aleatorio(0.9, 1.2, 2),                         // ex.: 1.1
        altitude: aleatorio(700, 800),                           // ex.: 750.5
        luminosidade: aleatorio(0, 100),                         // ex.: 55.1
        velocidade_vento: aleatorio(0, 15),                      // ex.: 5.5
        direcao_vento: aleatorio(0, 360),                        // ex.: 87.3
        intensidade_wifi: aleatorio(-85, -50),                   // ex.: -63.2
        id_dispositivo_fk: inteiro(1, 3)                         // dispositivos 1, 2 ou 3
    }
}


async function enviarDados() {
    try {
        const dados = new URLSearchParams(gerarLeitura());
        const response = await fetch("/api/atmosfera4", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: dados.toString()
        })
        console.log("Status:", response.status)
        const resultado = await response.json();
        if (response.ok) {
            console.log("Dados cadastrados com sucesso!", resultado);
            carregarDados()
        } else {
            console.error("Erro ao cadastrar:", resultado);
        }
    } catch (erro) {
        console.error("Erro: ", erro)
    }
}

async function iniciarEnvio() {
   await enviarDados()
   setTimeout(iniciarEnvio, 5000);
}


carregarDados()
iniciarEnvio()