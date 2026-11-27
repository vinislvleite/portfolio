import React from "react";
import styles from "./App.module.css";
import { DiDocker } from "react-icons/di";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaCss3Alt,
  FaFigma,
  FaExternalLinkAlt,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiVite,
  SiSpring,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiApachecassandra,
  SiNeo4J,
  SiTailwindcss,
  SiFastify,
  SiVitest,
  SiGithubactions,
  SiCplusplus,
} from "react-icons/si";

export default function IntroducaoPage() {
  return (
    <main className={styles.pageWrap}>
      {/* HEADER */}
      <header className={styles.header}>
        <span className={styles.eyebrow}>SOBRE MIM</span>
        <h1 className={styles.title}>Minha trajetória</h1>
        <p className={styles.subtitle}>
          Estudante de Desenvolvimento de Software Multiplataforma na FATEC São
          José dos Campos, construindo soluções reais do Front-End à qualidade
          automatizada.
        </p>
      </header>

      {/* BENTO OVERVIEW CARDS */}
      <section className={styles.overviewGrid}>
        <article className={styles.bentoCard}>
          <h2>Formação</h2>
          <p>
            Atualmente estou cursando o 4º semestre de Desenvolvimento de
            Software Multiplataforma na FATEC São José dos Campos.
          </p>
        </article>

        <article className={styles.bentoCard}>
          <h2>Objetivo Acadêmico</h2>
          <p>
            Pretendo realizar uma pós-graduação para aprofundar meus
            conhecimentos e me especializar ainda mais na área de tecnologia.
          </p>
        </article>

        <article className={styles.bentoCard}>
          <h2>Objetivo Profissional</h2>
          <p>
            Meu objetivo é me tornar um desenvolvedor Full Stack capaz de
            analisar, projetar e resolver problemas em diferentes contextos.
          </p>
        </article>

        <article className={styles.bentoCard}>
          <h2>Área de Interesse</h2>
          <p>
            Tenho maior afinidade com Front-End, mas estou constantemente
            expandindo meus conhecimentos para atuar como desenvolvedor Full
            Stack.
          </p>
        </article>
      </section>

      {/* ACADEMIC TIMELINE */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>JORNADA EDUCACIONAL</span>
          <h2 className={styles.sectionTitle}>Formação Acadêmica</h2>
        </div>

        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot} />
            <div className={styles.timelineCard}>
              <div className={styles.timelineMeta}>
                <span className={styles.periodoBadge}>2021 - 2023</span>
              </div>
              <h3>Ensino Médio</h3>
              <p>
                E.E.E.M.I. Prof° Nelson do Nascimento Monteiro
                <br />
                São José dos Campos - SP
              </p>
            </div>
          </div>

          <div className={styles.timelineItem}>
            <div className={`${styles.timelineDot} ${styles.dotActive}`} />
            <div className={styles.timelineCard}>
              <div className={styles.timelineMeta}>
                <span className={styles.periodoBadge}>2025 - 2027</span>
                <span className={styles.statusTag}>Graduação em andamento • 4º semestre</span>
              </div>
              <h3>Desenvolvimento de Software Multiplataforma</h3>
              <p>
                FATEC São José dos Campos
                <br />
                Graduação em andamento
              </p>
            </div>
          </div>

          <div className={styles.timelineItem}>
            <div className={styles.timelineDot} />
            <div className={styles.timelineCard}>
              <div className={styles.timelineMeta}>
                <span className={styles.periodoBadge}>Próximo Passo</span>
              </div>
              <h3>Pós-Graduação</h3>
              <p>
                Especialização para aprofundar conhecimentos em desenvolvimento
                de software e arquitetura de sistemas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS + COURSES & LANGUAGES */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>QUALIFICAÇÕES</span>
          <h2 className={styles.sectionTitle}>Certificações, Cursos &amp; Idiomas</h2>
        </div>

        <div className={styles.certGrid}>
          <article className={styles.certCard}>
            <div>
              <span className={styles.certIssuer}>
                Fundação Bradesco • 5 horas • 2024
              </span>
              <h3>Introdução à Análise de Dados</h3>
              <p>
                Curso introdutório sobre análise de dados utilizando Microsoft
                Power BI.
              </p>
            </div>
            <a
              href="/certificados/Certificado1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.certButton}
            >
              <span>Ver Certificado</span>
              <FaExternalLinkAlt className={styles.tinyExt} />
            </a>
          </article>

          <article className={styles.certCard}>
            <div>
              <span className={styles.certIssuer}>
                Fundação Bradesco • 7 horas • 2024
              </span>
              <h3>Preparando Dados para Análise</h3>
              <p>
                Preparação, tratamento e organização de dados para utilização em
                dashboards e análises no Power BI.
              </p>
            </div>
            <a
              href="/certificados/Certificado2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.certButton}
            >
              <span>Ver Certificado</span>
              <FaExternalLinkAlt className={styles.tinyExt} />
            </a>
          </article>
        </div>

        <div className={styles.coursesLangGrid}>
          <div className={styles.bentoCard}>
            <h2>Cursos</h2>
            <ul className={styles.cleanList}>
              <li>
                <span className={styles.bulletDot} />
                <span>Microsoft Power BI - Introdução à Análise de Dados</span>
              </li>
              <li>
                <span className={styles.bulletDot} />
                <span>Microsoft Power BI - Preparação de Dados para Análise</span>
              </li>
              <li>
                <span className={styles.bulletDot} />
                <span>
                  Excel Intermediário - Análise, organização e tratamento de dados
                </span>
              </li>
            </ul>
          </div>

          <div className={styles.bentoCard}>
            <h2>Idiomas</h2>
            <ul className={styles.cleanList}>
              <li>
                <span className={styles.bulletDot} />
                <div>
                  <strong>Inglês — Intermediário</strong>
                  <span className={styles.langSub}>
                    Leitura técnica de documentações, repositórios e comunicação
                    escrita.
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SKILLS & TECH ECOSYSTEM */}
      <section id="habilidades" className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>COMPETÊNCIAS</span>
          <h2 className={styles.sectionTitle}>Habilidades</h2>
        </div>

        <div className={styles.skillsGrid}>
          <div className={styles.skillCard}>
            <h3>Linguagens de Programação</h3>
            <ul className={styles.techList}>
              <li><SiJavascript /><span>JavaScript</span></li>
              <li><SiTypescript /><span>TypeScript</span></li>
              <li><FaPython /><span>Python</span></li>
              <li><FaJava /><span>Java</span></li>
              <li><SiCplusplus /><span>C / C++</span></li>
            </ul>
          </div>

          <div className={styles.skillCard}>
            <h3>Front-End</h3>
            <ul className={styles.techList}>
              <li><FaReact /><span>React.js</span></li>
              <li><SiNextdotjs /><span>Next.js</span></li>
              <li><SiTailwindcss /><span>Tailwind CSS</span></li>
              <li><SiVite /><span>Vite.js</span></li>
              <li><FaCss3Alt /><span>CSS Modules</span></li>
              <li><FaFigma /><span>Figma</span></li>
            </ul>
          </div>

          <div className={styles.skillCard}>
            <h3>Back-End &amp; IoT</h3>
            <ul className={styles.techList}>
              <li><FaNodeJs /><span>Node.js</span></li>
              <li><SiFastify /><span>Fastify</span></li>
              <li><SiSpring /><span>Spring Boot</span></li>
              <li><span className={styles.bulletDot} /><span>APIs REST &amp; WebSocket</span></li>
              <li><span className={styles.bulletDot} /><span>MQTT (IoT)</span></li>
            </ul>
          </div>

          <div className={styles.skillCard}>
            <h3>Banco de Dados</h3>
            <ul className={styles.techList}>
              <li><SiPostgresql /><span>PostgreSQL</span></li>
              <li><SiMysql /><span>MySQL</span></li>
              <li><SiMongodb /><span>MongoDB</span></li>
              <li><SiRedis /><span>Redis</span></li>
              <li><SiApachecassandra /><span>Apache Cassandra</span></li>
              <li><SiNeo4J /><span>Neo4j</span></li>
            </ul>
          </div>

          <div className={styles.skillCard}>
            <h3>Qualidade &amp; DevOps</h3>
            <ul className={styles.techList}>
              <li><SiVitest /><span>Vitest (Testes Automatizados)</span></li>
              <li><SiGithubactions /><span>GitHub Actions (CI/CD)</span></li>
              <li><DiDocker /><span>Docker</span></li>
              <li><span className={styles.bulletDot} /><span>RBAC, JWT &amp; Code Review</span></li>
            </ul>
          </div>

          <div className={styles.skillCard}>
            <h3>Soft Skills</h3>
            <ul className={styles.techList}>
              <li><span className={styles.bulletDot} /><span>Trabalho em equipe</span></li>
              <li><span className={styles.bulletDot} /><span>Organização e planejamento</span></li>
              <li><span className={styles.bulletDot} /><span>Resolução de problemas</span></li>
              <li><span className={styles.bulletDot} /><span>Comunicação</span></li>
              <li><span className={styles.bulletDot} /><span>Criatividade e visão sistêmica</span></li>
              <li><span className={styles.bulletDot} /><span>Resiliência e negociação</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* EVENTS & ACTIVITIES */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>PARTICIPAÇÕES</span>
          <h2 className={styles.sectionTitle}>Eventos e Atividades</h2>
        </div>

        <div className={styles.eventsGrid}>
          <article className={styles.eventCard}>
            <div className={styles.eventMeta}>
              <span>2025 • PIT SJC</span>
            </div>
            <h3>Science Business Connection 2025</h3>
            <p>
              Iniciativa do Programa Colmeia do PIT – Parque de Inovação
              Tecnológica de São José dos Campos, promovendo conexões entre
              empresas e instituições de ensino e pesquisa no Brasil.
            </p>
          </article>

          <article className={styles.eventCard}>
            <div className={styles.eventMeta}>
              <span>2026 • PIT SJC</span>
            </div>
            <h3>Science Business Connection 2026</h3>
            <p>
              Iniciativa do Programa Colmeia do PIT – Parque de Inovação
              Tecnológica de São José dos Campos, promovendo conexões entre
              empresas e instituições de ensino e pesquisa no Brasil.
            </p>
          </article>

          <article className={styles.eventCard}>
            <div className={styles.eventMeta}>
              <span>2025 • PIT SJC</span>
            </div>
            <h3>Innovation Week 2025</h3>
            <p>
              Semana de inovação com palestras, workshops e apresentações de
              projetos tecnológicos.
            </p>
          </article>

          <article className={styles.eventCard}>
            <div className={styles.eventMeta}>
              <span>1º Semestre 2026 • FATEC SJC</span>
            </div>
            <h3>Maratona de Programação FATEC 2026</h3>
            <p>
              Competição de programação do 1º semestre de 2026 promovida pela
              FATEC São José dos Campos.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
