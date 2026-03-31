"use client";

import { MessageCircle } from "lucide-react";
import styles from "./FinalCTA.module.css";

export function FinalCTA() {
  return (
    <section id="agendar" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.glow} />
        <span className="text-label">Comece agora</span>
        <h2 className={styles.title}>
          Seu sorriso<br />
          <span className={styles.accent}>perfeito</span><br />
          espera por você
        </h2>
        <p className={styles.subtitle}>
          Agende uma consulta e descubra como podemos transformar
          seu sorriso com técnicas de última geração.
        </p>
        <div className={styles.actions}>
          <a href="#contato" className="btn-primary">
            <MessageCircle size={18} strokeWidth={1.5} />
            Agendar pelo WhatsApp
          </a>
          <a href="tel:+5511999999999" className="btn-secondary">
            Ligar Agora
          </a>
        </div>
        <div className={styles.trust}>
          <span>Consulta sem compromisso</span>
          <span>Avaliação personalizada</span>
          <span>Resultados comprovados</span>
        </div>
      </div>
    </section>
  );
}
