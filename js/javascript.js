/*O que faz o menu lateral abrir e fechar*/
document.addEventListener('DOMContentLoaded', ()=>{
const btnMenu=document.getElementById('abrirFecharMenu');
const menuLateral=document.getElementById('menuLateral');
const overlay=document.getElementById('fundoMenu');
function alternarMenu(){
    menuLateral.classList.toggle('aberto');
    overlay.classList.toggle('ativo');
}
function fecharMenu(){
    menuLateral.classList.remove('aberto');
    overlay.classList.remove('ativo');
}
    if (btnMenu && menuLateral && overlay) {
      btnMenu.addEventListener('click', alternarMenu);
      overlay.addEventListener('click',fecharMenu);
    }
});

/*Botão de abrir e fechar o filtro de notícias e suas categorias*/
const botaoFiltro = document.getElementById("abrirFecharFiltro");
const blocoFiltro = document.getElementById("blocoFiltro");
if (botaoFiltro && blocoFiltro) {
  botaoFiltro.addEventListener("click", () => {
    const fechado = blocoFiltro.classList.toggle("escondido");
    botaoFiltro.setAttribute("aria-expanded", !fechado);
  });
}


const botoesCategorias = document.querySelectorAll(".abrirFecharCategorias");

botoesCategorias.forEach((botao) => {
    botao.addEventListener("click", () => {
        const listaOpcoes = botao.nextElementSibling;

        if (!listaOpcoes) return;

        const fechado = listaOpcoes.classList.toggle("escondido");
        botao.setAttribute("aria-expanded", !fechado);

        const seta = botao.querySelector("i");

        if (seta) {
            seta.style.transform = fechado ? "rotate(0deg)" : "rotate(-90deg)";
        }
    });
});