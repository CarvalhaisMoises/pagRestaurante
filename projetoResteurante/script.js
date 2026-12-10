const track = document.querySelector('.carrossel-track');
const wrapper = document.querySelector('.carrossel-wrapper');
const carrossel = document.querySelector('.carrossel-container');
const imagensOriginais = Array.from(track.children);

let imagens = [];
let visiveis = 4;
let indice = 0;
let intervalo = null;
let reiniciarNoFim = false;

function quantidadeVisivel() {
    if (window.matchMedia('(max-width: 480px)').matches) return 1;
    if (window.matchMedia('(max-width: 768px)').matches) return 2;
    return 4;
}

function aplicarDimensoes() {
    visiveis = quantidadeVisivel();

    // Define a largura em pixels com base na área REAL do visor.
    // Isso evita que percentuais sejam calculados sobre a largura total do track.
    const espaco = visiveis === 1 ? 0 : 10;
    const larguraSlide = (wrapper.clientWidth - espaco * (visiveis - 1)) / visiveis;

    track.style.gap = `${espaco}px`;
    track.style.width = 'max-content';

    imagens.forEach(imagem => {
        imagem.style.flex = `0 0 ${larguraSlide}px`;
        imagem.style.width = `${larguraSlide}px`;
        imagem.style.minWidth = `${larguraSlide}px`;
        imagem.style.maxWidth = `${larguraSlide}px`;
        imagem.style.margin = '0';
        imagem.style.height = window.innerWidth <= 480 ? '230px' : '220px';
        imagem.style.objectFit = 'cover';
    });
}

function posicionar(com animacao = true) {
    const imagemAtual = imagens[indice + visiveis];
    if (!imagemAtual) return;

    track.style.transition = animacao ? 'transform 0.45s ease-in-out' : 'none';
    track.style.transform = `translateX(-${imagemAtual.offsetLeft}px)`;
}

function montarCarrossel() {
    visiveis = quantidadeVisivel();
    indice = 0;
    reiniciarNoFim = false;
    track.style.transition = 'none';
    track.style.transform = 'translateX(0)';
    track.replaceChildren();

    const anteriores = imagensOriginais.slice(-visiveis).map(imagem => imagem.cloneNode(true));
    const posteriores = imagensOriginais.slice(0, visiveis).map(imagem => imagem.cloneNode(true));

    anteriores.forEach(imagem => track.appendChild(imagem));
    imagensOriginais.forEach(imagem => track.appendChild(imagem.cloneNode(true)));
    posteriores.forEach(imagem => track.appendChild(imagem));

    imagens = Array.from(track.children);
    aplicarDimensoes();
    posicionar(false);
}

function proximo() {
    if (reiniciarNoFim) return;
    indice++;
    posicionar();

    if (indice >= imagensOriginais.length) {
        reiniciarNoFim = true;
    }
}

function anterior() {
    if (reiniciarNoFim) return;
    indice--;
    posicionar();

    if (indice < 0) {
        reiniciarNoFim = true;
    }
}

track.addEventListener('transitionend', () => {
    if (!reiniciarNoFim) return;

    if (indice >= imagensOriginais.length) {
        indice = 0;
    } else if (indice < 0) {
        indice = imagensOriginais.length - 1;
    }

    reiniciarNoFim = false;
    posicionar(false);
});

let larguraAnterior = quantidadeVisivel();
window.addEventListener('resize', () => {
    const novaLargura = quantidadeVisivel();
    if (novaLargura !== larguraAnterior) {
        larguraAnterior = novaLargura;
        montarCarrossel();
    } else {
        aplicarDimensoes();
        posicionar(false);
    }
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

montarCarrossel();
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
