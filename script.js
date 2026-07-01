document.addEventListener('DOMContentLoaded', function () {

    // =============================================== //
    // --- UTILITÁRIO: CONVERTER TEXTO DE PREÇO (BR) --- //
    // =============================================== //
    // Converte "R$ 1.234,56" -> 1234.56 de forma confiável,
    // tratando o ponto como separador de milhar e a vírgula como decimal.
    function parsePrecoBR(texto) {
        if (!texto) return NaN;
        const limpo = texto.replace(/[^\d,]/g, ''); // mantém só dígitos e vírgula
        const comPonto = limpo.replace(',', '.');
        return parseFloat(comPonto);
    }

    // =============================================== //
    // --- LÓGICA DO CARRINHO E COMPRAS --- //
    // =============================================== //
    const carrinhoLateral = document.getElementById('carrinho-lateral');
    const iconeCarrinho = document.getElementById('icone-carrinho');
    const fecharCarrinhoBtn = document.getElementById('fechar-carrinho');
    const overlay = document.getElementById('overlay');
    const productCards = document.querySelectorAll('.product-card, .product-card-2');
    const formLogin = document.getElementById('form-login');

    let itensDoCarrinho = JSON.parse(localStorage.getItem('beatwearCarrinho')) || [];
    let itensDosDesejos = JSON.parse(localStorage.getItem('beatwearDesejos')) || [];

    function salvarCarrinho() {
        localStorage.setItem('beatwearCarrinho', JSON.stringify(itensDoCarrinho));
    }

    function adicionarAoCarrinho(event) {
        const card = event.target.closest('.product-card, .product-card-2');
        if (!card) return;

        const nome = card.querySelector('h3').innerText;
        const precoTexto = card.querySelector('.price').innerText;
        const imagemSrc = card.querySelector('img').src;
        const preco = parsePrecoBR(precoTexto);
        const itemExistente = itensDoCarrinho.find(item => item.nome === nome);

        if (itemExistente) {
            itemExistente.quantidade++;
        } else {
            itensDoCarrinho.push({ nome, preco, imagem: imagemSrc, quantidade: 1 });
        }
        salvarCarrinho();
        renderizarCarrinhoLateral();
        abrirCarrinho();
    }

    function manipularCarrinho(event, origem) {
        const target = event.target;
        const botaoRemover = target.closest('.remover-item-btn');
        const itemElemento = target.closest('.item-carrinho');

        if (!itemElemento) return;
        const nomeDoItem = itemElemento.dataset.nome;
        const itemParaAtualizar = itensDoCarrinho.find(item => item.nome === nomeDoItem);

        if (botaoRemover) {
            itensDoCarrinho = itensDoCarrinho.filter(item => item.nome !== nomeDoItem);
        }

        if (target.classList.contains('item-qtd')) {
            const novaQuantidade = parseInt(target.value);
            if (itemParaAtualizar && novaQuantidade > 0) {
                itemParaAtualizar.quantidade = novaQuantidade;
            } else {
                itensDoCarrinho = itensDoCarrinho.filter(item => item.nome !== nomeDoItem);
            }
        }
        salvarCarrinho();
        if (origem === 'paginaCarrinho') renderizarPaginaCarrinho();
        else renderizarCarrinhoLateral();
    }

    function renderizarCarrinhoLateral() {
        const carrinhoBody = document.querySelector('#carrinho-lateral .carrinho-body');
        const subtotalInfo = document.querySelector('#carrinho-lateral .subtotal-info');
        
        // --- NOVA LÓGICA DO BOTÃO DO PROVADOR ---
        const btnProvador = document.getElementById('btn-link-provador');
        if (btnProvador) {
            if (itensDoCarrinho.length > 0) {
                btnProvador.style.display = 'block'; // Mostra se tiver item
            } else {
                btnProvador.style.display = 'none'; // Esconde se estiver vazio
            }
        }
        // ----------------------------------------

        if (!carrinhoBody) return;

        carrinhoBody.innerHTML = '';
        if (itensDoCarrinho.length === 0) {
            carrinhoBody.innerHTML = '<p style="text-align: center; color: #666;">Seu carrinho está vazio.</p>';
        } else {
            itensDoCarrinho.forEach(item => {
                carrinhoBody.innerHTML += `
                    <div class="item-carrinho" data-nome="${item.nome}">
                        <img src="${item.imagem}" alt="${item.nome}">
                        <div class="item-info">
                            <p class="item-nome">${item.nome}</p>
                            <div class="item-controles">
                                <input type="number" class="item-qtd" value="${item.quantidade}" min="1">
                                <p class="item-preco">R$${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</p>
                                <button class="remover-item-btn">Remover</button>
                            </div>
                        </div>
                    </div>`;
            });
        }
        const total = itensDoCarrinho.reduce((soma, item) => soma + (item.preco * item.quantidade), 0);
        if (subtotalInfo) {
            subtotalInfo.innerHTML = `<span>Subtotal</span><span>R$${total.toFixed(2).replace('.', ',')}</span>`;
        }
    }

    function abrirCarrinho() {
        if (carrinhoLateral && overlay) {
            overlay.classList.remove('hidden');
            carrinhoLateral.classList.remove('hidden');
        }
    }
    function fecharCarrinho() {
        if (carrinhoLateral && overlay) {
            overlay.classList.add('hidden');
            carrinhoLateral.classList.add('hidden');
        }
    }

    if (iconeCarrinho) iconeCarrinho.addEventListener('click', (e) => { e.preventDefault(); abrirCarrinho(); });
    if (fecharCarrinhoBtn) fecharCarrinhoBtn.addEventListener('click', fecharCarrinho);
    if (overlay) overlay.addEventListener('click', fecharCarrinho);

    productCards.forEach(card => {
        const addButton = card.querySelector('.add-to-cart-btn');
        if (addButton) addButton.addEventListener('click', adicionarAoCarrinho);
    });

    const carrinhoBodyLateral = document.querySelector('#carrinho-lateral .carrinho-body');
    if (carrinhoBodyLateral) {
        carrinhoBodyLateral.addEventListener('change', (e) => manipularCarrinho(e, 'lateral'));
        carrinhoBodyLateral.addEventListener('click', (e) => manipularCarrinho(e, 'lateral'));
    }

    // --- LÓGICA DA PÁGINA carrinho.html E PAGAMENTO ---
    const containerPaginaCarrinho = document.querySelector('.carrinho-itens-lista');
    if (containerPaginaCarrinho) {
        function renderizarPaginaCarrinho() {
            containerPaginaCarrinho.innerHTML = '';
            if (itensDoCarrinho.length === 0) {
                containerPaginaCarrinho.innerHTML = '<h3 style="text-align: center; color: #666;">Seu carrinho está vazio.</h3>';
            } else {
                itensDoCarrinho.forEach(item => {
                    containerPaginaCarrinho.innerHTML += `
                        <div class="item-carrinho item-pagina" data-nome="${item.nome}">
                            <img src="${item.imagem}" alt="${item.nome}">
                            <div class="item-info">
                                <p class="item-nome">${item.nome}</p>
                                <p class="item-preco-unitario">R$ ${item.preco.toFixed(2).replace('.', ',')}</p>
                            </div>
                            <div class="item-controles-pagina">
                                <input type="number" class="item-qtd" value="${item.quantidade}" min="1">
                                <p class="item-preco">R$${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</p>
                                <button class="remover-item-btn"><i class="ph ph-trash"></i></button>
                            </div>
                        </div>`;
                });
            }
            const total = itensDoCarrinho.reduce((soma, item) => soma + (item.preco * item.quantidade), 0);
            document.getElementById('subtotal-carrinho').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
            document.getElementById('total-carrinho').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
        }
        containerPaginaCarrinho.addEventListener('change', (e) => manipularCarrinho(e, 'paginaCarrinho'));
        containerPaginaCarrinho.addEventListener('click', (e) => manipularCarrinho(e, 'paginaCarrinho'));
        renderizarPaginaCarrinho();
    }

    // Lógica: Finalizar Compra Vazia ou Mostrar Pagamento
    const botoesFinalizar = document.querySelectorAll('.btn-finalizar-compra, .btn-finalizar');
    const opcoesPagamento = document.getElementById('opcoes-pagamento');

    botoesFinalizar.forEach(botao => {
        botao.addEventListener('click', function(event) {
            let itensAtuais = JSON.parse(localStorage.getItem('beatwearCarrinho')) || [];
            
            if (itensAtuais.length === 0) {
                event.preventDefault(); 
                alert("Não há nenhum item no carrinho."); 
            } else if (opcoesPagamento) {
                event.preventDefault();
                opcoesPagamento.style.display = 'block';
                botao.style.display = 'none'; 
            }
        });
    });

    // =============================================== //
    // --- LÓGICA DA LISTA DE DESEJOS --- //
    // =============================================== //
    function salvarDesejos() { localStorage.setItem('beatwearDesejos', JSON.stringify(itensDosDesejos)); }

    function manipularDesejo(event) {
        const card = event.target.closest('.product-card, .product-card-2');
        if (!card) return;
        const nome = card.querySelector('h3').innerText;
        const itemExistente = itensDosDesejos.find(item => item.nome === nome);

        if (itemExistente) {
            itensDosDesejos = itensDosDesejos.filter(item => item.nome !== nome);
        } else {
            const precoTexto = card.querySelector('.price')?.innerText || '';
            const noPriceTexto = card.querySelector('.noprice')?.innerText || '';
            const priceDescTexto = card.querySelector('.pricedesc')?.innerText || '';
            const imagemSrc = card.querySelector('img').src;
            itensDosDesejos.push({ nome, precoTexto, noPriceTexto, priceDescTexto, imagem: imagemSrc });
        }
        salvarDesejos();
        atualizarBotoesDesejo();
        if (document.body.classList.contains('CorpoDesejos') && document.querySelector('.product-grid-2')) {
            renderizarPaginaDesejos();
        }
    }

    function atualizarBotoesDesejo() {
        document.querySelectorAll('.add-to-wishlist-btn').forEach(button => {
            const card = button.closest('.product-card, .product-card-2');
            if (!card) return;
            const nome = card.querySelector('h3').innerText;
            const itemExistente = itensDosDesejos.find(item => item.nome === nome);
            if (itemExistente) {
                button.classList.add('active'); button.innerHTML = '<i class="ph-fill ph-heart"></i>';
            } else {
                button.classList.remove('active'); button.innerHTML = '<i class="ph ph-heart"></i>';
            }
        });
    }

    document.querySelectorAll('.add-to-wishlist-btn').forEach(btn => btn.addEventListener('click', manipularDesejo));
    
    const containerPaginaDesejos = document.querySelector('body.CorpoDesejos .product-grid-2');
    if (containerPaginaDesejos) {
        function renderizarPaginaDesejos() {
            containerPaginaDesejos.innerHTML = ''; 
            const contadorItensEl = document.querySelector('.divisao_itens .parts1');
            if (contadorItensEl) contadorItensEl.textContent = itensDosDesejos.length > 0 ? `ITENS (${itensDosDesejos.length})` : 'ITENS';
            if (itensDosDesejos.length === 0) {
                containerPaginaDesejos.innerHTML = '<h3 style="text-align: center; color: #666; grid-column: 1 / -1;">Sua lista de desejos está vazia.</h3>';
                return;
            }
            itensDosDesejos.forEach(item => {
                containerPaginaDesejos.innerHTML += `
                <div class="product-card-2">
                    <img src="${item.imagem}" alt="${item.nome}">
                    <button class="add-to-wishlist-btn active" aria-label="Remover dos Desejos"><i class="ph-fill ph-heart"></i></button>
                    <h3>${item.nome}</h3>
                    ${item.noPriceTexto ? `<p class="noprice">${item.noPriceTexto}</p>` : ''}
                    <p class="price">${item.precoTexto}</p>
                    ${item.priceDescTexto ? `<p class="pricedesc">${item.priceDescTexto}</p>` : ''}
                    <button class="add-to-cart-btn" aria-label="Adicionar ao carrinho"><i class="ph ph-shopping-cart-simple"></i></button>
                    <button class="remover-desejo-btn">Remover da Lista</button>
                </div>`;
            });
            containerPaginaDesejos.querySelectorAll('.add-to-cart-btn').forEach(btn => btn.addEventListener('click', adicionarAoCarrinho));
        }
        containerPaginaDesejos.addEventListener('click', function (event) {
            if (event.target.closest('.remover-desejo-btn') || event.target.closest('.add-to-wishlist-btn')) {
                const card = event.target.closest('.product-card-2');
                if (!card) return;
                const nomeParaRemover = card.querySelector('h3').innerText;
                itensDosDesejos = itensDosDesejos.filter(item => item.nome !== nomeParaRemover);
                salvarDesejos(); renderizarPaginaDesejos(); atualizarBotoesDesejo();
            }
        });
        renderizarPaginaDesejos();
    }

    renderizarCarrinhoLateral();
    atualizarBotoesDesejo();

    // =============================================== //
    // --- LÓGICA DE BUSCA (MÚSICAS E ROUPAS) --- //
    // =============================================== //
    const inputBusca = document.getElementById('input-busca');
    const btnBusca = document.getElementById('btn-busca');
    
    function realizarBusca() {
        const termo = inputBusca.value.toLowerCase().trim();
        const productCardsAll = document.querySelectorAll('.product-card, .product-card-2, .product-card-3');
        
        if (termo === '') {
            productCardsAll.forEach(card => card.style.display = '');
            return;
        }

        productCardsAll.forEach(card => {
            const textoCard = card.innerText.toLowerCase();
            if (textoCard.includes(termo)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
        
        const grid = document.querySelector('.product-grid');
        if (grid) grid.scrollIntoView({ behavior: 'smooth' });
    }

    if (btnBusca) btnBusca.addEventListener('click', realizarBusca);
    if (inputBusca) {
        inputBusca.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') realizarBusca();
        });
    }

    // =============================================== //
    // --- LÓGICA DO CONVERSOR DE MOEDAS (ÍCONE GLOBO) --- //
    // =============================================== //
    const iconeMoeda = document.getElementById('icone-moeda');
    const moedaDropdown = document.getElementById('moeda-dropdown');
    const taxasMoeda = { BRL: 1, USD: 0.20, EUR: 0.18 };
    const simbolosMoeda = { BRL: 'R$', USD: '$', EUR: '€' };

    document.querySelectorAll('.price, .noprice').forEach(function (el) {
        const valor = parsePrecoBR(el.innerText);
        if (!isNaN(valor)) el.dataset.valorBase = valor;
    });

    const moedaSalva = localStorage.getItem('beatwearMoeda') || 'BRL';

    function aplicarMoeda(moeda) {
        const taxa = taxasMoeda[moeda];
        const simbolo = simbolosMoeda[moeda];

        document.querySelectorAll('.price, .noprice').forEach(function (el) {
            const valorBase = parseFloat(el.dataset.valorBase);
            if (!isNaN(valorBase)) {
                const convertido = (valorBase * taxa).toFixed(2).replace('.', ',');
                el.textContent = `${simbolo} ${convertido}`;
            }
        });

        if (moedaDropdown) {
            moedaDropdown.querySelectorAll('a[data-moeda]').forEach(function (opcao) {
                opcao.classList.toggle('ativa', opcao.dataset.moeda === moeda);
            });
        }
    }

    if (iconeMoeda && moedaDropdown) {
        iconeMoeda.addEventListener('click', function (e) {
            e.preventDefault();
            moedaDropdown.classList.toggle('aberto');
        });

        document.addEventListener('click', function (e) {
            if (!e.target.closest('#moeda-wrapper')) {
                moedaDropdown.classList.remove('aberto');
            }
        });

        moedaDropdown.querySelectorAll('a[data-moeda]').forEach(function (opcao) {
            opcao.addEventListener('click', function (e) {
                e.preventDefault();
                const moedaEscolhida = this.dataset.moeda;
                localStorage.setItem('beatwearMoeda', moedaEscolhida);
                aplicarMoeda(moedaEscolhida);
                moedaDropdown.classList.remove('aberto');
            });
        });
    }

    if (moedaSalva !== 'BRL') aplicarMoeda(moedaSalva);
    else aplicarMoeda('BRL'); 

    // =============================================== //
    // --- LÓGICA DE EDITAR/SALVAR PERFIL --- //
    // =============================================== //
    const profileSection = document.querySelector('#meus-dados');
    if (profileSection) {
        const editButton = document.getElementById('btn-editar-perfil');
        const inputs = profileSection.querySelectorAll('input');
        const imgPerfil = document.getElementById('foto-perfil-img');
        
        const dadosSalvos = JSON.parse(localStorage.getItem('beatwearPerfil')) || {};
        if (dadosSalvos.nome) document.getElementById('nome').value = dadosSalvos.nome;
        if (dadosSalvos.telefone) document.getElementById('telefone').value = dadosSalvos.telefone;
        if (dadosSalvos.email) document.getElementById('email').value = dadosSalvos.email;
        if (dadosSalvos.foto && imgPerfil) imgPerfil.src = dadosSalvos.foto;
        
        if (editButton) {
            editButton.addEventListener('click', function () {
                if (editButton.textContent === 'Editar Dados') {
                    inputs.forEach(input => input.disabled = false);
                    editButton.textContent = 'Salvar Dados';
                    inputs[1].focus();
                } else {
                    inputs.forEach(input => input.disabled = true);
                    editButton.textContent = 'Editar Dados';
                    
                    const novosDados = {
                        nome: document.getElementById('nome').value,
                        telefone: document.getElementById('telefone').value,
                        email: document.getElementById('email').value
                    };
                    
                    const fotoInput = document.getElementById('foto-upload').value;
                    if (fotoInput && fotoInput.startsWith('http')) {
                        novosDados.foto = fotoInput;
                        if (imgPerfil) imgPerfil.src = fotoInput;
                    } else if (dadosSalvos.foto) {
                        novosDados.foto = dadosSalvos.foto;
                    }

                    localStorage.setItem('beatwearPerfil', JSON.stringify(novosDados));
                    alert("Dados salvos com sucesso!");
                }
            });
        }
    }

    const tabLinks = document.querySelectorAll('.profile-nav .tab-link');
    const profileSectionsArray = document.querySelectorAll('.profile-section');

    tabLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            tabLinks.forEach(l => l.classList.remove('active'));
            profileSectionsArray.forEach(sec => sec.style.display = 'none');
            this.classList.add('active');
            const targetId = this.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) targetSection.style.display = 'block';
        });
    });

    const btnAddEndereco = document.getElementById('btn-add-endereco');
    const listaEnderecos = document.getElementById('lista-enderecos');
    if (btnAddEndereco && listaEnderecos) {
        btnAddEndereco.addEventListener('click', () => {
            const novo = prompt("Digite o novo endereço completo:");
            if (novo) {
                const p = document.createElement('p');
                p.innerHTML = `<strong>Fixo:</strong> ${novo}`;
                listaEnderecos.appendChild(p);
            }
        });
    }

    const btnAddCartao = document.getElementById('btn-add-cartao');
    const listaCartoes = document.getElementById('lista-cartoes');
    if (btnAddCartao && listaCartoes) {
        btnAddCartao.addEventListener('click', () => {
            const novo = prompt("Digite os 4 últimos dígitos do cartão:");
            if (novo) {
                const p = document.createElement('p');
                p.innerHTML = `💳 Cartão terminado em <strong>${novo}</strong>`;
                listaCartoes.appendChild(p);
            }
        });
    }

    // =============================================== //
    // --- LÓGICA DE LOGIN --- //
    // =============================================== //
    function realizarLogin(event) {
        if (event) event.preventDefault();
        localStorage.setItem('beatwearLogado', 'true');
        window.location.href = 'perfil.html';
    }

    if (formLogin) {
        formLogin.addEventListener('submit', realizarLogin);
    }

    // =============================================== //
    // --- LÓGICA: MOSTRAR/OCULTAR SENHA --- //
    // =============================================== //
    const btnTexto = document.getElementById('btn-mostrar-texto');
    const btnIcone = document.getElementById('btn-mostrar-icone');
    const inputSenha = document.getElementById('senha');

    function alternarSenha() {
        if (inputSenha.type === 'password') {
            inputSenha.type = 'text';
            btnTexto.textContent = 'ocultar';
            btnIcone.classList.replace('ph-eye-slash', 'ph-eye');
        } else {
            inputSenha.type = 'password';
            btnTexto.textContent = 'mostrar';
            btnIcone.classList.replace('ph-eye', 'ph-eye-slash');
        }
    }

    if (btnTexto && btnIcone && inputSenha) {
        btnTexto.addEventListener('click', alternarSenha);
        btnIcone.addEventListener('click', alternarSenha);
    }

    // =============================================== //
    // --- LÓGICA: SAIR (DESVINCULAR DADOS) --- //
    // =============================================== //
    const botaoSair = document.querySelector('.btn-sair');
    if (botaoSair) {
        botaoSair.addEventListener('click', function (event) {
            event.preventDefault();
            localStorage.clear();
            window.location.href = 'index.html';
        });
    }

    // =============================================== //
    // --- LÓGICA DO CARROSSEL DA HOME --- //
    // =============================================== //
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const slidesData = [
            { image: 'img/camiseta-harry-styles.png', title: 'CAMISETA HARRY STYLES', subtitle: 'FINE LINE', description: 'Durante a vida temos momentos ruins as vezes até péssimo, mas no final... Tudo vai ficar bem!', avatar: 'img/harry-styles.jpg' },
            { image: 'img/alex-warren-camiseta.png', title: 'CAMISETA ALEX WARREN', subtitle: 'THE ORDINARY', description: 'They say the holy waters watered down and this towns lost its faith our colors will fade eventually so if our time is running out day after day we will make the mundane our masterpiece', avatar: 'img/Alex Warren.jpg' },
            { image: 'img/moletom-charlie-brown-jr.png', title: 'MOLETOM CHORÃO', subtitle: 'O PREÇO', description: 'Andar de skate e tocar, é corri pra ver o mar fui atrás do que quis, é sabia, só assim, podia ser feliz eu quero ser feliz quem não quer ser feliz, me diz?', avatar: 'img/chorao.jpg' },
            { image: 'img/camiseta-shawn-mendes.png', title: 'CAMISETA SHAWN MENDES', subtitle: 'THERE IS NOTHING HOLDIN ME BACK', description: 'Oh, I have been shaking i love it when you go crazy you take all my inhibitions baby, there is nothing holdin me back you take me places that tear up my reputation manipulate my decisions baby, there is nothing holdin me back', avatar: 'img/shawn-mendes.jpg' }
        ];
        let currentSlide = 0;
        const heroContentWrapper = heroSection.querySelector('.hero-content-wrapper');
        const heroImage = heroSection.querySelector('.hero-image img');
        const heroTitle = heroSection.querySelector('.hero-content h1');
        const heroSubtitle = heroSection.querySelector('.hero-content h2');
        const heroDescription = heroSection.querySelector('.hero-content p');
        const heroAvatar = heroSection.querySelector('.user-avatars img');
        const arrowLeft = heroSection.querySelector('.arrow.left');
        const arrowRight = heroSection.querySelector('.arrow.right');
        const indicatorsContainer = document.createElement('div');
        indicatorsContainer.className = 'hero-indicators';
        heroSection.appendChild(indicatorsContainer);
        slidesData.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = 'dot';
            dot.addEventListener('click', () => showSlide(index));
            indicatorsContainer.appendChild(dot);
        });
        const dots = indicatorsContainer.querySelectorAll('.dot');
        function showSlide(index) {
            heroContentWrapper.style.opacity = '0';
            setTimeout(() => {
                const slide = slidesData[index];
                heroImage.src = slide.image;
                heroTitle.textContent = slide.title;
                heroSubtitle.textContent = slide.subtitle;
                heroDescription.textContent = slide.description;
                heroAvatar.src = slide.avatar;
                heroContentWrapper.style.opacity = '1';
                dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
                currentSlide = index;
            }, 500);
        }
        arrowRight.addEventListener('click', () => showSlide((currentSlide + 1) % slidesData.length));
        arrowLeft.addEventListener('click', () => showSlide((currentSlide - 1 + slidesData.length) % slidesData.length));
        showSlide(0);
    }
});