const caixaPergunta = document.getElementById("pergunta");
const conversa = document.getElementById("conversa");

function enviarMensagem() {
    const texto = caixaPergunta.value.trim();

    if (texto === "") return;

    const mensagemUsuario = document.createElement("div");
    mensagemUsuario.className = "mensagem-usuario";
    mensagemUsuario.textContent = texto;

    conversa.appendChild(mensagemUsuario);

    caixaPergunta.value = "";

    const mensagemIA = document.createElement("div");
    mensagemIA.className = "mensagem-ia";
    mensagemIA.textContent = "•••";

    conversa.appendChild(mensagemIA);
    
    

    conversa.scrollTop = conversa.scrollHeight;

    setTimeout(() => {
    console.log("Temporizador começou!")
        
            mensagemIA.textContent = "Forma demonstrativa";

        conversa.scrollTop = conversa.scrollHeight;
    }, 1200);
}

caixaPergunta.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        enviarMensagem();
    }
});
