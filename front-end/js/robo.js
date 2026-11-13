const grafico = document.getElementById('graficos') 
const umidadeht = document.getElementById('umidade')
const pressaoht = document.getElementById('pressao')
const altitudeht = document.getElementById('altitude')
const velVentoht = document.getElementById('velVento')
const dirVentoht = document.getElementById('dirVento')
const intensidadeWifiht = document.getElementById('intenWifi')

const temperatura = document.getElementById('celsius')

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

async function enviarDados() {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 10000)
    try {
        const response = await fetch("/api/atmosfera4", {
            method: "POST",
            body: new URLSearchParams(gerarLeitura()),
            signal: controller.signal
        })
        console.log("Status:", response.status)
        const resultado = await response.json().catch(() => null)
        if (response.ok) {
            console.log("Dados cadastrados com sucesso!", resultado)
        } else {
            console.error("Erro ao cadastrar:", resultado)
        }
    } catch (erro) {
        console.error("Erro: ", erro)
    } finally {
        clearTimeout(timer)
    }
}

async function iniciarEnvio() {
    try {
        await enviarDados()
        await carregarDados()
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





iniciarEnvio()
carregarDados()
