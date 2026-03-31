"use client";

import { Scan, Zap, Monitor, Shield } from "lucide-react";
import styles from "./Technology.module.css";

const features = [
  {
    icon: Scan,
    title: "Scanner 3D Intraoral",
    description: "Precisão milimétrica para planejamentos digitais perfeitos.",
  },
  {
    icon: Zap,
    title: "Laser Terapêutico",
    description: "Tratamentos menos invasivos com recuperação acelerada.",
  },
  {
    icon: Monitor,
    title: "Planejamento Digital",
    description: "Visualize o resultado antes de iniciar o tratamento.",
  },
  {
    icon: Shield,
    title: "Materiais Premium",
    description: "Apenas os melhores materiais biocompatíveis de fontes internacionais.",
  },
];

export function Technology() {
  return (
    <section id="tecnologia" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.imageCol}>
            <div className={styles.imageWrap}>
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=900&q=80"
                alt="Tecnologia odontológica avançada"
                className={styles.image}
              />
              <div className={styles.badge}>
                <span className={styles.badgeNum}>+15</span>
                <span className={styles.badgeText}>Anos de inovação</span>
              </div>
            </div>
          </div>

          <div className={styles.contentCol}>
            <span className="text-label">Tecnologia</span>
            <h2 className={styles.title}>
              Equipamentos de<br />
              <span className={styles.accent}>última geração</span>
            </h2>
            <p className={styles.desc}>
              Combinamos técnicas comprovadas com tecnologia de ponta para oferecer
              tratamentos mais precisos, menos invasivos e com resultados superiores.
            </p>

            <div className={styles.features}>
              {features.map((f) => (
                <div key={f.title} className={styles.feature}>
                  <div className={styles.featureIcon}>
                    <f.icon size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className={styles.featureTitle}>{f.title}</h4>
                    <p className={styles.featureDesc}>{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
