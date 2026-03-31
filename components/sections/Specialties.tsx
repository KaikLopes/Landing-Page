"use client";

import { Sparkles, Gem, ArrowUpDown } from "lucide-react";
import styles from "./Specialties.module.css";

const treatments = [
  {
    icon: Sparkles,
    title: "Lentes de Contato Dental",
    description:
      "Coroas ultrafinas de porcelana que transformam completamente a aparência do sorriso com mínima intervenção.",
  },
  {
    icon: Gem,
    title: "Implantes Dentários",
    description:
      "Raízes artificiais de titânio que restauram função e estética com resultados permanentes e naturais.",
  },
  {
    icon: ArrowUpDown,
    title: "Harmonização Orofacial",
    description:
      "Técnicas de rejuvenescimento facial que complementam e realçam os resultados dos tratamentos odontológicos.",
  },
];

export function Specialties() {
  return (
    <section id="tratamentos" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="text-label">Tratamentos</span>
          <h2 className={styles.title}>
            Excelência em cada<br />
            <span className={styles.accent}>especialidade</span>
          </h2>
          <p className={styles.subtitle}>
            Cada tratamento é desenvolvido de forma personalizada,<br />
            Combinando tecnologia de ponta com precisão artística.
          </p>
        </div>

        <div className={styles.grid}>
          {treatments.map((item) => (
            <div key={item.title} className={styles.card}>
              <div className={styles.iconWrap}>
                <item.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
