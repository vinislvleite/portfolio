<div align="center">

# Vinícius Leite — Portfólio

**Desenvolvedor Full-Stack • Front-End & Qualidade de Software**  
Estudante do 4º semestre de Desenvolvimento de Software Multiplataforma — FATEC São José dos Campos

<br />

[![Portfólio Online](https://img.shields.io/badge/Portf%C3%B3lio_Online-portfoliovinislvleite.vercel.app-7c3aed?style=for-the-badge&logo=vercel&logoColor=white)](https://portfoliovinislvleite.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Vin%C3%ADcius_Leite-9333ea?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/vin%C3%ADcius-leite-4792b02ba/)
[![GitHub](https://img.shields.io/badge/GitHub-vinislvleite-18181b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vinislvleite)
[![E-mail](https://img.shields.io/badge/Contato-contato.vinips25%40outlook.com-18181b?style=for-the-badge&logo=microsoftoutlook&logoColor=c084fc)](mailto:contato.vinips25@outlook.com)

</div>

---

## Visão Geral

Aplicação web desenvolvida para apresentar minha trajetória acadêmica e profissional, meu ecossistema técnico e os sistemas construídos em ciclos ágeis (**Scrum**) para empresas e instituições parceiras da **FATEC São José dos Campos**.

O projeto adota uma identidade visual **Dark Violet / Liquid Glass**, inspirada em interfaces modernas de engenharia de software, priorizando leitura escaneável, navegação rápida por teclado e detalhamento arquitetural de cada entrega.

---

## Destaques da Interface

| Recurso | Descrição |
| :--- | :--- |
| **Bento Grid Assimétrico** | Página inicial estruturada em células modulares com projeto em destaque, métricas de impacto, terminal interativo (`perfil.json` / `foco-2026.sh`) e arsenal técnico. |
| **Command Palette (`Ctrl + K`)** | Menu rápido acessível de qualquer rota para buscar projetos, alternar páginas, abrir certificações ou copiar dados de contato instantaneamente. |
| **Typewriter sem Layout Shift** | Animação de escrita contínua no cabeçalho principal utilizando sobreposição em CSS Grid para preservar o alinhamento em qualquer resolução. |
| **Galeria com Lightbox** | Carrossel em moldura de navegador com legendas descritivas, filtros dinâmicos por categoria e visualização ampliada em tela cheia (`ESC` / setas do teclado). |
| **Design Responsivo** | Adaptação fluida para desktops, tablets e dispositivos móveis com barra de navegação flutuante em vidro translúcido. |

---

## Projetos Apresentados

| Ciclo | Projeto | Parceiro | Tecnologias Principais | Repositório |
| :---: | :--- | :--- | :--- | :---: |
| **4º DSM** <br/> `2026` | **AgroClima 360** <br/> Monitoramento Meteorológico IoT | Tecsus | Next.js 16, React 19, TypeScript, Tailwind CSS, Fastify, PostgreSQL, Python, Redis, MQTT, ESP32, Vitest, GitHub Actions | [Acessar](https://github.com/Vulture-API/API-DSM-4SEMESTRE-2026) |
| **3º DSM** <br/> `2026` | **Sistema de Apontamento de Horas** <br/> Gestão Multi-Perfil & Financeiro | GSW Soluções Integradas | Next.js, TypeScript, React, Java, Spring Boot, Spring Cloud, MySQL, Docker, JWT | [Acessar](https://github.com/Kernel-Panic-FatecSjc/KernelPanic-3DSM-API) |
| **2º DSM** <br/> `2025` | **Sistema CRM Corporativo** <br/> Funil Comercial & Operações | Newe Log | React, Node.js, MySQL, APIs REST, CSS Modules | [Acessar](https://github.com/Kernel-Panic-FatecSjc/KernelPanic-2DSM-API) |
| **1º DSM** <br/> `2025` | **Portal de Análise de Dados** <br/> Balança Comercial Paulista | Comex Stat / SP | Python, Flask, Pandas, MySQL, Docker, AWS EC2, JavaScript | [Acessar](https://github.com/Kernel-Panic-FatecSjc/KernelPanic-1DSM-API) |

---

## Tecnologias do Portfólio

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js_16-090510?style=for-the-badge&logo=nextdotjs&logoColor=ffffff)
![React](https://img.shields.io/badge/React_19-090510?style=for-the-badge&logo=react&logoColor=c084fc)
![JavaScript](https://img.shields.io/badge/JavaScript-090510?style=for-the-badge&logo=javascript&logoColor=facc15)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-090510?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-090510?style=for-the-badge&logo=css3&logoColor=a855f7)
![Vercel](https://img.shields.io/badge/Deploy_Vercel-090510?style=for-the-badge&logo=vercel&logoColor=ffffff)

</div>

---

## Estrutura do Projeto

```text
portfoliosakaue/
├── frontend/
│   ├── public/                     # Screenshots reais dos sistemas, assets e certificados (PDF)
│   └── src/
│       ├── app/
│       │   ├── globals.css         # Tokens de cor (Dark Violet), grid arquitetural e estilos base
│       │   ├── layout.jsx          # Configuração das fontes Geist Sans / Geist Mono e layout global
│       │   ├── page.jsx            # Home: Hero com Typewriter, Bento Grid, projetos e contato
│       │   ├── introducao/         # Sobre mim: Formação acadêmica, certificações, skills e eventos
│       │   └── projetos/           # Vitrine detalhada: Filtros, carrossel interativo e Lightbox
│       ├── components/
│       │   └── AppChrome.jsx       # Navbar flutuante, Command Palette (Ctrl + K), toast e rodapé
│       └── data/
│           └── portfolioData.js    # Fonte centralizada de dados do perfil, métricas e projetos
└── README.md
```

---

## Como Executar Localmente

### Pré-requisitos

- **Node.js** `18.18+` (recomendado `20+`)
- **npm**

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/vinislvleite/portfoliosakaue.git

# 2. Acesse o diretório da aplicação web
cd portfoliosakaue/frontend

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

### Scripts Disponíveis

| Comando | Finalidade |
| :--- | :--- |
| `npm run dev` | Inicia o servidor local em modo de desenvolvimento com Hot Reload |
| `npm run build` | Gera o build otimizado de produção (Next.js / Turbopack) |
| `npm run start` | Executa a versão compilada de produção |
| `npm run lint` | Analisa a padronização do código com ESLint |

---

## Contato

- **E-mail:** [contato.vinips25@outlook.com](mailto:contato.vinips25@outlook.com)
- **LinkedIn:** [linkedin.com/in/vinícius-leite-4792b02ba](https://www.linkedin.com/in/vin%C3%ADcius-leite-4792b02ba/)
- **GitHub:** [github.com/vinislvleite](https://github.com/vinislvleite)

---

<div align="center">
  <sub>Desenvolvido por <strong>Vinícius Leite</strong> • São José dos Campos, SP</sub>
</div>
