"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FaGithub,
  FaLinkedin,
  FaSearch,
  FaExternalLinkAlt,
  FaTimes,
} from "react-icons/fa";
import { profileData, meusProjetos } from "../data/portfolioData";
import styles from "./AppChrome.module.css";

export default function AppChrome({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copiado para a área de transferência`);
      setPaletteOpen(false);
    } catch {
      showToast(`Contato: ${text}`);
    }
  };

  const commands = [
    {
      group: "Navegação",
      label: "Ir para Início",
      hint: "/",
      action: () => {
        router.push("/");
        setPaletteOpen(false);
      },
    },
    {
      group: "Navegação",
      label: "Ver projetos",
      hint: "/projetos",
      action: () => {
        router.push("/projetos");
        setPaletteOpen(false);
      },
    },
    {
      group: "Navegação",
      label: "Sobre mim & Stack",
      hint: "/introducao",
      action: () => {
        router.push("/introducao");
        setPaletteOpen(false);
      },
    },
    ...meusProjetos.map((proj) => ({
      group: "Projetos",
      label: `${proj.titulo} (${proj.semestre})`,
      hint: "Projeto",
      action: () => {
        router.push(`/projetos#${proj.id}`);
        setPaletteOpen(false);
      },
    })),
    {
      group: "Contato & Redes",
      label: `Copiar E-mail (${profileData.email})`,
      hint: "Copiar",
      action: () => copyText(profileData.email, "E-mail"),
    },
    {
      group: "Contato & Redes",
      label: `Copiar Telefone (${profileData.telefone})`,
      hint: "Copiar",
      action: () => copyText(profileData.telefone, "Telefone"),
    },
    {
      group: "Contato & Redes",
      label: "Abrir GitHub (@vinislvleite)",
      hint: "Externo",
      action: () => {
        window.open(profileData.github, "_blank", "noopener,noreferrer");
        setPaletteOpen(false);
      },
    },
    {
      group: "Contato & Redes",
      label: "Abrir LinkedIn (Vinícius Leite)",
      hint: "Externo",
      action: () => {
        window.open(profileData.linkedin, "_blank", "noopener,noreferrer");
        setPaletteOpen(false);
      },
    },
    {
      group: "Certificações",
      label: "Certificado Power BI — Introdução à Análise de Dados",
      hint: "PDF",
      action: () => {
        window.open("/certificados/Certificado1.pdf", "_blank", "noopener,noreferrer");
        setPaletteOpen(false);
      },
    },
  ];

  const filteredCommands = commands.filter(
    (cmd) =>
      cmd.label.toLowerCase().includes(query.toLowerCase()) ||
      cmd.group.toLowerCase().includes(query.toLowerCase())
  );

  const grouped = filteredCommands.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  return (
    <div className={styles.shell}>
      <div className="portfolio-backdrop" aria-hidden="true" />

      {/* Floating Glass Navbar */}
      <header className={styles.headerWrap}>
        <nav className={styles.navbar} aria-label="Navegação principal">
          <Link href="/" className={styles.brand}>
            <span className={styles.brandDot} />
            <span className={styles.brandName}>vinícius</span>
            <span className={styles.brandMono}>.dev</span>
          </Link>

          <div className={styles.navLinks}>
            <Link
              href="/"
              className={`${styles.navLink} ${pathname === "/" ? styles.active : ""}`}
            >
              Início
            </Link>
            <Link
              href="/projetos"
              className={`${styles.navLink} ${
                pathname?.startsWith("/projetos") ? styles.active : ""
              }`}
            >
              Projetos
              <span className={styles.countPill}>{meusProjetos.length}</span>
            </Link>
            <Link
              href="/introducao"
              className={`${styles.navLink} ${
                pathname?.startsWith("/introducao") ? styles.active : ""
              }`}
            >
              Sobre &amp; Stack
            </Link>
          </div>

          <div className={styles.navActions}>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setPaletteOpen(true);
              }}
              className={styles.cmdButton}
              title="Abrir menu rápido (Ctrl + K)"
            >
              <FaSearch className={styles.cmdIcon} />
              <span className={styles.cmdLabel}>Buscar</span>
              <kbd className={styles.kbd}>Ctrl K</kbd>
            </button>

            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconLink}
              aria-label="GitHub"
              title="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconLink}
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <div className={styles.mainContent}>{children}</div>

      {/* Modern Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrandCol}>
            <div className={styles.footerTitleRow}>
              <span className={styles.statusDot} />
              <strong>Vinícius Leite</strong>
              <span className={styles.footerRole}>• Full-Stack Developer</span>
            </div>
            <p className={styles.footerSub}>
              {profileData.semestreAtual} • {profileData.localizacao}
            </p>
          </div>

          <div className={styles.footerActions}>
            <button
              type="button"
              onClick={() => copyText(profileData.email, "E-mail")}
              className={styles.footerChip}
            >
              <span>{profileData.email}</span>
            </button>
            <button
              type="button"
              onClick={() => copyText(profileData.telefone, "Telefone")}
              className={styles.footerChip}
            >
              <span>{profileData.telefoneExibicao}</span>
            </button>
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerChip}
            >
              <FaGithub />
              <span>GitHub</span>
              <FaExternalLinkAlt className={styles.tinyIcon} />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerChip}
            >
              <FaLinkedin />
              <span>LinkedIn</span>
              <FaExternalLinkAlt className={styles.tinyIcon} />
            </a>
          </div>
        </div>
      </footer>

      {/* Global Toast */}
      {toast && (
        <div className={styles.toast} role="status">
          <span className={styles.toastDot} />
          <span>{toast}</span>
        </div>
      )}

      {/* Command Palette Modal (Ctrl+K) */}
      {paletteOpen && (
        <div
          className={styles.paletteOverlay}
          onClick={() => setPaletteOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Menu rápido de comandos"
        >
          <div
            className={styles.paletteModal}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.paletteHeader}>
              <FaSearch className={styles.paletteSearchIcon} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ir para projeto, copiar contato, abrir GitHub..."
                className={styles.paletteInput}
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                className={styles.paletteClose}
                aria-label="Fechar"
              >
                <FaTimes />
              </button>
            </div>

            <div className={styles.paletteBody}>
              {Object.keys(grouped).length === 0 ? (
                <p className={styles.paletteEmpty}>
                  Nenhum resultado encontrado para &ldquo;{query}&rdquo;.
                </p>
              ) : (
                Object.entries(grouped).map(([groupName, items]) => (
                  <div key={groupName} className={styles.paletteGroup}>
                    <div className={styles.paletteGroupTitle}>{groupName}</div>
                    {items.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={item.action}
                        className={styles.paletteItem}
                      >
                        <span className={styles.paletteItemLeft}>
                          <span className={styles.paletteItemBullet} />
                          <span>{item.label}</span>
                        </span>
                        <span className={styles.paletteItemHint}>
                          {item.hint}
                        </span>
                      </button>
                    ))}
                  </div>
                ))
              )}
            </div>

            <div className={styles.paletteFooter}>
              <span>
                Pressione <kbd>ESC</kbd> para fechar
              </span>
              <span>Portfólio • 2026</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
