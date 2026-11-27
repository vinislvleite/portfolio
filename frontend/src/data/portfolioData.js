export const profileData = {
  nome: "Vinícius Leite",
  cargo: "Desenvolvedor Full-Stack • Front-End & Qualidade de Software",
  headline: "Construindo interfaces rápidas, arquiteturas escaláveis e produtos reais de ponta a ponta.",
  resumo:
    "Estudante do 4º semestre de Desenvolvimento de Software Multiplataforma na FATEC São José dos Campos. Experiência prática na construção de sistemas corporativos e plataformas IoT para parceiros reais utilizando React, Next.js, TypeScript, Node.js (Fastify), Java (Spring Boot), Python e testes automatizados em pipelines CI/CD.",
  localizacao: "São José dos Campos, SP • Brasil",
  semestreAtual: "4º Semestre DSM • FATEC SJC",
  email: "contato.vinips25@outlook.com",
  telefone: "(12) 98251-8708",
  telefoneExibicao: "12 98251-8708",
  github: "https://github.com/vinislvleite",
  githubUser: "vinislvleite",
  linkedin: "https://www.linkedin.com/in/vinícius-leite-4792b02ba/",
};

export const metricasImpacto = [
  {
    valor: "4",
    sufixo: "Projetos Reais",
    detalhe: "Soluções entregues para parceiros como Tecsus, GSW e Newe Log",
  },
  {
    valor: "80%",
    sufixo: "+ Cobertura QA",
    detalhe: "Testes unitários e integrados automatizados com Vitest e CI",
  },
  {
    valor: "15+",
    sufixo: "Tecnologias",
    detalhe: "Do Front-End em Next.js 16 a APIs Fastify, Spring e ingestão IoT",
  },
  {
    valor: "4º",
    sufixo: "Semestre DSM",
    detalhe: "FATEC São José dos Campos • Parque de Inovação Tecnológica",
  },
];

