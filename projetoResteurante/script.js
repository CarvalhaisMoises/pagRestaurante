const track = document.querySelector('.carrossel-track');
const wrapper = document.querySelector('.carrossel-wrapper');
const carrossel = document.querySelector('.carrossel-container');
const imagens = Array.from(track.children);

let visiveis = 4;
let indice = 0;
let intervalo = null;

function quantidadeVisivel() {
    if (window.matchMedia('(max-width: 480px)').matches) return 1;
    if (window.matchMedia('(max-width: 768px)').matches) return 2;
    return 4;
}

function atualizarCarrossel(animar = true) {
    visiveis = quantidadeVisivel();
    const largura = wrapper.clientWidth;
    const espacamento = visiveis === 1 ? 0 : 10;
    const larguraSlide = (largura - espacamento * (visiveis - 1)) / visiveis;
    const maxIndice = Math.max(0, imagens.length - visiveis);

    indice = Math.min(indice, maxIndice);

    track.style.gap = `${espacamento}px`;
    track.style.width = 'max-content';
    track.style.transition = animar ? 'transform 0.45s ease-in-out' : 'none';

    imagens.forEach((imagem, posicao) => {
        imagem.classList.toggle('is-mobile-active', posicao === indice);

        if (visiveis === 1) {
            imagem.style.flex = '0 0 100%';
            imagem.style.width = `${largura}px`;
            imagem.style.minWidth = `${largura}px`;
            imagem.style.maxWidth = `${largura}px`;
        } else {
            imagem.style.flex = `0 0 ${larguraSlide}px`;
            imagem.style.width = `${larguraSlide}px`;
            imagem.style.minWidth = `${larguraSlide}px`;
            imagem.style.maxWidth = `${larguraSlide}px`;
        }

        imagem.style.height = visiveis === 1 ? '230px' : '220px';
        imagem.style.margin = '0';
        imagem.style.objectFit = 'cover';
    });

    if (visiveis === 1) {
        track.style.width = `${largura}px`;
        track.style.transform = 'none';
    } else {
        track.style.transform = `translateX(-${indice * (larguraSlide + espacamento)}px)`;
    }
}

function proximo() {
    const maxIndice = Math.max(0, imagens.length - visiveis);
    indice = indice >= maxIndice ? 0 : indice + 1;
    atualizarCarrossel();
}

function anterior() {
    const maxIndice = Math.max(0, imagens.length - visiveis);
    indice = indice <= 0 ? maxIndice : indice - 1;
    atualizarCarrossel();
}

// Mantém os nomes usados pelos botões do HTML.
window.proximo = proximo;
window.anterior = anterior;

let larguraAnterior = quantidadeVisivel();
window.addEventListener('resize', () => {
    const novaQuantidade = quantidadeVisivel();
    if (novaQuantidade !== larguraAnterior) {
        larguraAnterior = novaQuantidade;
        indice = 0;
    }
    atualizarCarrossel(false);
});

function iniciarRotacao() {
    if (intervalo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
