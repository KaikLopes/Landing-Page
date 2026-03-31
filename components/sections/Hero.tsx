"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

export function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = [titleRef.current, subtitleRef.current, ctaRef.current];
    elements.forEach((el, i) => {
      if (el) {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        setTimeout(() => {
          if (el) {
            el.style.transition = "opacity 1s ease, transform 1s ease";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          }
        }, 200 + i * 150);
      }
    });
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <span className="text-label">Odontologia de Excelência</span>

        <h1 ref={titleRef} className={styles.title}>
          A arte de<br />
          <span className={styles.highlight}>transformar</span><br />
          sorrisos
        </h1>

        <p ref={subtitleRef} className={styles.subtitle}>
          Tratamentos odontológicos de alto padrão,<br className={styles.br} />
          desenvolvidos com precisão e cuidado.
        </p>

        <div ref={ctaRef} className={styles.ctaGroup}>
          <a href="#agendar" className="btn-primary">
            Agendar Consulta
          </a>
          <a href="#tratamentos" className="btn-secondary">
            Conhecer Tratamentos
          </a>
        </div>
      </div>

    </section>
  );
}
