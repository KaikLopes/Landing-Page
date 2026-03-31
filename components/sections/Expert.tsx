"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./Expert.module.css";

const stats = [
  { value: 5000, suffix: "+", label: "Sorrisos transformados" },
  { value: 15, suffix: "+", label: "Anos de experiência" },
  { value: 98, suffix: "%", label: "Satisfação" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const step = target / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <span ref={ref}>
      {count.toLocaleString("pt-BR")}{suffix}
    </span>
  );
}

export function Expert() {
  return (
    <section id="sobre" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.imageCol}>
            <div className={styles.imageWrap}>
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80"
                alt="Dr. Rafael Mendes"
                className={styles.image}
              />
              <div className={styles.imageGradient} />
            </div>
            <div className={styles.accreditation}>
              <div className={styles.accBadge}>
                <span className={styles.accBadgeText}>ABO</span>
              </div>
              <div className={styles.accInfo}>
                <p className={styles.accTitle}>Membro Ativo</p>
                <p className={styles.accSub}>Associação Brasileira de Odontologia</p>
              </div>
            </div>
          </div>

          <div className={styles.content}>
            <span className="text-label">Sobre</span>
            <h2 className={styles.name}>Dr. Rafael Mendes</h2>
            <p className={styles.role}>Especialista em Implantodontia e Estética Dental</p>
            <p className={styles.bio}>
              Com mais de 15 anos de experiência, o Dr. Rafael é reconhecido pela
              excelência em procedimentos estéticos e implantodontia. Formado pela
              USP, com especializações nos Estados Unidos e Europa, combina precisão
              científica com sensibilidade artística para criar sorrisos que
              transformam vidas.
            </p>

            <div className={styles.stats}>
              {stats.map((s) => (
                <div key={s.label} className={styles.stat}>
                  <p className={styles.statNum}>
                    <Counter target={s.value} suffix={s.suffix} />
                  </p>
                  <p className={styles.statLabel}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
