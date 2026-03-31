"use client";

import styles from "./SocialProof.module.css";

const certifications = [
  { abbrev: "ABO", name: "Associação Brasileira de Odontologia" },
  { abbrev: "EAED", name: "Academia Europeia de Odontologia Estética" },
  { abbrev: "ICOI", name: "International Congress of Oral Implantologists" },
  { abbrev: "IVL", name: "Provider Autorizado Invisalign" },
  { abbrev: "SBO", name: "Sociedade Brasileira de Odontologia" },
];

export function SocialProof() {
  return (
    <section className={styles.section}>
      <div className={styles.track}>
        {[...certifications, ...certifications].map((cert, i) => (
          <div key={i} className={styles.item}>
            <span className={styles.badge}>{cert.abbrev}</span>
            <span className={styles.name}>{cert.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
