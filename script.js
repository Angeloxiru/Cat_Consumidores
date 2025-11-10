// ========================================
// DADOS DOS PRODUTOS DA CHOCOLATERIA
// ========================================

// AQUI VOCÊ VAI ADICIONAR SEUS PRODUTOS!
// Copie e cole o modelo abaixo para adicionar mais produtos
const produtos = {
    "Trufas": [
        {
            id: 1,
            nome: "Trufa de Chocolate Belga",
            descricao: "Trufa cremosa com chocolate belga 70% cacau",
            preco: 3.50,
            imagem: "https://via.placeholder.com/300x200/1B3A52/D4AF37?text=Trufa+Belga"
        },
        {
            id: 2,
            nome: "Trufa de Morango",
            descricao: "Trufa recheada com ganache de morango",
            preco: 3.00,
            imagem: "https://via.placeholder.com/300x200/1B3A52/D4AF37?text=Trufa+Morango"
        },
        {
            id: 3,
            nome: "Trufa de Café",
            descricao: "Trufa com chocolate meio amargo e café especial",
            preco: 3.50,
            imagem: "https://via.placeholder.com/300x200/1B3A52/D4AF37?text=Trufa+Cafe"
        }
    ],
    "Bombons": [
        {
            id: 4,
            nome: "Bombom de Avelã",
            descricao: "Bombom recheado com creme de avelã",
            preco: 2.50,
            imagem: "https://via.placeholder.com/300x200/1B3A52/D4AF37?text=Bombom+Avela"
        },
        {
            id: 5,
            nome: "Bombom de Maracujá",
            descricao: "Chocolate branco com ganache de maracujá",
            preco: 2.50,
            imagem: "https://via.placeholder.com/300x200/1B3A52/D4AF37?text=Bombom+Maracuja"
        },
        {
            id: 6,
            nome: "Bombom de Caramelo",
            descricao: "Bombom com recheio cremoso de caramelo",
            preco: 2.50,
            imagem: "https://via.placeholder.com/300x200/1B3A52/D4AF37?text=Bombom+Caramelo"
        }
    ],
    "Barras de Chocolate": [
        {
            id: 7,
            nome: "Barra 70% Cacau",
            descricao: "Chocolate amargo premium com 70% de cacau",
            preco: 15.00,
            imagem: "https://via.placeholder.com/300x200/1B3A52/D4AF37?text=Barra+70"
        },
        {
            id: 8,
            nome: "Barra ao Leite",
            descricao: "Chocolate ao leite cremoso e suave",
            preco: 12.00,
            imagem: "https://via.placeholder.com/300x200/1B3A52/D4AF37?text=Barra+Leite"
        },
        {
            id: 9,
            nome: "Barra Branco com Castanhas",
            descricao: "Chocolate branco com castanhas caramelizadas",
            preco: 14.00,
            imagem: "https://via.placeholder.com/300x200/1B3A52/D4AF37?text=Barra+Branco"
        }
    ],
    "Ovos de Páscoa": [
        {
            id: 10,
            nome: "Ovo de Chocolate ao Leite 250g",
            descricao: "Ovo de chocolate ao leite com surpresa",
            preco: 45.00,
            imagem: "https://via.placeholder.com/300x200/1B3A52/D4AF37?text=Ovo+Leite"
        },
        {
            id: 11,
            nome: "Ovo de Chocolate Belga 350g",
            descricao: "Ovo premium de chocolate belga 60% cacau",
            preco: 65.00,
            imagem: "https://via.placeholder.com/300x200/1B3A52/D4AF37?text=Ovo+Belga"
        }
    ]
};

// ========================================
// VARIÁVEIS GLOBAIS
// ========================================

// Armazena os itens do carrinho
let carrinho = [];

// Família de produtos atualmente selecionada
let familiaSelecionada = "";

// ========================================
// INICIALIZAÇÃO
// ========================================

// Quando a página carregar, mostrar as famílias
document.addEventListener('DOMContentLoaded', function() {
    mostrarFamilias();
    inicializarScrollToTop();
    inicializarBuscaEmTempoReal();
});

