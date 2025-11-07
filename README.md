# 🍫 E-commerce Chocolateria Artesanal

![Status](https://img.shields.io/badge/status-ativo-success.svg)
![Versão](https://img.shields.io/badge/versão-1.0.0-blue.svg)
![Licença](https://img.shields.io/badge/licença-MIT-green.svg)

> Sistema completo de e-commerce para chocolaterias artesanais com integração WhatsApp

Um sistema de vendas online moderno, responsivo e fácil de usar, desenvolvido especialmente para pequenos negócios de chocolateria que desejam vender pela internet sem complicação.

---

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Demonstração](#demonstração)
- [Características](#características)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Começando](#começando)
- [Como Usar](#como-usar)
- [Personalização](#personalização)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Deploy](#deploy)
- [Contribuindo](#contribuindo)
- [Licença](#licença)
- [Contato](#contato)

---

## 🎯 Sobre o Projeto

Este e-commerce foi desenvolvido pensando em **empreendedores sem conhecimento técnico** que desejam iniciar suas vendas online de forma simples e profissional.

### Problema que resolve:

- ❌ Plataformas complexas e caras
- ❌ Dependência de terceiros para alterações
- ❌ Taxas mensais elevadas
- ❌ Dificuldade de personalização

### Solução oferecida:

- ✅ Sistema gratuito e open-source
- ✅ Fácil personalização (sem programação)
- ✅ Integração direta com WhatsApp
- ✅ Visual moderno e profissional
- ✅ Totalmente responsivo (mobile-first)

---

## 🖼️ Demonstração

### Interface Principal

```
┌─────────────────────────────────────┐
│   🍫 Chocolateria Artesanal         │
│   Chocolate de qualidade, com amor  │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ Nossos Produtos                     │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ Trufas                      ›   │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ Bombons                     ›   │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ Barras de Chocolate         ›   │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

### Fluxo de Compra

1. **Cliente escolhe família de produtos** → Trufas, Bombons, Barras...
2. **Seleciona produtos e quantidades** → Interface intuitiva com + e -
3. **Revisa o carrinho** → Resumo completo do pedido
4. **Escolhe entrega** → Retirar na loja ou delivery
5. **Preenche dados** → Nome, telefone, endereço (se delivery)
6. **Confirma pedido** → Abre WhatsApp automaticamente com pedido formatado

---

## ⚡ Características

### 🎨 Design

- **Paleta de cores elegante**: Azul Peacoat (#1B3A52) + Dourado (#D4AF37)
- **Estilo minimalista**: Interface limpa e moderna
- **Totalmente responsivo**: Funciona perfeitamente em celulares, tablets e desktops
- **Animações suaves**: Transições elegantes entre estados

### 🛒 Funcionalidades de E-commerce

- ✅ Catálogo de produtos organizado por categorias
- ✅ Imagens de produtos
- ✅ Descrições detalhadas
- ✅ Controle de quantidade (+ / -)
- ✅ Carrinho de compras dinâmico
- ✅ Resumo do pedido em tempo real
- ✅ Cálculo automático de totais
- ✅ Validação de formulários

### 📱 Integração WhatsApp

- ✅ Envio automático de pedidos
- ✅ Mensagem formatada e profissional
- ✅ Informações completas do cliente
- ✅ Detalhamento de produtos e quantidades
- ✅ Valor total calculado
- ✅ Dados de entrega incluídos

### 🚚 Sistema de Entrega

- ✅ Opção de retirada na loja
- ✅ Opção de entrega por motoboy
- ✅ Formulário de endereço completo
- ✅ Campo para observações
- ✅ Ponto de referência para facilitar localização

---

## 🛠️ Tecnologias Utilizadas

### Frontend

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna com:
  - Flexbox
  - Grid Layout
  - CSS Variables
  - Media Queries
  - Transições e Animações
- **JavaScript (Vanilla)** - Funcionalidades interativas:
  - Manipulação do DOM
  - Event Listeners
  - LocalStorage (futuro)
  - Validação de formulários

### APIs Externas

- **WhatsApp API** - Integração para envio de pedidos

### Sem Dependências

- ✅ Não requer Node.js
- ✅ Não requer frameworks pesados
- ✅ Não requer banco de dados
- ✅ Funciona com arquivos estáticos
- ✅ Hospedagem gratuita possível

---

## 🚀 Começando

### Pré-requisitos

Você só precisa de:

- Um editor de texto (Bloco de Notas, VS Code, Sublime Text, etc.)
- Um navegador web (Chrome, Firefox, Edge, etc.)
- Fotos dos seus produtos

**Não é necessário:**
- ❌ Conhecimento de programação
- ❌ Instalar Node.js ou outras ferramentas
- ❌ Configurar banco de dados
- ❌ Servidor especial

### Instalação

1. **Clone o repositório**

```bash
git clone https://github.com/seu-usuario/ecommerce-chocolateria.git
```

2. **Entre na pasta do projeto**

```bash
cd ecommerce-chocolateria
```

3. **Abra o arquivo index.html no navegador**

```bash
# No Windows
start index.html

# No Mac
open index.html

# No Linux
xdg-open index.html
```

Ou simplesmente **clique duas vezes** no arquivo `index.html`

---

## 📖 Como Usar

### 1. Configuração Inicial

#### A. Configure o número do WhatsApp

Abra o arquivo `script.js` e localize a linha 467:

```javascript
const numeroWhatsApp = '5551991732538';
```

Altere para o seu número no formato internacional:

```javascript
// Formato: Código do país (55) + DDD + Número
const numeroWhatsApp = '5511999887766'; // Exemplo: São Paulo
```

#### B. Adicione suas fotos

1. Coloque as fotos dos produtos na **mesma pasta** dos arquivos HTML/CSS/JS
2. Renomeie com nomes simples: `trufa-belga.jpg`, `bombom-avela.jpg`
3. Formatos aceitos: JPG, PNG, WebP
4. Tamanho recomendado: 800x600 pixels

### 2. Personalize os Produtos

Abra o arquivo `script.js` e localize o objeto `produtos` (linha 11):

```javascript
const produtos = {
    "Trufas": [
        {
            id: 1,  // Número único
            nome: "Trufa de Chocolate Belga",
            descricao: "Trufa cremosa com chocolate belga 70% cacau",
            preco: 3.50,  // Use ponto, não vírgula!
            imagem: "trufa-belga.jpg"  // Nome do arquivo da foto
        },
        // Adicione mais produtos aqui
    ],
    // Adicione mais categorias aqui
};
```

#### Adicionar um novo produto:

```javascript
{
    id: 10,  // Escolha um ID único
    nome: "Seu Produto",
    descricao: "Descrição deliciosa",
    preco: 5.00,
    imagem: "foto.jpg"
},
```

#### Adicionar uma nova categoria:

```javascript
"Cookies": [
    {
        id: 11,
        nome: "Cookie Chocolate",
        descricao: "Cookie artesanal crocante",
        preco: 4.50,
        imagem: "cookie.jpg"
    }
],
```

### 3. Teste Local

1. Abra o `index.html` no navegador
2. Navegue pelas categorias
3. Adicione produtos ao carrinho
4. Faça um pedido teste
5. Verifique se o WhatsApp abre corretamente

---

## 🎨 Personalização

### Cores do Tema

Para alterar as cores, edite o arquivo `estilos.css` (linhas 5-12):

```css
:root {
    --azul-peacoat: #1B3A52;      /* Cor principal */
    --azul-escuro: #0F2537;       /* Cor secundária */
    --dourado: #D4AF37;           /* Cor de destaque */
    --dourado-claro: #F4E4B0;     /* Cor de fundo destaque */
    --branco: #FFFFFF;            /* Fundo */
    --cinza-claro: #F5F5F5;       /* Fundo alternativo */
    --texto-escuro: #2C2C2C;      /* Texto */
}
```

**Dica:** Use sites como [HTML Color Codes](https://htmlcolorcodes.com/pt/) para escolher cores.

### Nome da Loja

Edite o arquivo `index.html` (linha 11):

```html
<h1>🍫 Chocolateria Artesanal</h1>
<p class="slogan">Chocolate de qualidade, feito com amor</p>
```

### Ícone da Loja (Favicon)

Adicione antes do `</head>` no `index.html`:

```html
<link rel="icon" type="image/png" href="favicon.png">
```

---

## 📁 Estrutura do Projeto

```
ecommerce-chocolateria/
│
├── index.html              # Página principal
├── estilos.css            # Estilos visuais
├── script.js              # Lógica e funcionalidades
│
├── README.md              # Este arquivo
├── GUIA-DE-USO.txt        # Manual completo
├── PLANO-DE-ACAO.txt      # Passo a passo de implementação
├── EXEMPLO-PRODUTOS.txt   # Exemplos de produtos
├── DICAS-MARKETING.txt    # Estratégias de crescimento
│
└── [suas-fotos-aqui]/     # Imagens dos produtos
    ├── trufa-belga.jpg
    ├── bombom-avela.jpg
    └── ...
```

### Descrição dos Arquivos

| Arquivo | Descrição | Pode Editar? |
|---------|-----------|--------------|
| `index.html` | Estrutura da página | ⚠️ Apenas nome da loja |
| `estilos.css` | Visual e cores | ✅ Sim (cores) |
| `script.js` | Produtos e WhatsApp | ✅ Sim (produtos e número) |

---

## 🌐 Deploy

### Opção 1: GitHub Pages (Gratuito)

1. Crie um repositório no GitHub
2. Faça upload dos arquivos
3. Vá em **Settings** → **Pages**
4. Selecione a branch `main`
5. Clique em **Save**
6. Seu site estará em: `https://seu-usuario.github.io/nome-do-repo`

**Tutorial detalhado:** [GitHub Pages Docs](https://pages.github.com/)

### Opção 2: Netlify (Gratuito e Fácil)

1. Acesse [Netlify](https://www.netlify.com)
2. Arraste a pasta do projeto para o site
3. Pronto! Você recebe um link automático
4. Pode personalizar o domínio depois

**Vantagens:**
- ✅ Deploy em 1 minuto
- ✅ HTTPS automático
- ✅ Atualizações fáceis

### Opção 3: Vercel (Gratuito)

Similar ao Netlify, com integração automática ao GitHub.

1. Acesse [Vercel](https://vercel.com)
2. Conecte seu repositório GitHub
3. Deploy automático a cada commit

### Opção 4: Hospedagem Tradicional

Você pode hospedar em qualquer servidor web que suporte HTML/CSS/JS:

- HostGator
- Locaweb
- UOL Host
- GoDaddy

**Custo:** A partir de R$ 15/mês

---

## 🤝 Contribuindo

Contribuições são muito bem-vindas! Este projeto é open-source e foi feito para ajudar pequenos empreendedores.

### Como Contribuir

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

### Ideias de Contribuição

- 📱 Melhorias na interface mobile
- 🎨 Novos temas de cores
- 🌐 Tradução para outros idiomas
- 💳 Integração com pagamento online
- 📊 Sistema de relatórios
- 🔐 Área administrativa
- 💾 Sistema de backup de pedidos

### Reportar Bugs

Encontrou um problema? [Abra uma issue](https://github.com/seu-usuario/ecommerce-chocolateria/issues) descrevendo:

- O que aconteceu
- O que você esperava
- Passos para reproduzir
- Screenshots (se possível)

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

**O que isso significa?**

✅ Você pode usar comercialmente  
✅ Você pode modificar  
✅ Você pode distribuir  
✅ Você pode usar em projetos privados  

A única exigência é manter o aviso de copyright.

---

## 👨‍💻 Autor

**Desenvolvido com 💙 para empreendedores**

Este projeto foi criado para ajudar pequenos negócios a crescerem online sem complicação.

---

## 🙏 Agradecimentos

- Ícones: [Emoji Native](https://emojipedia.org/)
- Inspiração: Pequenos empreendedores que lutam todos os dias
- Comunidade: Todos que contribuírem com este projeto

---

## 📞 Suporte

### Documentação Completa

- 📖 [Guia de Uso](GUIA-DE-USO.txt)
- 📋 [Plano de Ação](PLANO-DE-ACAO.txt)
- 🛍️ [Exemplos de Produtos](EXEMPLO-PRODUTOS.txt)
- 📈 [Dicas de Marketing](DICAS-MARKETING.txt)

### Perguntas Frequentes

**P: Preciso saber programar?**  
R: Não! O sistema foi feito para quem não tem conhecimento técnico.

**P: Quanto custa?**  
R: É 100% gratuito! Você só paga hospedagem (se escolher uma paga).

**P: Funciona no celular?**  
R: Sim! O sistema é totalmente responsivo.

**P: Posso personalizar as cores?**  
R: Sim! Basta editar o arquivo CSS.

**P: Como adiciono métodos de pagamento?**  
R: No momento, os pedidos vão para WhatsApp. Você pode combinar pagamento por lá.

**P: Tem limite de produtos?**  
R: Não! Adicione quantos produtos quiser.

**P: Preciso pagar mensalidade?**  
R: Não! É totalmente gratuito para sempre.

---

## 🎯 Roadmap

### Versão 1.0 (Atual)
- ✅ Catálogo de produtos
- ✅ Carrinho de compras
- ✅ Integração WhatsApp
- ✅ Sistema de entrega
- ✅ Design responsivo

### Versão 1.1 (Próxima)
- 🔲 Integração com pagamento (Mercado Pago)
- 🔲 Cupons de desconto
- 🔲 Programa de fidelidade
- 🔲 Múltiplas fotos por produto

### Versão 2.0 (Futuro)
- 🔲 Área administrativa
- 🔲 Relatórios de vendas
- 🔲 Sistema de login
- 🔲 Histórico de pedidos
- 🔲 Notificações push

---

## 💡 Casos de Uso

Este sistema pode ser usado para:

- 🍫 Chocolaterias
- 🍰 Confeitarias
- 🥖 Padarias artesanais
- 🌮 Delivery de comida
- 🎨 Produtos artesanais
- 🌺 Floricultura
- 🎁 Loja de presentes
- E muito mais!

---

## 🌟 Mostre seu Projeto!

Usou este sistema na sua loja? Adoraríamos saber!

- Marque nas redes sociais com `#EcommerceChocolateria`
- Abra uma issue mostrando seu projeto
- Contribua com melhorias

---

## 📊 Estatísticas do Projeto

![GitHub stars](https://img.shields.io/github/stars/seu-usuario/ecommerce-chocolateria?style=social)
![GitHub forks](https://img.shields.io/github/forks/seu-usuario/ecommerce-chocolateria?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/seu-usuario/ecommerce-chocolateria?style=social)

---

<div align="center">

### Feito com 💙 e ☕

**Se este projeto te ajudou, considere dar uma ⭐**

[⬆ Voltar ao topo](#-e-commerce-chocolateria-artesanal)

</div>

---

## 📜 Changelog

### [1.0.0] - 2025-01-07

#### Adicionado
- Sistema completo de catálogo de produtos
- Carrinho de compras dinâmico
- Integração com WhatsApp
- Sistema de entrega (retirada/delivery)
- Design responsivo
- Documentação completa

#### Características
- Interface minimalista
- Paleta Azul Peacoat + Dourado
- Sem dependências externas
- Totalmente funcional

---

**Desenvolvido por empreendedores, para empreendedores** 🚀
