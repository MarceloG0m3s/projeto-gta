/* 
    1) Lógica de Programação 
        Saber a sequencia que o computador/projeto
        quer que você execute as coisas

    2) Algoritmo
        Receita de bolo, passo a passo, para que o computador entenda o que você quer que ele faça


    ALGOROITMO 1
    [x] Saber quem é quem (imagem, botão...)
    [x] Saber que o botão foi clicado (qual botão)
    [x] Trocar a foto e o nome do personagem
    
    ALGORITMO 2
    [x] Pegar a imagem do usuario
    [ ] Enviar para a IA imagem + o que eu quero que ela faça
    [ ] Receber a imagem da IA
    [x] Colocar a imagem no site
    



    3) Variaveis
        - É um pedacinho da memória do computador que você pode guardar alguma coisa
        - Exemplo: 
            let nome = "Lucia"
            let idade = 15
            let altura = 1.60
            let peso = 50
    4) Funções
        É um pedacinho de código que SÓ EXECUTA QUANDO VOCÊ CHAMA ELA

    HTML = document
    querySelector = selecionar ALGO no HTML
    ( ) = entre parenteses você coloca o que você quer selecionar
    Quem ? Classe = .nomeDaClasse
    console.log() = mostrar no console do navegador
    innerHTML = colocar algo dentro do HTML

    1)criar uma variavel para guardar o que eu quero
    2)ir no HTML ( com o document)
    3) Selecionar quem eu quero com o querySelector
    4) Colocar entre parenteses quem eu quero selecionar (classe)

*/

let nome = document.querySelector(".nome")
let personagem = document.querySelector(".personagem")

// () = Capsula teletransportadora

function escolherPersonagem(nomePersonagem, imagemPersonagem, cor){

    if (personagem.src.startsWith("blob:")) URL.revokeObjectURL(personagem.src)
    nome.textContent = nomePersonagem
    personagem.src = imagemPersonagem
    personagem.alt = nomePersonagem
    personagem.classList.toggle("selfie", nomePersonagem === "Você")
    nome.style.color = cor
    // src = colocar algo dentro do src da imagem
}

const seletor = document.querySelector(".seletor")
const arquivo = document.querySelector("#arquivo")
const video = seletor.querySelector("video")
const abrirCamera = document.querySelector("#abrir-camera")
const capturar = document.querySelector("#capturar")
const aviso = seletor.querySelector(".aviso")

// Uma solicitação de câmera pode terminar depois que a janela já foi fechada.
let tentativa = 0

function pararCamera() {
    tentativa++
    video.srcObject?.getTracks().forEach(trilha => trilha.stop())
    video.srcObject = null
    video.hidden = true
    capturar.hidden = true
    capturar.disabled = true
    abrirCamera.hidden = false
    abrirCamera.disabled = false
}

document.querySelector(".voce").onclick = () => {
    aviso.textContent = ""
    seletor.showModal()
}
document.querySelector("#cancelar").onclick = () => seletor.close()
seletor.onclose = pararCamera
window.addEventListener("pagehide", pararCamera)

abrirCamera.onclick = async () => {
    aviso.textContent = ""
    if (!navigator.mediaDevices?.getUserMedia) {
        aviso.textContent = "Câmera indisponível. Abra o site em HTTPS ou escolha uma foto."
        return
    }
    const atual = ++tentativa
    abrirCamera.disabled = true
    try {
        const fluxo = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "user" }, audio: false
        })
        if (atual !== tentativa || !seletor.open) {
            fluxo.getTracks().forEach(trilha => trilha.stop())
            return
        }
        video.srcObject = fluxo
        video.hidden = false
        abrirCamera.hidden = true
        capturar.hidden = false
        await video.play()
        if (atual === tentativa) capturar.disabled = false
    } catch (erro) {
        if (atual !== tentativa) return
        pararCamera()
        aviso.textContent = erro.name === "NotAllowedError"
            ? "Câmera bloqueada. Libere a permissão no navegador ou escolha uma foto."
            : "Não foi possível abrir a câmera. Escolha uma foto do aparelho."
    }
}

// Só troca o personagem quando o navegador conseguir ler a imagem.
async function mostrarFoto(foto) {
    pararCamera()
    const atual = tentativa
    const url = foto && URL.createObjectURL(foto)
    const previa = new Image()
    if (url) previa.src = url
    try {
        await previa.decode()
    } catch {
        if (url) URL.revokeObjectURL(url)
        if (atual === tentativa) aviso.textContent = "Não foi possível ler a imagem. Tente outra foto."
        return
    }
    if (atual !== tentativa || !seletor.open) {
        URL.revokeObjectURL(url)
        return
    }
    escolherPersonagem("Você", url, "#ffd319")
    seletor.close()
}

document.querySelector("#escolher-foto").onclick = () => {
    pararCamera()
    arquivo.click()
}
arquivo.onchange = () => {
    const foto = arquivo.files[0]
    arquivo.value = ""
    if (foto) mostrarFoto(foto)
}

capturar.onclick = () => {
    const quadro = document.createElement("canvas")
    quadro.width = video.videoWidth
    quadro.height = video.videoHeight
    quadro.getContext("2d").drawImage(video, 0, 0)
    pararCamera()
    const atual = tentativa
    quadro.toBlob(foto => {
        if (atual === tentativa && seletor.open) mostrarFoto(foto)
    }, "image/jpeg", 0.92)
}



