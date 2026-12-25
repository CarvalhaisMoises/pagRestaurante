const track = document.querySelector('.carrossel-track');
const wrapper = document.querySelector('.carrossel-wrapper');
const carrossel = document.querySelector('.carrossel-container');
const imagens = Array.from(track.children);

let indice = 0;
let intervalo = null;
let temporizadorVista = null;

// Mesmos breakpoints do CSS (style.css, seção "Carrossel").
function quantidadeVisivel() {
    if (window.matchMedia('(max-width: 480px)').matches) return 1;
    if (window.matchMedia('(max-width: 768px)').matches) return 2;
    return 4;
}

function reduzirMovimento() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Esconde os slides fora da janela visível quando o carrossel está parado.
function marcarForaDaVista(visiveis) {
    imagens.forEach((imagem, posicao) => {
        imagem.classList.toggle('fora-da-vista', posicao < indice || posicao >= indice + visiveis);
    });
}

// O tamanho dos slides vem do CSS; aqui só se move a faixa até o slide atual.
// A posição é medida no layout real (valor fracionário), sem arredondar a
// largura, para o slide seguinte não aparecer nem por uma fresta.
function atualizarCarrossel(animar = true) {
    const visiveis = quantidadeVisivel();
    const maxIndice = Math.max(0, imagens.length - visiveis);
    indice = Math.min(indice, maxIndice);

    window.clearTimeout(temporizadorVista);
    imagens.forEach((imagem) => imagem.classList.remove('fora-da-vista'));

    const deslocamento = imagens[indice].getBoundingClientRect().left - track.getBoundingClientRect().left;
    const comAnimacao = animar && !reduzirMovimento();

    track.style.transition = comAnimacao ? '' : 'none';
    track.style.transform = `translateX(${-deslocamento}px)`;

    if (comAnimacao) {
        temporizadorVista = window.setTimeout(() => marcarForaDaVista(visiveis), 500);
    } else {
        marcarForaDaVista(visiveis);
    }
}

function proximo() {
    const maxIndice = Math.max(0, imagens.length - quantidadeVisivel());
    indice = indice >= maxIndice ? 0 : indice + 1;
    atualizarCarrossel();
}

function anterior() {
    const maxIndice = Math.max(0, imagens.length - quantidadeVisivel());
    indice = indice <= 0 ? maxIndice : indice - 1;
    atualizarCarrossel();
}

// Mantém os nomes usados pelos botões do HTML.
window.proximo = proximo;
window.anterior = anterior;

let quantidadeAnterior = quantidadeVisivel();
window.addEventListener('resize', () => {
    const novaQuantidade = quantidadeVisivel();
    if (novaQuantidade !== quantidadeAnterior) {
        quantidadeAnterior = novaQuantidade;
        indice = 0;
    }
    atualizarCarrossel(false);
});

function iniciarRotacao() {
    if (intervalo || reduzirMovimento()) return;
    intervalo = window.setInterval(proximo, 3500);
}

function pausarRotacao() {
    window.clearInterval(intervalo);
    intervalo = null;
}

carrossel.addEventListener('mouseenter', pausarRotacao);
carrossel.addEventListener('mouseleave', iniciarRotacao);
carrossel.addEventListener('focusin', pausarRotacao);
carrossel.addEventListener('focusout', iniciarRotacao);

atualizarCarrossel(false);
iniciarRotacao();

// Modal
function abrirModal(titulo, descricao, imagem) {
    document.getElementById('modal').style.display = 'flex';
    document.getElementById('modalTitulo').innerText = titulo;
    document.getElementById('modalDescricao').innerText = descricao;
    document.getElementById('modalImg').src = imagem;
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) fecharModal();
};

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') fecharModal();
});
