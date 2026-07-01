<p align="center">
  <img src="design/transparente-logomarca-vertical-fonte-branca.png" alt="Logomarca do Projeto" width="200"/>
</p>

# BeatWear

<p align="center">
  <img alt="Status do Projeto" src="https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow">
  <img alt="Linguagem Principal" src="https://img.shields.io/github/languages/top/seu-usuario/BeatWear">
  <img alt="Licença" src="https://img.shields.io/badge/License-MIT-blue">
</p>

> Seu estilo, em perfeita harmonia com sua trilha sonora. Onde a música encontra a moda.

**🔗 Acesse o site publicado:** `https://seu-usuario.github.io/BeatWear/`

---

<p align="center">
  <img src="Docs/beatwear-principal.png" alt="Prévia do design do site" width="800"/>
  <br>
  <em>Uma prévia da interface da BeatWear.</em>
</p>

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [✨ Funcionalidades](#-funcionalidades)
- [🛠️ Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [🎨 Design e Prototipagem](#-design-e-prototipagem)
- [🚀 Como Executar o Projeto](#-como-executar-o-projeto)
- [👨‍💻 Equipe e Autores](#-equipe-e-autores)
- [🔮 Visão de Futuro](#-visão-de-futuro)

---

## 💡 Sobre o Projeto

**BeatWear** é uma aplicação web que conecta o universo da música com o mundo da moda. A plataforma permite que os usuários descubram e comprem peças de roupa inspiradas em seus artistas, álbuns e músicas favoritas.

Acreditamos que a música é uma forma de expressão poderosa, assim como a moda. Nosso objetivo é criar uma ponte entre essas duas artes, oferecendo um espaço onde os usuários podem encontrar inspiração e adquirir peças com designs originais que traduzem a identidade de uma trilha sonora em um estilo de vestir.

Este projeto nasceu como um trabalho acadêmico para a disciplina de "Desenvolvimento para Internet", mas desde sua concepção, foi planejado com a ambição de se tornar uma plataforma de e-commerce real e funcional.

---

## ✨ Funcionalidades

### Implementadas:
- **🛍️ Vitrine de Produtos:** Navegação por um catálogo de roupas com grade responsiva.
- **🛒 Carrinho de Compras:** Funcionalidade completa para adicionar, remover e alterar a quantidade de itens. Os dados persistem entre as páginas usando `localStorage`.
- **❤️ Lista de Desejos:** Adicione ou remova itens de uma lista de desejos pessoal, que também é salva no `localStorage`.
- **👤 Página de Perfil:** Edição de dados do usuário, histórico de pedidos, formas de pagamento e endereços.
- **🔍 Barra de Pesquisa:** Filtra os produtos da vitrine em tempo real por nome.
- **💱 Conversor de Moeda:** Alterne os preços entre Real, Dólar e Euro.
- **🎧 Playlists Interativas:** Cole um link do Spotify ou Deezer e ouça enquanto navega pela loja.
- **🧍 Provador Virtual:** Monte um manequim (gênero, altura, peso e tom de pele) e experimente as peças adicionadas ao carrinho.

### Planejadas:
- **🎨 Galeria de Designs Originais:** Uma seção dedicada para explorar coleções com designs exclusivos.
- **✅ Finalização de Compra Real:** Integração com um gateway de pagamento para permitir compras de verdade.
- **🔐 Autenticação Real:** Login e cadastro com backend, hoje a tela de login é apenas uma simulação visual.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando as seguintes tecnologias:

| Categoria                     | Tecnologia                        |
|-------------------------------|-----------------------------------|
| **Frontend**                  | `HTML5` `CSS3` `JavaScript (Puro)`|
| **Backend**                   | Ainda não implementado (ver [Visão de Futuro](#-visão-de-futuro)) |
| **Design & Prototipagem**     | `Figma`                           |
| **Controle de Versão**        | `Git` & `GitHub`                  |

---

## 🎨 Design e Prototipagem

A concepção da marca **BeatWear** e a prototipagem inicial da plataforma foram um esforço colaborativo entre **Igor Filipi** e **Heloisa**.

A criação da logomarca, artes, e o design final da interface (UI/UX) foram desenvolvidos por **Igor Filipi** utilizando o **Figma**. O design foi pensado para ser moderno, intuitivo e para proporcionar uma experiência de usuário imersiva e agradável.

## 🚀 Como Executar o Projeto

Este é um projeto puramente front-end, então não há necessidade de um build complexo.

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/BeatWear.git
    ```

2.  **Navegue até a pasta do projeto:**
    ```bash
    cd BeatWear
    ```

3.  **Abra o arquivo `index.html`** no seu navegador de preferência.

    > **Dica:** Para uma melhor experiência de desenvolvimento, use a extensão **Live Server** no Visual Studio Code, que atualiza a página automaticamente a cada alteração.

    Ou veja a versão publicada direto no GitHub Pages: `https://seu-usuario.github.io/BeatWear/`

---

## 👨‍💻 Equipe

Este projeto é o resultado do trabalho colaborativo de:

| [<img src="https://avatars.githubusercontent.com/u/144985226?v=4" width=115><br><sub>Igor Filipi</sub>](https://github.com/oigorfilipi) | [<img src="https://avatars.githubusercontent.com/u/183135982?v=4" width=115><br><sub>Heloisa Lino</sub>](https://github.com/heloisasl) | [<img src="https://avatars.githubusercontent.com/u/229226323?v=4" width=115><br><sub>Isaac Silva</sub>](https://github.com/VoidIsaac88) |
| :---: |:---:| :---:|
| Design (UI/UX), Versão Final e Front-end | Idealização e Versão Inicial | Desenvolvimento de Abas/Funcionalidades |

---

## 🔮 Visão de Futuro

O plano é continuar o desenvolvimento da BeatWear para transformá-la em uma aplicação full-stack completa. Os próximos passos incluem:
- [ ] Implementar o backend para gerenciar usuários, produtos e pedidos.
- [ ] Criar um sistema de autenticação com login e senha.
- [ ] Integrar um gateway de pagamento (como Stripe ou Mercado Pago).
- [ ] Desenvolver um painel administrativo para gerenciamento de estoque e conteúdo.
