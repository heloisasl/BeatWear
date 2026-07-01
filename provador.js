// =============================================== //
// --- LÓGICA DO PROVADOR VIRTUAL --- //
// =============================================== //
// Esta página tinha toda a interface (sliders, botões de gênero,
// paleta de cor, cabide) pronta no HTML/CSS, mas nenhum JavaScript
// implementado. Este arquivo conecta tudo.

document.addEventListener('DOMContentLoaded', function () {
    const manequimBase = document.getElementById('manequim-base');
    const caixaManequim = document.getElementById('caixa-manequim');
    if (!manequimBase || !caixaManequim) return; // só roda na página do provador

    const btnMasc = document.getElementById('btn-masc');
    const btnFem = document.getElementById('btn-fem');

    const alturaInput = document.getElementById('altura-manequim');
    const alturaValor = document.getElementById('altura-valor');
    const pesoInput = document.getElementById('peso-manequim');
    const pesoValor = document.getElementById('peso-valor');

    const botoesCor = document.querySelectorAll('.btn-cor');

    const cabideContainer = document.getElementById('cabide-provador');
    const btnLimpar = document.getElementById('btn-limpar-manequim');

    const camadaCalca = document.getElementById('camada-calca');
    const camadaBlusa = document.getElementById('camada-blusa');
    const camadaTenis = document.getElementById('camada-tenis');

    const IMAGENS_MANEQUIM = {
        masculino: 'img/manequim-masculino.png',
        feminino: 'img/manequim-feminino.png'
    };

    // =============================================== //
    // --- 1. ALTERNAR GÊNERO DO MANEQUIM --- //
    // =============================================== //
    function selecionarGenero(genero) {
        manequimBase.src = IMAGENS_MANEQUIM[genero];
        if (btnMasc) btnMasc.classList.toggle('ativo', genero === 'masculino');
        if (btnFem) btnFem.classList.toggle('ativo', genero === 'feminino');
    }

    if (btnMasc) btnMasc.addEventListener('click', () => selecionarGenero('masculino'));
    if (btnFem) btnFem.addEventListener('click', () => selecionarGenero('feminino'));

    // =============================================== //
    // --- 2. ALTURA E PESO (ESCALA DO MANEQUIM) --- //
    // =============================================== //
    const ALTURA_BASE = 170; // cm, valor padrão do slider
    const PESO_BASE = 65;    // kg, valor padrão do slider

    function atualizarEscala() {
        const altura = alturaInput ? parseInt(alturaInput.value, 10) : ALTURA_BASE;
        const peso = pesoInput ? parseInt(pesoInput.value, 10) : PESO_BASE;

        if (alturaValor) alturaValor.textContent = altura;
        if (pesoValor) pesoValor.textContent = peso;

        // Escala vertical pela altura (em torno do padrão de 170cm)
        const escalaY = altura / ALTURA_BASE;
        // Escala horizontal pelo peso, com variação mais sutil para não distorcer demais
        const escalaX = 0.85 + ((peso - 45) / (120 - 45)) * 0.4;

        caixaManequim.style.transform = `scale(${escalaX.toFixed(3)}, ${escalaY.toFixed(3)})`;
    }

    if (alturaInput) alturaInput.addEventListener('input', atualizarEscala);
    if (pesoInput) pesoInput.addEventListener('input', atualizarEscala);

    // =============================================== //
    // --- 3. TOM DE PELE (FILTRO CSS) --- //
    // =============================================== //
    botoesCor.forEach(function (botao) {
        botao.addEventListener('click', function () {
            botoesCor.forEach(b => b.classList.remove('selecionada'));
            botao.classList.add('selecionada');
            const filtro = botao.dataset.filtro || 'none';
            manequimBase.style.filter = filtro;
        });
    });

    // =============================================== //
    // --- 4. CABIDE: ITENS DO CARRINHO PARA PROVAR --- //
    // =============================================== //

    // Identifica em qual camada do manequim a peça deve aparecer,
    // a partir de palavras-chave no nome do produto.
    function identificarCamada(nomeProduto) {
        const nome = nomeProduto
            .toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // remove acentos

        if (/(calca|jeans baggy|baggy)/.test(nome)) return 'calca';
        if (/(camiseta|blusa|moletom|regata)/.test(nome)) return 'blusa';
        if (/(tenis|vans|sneaker|chunky)/.test(nome)) return 'tenis';
        return null; // acessórios (pulseira, óculos, colar, anel...) não têm camada própria
    }

    function obterImagemCamada(camada) {
        return { calca: camadaCalca, blusa: camadaBlusa, tenis: camadaTenis }[camada] || null;
    }

    function vestirItem(item) {
        const camada = identificarCamada(item.nome);
        const imgCamada = obterImagemCamada(camada);
        if (!imgCamada) {
            alert('Esse item é um acessório e ainda não pode ser provado no manequim. Em breve!');
            return;
        }
        imgCamada.src = item.imagem;
        imgCamada.style.display = 'block';
    }

    function despirManequim() {
        [camadaCalca, camadaBlusa, camadaTenis].forEach(function (img) {
            if (!img) return;
            img.style.display = 'none';
            img.removeAttribute('src');
        });
    }

    if (btnLimpar) btnLimpar.addEventListener('click', despirManequim);

    function renderizarCabide() {
        if (!cabideContainer) return;
        const carrinho = JSON.parse(localStorage.getItem('beatwearCarrinho')) || [];

        if (carrinho.length === 0) {
            cabideContainer.innerHTML = '<p style="font-size:0.85em; color:#666; grid-column:1/-1;">Adicione produtos ao carrinho para experimentá-los aqui.</p>';
            return;
        }

        cabideContainer.innerHTML = carrinho.map(function (item) {
            return `
                <div class="item-cabide" data-nome="${item.nome}">
                    <img src="${item.imagem}" alt="${item.nome}">
                    <span>${item.nome}</span>
                </div>`;
        }).join('');

        cabideContainer.querySelectorAll('.item-cabide').forEach(function (el) {
            el.addEventListener('click', function () {
                const nome = el.dataset.nome;
                const item = carrinho.find(i => i.nome === nome);
                if (item) vestirItem(item);
            });
        });
    }

    renderizarCabide();
    atualizarEscala();
});
