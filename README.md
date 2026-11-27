<div align="center">

<a href="https://portfoliovinislvleite.vercel.app/">
  <img src="./.github/assets/banner.svg" alt="Vinícius Leite — Portfólio de Engenharia de Software" width="100%" />
</a>

<br />
<br />

[![Acessar Portfólio](https://img.shields.io/badge/Acessar_Portf%C3%B3lio-portfoliovinislvleite.vercel.app-9333ea?style=for-the-badge&logo=vercel&logoColor=white)](https://portfoliovinislvleite.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Vin%C3%ADcius_Leite-7c3aed?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/vin%C3%ADcius-leite-4792b02ba/)
[![GitHub](https://img.shields.io/badge/GitHub-@vinislvleite-18181b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vinislvleite)
[![E-mail](https://img.shields.io/badge/E--mail-contato.vinips25%40outlook.com-18181b?style=for-the-badge&logo=microsoftoutlook&logoColor=c084fc)](mailto:contato.vinips25@outlook.com)

<br />

[**Preview**](#preview-da-aplicação) &nbsp;•&nbsp; [**Diferenciais**](#arquitetura-de-experiência--ui) &nbsp;•&nbsp; [**Projetos Reais**](#projetos-documentados) &nbsp;•&nbsp; [**Stack Técnica**](#ecossistema-técnico) &nbsp;•&nbsp; [**Estrutura**](#arquitetura-do-repositório) &nbsp;•&nbsp; [**Como Rodar**](#como-executar-localmente)

</div>

---

## Sobre o Projeto

Este repositório reúne o código-fonte do meu **portfólio profissional e acadêmico**, construído para apresentar minha trajetória na **FATEC São José dos Campos** (*Desenvolvimento de Software Multiplataforma — 4º Semestre*) e documentar os sistemas entregues em ciclos ágeis (**Scrum**) para empresas e instituições parceiras.

Mais do que uma página estática de links, a aplicação foi desenhada como um produto interativo com estética **Dark Violet & Liquid Glass**, combinando **Bento Grid assimétrico**, navegação global via **Command Palette (`Ctrl + K`)**, animações sem deslocamento de layout (*zero layout shift*) e vitrines detalhadas de arquitetura, desafios técnicos, atuação direta e resultados.

---

## Preview da Aplicação

<div align="center">
  <a href="https://portfoliovinislvleite.vercel.app/">
    <img src="./.github/assets/preview-home.png" alt="Preview da página inicial do portfólio" width="100%" />
  </a>
  <sub>Interface principal em tema Dark Violet com barra flutuante, animação de escrita e Bento Grid de destaque.</sub>
</div>

---

## Arquitetura de Experiência & UI

| Funcionalidade | Implementação Técnica |
| :--- | :--- |
| **Bento Grid Assimétrico** | Células modulares na Home destacando o projeto mais recente, terminal interativo (`perfil.json` / `foco-2026.sh`), métricas de impacto e arsenal tecnológico. |
| **Command Palette (`Ctrl + K`)** | Modal global acionável por atalho de teclado em qualquer rota para filtrar projetos, navegar entre páginas, abrir certificados PDF ou copiar contatos com feedback em *toast*. |
| **Typewriter Zero-Jitter** | Efeito contínuo de digitação no título principal utilizando sobreposição geométrica em CSS Grid (`grid-area: 1 / 1`) para impedir saltos de altura em qualquer tela. |
| **Galeria & Lightbox Fullscreen** | Carrossel com moldura de navegador, contador de telas, filtros por stack e visualização ampliada navegável pelas setas do teclado (`←` / `→` / `ESC`). |
| **Performance Estática (SSG)** | Rotas pré-renderizadas estaticamente no build do **Next.js 16 (Turbopack)** com carregamento otimizado das fontes `Geist Sans` e `Geist Mono`. |

---

## Projetos Documentados

Clique em cada projeto abaixo para expandir o contexto técnico, a arquitetura adotada e os prints reais da solução:

<details open>
<summary><strong>1. AgroClima 360 — Monitoramento Meteorológico IoT (4º DSM • 2026 • Parceiro: Tecsus)</strong></summary>
<br />

> Plataforma AgriTech ponta a ponta desenvolvida pela **Equipe Vulture** para coletar, validar, processar e disponibilizar quase em tempo real grandes volumes de medições climáticas provenientes de estações meteorológicas IoT distribuídas em propriedades rurais.

<p align="center">
  <img src="./frontend/public/iot/iot-02-visao-geral.jpg" alt="AgroClima 360 — Visão Geral" width="49%" />
  <img src="./frontend/public/iot/iot-07-relatorios.jpg" alt="AgroClima 360 — Relatórios Meteorológicos" width="49%" />
</p>

- **Arquitetura:** Estação embarcada (`ESP32` + sensores em `C/C++`) → Mensageria `MQTT (Eclipse Mosquitto)` → Pipeline de recepção e validação em `Python` + `Redis Streams` → Backend `Node.js + Fastify` (monólito modular com `RBAC` granular e `PostgreSQL`) → Portal analítico em `Next.js 16`, `React 19`, `TypeScript`, `Tailwind CSS`, `TanStack Query` e `Leaflet`.
- **Destaques da Minha Atuação:**
  - Desenvolvimento Full-Stack do módulo de **Relatórios Consolidados** (endpoints Fastify, queries PostgreSQL, filtros de escopo e exportação em **CSV e JSON** integrada ao Front-End).
  - Construção e integração da **Gestão de Propriedades Agrícolas** com vínculo de estações, escopo por permissão RBAC e responsividade mobile.
  - Referência em **Testes Automatizados e Qualidade**, estruturando suítes unitárias e de integração com `Vitest` (cobertura ≥ 80%) e evoluindo o pipeline de **CI no GitHub Actions**.
- **Repositórios:** [Repositório Principal](https://github.com/Vulture-API/API-DSM-4SEMESTRE-2026) • [Front-End](https://github.com/Vulture-API/API-DSM-4-FRONTEND) • [Back-End](https://github.com/Vulture-API/API-DSM-4-BACKEND)

</details>

<details>
<summary><strong>2. Sistema de Apontamento de Horas — GSW (3º DSM • 2026 • Parceiro: GSW Soluções Integradas)</strong></summary>
<br />

> Plataforma corporativa multi-perfil desenvolvida pela **Equipe KernelPanic** para centralizar o controle de horas, alocação de equipes em projetos e consolidação financeira para auditoria e faturamento.

<p align="center">
  <img src="./frontend/public/dashboard3.jpeg" alt="Sistema GSW — Dashboard Executivo" width="49%" />
  <img src="./frontend/public/projetos3.jpeg" alt="Sistema GSW — Gestão de Projetos" width="49%" />
</p>

- **Stack:** `Next.js`, `TypeScript`, `React`, `Java`, `Spring Boot`, `Spring Cloud`, `MySQL`, `Docker`, `JWT`.
- **Impacto:** Unificação do fluxo *registro de horas → validação gerencial → análise financeira* em tempo real sobre arquitetura de microsserviços.
- **Repositório:** [Kernel-Panic-FatecSjc/KernelPanic-3DSM-API](https://github.com/Kernel-Panic-FatecSjc/KernelPanic-3DSM-API)

</details>

<details>
<summary><strong>3. Sistema CRM Corporativo — Newe Log (2º DSM • 2025 • Parceiro: Newe Log)</strong></summary>
<br />

> Ambiente unificado para padronizar processos comerciais, funil de vendas, agendamentos, checklists operacionais e indicadores estratégicos em tempo real.

<p align="center">
  <img src="./frontend/public/funilProjeto2.png" alt="CRM Newe Log — Funil de Vendas" width="49%" />
  <img src="./frontend/public/graficosProjeto2.png" alt="CRM Newe Log — Gráficos" width="49%" />
</p>

- **Stack:** `React`, `Node.js`, `MySQL`, `REST API`, `CSS Modules`.
- **Impacto:** Eliminação de planilhas e formulários dispersos, reduzindo retrabalho e falhas de cadastro no fluxo comercial.
- **Repositório:** [Kernel-Panic-FatecSjc/KernelPanic-2DSM-API](https://github.com/Kernel-Panic-FatecSjc/KernelPanic-2DSM-API)

</details>

<details>
<summary><strong>4. Portal de Análise de Dados — Balança Comercial SP (1º DSM • 2025 • Dados Comex Stat)</strong></summary>
<br />

> Ferramenta analítica implantada em nuvem para exploração interativa de 10 anos de registros de exportações e importações (2013–2023) dos municípios do estado de São Paulo.

<p align="center">
  <img src="./frontend/public/paginaInicial1.png" alt="Balança Comercial SP — Início" width="49%" />
  <img src="./frontend/public/graficosProjeto1.png" alt="Balança Comercial SP — Gráficos" width="49%" />
</p>

- **Stack:** `Python`, `Flask`, `Pandas`, `MySQL`, `Docker`, `AWS EC2`, `HTML/CSS/JS`.
- **Impacto:** Normalização de alta volumetria de dados governamentais brutos em consultas rápidas por município, país e código NCM.
- **Repositório:** [Kernel-Panic-FatecSjc/KernelPanic-1DSM-API](https://github.com/Kernel-Panic-FatecSjc/KernelPanic-1DSM-API)

</details>

---

## Ecossistema Técnico

### Tecnologias deste Portfólio

![Next.js 16](https://img.shields.io/badge/Next.js_16-120924?style=for-the-badge&logo=nextdotjs&logoColor=ffffff)
![React 19](https://img.shields.io/badge/React_19-120924?style=for-the-badge&logo=react&logoColor=c084fc)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-120924?style=for-the-badge&logo=javascript&logoColor=facc15)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-120924?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-120924?style=for-the-badge&logo=css3&logoColor=a855f7)
![Vercel](https://img.shields.io/badge/Vercel_CI%2FCD-120924?style=for-the-badge&logo=vercel&logoColor=ffffff)

### Repertório Geral de Desenvolvimento

- **Front-End & UI:** `React`, `Next.js (App Router)`, `TypeScript`, `JavaScript`, `Tailwind CSS`, `TanStack Query`, `Vite`, `CSS Modules`, `Figma`
- **Back-End & IoT:** `Node.js`, `Fastify`, `Java`, `Spring Boot`, `Spring Cloud`, `Python`, `Flask`, `REST APIs`, `WebSocket`, `MQTT (Mosquitto)`, `C/C++ (ESP32)`
- **Bancos de Dados:** `PostgreSQL`, `MySQL`, `Redis & Redis Streams`, `MongoDB`, `Apache Cassandra`, `Neo4j`
- **Qualidade & DevOps:** `Vitest (Unitários & Integração)`, `GitHub Actions`, `Docker`, `AWS EC2`, `Git`, `Scrum`

---

## Arquitetura do Repositório

```text
portfolio/
├── .github/
│   └── assets/                         # Banner vetorial e preview oficial do README
├── frontend/
│   ├── public/
│   │   ├── certificados/               # Certificações em PDF
│   │   ├── iot/                        # 13 telas reais do portal Agritech (4º DSM)
│   │   └── *.png | *.jpeg              # Telas dos projetos do 1º ao 3º DSM
│   └── src/
│       ├── app/
│       │   ├── globals.css             # Design tokens Dark Violet, grid de fundo e reset
│       │   ├── layout.jsx              # Fontes Geist Sans/Mono, metadados e shell global
│       │   ├── page.jsx                # Home: Hero Typewriter, Bento Grid, vitrine e contato
│       │   ├── introducao/             # Sobre mim: Formação, timeline, certificações e skills
│       │   └── projetos/               # Projetos: Filtros por categoria, carrossel e Lightbox
│       ├── components/
│       │   └── AppChrome.jsx           # Navbar flutuante, Command Palette (Ctrl + K) e rodapé
│       └── data/
│           └── portfolioData.js        # Base estruturada dos projetos, métricas e perfil
└── README.md
```

---

## Como Executar Localmente

### Pré-requisitos

- **Node.js** `18.18+` (recomendado `20 LTS` ou superior)
- **npm**

### Instalação e execução

```bash
# 1. Clone o repositório
git clone https://github.com/vinislvleite/portfolio.git

# 2. Acesse a pasta da aplicação Front-End
cd portfolio/frontend

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse **`http://localhost:3000`** no navegador.

| Script | Descrição |
| :--- | :--- |
| `npm run dev` | Sobe o ambiente de desenvolvimento local com *Hot Reload* |
| `npm run build` | Compila e gera as páginas estáticas otimizadas para produção |
| `npm run start` | Inicia o servidor de produção após o build |
| `npm run lint` | Executa a análise estática de código via ESLint |

---

<div align="center">

### Vamos nos conectar?

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Conectar-9333ea?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/vin%C3%ADcius-leite-4792b02ba/)
[![GitHub](https://img.shields.io/badge/GitHub-Seguir-18181b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vinislvleite)
[![Portfólio](https://img.shields.io/badge/Web-Ver_Portf%C3%B3lio_Ao_Vivo-7c3aed?style=for-the-badge&logo=vercel&logoColor=white)](https://portfoliovinislvleite.vercel.app/)

<br />

<sub>Desenvolvido por <strong>Vinícius Leite</strong> • FATEC São José dos Campos — SP</sub>

</div>
