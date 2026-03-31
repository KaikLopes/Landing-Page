"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import styles from "./Footer.module.css";

const links = [
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Tecnologia", href: "#tecnologia" },
  { label: "Sobre", href: "#sobre" },
  { label: "FAQ", href: "#faq" },
];

export function Footer() {
  return (
    <footer id="contato" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoMark}>DR</span>
              <span className={styles.logoText}>Rafael Mendes</span>
            </div>
            <p className={styles.tagline}>
              Odontologia premium em São Paulo. Transformando sorrisos com
              excelência há mais de 15 anos.
            </p>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Links</h4>
            <ul className={styles.colList}>
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={styles.colLink}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Contato</h4>
            <ul className={styles.colList}>
              <li className={styles.contactItem}>
                <MapPin size={15} strokeWidth={1.5} className={styles.contactIcon} />
                <span>Av. Paulista, 1578 — São Paulo</span>
              </li>
              <li className={styles.contactItem}>
                <Phone size={15} strokeWidth={1.5} className={styles.contactIcon} />
                <a href="tel:+5511999999999" className={styles.colLink}>(11) 99999-9999</a>
              </li>
              <li className={styles.contactItem}>
                <Mail size={15} strokeWidth={1.5} className={styles.contactIcon} />
                <a href="mailto:contato@drrafael.com.br" className={styles.colLink}>
                  contato@drrafael.com.br
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Horários</h4>
            <ul className={styles.colList}>
              <li className={styles.scheduleItem}>
                <span>Seg — Sex</span>
                <span>9h — 19h</span>
              </li>
              <li className={styles.scheduleItem}>
                <span>Sábado</span>
                <span>9h — 14h</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} Dr. Rafael Mendes. Todos os direitos reservados.
          </p>
          <p className={styles.demo}>
            Este site é um projeto demonstrativo. Todas as informações são fictícias.
          </p>
          <div className={styles.legal}>
            <a href="#" className={styles.legalLink}>Política de Privacidade</a>
            <a href="#" className={styles.legalLink}>Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
