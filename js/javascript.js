/*Para sempre que o usuário recarregar a página ele retorne a tela inicial*/
const navegacao=performance.getEntriesByType("navigation")[0];
if (navegacao && navegacao.type==="reload"){
  const paginaAtual=decodeURIComponent(window.location.pathname);
  const paginasExcecao=[
    "inicio.html",
    "checagens.html",
    "em alta.html",
    "verificar noticia.html"
  ]
  const deveIgnorar=paginasExcecao.some(pagina=>paginaAtual.endsWith(pagina));
  if(!deveIgnorar){
    window.location.href="../html/inicio.html";}
}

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
    btnMenu.addEventListener('click', alternarMenu);
    overlay.addEventListener('click', fecharMenu);
});

/*Botão de abrir e fechar o filtro de notícias e suas categorias*/
const botaoFiltro = document.getElementById("abrirFecharFiltro");
const blocoFiltro = document.getElementById("blocoFiltro");
botaoFiltro.addEventListener("click",() =>{
  const fechado = blocoFiltro.classList.toggle("escondido");
  botaoFiltro.setAttribute("aria-expanded", !fechado);
});
const botoesCategorias = document.querySelectorAll(".abrirFecharCategorias");
botoesCategorias.forEach((botao)=>{
  botao.addEventListener("click",()=>{
    const listaOpcoes=botao.nextElementSibling;
    const fechado=listaOpcoes.classList.toggle("escondido");
    botao.setAttribute("aria-expanded", !fechado);
    const seta=botao.querySelector("i");
    if(seta){
      seta.style.transform=fechado?"rotate(0deg)":"rotate(-90deg)";}
  });
});
