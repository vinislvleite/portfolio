"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import {
  FaArrowRight,
  FaExternalLinkAlt,
  FaGithub,
  FaLinkedin,
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaDocker,
  FaFigma,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiSpringboot,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiVitest,
  SiGithubactions,
  SiFastify,
} from "react-icons/si";
import {
  profileData,
  metricasImpacto,
  meusProjetos,
} from "../data/portfolioData";

const stackArsenal = [
  { nome: "React 19", icon: <FaReact />, cor: "#38bdf8" },
  { nome: "Next.js 16", icon: <SiNextdotjs />, cor: "#ffffff" },
  { nome: "TypeScript", icon: <SiTypescript />, cor: "#60a5fa" },
  { nome: "JavaScript", icon: <SiJavascript />, cor: "#facc15" },
  { nome: "Tailwind CSS", icon: <SiTailwindcss />, cor: "#38bdf8" },
  { nome: "Node.js", icon: <FaNodeJs />, cor: "#4ade80" },
  { nome: "Fastify", icon: <SiFastify />, cor: "#e2e8f0" },
  { nome: "Java", icon: <FaJava />, cor: "#fb923c" },
  { nome: "Spring Boot", icon: <SiSpringboot />, cor: "#4ade80" },
  { nome: "Python", icon: <FaPython />, cor: "#60a5fa" },
  { nome: "PostgreSQL", icon: <SiPostgresql />, cor: "#c084fc" },
  { nome: "MySQL", icon: <SiMysql />, cor: "#38bdf8" },
  { nome: "Redis", icon: <SiRedis />, cor: "#f87171" },
  { nome: "Vitest / QA", icon: <SiVitest />, cor: "#c084fc" },
  { nome: "Docker", icon: <FaDocker />, cor: "#38bdf8" },
  { nome: "GitHub Actions", icon: <SiGithubactions />, cor: "#c084fc" },
  { nome: "Figma", icon: <FaFigma />, cor: "#f472b6" },
];

function TypewriterName({ text }) {
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeoutId;

    if (!isDeleting && displayed.length < text.length) {
      timeoutId = setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length + 1));
      }, 105);
    } else if (!isDeleting && displayed.length === text.length) {
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, 3200);
    } else if (isDeleting && displayed.length > 0) {
      timeoutId = setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length - 1));
      }, 55);
    } else if (isDeleting && displayed.length === 0) {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
      }, 450);
    }

    return () => clearTimeout(timeoutId);
  }, [displayed, isDeleting, text]);

  return (
    <span className={styles.typewriterWrap}>
      <span className={styles.typewriterGhost} aria-hidden="true">
        {text}|
      </span>
      <span className={styles.typewriterLive}>
        <span className={styles.gradientName}>{displayed}</span>
        <span className={styles.typewriterCursor} aria-hidden="true">
          |
        </span>
      </span>
    </span>
  );
}

