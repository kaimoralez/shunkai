# SHUNKAI 旬海

> **O mar no seu melhor momento.** Landing page autoral para o restaurante japonês **Shunkai**, unindo *Shun* (旬 — o auge da estação) e *Kai* (海 — o mar) em uma experiência editorial de balcão intimista em Pinheiros, São Paulo.

---

## Sobre o Projeto

O **Shunkai** é um projeto front-end construído do zero a partir de um Design System e protótipo de alta fidelidade no Figma, utilizando exclusivamente **HTML5 semântico** e **CSS3 puro** (sem frameworks externos).

O foco do desenvolvimento foi manter fidelidade visual ao design, organização modular com metodologia **BEM**, reutilização de **Design Tokens** via CSS Custom Properties, boas práticas de acessibilidade e histórico limpo com **Conventional Commits**.

<p align="left">
  <a href="https://shunkai.vercel.app/" target="_blank">
    <img src="https://img.shields.io/badge/Ver_Site_Online-Vercel-E8474C?style=for-the-badge&logo=vercel&logoColor=white" alt="Deploy na Vercel" />
  </a>
  <a href="https://www.figma.com/design/fhnx0SR2ytpmMDlRKwbBjn/Shunkai?node-id=69-1112&t=QonVGGjGWgGTOhHb-0" target="_blank">
    <img src="https://img.shields.io/badge/Protótipo_&_Design_System-Figma-1E1E22?style=for-the-badge&logo=figma&logoColor=white" alt="Protótipo no Figma" />
  </a>
</p>

---

## Design no Figma

O processo completo de criação — incluindo *Brainstorm & Wireframe*, *Styleguide*, *Typography*, *Components* e *High Fidelity* — pode ser visualizado diretamente no Figma:

- **[Acessar protótipo no Figma — Shunkai (High Fidelity)](https://www.figma.com/design/fhnx0SR2ytpmMDlRKwbBjn/Shunkai?node-id=69-1112&t=QonVGGjGWgGTOhHb-0)**

---

## Seções da Página

1. **Header:** barra de navegação semântica com a assinatura `SHUNKAI 旬海`, links das seções e CTA de reserva.
2. **Hero:** composição de alto impacto com tipografia display, marca d'água `旬海`, CTAs principais, fotografia do prato em destaque e anotação manuscrita *"pescado hoje"*.
3. **Marquee:** faixa contínua em loop infinito (`PRODUTO DA ESTAÇÃO • 旬 • PEIXE FRESCO • 旬 • FEITO NA HORA`) com pausa no `:hover` e respeito a `prefers-reduced-motion`.
4. **Destaques (*Seleção do Chef*):** vitrine em grid com 3 pratos sazonais (*Sashimi da estação*, *Uramaki ebi crispy* e *Vieira na concha*), selo `旬`, anotação *"favorito da casa"* com seta ilustrada e efeito de hover nos cards.
5. **A Casa (*Tradição no ritmo das marés*):** seção editorial em duas colunas apresentando o balcão de madeira clara, a filosofia da casa, métricas da experiência (*14 lugares*, *Todo dia*, *100% sazonal*) e CTA de reserva.
6. **Footer:** bloco institucional, navegação por âncoras, horários de funcionamento, endereço e contatos com ícones sociais, encerrando com o wordmark `SHUNKAI 旬海`.

---

## Sistema de Design

### Paleta de Cores

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--bg-brand-color` / `--action-primary-color` | `#E8474C` | Destaque da marca, hero e selos |
| `--action-primary-hover-color` / `--text-error-color` | `#C23035` | Hover primário e preços em destaque |
| `--bg-dark-color` / `--text-primary-color` | `#1E1E22` | Texto principal, marquee, botões secundários e footer |
| `--text-secondary-color` | `#3A3A40` | Textos de apoio e legendas |
| `--bg-canvas-color` / `--text-inverse-color` | `#F6EDE4` | Fundo principal claro, cards e texto sobre fundos escuros |
| `--bg-surface-color` / `--border-subtle-color` | `#E9DCCF` | Superfícies suaves e hover sobre cor da marca |

### Tipografia

- **Display:** `Dela Gothic One` — títulos principais, wordmark, preços e selos.
- **Corpo e UI:** `Hanken Grotesk` — textos editoriais, navegação, overlines e botões.
- **Notas manuscritas:** `Caveat` — anotações visuais (*"pescado hoje"*, *"favorito da casa"*).

---

## Tecnologias e Boas Práticas

- **HTML5 Semântico** com meta tags de SEO e Open Graph (`og:title`, `og:description`, `og:locale`).
- **CSS3 Moderno** com Custom Properties (`:root`), Flexbox, CSS Grid, `aspect-ratio`, `clamp()` e animações `@keyframes`.
- **Metodologia BEM** para nomenclatura previsível e escalável de classes.
- **Acessibilidade:** atributos `aria-label`, `aria-labelledby`, `aria-hidden`, estados `:focus-visible` e suporte a `prefers-reduced-motion`.
- **Git & Versionamento:** commits semânticos (*Conventional Commits*) por etapa e seção.
- **JavaScript (ES6+):** estado de scroll do Header + Menu Drawer Mobile acessível com suporte a teclado Esc
- **Design Responsivo**: Desktop & Mobile

---

## Estrutura do Projeto

```text
Shunkai/
├── assets/
│   ├── favicon/
│   │   └── favicon.svg
│   └── img/
│       ├── arrow.svg
│       ├── balcao-shunkai.png
│       ├── favorite-arrow.svg
│       ├── favorite-arrow-mobile.svg
│       ├── food.png
│       ├── hashi.png
│       ├── instagram.svg
│       ├── instagram-black.svg
│       ├── sashimi-estacao.png
│       ├── uramaki-ebi-crispy.png
│       ├── vieira-concha.png
│       ├── whatsapp.svg
│       └── whatsapp-black.svg
├── scripts/
│   └── main.js
├── styles/
│   ├── global.css
│   └── styles.css
├── index.html
└── README.md
```

---

## Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/kaimoralez/shunkai.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd shunkai
   ```
3. Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão **Live Server** no VS Code.

---

## Autor

Design e desenvolvimento por **kaimoralez**.