export const meusProjetos = [
  {
    id: "agroclima-360",
    semestre: "4º DSM • 2026",
    parceiro: "Tecsus",
    equipe: "Equipe Vulture",
    destaque: true,
    badge: "Novo • Destaque 2026",
    categorias: ["Full-Stack", "IoT & Dados", "Node / Next.js"],
    titulo: "AgroClima 360 — Monitoramento Meteorológico IoT",
    subtitulo:
      "Plataforma AgriTech integrada para coleta, validação e análise quase em tempo real de estações meteorológicas em propriedades rurais.",
    descricao:
      "Solução IoT completa desenvolvida em parceria com a Tecsus para coletar, processar, validar e disponibilizar quase em tempo real grandes volumes de dados climáticos provenientes de estações meteorológicas distribuídas em áreas agrícolas.",
    problemaIdentificado:
      "Dificuldade em coletar, tratar e disponibilizar com alta disponibilidade (SLA de 99%) e confiabilidade grandes volumes de medições climáticas geradas por uma rede crescente de sensores em áreas rurais extensas, além da carência de alertas automáticos e relatórios consolidados por propriedade.",
    solucao:
      "Ecossistema ponta a ponta composto por estação meteorológica de baixo custo com datalogger (ESP32 + sensores em C/C++), mensageria MQTT (Eclipse Mosquitto), serviços Python com Redis Streams para ingestão e tratamento de dados, backend em Node.js + Fastify estruturado como monólito modular com RBAC granular e PostgreSQL, e portal web em Next.js 16 com mapas interativos, alertas e relatórios.",
    minhaAtuacao: [
      "Desenvolvimento Full-Stack do módulo de Relatórios Consolidados: criação de endpoints e repositório PostgreSQL no Fastify, filtros por período/estação e exportação em CSV e JSON integrada ao portal Next.js.",
      "Construção e integração da gestão de Propriedades Agrícolas com vínculo de estações, associação de responsáveis, controle de ações por escopo/permissão (RBAC) e responsividade mobile.",
      "Referência em Testes Unitários e Qualidade: implementação de suítes automatizadas (Vitest) garantindo cobertura ≥ 80% em schemas, controllers, matriz de acesso RBAC, CRUD de propriedades e fluxos integrados.",
      "Evolução do pipeline de CI no GitHub Actions (Node 24), separando etapas de testes unitários e de integração sem retrabalho de cobertura e padronizando o código com Prettier.",
    ],
    tecnologiasLista: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Node.js",
      "Fastify",
      "Python",
      "PostgreSQL",
      "Redis",
      "MQTT",
      "ESP32 / C++",
      "Vitest",
      "Docker",
      "GitHub Actions",
    ],
    tecnologias:
      "Next.js 16, React 19, TypeScript, Tailwind CSS, TanStack Query, Node.js, Fastify, Python, PostgreSQL, Redis, Eclipse Mosquitto (MQTT), C/C++ (ESP32), Vitest, Docker, GitHub Actions",
    desafios:
      "Garantir integridade e baixa latência na ingestão contínua via MQTT e Redis Streams, aplicar autorização RBAC imediata por recurso e propriedade agrícola, e sustentar cobertura mínima de 80% em testes automatizados no pipeline de CI.",
    resultados:
      "Plataforma escalável com monitoramento climático em tempo real, mapas de estações, motor de regras para alertas críticos, exportação auditável de relatórios (CSV/JSON) e rastreabilidade completa entre código, testes e demandas.",
    softSkills: [
      {
        nome: "Qualidade e rigor técnico",
        descricao:
          "Aplicada na frente de testes unitários/integrados e automação de validações no pipeline de Integração Contínua.",
      },
      {
        nome: "Visão sistêmica",
        descricao:
          "Fundamental para conectar o fluxo desde a telemetria IoT e ingestão até as regras RBAC e exportação de relatórios.",
      },
      {
        nome: "Trabalho em equipe",
        descricao:
          "Colaboração ativa em code reviews, refinamento de User Stories e integração contínua entre Front-End e Back-End.",
      },
      {
        nome: "Resolução de problemas",
        descricao:
          "Atuação direta na correção de bugs em testes integrados, escopo de permissões, logs de auditoria e formatação de dados.",
      },
      {
        nome: "Organização e rastreabilidade",
        descricao:
          "Manutenção do alinhamento entre requisitos, tasks no Jira, documentação no Confluence e entregas por Sprint.",
      },
    ],
    link: "https://github.com/Vulture-API/API-DSM-4SEMESTRE-2026",
    linksExtras: [
      {
        label: "Front-End",
        url: "https://github.com/Vulture-API/API-DSM-4-FRONTEND",
      },
      {
        label: "Back-End",
        url: "https://github.com/Vulture-API/API-DSM-4-BACKEND",
      },
    ],
    imagens: [
      "/iot/iot-01-login.jpg",
      "/iot/iot-02-visao-geral.jpg",
      "/iot/iot-03-mapa-rede.jpg",
      "/iot/iot-04-estacoes.jpg",
      "/iot/iot-05-detalhe-estacao.jpg",
      "/iot/iot-06-historico-previsao.jpg",
      "/iot/iot-07-relatorios.jpg",
      "/iot/iot-08-propriedades.jpg",
      "/iot/iot-09-alertas-disparados.png",
      "/iot/iot-10-regras-alerta.png",
      "/iot/iot-11-usuarios.jpg",
      "/iot/iot-12-perfis-permissoes.jpg",
      "/iot/iot-13-parametros.jpg",
    ],
    imagemCapa: "/iot/iot-02-visao-geral.jpg",
    legendasImagens: [
      "Acesso à Plataforma — Tela de autenticação do Agritech • Portal Climático",
      "Monitoramento (Visão Geral) — Status das estações comunicando e condições meteorológicas em tempo real",
      "Mapa da Rede (Leaflet) — Geolocalização das estações em São José dos Campos e status de comunicação",
      "Estações Meteorológicas — Listagem de dispositivos instalados, endereço MAC, sensores e status online/offline",
      "Detalhes da Estação — Leituras atuais (temperatura, umidade, vento e pressão), histórico e coordenadas",
      "Histórico & Previsão de 7 Dias — Projeção climática, janela de pulverização, manejo de irrigação e exportação CSV",
      "Relatórios Meteorológicos — Consolidação de telemetria, previsão e alertas com exportação em CSV e JSON",
      "Gestão de Propriedades Agrícolas — Cadastro, filtros operacionais e associação às estações meteorológicas",
      "Alertas Disparados — Painel de ocorrências geradas pelo motor de regras com reconhecimento por perfil",
      "Regras de Alerta — Gestão das condições e limites que disparam avisos operacionais",
      "Administração de Usuários — Cadastro de contas, cargos atribuídos e controle de ativação",
      "Perfis e Permissões (RBAC) — Configuração granular de permissões por módulo e recurso",
      "Parâmetros Meteorológicos — Catálogo de grandezas físicas, unidades, fatores de calibração e limites",
    ],
  },
  {
    id: "gsw-apontamento-horas",
    semestre: "3º DSM • 2026",
    parceiro: "GSW Soluções Integradas",
    equipe: "Equipe KernelPanic",
    destaque: true,
    badge: "Microsserviços Corporativos",
    categorias: ["Full-Stack", "Java / Spring", "Node / Next.js"],
    titulo: "Sistema de Apontamento de Horas — GSW",
    subtitulo:
      "Plataforma corporativa multi-perfil para controle de horas, alocação em projetos e consolidação financeira em tempo real.",
    descricao:
      "Plataforma corporativa desenvolvida para a GSW Soluções Integradas, centralizando o controle de horas, gestão de projetos e dados financeiros de equipes distribuídas por todo o Brasil.",
    problemaIdentificado:
      "Dados dispersos entre planilhas, mensagens e anotações geravam inconsistências, retrabalho e falta de visibilidade sobre como o tempo era distribuído entre projetos — impedindo gestores e o financeiro de tomarem decisões confiáveis.",
    solucao:
      "Sistema integrado com três perfis distintos: profissionais registram e acompanham seus apontamentos, gestores validam alocações e monitoram tarefas em tempo real, e o financeiro acessa dados consolidados para auditoria e faturamento.",
    tecnologiasLista: [
      "Next.js",
      "TypeScript",
      "React",
      "Java",
      "Spring Boot",
      "Spring Cloud",
      "MySQL",
      "Docker",
      "JWT",
    ],
    tecnologias:
      "Next.js, TypeScript, React, Java, Spring, Spring Cloud, MySQL, Docker, JWT",
    desafios:
      "Modelagem de um fluxo multi-perfil com rastreabilidade completa, integração de microserviços com Spring Cloud e garantia de consistência dos dados financeiros em um ambiente de alta volumetria de demandas.",
    resultados:
      "Solução construída sprint a sprint a partir de necessidades reais levantadas com o cliente, entregando um fluxo completo de registro → validação → decisão financeira com dados confiáveis para toda a operação da GSW.",
    softSkills: [
      {
        nome: "Resolução de problemas",
        descricao:
          "Aplicada na modelagem de fluxos complexos e integração de sistemas.",
      },
      {
        nome: "Comunicação",
        descricao: "Necessária para alinhar requisitos e validar entregas.",
      },
      {
        nome: "Trabalho em equipe",
        descricao:
          "Desenvolvida na colaboração entre diferentes áreas do projeto.",
      },
      {
        nome: "Organização e planejamento",
        descricao:
          "Importantes para gerenciar tarefas e entregas ao longo das sprints.",
      },
      {
        nome: "Resiliência",
        descricao:
          "Fundamental para superar desafios técnicos durante o desenvolvimento.",
      },
      {
        nome: "Negociação",
        descricao:
          "Utilizada para alinhar prioridades e necessidades do cliente.",
      },
    ],
    link: "https://github.com/Kernel-Panic-FatecSjc/KernelPanic-3DSM-API",
    imagens: [
      "/dashboard3.jpeg",
      "/projetos3.jpeg",
      "/financeiro3.jpeg",
      "/usuarios3.jpeg",
    ],
    legendasImagens: [
      "Dashboard Executivo — Evolução de custo real acumulado vs. valor contratado",
      "Gestão de Projetos — Acompanhamento de alocações, orçamentos e equipes",
      "Módulo Financeiro — Consolidação para auditoria e faturamento",
      "Gestão de Usuários e Perfis — Controle de acesso para colaboradores, gestores e financeiro",
    ],
  },
  {
    id: "crm-newe-log",
    semestre: "2º DSM • 2025",
    parceiro: "Newe Log",
    equipe: "Equipe KernelPanic",
    destaque: false,
    badge: "CRM & Operações",
    categorias: ["Full-Stack", "Node / Next.js"],
    titulo: "Sistema CRM — Newe Log",
    subtitulo:
      "Centralização comercial, funil de vendas interativo e automação operacional para logística corporativa.",
    descricao:
      "Plataforma desenvolvida para centralizar e padronizar processos administrativos, comerciais e operacionais, garantindo maior controle para a empresa.",
    problemaIdentificado:
      "Uso de ferramentas dispersas (Lists e Forms) gerando fragmentação de dados, retrabalho, perda de informações e relatórios imprecisos.",
    solucao:
      "Ambiente unificado com gestão de clientes (funil de vendas), automação de eventos, centralização de checklists e dashboards estratégicos em tempo real.",
    tecnologiasLista: ["React", "Node.js", "MySQL", "REST API", "CSS Modules"],
    tecnologias: "React, Node.js, MySQL",
    desafios:
      "Mapeamento das regras de negócio distribuídas e criação de uma interface intuitiva para unificar processos operacionais complexos.",
    resultados:
      "Simplificação no acesso às informações, redução de erros de cadastro e maior eficiência no acompanhamento do fluxo comercial.",
    softSkills: [
      {
        nome: "Comunicação",
        descricao:
          "Utilizada para compreender requisitos e alinhar soluções com a equipe.",
      },
      {
        nome: "Organização",
        descricao:
          "Fundamental para gerenciar funcionalidades e demandas do sistema.",
      },
      {
        nome: "Trabalho em equipe",
        descricao: "Desenvolvida na construção colaborativa do projeto.",
      },
      {
        nome: "Criatividade",
        descricao:
          "Aplicada na criação de soluções para otimizar processos da empresa.",
      },
    ],
    link: "https://github.com/Kernel-Panic-FatecSjc/KernelPanic-2DSM-API",
    imagens: [
      "/funilProjeto2.png",
      "/graficosProjeto2.png",
      "/cadastroClientes2.png",
      "/agendamentoClientes2.png",
      "/gestaoProjeto2.png",
      "/integracaoProjeto2.png",
      "/vendedoresProjeto2.png",
    ],
    legendasImagens: [
      "Funil de Vendas — Acompanhamento visual de oportunidades comerciais",
      "Indicadores Comerciais — Gráficos estratégicos de conversão e desempenho",
      "Cadastro de Clientes — Padronização de dados cadastrais e contatos",
      "Agendamento de Interações — Controle de reuniões e follow-ups",
      "Gestão Operacional — Centralização de demandas e checklists",
      "Integrações — Fluxo conectado entre setores",
      "Painel de Vendedores — Metas e carteira individual",
    ],
  },
  {
    id: "portal-balanca-comercial",
    semestre: "1º DSM • 2025",
    parceiro: "Dados Públicos Comex Stat / SP",
    equipe: "Equipe KernelPanic",
    destaque: false,
    badge: "Data Analytics & Cloud",
    categorias: ["IoT & Dados", "Full-Stack"],
    titulo: "Portal de Análise de Dados — Balança Comercial SP",
    subtitulo:
      "Dashboard analítico em nuvem para exploração de 10 anos de exportações e importações dos municípios paulistas.",
    descricao:
      "Ferramenta interativa e API para análise estratégica da balança comercial (exportações e importações) do estado de São Paulo entre os anos de 2013 e 2023.",
    problemaIdentificado:
      "Dificuldade na extração, tratamento e visualização unificada de uma grande volumetria de dados brutos sobre as relações comerciais do estado.",
    solucao:
      "Interface web responsiva com filtros avançados (NCM, país, cidade) e gráficos interativos, consumindo dados de um banco MySQL populado e tratado via script Python.",
    tecnologiasLista: [
      "Python",
      "Flask",
      "Pandas",
      "MySQL",
      "Docker",
      "AWS EC2",
      "JavaScript",
    ],
    tecnologias: "Python, Flask, Pandas, MySQL, Docker, AWS EC2, HTML/CSS/JS",
    desafios:
      "Normalização de 10 anos de registros brutos, otimização de queries para retornar top 5 produtos rapidamente e deploy na nuvem utilizando Docker.",
    resultados:
      "Implantação de um dashboard funcional em nuvem que auxilia empresas e órgãos a extrair insights rápidos da evolução histórica comercial.",
    softSkills: [
      {
        nome: "Resolução de problemas",
        descricao:
          "Aplicada na análise e tratamento de grandes volumes de dados.",
      },
      {
        nome: "Organização",
        descricao:
          "Necessária para estruturar e manter a consistência das informações.",
      },
      {
        nome: "Trabalho em equipe",
        descricao:
          "Desenvolvida na colaboração com os integrantes durante todas as etapas do projeto.",
      },
      {
        nome: "Visão sistêmica",
        descricao:
          "Importante para compreender a relação entre dados, processos e resultados.",
      },
    ],
    link: "https://github.com/Kernel-Panic-FatecSjc/KernelPanic-1DSM-API",
    imagens: [
      "/paginaInicial1.png",
      "/graficosProjeto1.png",
      "/insightsProjeto1.png",
      "/top5Projeto1.png",
      "/sobreProjeto1.png",
    ],
    legendasImagens: [
      "Página Inicial — Portal estratégico de comércio exterior paulista",
      "Gráficos Interativos — Evolução histórica entre 2013 e 2023",
      "Painel de Insights — Filtros combinados por município, país e NCM",
      "Ranking Top 5 — Produtos mais exportados e importados com resposta rápida",
      "Sobre o Projeto — Metodologia e fontes de dados oficiais",
    ],
  },
];