export default function HomePage() {
  const [emailCopiado, setEmailCopiado] = useState(false);
  const [telefoneCopiado, setTelefoneCopiado] = useState(false);
  const [abaTerminal, setAbaTerminal] = useState("perfil");

  const projetoDestaque = meusProjetos[0];
  const demaisProjetos = meusProjetos.slice(1);

  const copiarEmail = async () => {
    await navigator.clipboard.writeText(profileData.email);
    setEmailCopiado(true);
    setTimeout(() => setEmailCopiado(false), 2200);
  };

  const copiarTelefone = async () => {
    await navigator.clipboard.writeText(profileData.telefone);
    setTelefoneCopiado(true);
    setTimeout(() => setTelefoneCopiado(false), 2200);
  };

  return (
    <main className={styles.pageWrap}>
      {/* HERO SECTION */}
      <section className={styles.heroSection}>
        <p className={styles.heroEyebrow}>DESENVOLVEDOR FULL-STACK • FRONT-END</p>

        <h1 className={styles.heroTitle}>
          Olá, eu sou o <TypewriterName text={`${profileData.nome}.`} />
          <span className={styles.heroStatement}>
            Transformo problemas complexos em interfaces rápidas e sistemas confiáveis.
          </span>
        </h1>

        <p className={styles.heroDescription}>{profileData.resumo}</p>

        <div className={styles.heroCtaGroup}>
          <Link href="/projetos" className={styles.primaryCta}>
            <span>Ver projetos</span>
            <FaArrowRight className={styles.ctaArrow} />
          </Link>

          <Link href="/introducao" className={styles.secondaryCta}>
            Sobre mim &amp; Trajetória
          </Link>

          <button
            type="button"
            onClick={copiarEmail}
            className={styles.copyEmailBtn}
            title="Copiar endereço de e-mail"
          >
            <span>
              {emailCopiado ? "E-mail copiado" : profileData.email}
            </span>
          </button>
        </div>
      </section>

      {/* BENTO GRID SECTION */}
      <section className={styles.bentoGrid} aria-label="Destaques do portfólio">
        {/* BENTO 1: Flagship Project (AgroClima 360) */}
        <article className={`${styles.bentoCard} ${styles.bentoFlagship}`}>
          <div className={styles.flagshipContent}>
            <div className={styles.flagshipMetaRow}>
              <span className={styles.newBadge}>{projetoDestaque.badge}</span>
              <span className={styles.partnerTag}>
                {projetoDestaque.semestre} • Parceiro: {projetoDestaque.parceiro}
              </span>
            </div>

            <h2 className={styles.flagshipTitle}>{projetoDestaque.titulo}</h2>
            <p className={styles.flagshipDesc}>{projetoDestaque.subtitulo}</p>

            <div className={styles.techPillRow}>
              {projetoDestaque.tecnologiasLista.slice(0, 8).map((tech) => (
                <span key={tech} className={styles.techChip}>
                  {tech}
                </span>
              ))}
            </div>

            <div className={styles.flagshipActions}>
              <Link
                href={`/projetos#${projetoDestaque.id}`}
                className={styles.flagshipBtnPrimary}
              >
                <span>Ver projeto</span>
                <FaArrowRight />
              </Link>
              <a
                href={projetoDestaque.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.flagshipBtnGhost}
              >
                <FaGithub />
                <span>Repositório</span>
                <FaExternalLinkAlt className={styles.extIcon} />
              </a>
            </div>
          </div>

          <Link
            href={`/projetos#${projetoDestaque.id}`}
            className={styles.flagshipPreviewWrap}
            aria-label="Abrir detalhes do projeto AgroClima 360"
          >
            <div className={styles.browserBar}>
              <span className={styles.dotRed} />
              <span className={styles.dotYellow} />
              <span className={styles.dotGreen} />
              <span className={styles.browserUrl}>agroclima360.vulture.dev/dashboard</span>
            </div>
            <img
              src={projetoDestaque.imagemCapa || projetoDestaque.imagens[0]}
              alt="Preview do portal AgroClima 360"
              className={styles.flagshipImage}
            />
          </Link>
        </article>

        {/* BENTO 2: Interactive Developer Terminal */}
        <article className={`${styles.bentoCard} ${styles.bentoTerminal}`}>
          <div className={styles.terminalHeader}>
            <div className={styles.terminalDots}>
              <span className={styles.dotRed} />
              <span className={styles.dotYellow} />
              <span className={styles.dotGreen} />
            </div>
            <div className={styles.terminalTabs}>
              <button
                type="button"
                onClick={() => setAbaTerminal("perfil")}
                className={`${styles.termTab} ${
                  abaTerminal === "perfil" ? styles.termTabActive : ""
                }`}
              >
                perfil.json
              </button>
              <button
                type="button"
                onClick={() => setAbaTerminal("foco")}
                className={`${styles.termTab} ${
                  abaTerminal === "foco" ? styles.termTabActive : ""
                }`}
              >
                foco-2026.sh
              </button>
            </div>
          </div>

          <div className={styles.terminalBody}>
            {abaTerminal === "perfil" ? (
              <pre className={styles.codeBlock}>
{`{
  "dev": "Vinícius Leite",
  "foco": "Front-End & Full-Stack",
  "arquitetura": [
    "Next.js App Router",
    "Monólito Modular (Fastify)",
    "Microsserviços (Spring)"
  ],
  "qualidade": "Vitest + CI/CD >= 80%",
  "cidade": "São José dos Campos, SP"
}`}
              </pre>
            ) : (
              <div className={styles.shellOutput}>
                <p className={styles.cmdPrompt}>
                  <span>$</span> ./status-atual --verbose
                </p>
                <p className={styles.cmdLine}>
                  <strong>[AgroClima 360]</strong> Relatórios CSV/JSON, Propriedades RBAC &amp; suíte Vitest em CI
                </p>
                <p className={styles.cmdLine}>
                  <strong>[Front-End]</strong> Interfaces acessíveis, responsivas e orientadas a dados
                </p>
                <p className={styles.cmdLine}>
                  <strong>[Objetivo]</strong> Evolução contínua em engenharia Full-Stack e arquitetura
                </p>
              </div>
            )}
          </div>

          <div className={styles.locationFooter}>
            <span>{profileData.localizacao}</span>
          </div>
        </article>

        {/* BENTO 3: Metrics Cell */}
        <article className={`${styles.bentoCard} ${styles.bentoMetrics}`}>
          <div className={styles.cardEyebrow}>IMPACTO EM NÚMEROS</div>
          <div className={styles.metricsInnerGrid}>
            {metricasImpacto.map((item, idx) => (
              <div key={idx} className={styles.metricBox}>
                <div className={styles.metricNumber}>
                  {item.valor}
                  <span className={styles.metricSuffix}> {item.sufixo}</span>
                </div>
                <p className={styles.metricDetail}>{item.detalhe}</p>
              </div>
            ))}
          </div>
        </article>

        {/* BENTO 4: Tech Stack Arsenal */}
        <article className={`${styles.bentoCard} ${styles.bentoStack}`}>
          <div className={styles.stackHeaderRow}>
            <div>
              <div className={styles.cardEyebrow}>ECOSSISTEMA TÉCNICO</div>
              <h3 className={styles.bentoCardTitle}>
                Stack principal de desenvolvimento &amp; qualidade
              </h3>
            </div>
            <Link href="/introducao#habilidades" className={styles.inlineLink}>
              Ver todas as skills
            </Link>
          </div>

          <div className={styles.arsenalGrid}>
            {stackArsenal.map((tech) => (
              <div key={tech.nome} className={styles.arsenalPill}>
                <span
                  className={styles.arsenalIcon}
                  style={{ color: tech.cor }}
                >
                  {tech.icon}
                </span>
                <span>{tech.nome}</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* OTHER FEATURED PROJECTS STRIP */}
      <section className={styles.moreProjectsSection}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>TRAJETÓRIA DE PROJETOS</span>
            <h2 className={styles.sectionHeading}>
              Outros sistemas entregues para parceiros reais
            </h2>
          </div>
          <Link href="/projetos" className={styles.viewAllBtn}>
            <span>Ver todos os projetos ({meusProjetos.length})</span>
            <FaArrowRight />
          </Link>
        </div>

        <div className={styles.miniProjectsGrid}>
          {demaisProjetos.map((proj) => (
            <article key={proj.id} className={styles.miniProjectCard}>
              <Link
                href={`/projetos#${proj.id}`}
                className={styles.miniThumbWrap}
              >
                <img
                  src={proj.imagens[0]}
                  alt={`Screenshot de ${proj.titulo}`}
                  className={styles.miniThumb}
                />
              </Link>

              <div className={styles.miniBody}>
                <span className={styles.miniPartner}>
                  Parceiro: {proj.parceiro}
                </span>
                <h3 className={styles.miniTitle}>{proj.titulo}</h3>
                <p className={styles.miniDesc}>{proj.subtitulo}</p>

                <div className={styles.miniTechRow}>
                  {proj.tecnologiasLista.slice(0, 5).map((t) => (
                    <span key={t} className={styles.miniTechTag}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className={styles.miniFooter}>
                  <Link
                    href={`/projetos#${proj.id}`}
                    className={styles.miniCaseLink}
                  >
                    Ver projeto
                  </Link>
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.miniRepoLink}
                    aria-label={`GitHub de ${proj.titulo}`}
                  >
                    <FaGithub /> Código
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* DIRECT CONTACT CALLOUT */}
      <section className={styles.contactBanner}>
        <div className={styles.contactBannerText}>
          <span className={styles.sectionEyebrow}>CONEXÃO DIRETA</span>
          <h2 className={styles.contactHeading}>
            Vamos conversar sobre tecnologia ou projetos?
          </h2>
          <p className={styles.contactSub}>
            Entre em contato pelos canais ao lado para trocar ideias, discutir
            soluções de software ou conhecer mais sobre meu trabalho.
          </p>
        </div>

        <div className={styles.contactGrid}>
          <button
            type="button"
            onClick={copiarEmail}
            className={styles.contactActionCard}
          >
            <div>
              <span className={styles.contactCardLabel}>
                {emailCopiado ? "E-mail copiado" : "E-mail (clique para copiar)"}
              </span>
              <strong className={styles.contactCardValue}>
                {profileData.email}
              </strong>
            </div>
          </button>

          <button
            type="button"
            onClick={copiarTelefone}
            className={styles.contactActionCard}
          >
            <div>
              <span className={styles.contactCardLabel}>
                {telefoneCopiado
                  ? "Telefone copiado"
                  : "Telefone / WhatsApp (copiar)"}
              </span>
              <strong className={styles.contactCardValue}>
                {profileData.telefoneExibicao}
              </strong>
            </div>
          </button>

          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactActionCard}
          >
            <FaGithub className={styles.contactCardIcon} />
            <div>
              <span className={styles.contactCardLabel}>GitHub</span>
              <strong className={styles.contactCardValue}>
                @{profileData.githubUser}
              </strong>
            </div>
          </a>

          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactActionCard}
          >
            <FaLinkedin className={styles.contactCardIcon} />
            <div>
              <span className={styles.contactCardLabel}>LinkedIn</span>
              <strong className={styles.contactCardValue}>
                Vinícius Leite
              </strong>
            </div>
          </a>
        </div>
      </section>
    </main>
  );
}
