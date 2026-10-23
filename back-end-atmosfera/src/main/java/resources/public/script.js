const formulario = document.querySelector("#form-recado")
const lista = document.querySelector("#lista-recados")
const aviso = document.querySelector("#aviso")


async function loading() {
    const resposta = await fetch("/api/atmosfera4")
    const registros = await resposta.json
   console.log(registros)
}

formulario.addEventListener("submit", async function (evento){
    evento.preventDefault;
    aviso.textContent = "Salvando..."

    const dados = new URLSearchParams(new FormData(formulario))
    const resposta = await fetch("api/atmosfera4", {
        method: "POST",
        body: dados
    })
    if (resposta.ok) {
        formulario.reset()
        aviso.textContent = "Recado cadastrado com sucesso!"
        await carregarRecados()
    } else {
        aviso.textContent = "Não foi possível cadastrar o recado!"
    }
})
console.log("Aloo")
loading()