// ========================================
// FUNÇÕES PARA MOSTRAR AS FAMÍLIAS
// ========================================

function mostrarFamilias() {
    // Pegar o container onde vamos colocar as famílias
    const container = document.querySelector('.familias-lista');
    
    // Limpar o conteúdo
    container.innerHTML = '';
    
    // Pegar todas as famílias (chaves do objeto produtos)
    const familias = Object.keys(produtos);
    
    // Para cada família, criar um card
    familias.forEach(familia => {
        const familiaDiv = document.createElement('div');
        familiaDiv.className = 'familia-item';
        familiaDiv.onclick = () => mostrarProdutos(familia);
        
        familiaDiv.innerHTML = `
            <span class="familia-nome">${familia}</span>
            <span class="familia-seta">›</span>
        `;
        
        container.appendChild(familiaDiv);
    });
    
    // Mostrar a lista de famílias e esconder a lista de produtos
    document.getElementById('lista-familias').classList.remove('escondido');
    document.getElementById('lista-produtos').classList.add('escondido');
}

// ========================================
// FUNÇÕES PARA MOSTRAR OS PRODUTOS
// ========================================

function mostrarProdutos(familia) {
    // Guardar qual família foi selecionada
    familiaSelecionada = familia;
    
    // Atualizar o título
    document.getElementById('titulo-familia').textContent = familia;
    
    // Pegar o container de produtos
    const container = document.querySelector('.produtos-lista');
    container.innerHTML = '';
    
    // Pegar os produtos dessa família
    const produtosDaFamilia = produtos[familia];
    
    // Para cada produto, criar um card
    produtosDaFamilia.forEach(produto => {
        const produtoDiv = document.createElement('div');
        produtoDiv.className = 'produto-card';
        
        produtoDiv.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}" class="produto-imagem">
            <div class="produto-info">
                <h3 class="produto-nome">${produto.nome}</h3>
                <p class="produto-descricao">${produto.descricao}</p>
                <p class="produto-preco">R$ ${produto.preco.toFixed(2)}</p>
                <div class="produto-controles">
                    <div class="quantidade-controle">
                        <button class="botao-quantidade" onclick="diminuirQuantidade(${produto.id})">-</button>
                        <span class="quantidade-valor" id="qtd-${produto.id}">1</span>
                        <button class="botao-quantidade" onclick="aumentarQuantidade(${produto.id})">+</button>
                    </div>
                    <button class="botao-adicionar" onclick="adicionarAoCarrinho(${produto.id})">
                        Adicionar
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(produtoDiv);
    });
    
    // Esconder famílias e mostrar produtos
    document.getElementById('lista-familias').classList.add('escondido');
    document.getElementById('lista-produtos').classList.remove('escondido');
}

// ========================================
// FUNÇÕES DE QUANTIDADE
// ========================================

function aumentarQuantidade(produtoId) {
    const elemento = document.getElementById(`qtd-${produtoId}`);
    let quantidade = parseInt(elemento.textContent);
    quantidade++;
    elemento.textContent = quantidade;
}

function diminuirQuantidade(produtoId) {
    const elemento = document.getElementById(`qtd-${produtoId}`);
    let quantidade = parseInt(elemento.textContent);
    
    // Não deixar ficar menor que 1
    if (quantidade > 1) {
        quantidade--;
        elemento.textContent = quantidade;
    }
}

// ========================================
// FUNÇÕES DO CARRINHO
// ========================================

function adicionarAoCarrinho(produtoId) {
    // Encontrar o produto
    let produtoEncontrado = null;

    for (let familia in produtos) {
        const encontrado = produtos[familia].find(p => p.id === produtoId);
        if (encontrado) {
            produtoEncontrado = encontrado;
            break;
        }
    }

    // Pegar a quantidade escolhida
    const quantidade = parseInt(document.getElementById(`qtd-${produtoId}`).textContent);

    // Verificar se o produto já está no carrinho
    const itemExistente = carrinho.find(item => item.id === produtoId);

    if (itemExistente) {
        // Se já existe, aumentar a quantidade
        itemExistente.quantidade += quantidade;
    } else {
        // Se não existe, adicionar novo item
        carrinho.push({
            id: produtoEncontrado.id,
            nome: produtoEncontrado.nome,
            preco: produtoEncontrado.preco,
            quantidade: quantidade
        });
    }

    // Resetar a quantidade para 1
    document.getElementById(`qtd-${produtoId}`).textContent = '1';

    // Atualizar o carrinho fixo
    atualizarCarrinhoFixo();

    // Mostrar toast notification moderna
    mostrarToast(`${produtoEncontrado.nome} adicionado ao carrinho!`, 'success');
}

