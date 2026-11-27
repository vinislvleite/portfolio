"use client";

import React, { useState, useEffect } from "react";
import styles from "./App.module.css";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaTimes,
} from "react-icons/fa";
import { meusProjetos } from "../../data/portfolioData";

const filtrosDisponiveis = [
  "Todos",
  "Full-Stack",
  "IoT & Dados",
  "Node / Next.js",
  "Java / Spring",
];

function ProjectCarousel({ imagens, legendas, titulo, onExpand }) {
  const [currentIdx, setCurrentIdx] = useState(0);

  if (!imagens || imagens.length === 0) return null;

  const nextSlide = () => {
    setCurrentIdx((prev) => (prev === imagens.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIdx((prev) => (prev === 0 ? imagens.length - 1 : prev - 1));
  };

  const legendaAtual =
    legendas && legendas[currentIdx]
      ? legendas[currentIdx]
      : `Visualização ${currentIdx + 1} — ${titulo}`;

  return (
    <div className={styles.mediaWrapper}>
      <div className={styles.browserTop}>
        <div className={styles.windowDots}>
          <span className={styles.dotR} />
          <span className={styles.dotY} />
          <span className={styles.dotG} />
        </div>
        <span className={styles.slideCounter}>
          Tela {currentIdx + 1} de {imagens.length}
        </span>
        <button
          type="button"
          onClick={() => onExpand(imagens, legendas, currentIdx, titulo)}
          className={styles.expandBtn}
          title="Ampliar imagem em tela cheia"
        >
          <FaExpand />
          <span>Ampliar</span>
        </button>
      </div>

      <div className={styles.carouselViewport}>
        <img
          src={imagens[currentIdx]}
          alt={legendaAtual}
          className={styles.carouselImage}
          onClick={() => onExpand(imagens, legendas, currentIdx, titulo)}
        />

        {imagens.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              className={`${styles.carouselBtn} ${styles.prev}`}
              aria-label="Imagem anterior"
            >
              <FaChevronLeft />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className={`${styles.carouselBtn} ${styles.next}`}
              aria-label="Próxima imagem"
            >
              <FaChevronRight />
            </button>
          </>
        )}
      </div>

      <div className={styles.carouselFooter}>
        <p className={styles.captionText}>{legendaAtual}</p>
        {imagens.length > 1 && (
          <div className={styles.indicators}>
            {imagens.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Ir para tela ${i + 1}`}
                className={`${styles.indicator} ${
                  i === currentIdx ? styles.activeIndicator : ""
                }`}
                onClick={() => setCurrentIdx(i)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjetosPage() {
  const [filtroAtivo, setFiltroAtivo] = useState("Todos");
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (!lightbox) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((prev) => ({
          ...prev,
          idx: prev.idx === prev.imagens.length - 1 ? 0 : prev.idx + 1,
        }));
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) => ({
          ...prev,
          idx: prev.idx === 0 ? prev.imagens.length - 1 : prev.idx - 1,
        }));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const projetosFiltrados =
    filtroAtivo === "Todos"
      ? meusProjetos
      : meusProjetos.filter((p) => p.categorias?.includes(filtroAtivo));

  return (
    <main className={styles.pageWrap}>
      <header className={styles.pageHeader}>
        <span className={styles.eyebrow}>PORTFÓLIO</span>
        <h1 className={styles.title}>Meus Projetos</h1>
        <p className={styles.subtitle}>
          Soluções desenvolvidas em ciclos ágeis (Scrum) para parceiros reais em
          parceria com a FATEC São José dos Campos — do levantamento de requisitos
          à entrega em nuvem com testes automatizados.
        </p>

        <div className={styles.filterBar} role="tablist" aria-label="Filtrar projetos">
          {filtrosDisponiveis.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFiltroAtivo(cat)}
              className={`${styles.filterChip} ${
                filtroAtivo === cat ? styles.filterActive : ""
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className={styles.projectsStack}>
        {projetosFiltrados.map((projeto) => (
          <article
            key={projeto.id}
            id={projeto.id}
            className={`${styles.caseCard} ${
              projeto.destaque ? styles.caseCardFeatured : ""
            }`}
          >
            {/* Top Header */}
            <div className={styles.caseTopBar}>
              <div className={styles.metaBadges}>
                {projeto.destaque && (
                  <span className={styles.highlightBadge}>{projeto.badge}</span>
                )}
                <span className={styles.semesterBadge}>{projeto.semestre}</span>
                <span className={styles.partnerBadge}>
                  Parceiro: <strong>{projeto.parceiro}</strong>
                </span>
                <span className={styles.teamBadge}>{projeto.equipe}</span>
              </div>

              <div className={styles.repoLinksGroup}>
                {projeto.linksExtras?.map((extra) => (
                  <a
                    key={extra.url}
                    href={extra.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.secondaryRepoBtn}
                  >
                    <FaGithub />
                    <span>{extra.label}</span>
                  </a>
                ))}
                <a
                  href={projeto.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryRepoBtn}
                >
                  <FaGithub />
                  <span>Ver Código / Projeto</span>
                  <FaExternalLinkAlt className={styles.extSmall} />
                </a>
              </div>
            </div>

            <div className={styles.caseHeadlineBlock}>
              <h2 className={styles.caseTitle}>{projeto.titulo}</h2>
              <p className={styles.caseLead}>{projeto.descricao}</p>

              <div className={styles.techBadgesWrap}>
                {projeto.tecnologiasLista.map((tech) => (
                  <span key={tech} className={styles.techPill}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Carousel */}
            <ProjectCarousel
              imagens={projeto.imagens}
              legendas={projeto.legendasImagens}
              titulo={projeto.titulo}
              onExpand={(imgs, legs, idx, tit) =>
                setLightbox({ imagens: imgs, legendas: legs, idx, titulo: tit })
              }
            />

            {/* 4-Pillar Engineering Breakdown */}
            <div className={styles.pillarsGrid}>
              <div className={styles.pillarBox}>
                <div className={styles.pillarHeader}>
                  <span className={styles.pillarBar} />
                  <h3>Problema Identificado</h3>
                </div>
                <p>{projeto.problemaIdentificado}</p>
              </div>

              <div className={styles.pillarBox}>
                <div className={styles.pillarHeader}>
                  <span className={styles.pillarBar} />
                  <h3>Solução Desenvolvida</h3>
                </div>
                <p>{projeto.solucao}</p>
              </div>

              <div className={styles.pillarBox}>
                <div className={styles.pillarHeader}>
                  <span className={styles.pillarBar} />
                  <h3>Desafios Técnicos</h3>
                </div>
                <p>{projeto.desafios}</p>
              </div>

              <div className={styles.pillarBox}>
                <div className={styles.pillarHeader}>
                  <span className={styles.pillarBar} />
                  <h3>Resultados Obtidos</h3>
                </div>
                <p>{projeto.resultados}</p>
              </div>
            </div>

            {/* Personal Engineering Contributions */}
            {projeto.minhaAtuacao && (
              <div className={styles.contributionBox}>
                <div className={styles.contributionTitleRow}>
                  <span className={styles.pillarBar} />
                  <h3>Minha Atuação &amp; Entregas Diretas</h3>
                </div>
                <ul className={styles.contributionList}>
                  {projeto.minhaAtuacao.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Soft Skills Applied */}
            <div className={styles.softSkillsSection}>
              <div className={styles.softSkillsHeader}>
                <h3>Soft Skills Desenvolvidas</h3>
              </div>
              <div className={styles.softSkillsGrid}>
                {projeto.softSkills.map((skill, i) => (
                  <div key={i} className={styles.softSkillCard}>
                    <strong>{skill.nome}</strong>
                    <span>{skill.descricao}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <div
          className={styles.lightboxOverlay}
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada"
        >
          <div
            className={styles.lightboxInner}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.lightboxTop}>
              <div>
                <strong>{lightbox.titulo}</strong>
                <span className={styles.lightboxSub}>
                  {lightbox.legendas?.[lightbox.idx] ||
                    `Imagem ${lightbox.idx + 1}`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className={styles.lightboxClose}
                aria-label="Fechar visualização"
              >
                <FaTimes />
              </button>
            </div>

            <div className={styles.lightboxStage}>
              <img
                src={lightbox.imagens[lightbox.idx]}
                alt={lightbox.titulo}
                className={styles.lightboxImg}
              />

              {lightbox.imagens.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) => ({
                        ...prev,
                        idx:
                          prev.idx === 0
                            ? prev.imagens.length - 1
                            : prev.idx - 1,
                      }))
                    }
                    className={`${styles.carouselBtn} ${styles.prev}`}
                    style={{ opacity: 1 }}
                  >
                    <FaChevronLeft />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) => ({
                        ...prev,
                        idx:
                          prev.idx === prev.imagens.length - 1
                            ? 0
                            : prev.idx + 1,
                      }))
                    }
                    className={`${styles.carouselBtn} ${styles.next}`}
                    style={{ opacity: 1 }}
                  >
                    <FaChevronRight />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
