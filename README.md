<p align="center">
  <img src="design/transparente-logomarca-vertical-fonte-branca.png" alt="Logomarca BeatWear" width="200"/>
</p>

<h1 align="center">BeatWear</h1>

<p align="center">
  <img alt="Status" src="https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow">
  <img alt="Linguagem Principal" src="https://img.shields.io/github/languages/top/heloisasl/BeatWear">
  <img alt="Último commit" src="https://img.shields.io/github/last-commit/heloisasl/BeatWear">
  <img alt="Licença" src="https://img.shields.io/badge/License-MIT-blue">
</p>

<p align="center">
  <strong>Seu estilo, em perfeita harmonia com sua trilha sonora.</strong><br>
  Onde a música encontra a moda.
</p>

<p align="center">
  <a href="https://heloisasl.github.io/BeatWear/">🔗 Ver site ao vivo</a>
</p>

---

<p align="center">
  <img src="Docs/beatwear-principal.png" alt="Prévia da interface BeatWear" width="800"/>
  <br>
  <em>Interface da BeatWear</em>
</p>

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Estrutura de Arquivos](#-estrutura-de-arquivos)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Design e Prototipagem](#-design-e-prototipagem)
- [Como Executar](#-como-executar)
- [Equipe](#-equipe)
- [Visão de Futuro](#-visão-de-futuro)

---

## 💡 Sobre o Projeto

**BeatWear** é uma aplicação web de e-commerce que conecta o universo da música ao mundo da moda. A plataforma permite que usuários descubram e comprem peças de roupa inspiradas em seus artistas, álbuns e músicas favoritas.

Acreditamos que música e moda são formas de expressão poderosas. Nosso objetivo é criar uma ponte entre essas duas artes, oferecendo um espaço onde os usuários podem encontrar inspiração e adquirir peças com designs originais que traduzem a identidade de uma trilha sonora em um estilo de vestir.

Este projeto nasceu como trabalho acadêmico para a disciplina de **Desenvolvimento para Internet**, mas foi concebido com a ambição de se tornar uma plataforma de e-commerce real e funcional.

---

## ✨ Funcionalidades

### ✅ Implementadas

| Funcionalidade | Descrição |
|---|---|
| 🛍️ **Vitrine de Produtos** | Catálogo de roupas com grade responsiva e filtros por categoria |
| 🛒 **Carrinho de Compras** | Adicionar, remover e ajustar quantidade de itens, com persistência via `localStorage` |
| ❤️ **Lista de Desejos** | Salvar e remover itens favoritos, persistidos via `localStorage` |
| 👤 **Página de Perfil** | Visualização e edição de dados, endereços, pedidos e formas de pagamento |
| 🔍 **Busca em Tempo Real** | Filtragem de produtos na vitrine conforme o usuário digita |
| 💱 **Conversor de Moeda** | Alterne os preços entre Real (R$), Dólar (US$) e Euro (€) |
| 🎧 **Playlist Interativa** | Cole um link do Spotify ou Deezer e ouça enquanto navega pela loja |
| 🧍 **Provador Virtual** | Monte um manequim por gênero, altura, peso e tom de pele, e experimente as peças do carrinho |
| 📱 **Design Responsivo** | Layout adaptado para celular, tablet e desktop |

### 🔮 Planejadas

- **🎨 Galeria de Designs Originais** — seção com coleções de designs exclusivos
- **✅ Finalização de Compra Real** — integração com gateway de pagamento (Stripe / Mercado Pago)
- **🔐 Autenticação com Backend** — login e cadastro reais (hoje é uma simulação visual)
- **📦 Painel Administrativo** — gerenciamento de estoque e conteúdo

---

## 📁 Estrutura de Arquivos

```
BeatWear/
│
├── index.html          # Página principal (vitrine de produtos + carrossel)
├── login.html          # Tela de login
├── perfil.html         # Página de perfil do usuário
├── carrinho.html       # Resumo do carrinho e cálculo de frete
├── desejo.html         # Lista de desejos pessoal
├── playlist.html       # Página de playlist em tela cheia
├── provador.html       # Provador virtual com manequim
│
├── styles.css          # Todos os estilos (com responsividade mobile)
├── script.js           # Lógica principal: carrinho, busca, moeda, wishlist
├── playlist.js         # Lógica do player de playlist (modal e página cheia)
├── provador.js         # Lógica do provador virtual (gênero, escala, tom de pele, cabide)
│
├── img/                # Imagens de produtos e modelos (otimizadas, nomes em slug)
├── design/             # Logomarcas e assets de identidade visual
├── Docs/               # Documentação visual e prints do projeto
│
├── .github/
│   └── workflows/
│       └── deploy.yml  # Deploy automático para GitHub Pages a cada push
│
├── .gitignore
├── LICENSE             # MIT
└── README.md
```

---

## 🛠️ Tecnologias Utilizadas

| Categoria | Tecnologia |
|---|---|
| **Frontend** | `HTML5` `CSS3` `JavaScript Vanilla` |
| **Armazenamento** | `localStorage` (carrinho, favoritos, playlist) |
| **Design & Prototipagem** | `Figma` |
| **Deploy** | `GitHub Pages` + `GitHub Actions` |
| **Controle de Versão** | `Git` & `GitHub` |
| **Backend** | Ainda não implementado — ver [Visão de Futuro](#-visão-de-futuro) |

---

## 🎨 Design e Prototipagem

A concepção da marca **BeatWear** e a prototipagem inicial foram um esforço colaborativo entre **Igor Filipi** e **Heloisa Lino**.

A criação da logomarca, identidade visual e o design final da interface (UI/UX) foram desenvolvidos por **Igor Filipi** utilizando o **Figma**, com foco em uma experiência moderna, intuitiva e imersiva.

---

## 🚀 Como Executar

Este é um projeto puramente front-end — sem dependências, sem build, sem servidor necessário.

**Opção 1 — Clonar e abrir localmente:**

```bash
git clone https://github.com/heloisasl/BeatWear.git
cd BeatWear
```

Depois abra o arquivo `index.html` no seu navegador.

> 💡 **Dica:** Use a extensão **Live Server** no VS Code para recarregar automaticamente a cada mudança.

**Opção 2 — Acessar o site publicado:**

```
https://heloisasl.github.io/BeatWear/
```

---

## 👨‍💻 Equipe

| [<img src="https://avatars.githubusercontent.com/u/144985226?v=4" width=115><br><sub>Igor Filipi</sub>](https://github.com/oigorfilipi) | [<img src="https://avatars.githubusercontent.com/u/183135982?v=4" width=115><br><sub>Heloisa Lino</sub>](https://github.com/heloisasl) | [<img src="https://avatars.githubusercontent.com/u/229226323?v=4" width=115><br><sub>Isaac Silva</sub>](https://github.com/VoidIsaac88) |
|:---:|:---:|:---:|
| Design (UI/UX), Versão Final e Front-end | Idealização e Versão Inicial | Desenvolvimento de Abas/Funcionalidades |

---

## 🔮 Visão de Futuro

O plano é evoluir a BeatWear para uma aplicação full-stack completa:

- [ ] Backend para gerenciar usuários, produtos e pedidos
- [ ] Sistema de autenticação real (JWT ou OAuth)
- [ ] Integração com gateway de pagamento (Stripe ou Mercado Pago)
- [ ] Painel administrativo para gestão de estoque e conteúdo
- [ ] Imagens recortadas em PNG transparente no Provador Virtual para resultado mais realista

---

<p align="center">
  Feito com ❤️ e 🎵 pela equipe BeatWear
</p>