function atualizarCarrinhoFixo() {
    const carrinhoFixo = document.getElementById('carrinho-fixo');
    const carrinhoBadge = document.getElementById('carrinho-badge');

    // Se o carrinho estiver vazio, esconder
    if (carrinho.length === 0) {
        carrinhoFixo.classList.add('escondido');
        carrinhoBadge.classList.add('escondido');
        return;
    }

    // Calcular total de itens e valor
    let totalItens = 0;
    let valorTotal = 0;

    carrinho.forEach(item => {
        totalItens += item.quantidade;
        valorTotal += item.preco * item.quantidade;
    });

    // Atualizar os valores
    document.getElementById('total-itens').textContent = `${totalItens} ${totalItens === 1 ? 'item' : 'itens'}`;
    document.getElementById('valor-total').textContent = `R$ ${valorTotal.toFixed(2)}`;

    // Atualizar badge contador
    carrinhoBadge.textContent = totalItens;
    carrinhoBadge.classList.remove('escondido');

    // Mostrar o carrinho
    carrinhoFixo.classList.remove('escondido');
}

// ========================================
// FUNÇÕES DOS MODAIS
// ========================================

function mostrarResumoPedido() {
    // Verificar se há itens no carrinho
    if (carrinho.length === 0) {
        mostrarToast('Seu carrinho está vazio!', 'warning');
        return;
    }

    // Pegar o container de itens
    const container = document.getElementById('itens-resumo');
    container.innerHTML = '';

    // Calcular o total
    let valorTotal = 0;

    // Criar um item para cada produto do carrinho
    carrinho.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'item-resumo';

        const subtotal = item.preco * item.quantidade;
        valorTotal += subtotal;

        itemDiv.innerHTML = `
            <div class="item-resumo-info">
                <div class="item-resumo-nome">${item.nome}</div>
                <div class="item-resumo-quantidade">Quantidade: ${item.quantidade} x R$ ${item.preco.toFixed(2)}</div>
            </div>
            <div class="item-resumo-preco">R$ ${subtotal.toFixed(2)}</div>
            <button class="botao-remover-item" onclick="removerItemCarrinho(${index})" title="Remover item">
                🗑️
            </button>
        `;

        container.appendChild(itemDiv);
    });

    // Atualizar o total
    document.getElementById('total-resumo-valor').textContent = `R$ ${valorTotal.toFixed(2)}`;

    // Mostrar o modal
    document.getElementById('modal-resumo').classList.remove('escondido');
}

function fecharModal() {
    document.getElementById('modal-resumo').classList.add('escondido');
    document.getElementById('modal-entrega').classList.add('escondido');
}

function mostrarDadosEntrega() {
    // Esconder o modal de resumo
    document.getElementById('modal-resumo').classList.add('escondido');
    
    // Mostrar o modal de entrega
    document.getElementById('modal-entrega').classList.remove('escondido');
}

function voltarParaResumo() {
    // Esconder o modal de entrega
    document.getElementById('modal-entrega').classList.add('escondido');
    
    // Mostrar o modal de resumo
    document.getElementById('modal-resumo').classList.remove('escondido');
}

function voltarParaFamilias() {
    mostrarFamilias();
}

// ========================================
// FUNÇÃO PARA ALTERNAR TIPO DE ENTREGA
// ========================================

function alterarTipoEntrega() {
    const tipoEntrega = document.querySelector('input[name="tipo-entrega"]:checked').value;
    const camposEndereco = document.getElementById('campos-endereco');
    
    if (tipoEntrega === 'entregar') {
        // Mostrar campos de endereço
        camposEndereco.classList.remove('escondido');
    } else {
        // Esconder campos de endereço
        camposEndereco.classList.add('escondido');
    }
}

// ========================================
// FUNÇÃO PARA ENVIAR PEDIDO NO WHATSAPP
// ========================================

function enviarPedidoWhatsApp() {
    // Pegar os dados do formulário
    const nome = document.getElementById('nome-cliente').value;
    const telefone = document.getElementById('telefone-cliente').value;
    const tipoEntrega = document.querySelector('input[name="tipo-entrega"]:checked').value;
    const observacoes = document.getElementById('observacoes-cliente').value;
    
    // Validar campos obrigatórios
    if (!nome || !telefone) {
        alert('Por favor, preencha seu nome e telefone!');
        return;
    }
    
    // Se for entrega, validar endereço
    if (tipoEntrega === 'entregar') {
        const endereco = document.getElementById('endereco-cliente').value;
        const bairro = document.getElementById('bairro-cliente').value;
        
        if (!endereco || !bairro) {
            alert('Por favor, preencha o endereço completo para entrega!');
            return;
        }
    }
    
    // Montar a mensagem
    let mensagem = '🍫 *NOVO PEDIDO - CHOCOLATERIA ARTESANAL* 🍫\n\n';
    
    // Dados do cliente
    mensagem += '👤 *DADOS DO CLIENTE*\n';
    mensagem += `Nome: ${nome}\n`;
    mensagem += `Telefone: ${telefone}\n\n`;
    
    // Tipo de entrega
    mensagem += '📦 *FORMA DE ENTREGA*\n';
    if (tipoEntrega === 'retirar') {
        mensagem += '🏪 Retirar na Loja\n\n';
    } else {
        mensagem += '🏍️ Entrega por Motoboy\n';
        const endereco = document.getElementById('endereco-cliente').value;
        const bairro = document.getElementById('bairro-cliente').value;
        const complemento = document.getElementById('complemento-cliente').value;
        const referencia = document.getElementById('referencia-cliente').value;
        
        mensagem += `Endereço: ${endereco}\n`;
        mensagem += `Bairro: ${bairro}\n`;
        if (complemento) mensagem += `Complemento: ${complemento}\n`;
        if (referencia) mensagem += `Referência: ${referencia}\n`;
        mensagem += '\n';
    }
    
    // Itens do pedido
    mensagem += '🛒 *ITENS DO PEDIDO*\n';
    let valorTotal = 0;
    
    carrinho.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        valorTotal += subtotal;
        mensagem += `• ${item.quantidade}x ${item.nome} - R$ ${subtotal.toFixed(2)}\n`;
    });
    
    mensagem += '\n';
    mensagem += `💰 *VALOR TOTAL: R$ ${valorTotal.toFixed(2)}*\n\n`;
    
    // Observações
    if (observacoes) {
        mensagem += '📝 *OBSERVAÇÕES*\n';
        mensagem += `${observacoes}\n\n`;
    }
    
    mensagem += '---\n';
    mensagem += '_Pedido realizado através do site_';
    
    // Codificar a mensagem para URL
    const mensagemCodificada = encodeURIComponent(mensagem);
    
    // Número do WhatsApp (SUBSTITUA PELO SEU NÚMERO)
    const numeroWhatsApp = '5551991732538';
    
    // Criar o link do WhatsApp
    const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;
    
    // Abrir o WhatsApp
    window.open(linkWhatsApp, '_blank');
    
    // Limpar o carrinho e fechar modais
    carrinho = [];
    atualizarCarrinhoFixo();
    fecharModal();
    
    // Voltar para as famílias
    setTimeout(() => {
        mostrarFamilias();
        mostrarToast('Pedido enviado com sucesso! 🎉', 'success');
    }, 500);
}

// ========================================
// FUNÇÃO PARA REMOVER ITEM DO CARRINHO
// ========================================

function removerItemCarrinho(index) {
    const itemRemovido = carrinho[index];
    carrinho.splice(index, 1);

    // Atualizar o carrinho fixo
    atualizarCarrinhoFixo();

    // Atualizar o resumo
    mostrarResumoPedido();

    // Mostrar notificação
    mostrarToast(`${itemRemovido.nome} removido do carrinho`, 'success');

    // Se o carrinho ficou vazio, fechar o modal
    if (carrinho.length === 0) {
        fecharModal();
    }
}

// ========================================
// FUNÇÕES DE TOAST NOTIFICATION
// ========================================

function mostrarToast(mensagem, tipo = 'info') {
    const container = document.getElementById('toast-container');

    // Criar o elemento toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${tipo}`;

    // Definir ícone baseado no tipo
    let icone = '💬';
    if (tipo === 'success') icone = '✅';
    else if (tipo === 'error') icone = '❌';
    else if (tipo === 'warning') icone = '⚠️';

    toast.innerHTML = `
        <span class="toast-icon">${icone}</span>
        <span class="toast-message">${mensagem}</span>
    `;

    // Adicionar ao container
    container.appendChild(toast);

    // Remover após 3 segundos
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => {
            container.removeChild(toast);
        }, 300);
    }, 3000);
}

// ========================================
// FUNÇÕES DE BUSCA DE PRODUTOS
// ========================================

function buscarProdutos() {
    const termo = document.getElementById('busca-produtos').value.toLowerCase().trim();

    if (!termo) {
        mostrarToast('Digite algo para buscar', 'warning');
        return;
    }

    // Buscar produtos que contenham o termo
    let produtosEncontrados = [];

    for (let familia in produtos) {
        produtos[familia].forEach(produto => {
            if (produto.nome.toLowerCase().includes(termo) ||
                produto.descricao.toLowerCase().includes(termo)) {
                produtosEncontrados.push({ ...produto, familia });
            }
        });
    }

    if (produtosEncontrados.length === 0) {
        mostrarToast('Nenhum produto encontrado', 'warning');
        return;
    }

    // Mostrar resultados
    mostrarResultadosBusca(produtosEncontrados, termo);
}

function mostrarResultadosBusca(produtos, termo) {
    // Atualizar o título
    document.getElementById('titulo-familia').textContent = `Resultados para "${termo}"`;

    // Pegar o container de produtos
    const container = document.querySelector('.produtos-lista');
    container.innerHTML = '';

    // Para cada produto encontrado, criar um card
    produtos.forEach(produto => {
        const produtoDiv = document.createElement('div');
        produtoDiv.className = 'produto-card fade-in-element';

        produtoDiv.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}" class="produto-imagem" loading="lazy">
            <div class="produto-info">
                <h3 class="produto-nome">${produto.nome}</h3>
                <p class="produto-descricao">${produto.descricao}</p>
                <p class="produto-preco">R$ ${produto.preco.toFixed(2)}</p>
                <div class="produto-controles">
                    <div class="quantidade-controle">
                        <button class="botao-quantidade" onclick="diminuirQuantidade(${produto.id})">-</button>
                        <span class="quantidade-valor" id="qtd-${produto.id}">1</span>
                        <button class="botao-quantidade" onclick="aumentarQuantidade(${produto.id})">+</button>
                    </div>
                    <button class="botao-adicionar" onclick="adicionarAoCarrinho(${produto.id})">
                        Adicionar
                    </button>
                </div>
            </div>
        `;

        container.appendChild(produtoDiv);
    });

    // Esconder famílias e mostrar produtos
    document.getElementById('lista-familias').classList.add('escondido');
    document.getElementById('lista-produtos').classList.remove('escondido');

    // Mostrar notificação
    mostrarToast(`${produtos.length} produto(s) encontrado(s)`, 'success');
}

function inicializarBuscaEmTempoReal() {
    const inputBusca = document.getElementById('busca-produtos');

    // Buscar ao pressionar Enter
    inputBusca.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            buscarProdutos();
        }
    });
}

// ========================================
// FUNÇÕES DE SCROLL TO TOP
// ========================================

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function inicializarScrollToTop() {
    const botao = document.getElementById('scroll-top');

    // Mostrar/esconder botão baseado no scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            botao.classList.remove('escondido');
        } else {
            botao.classList.add('escondido');
        }
    });
}
