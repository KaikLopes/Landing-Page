"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./FAQ.module.css";

const faqItems = [
  {
    q: "Quanto tempo dura o tratamento com lentes de contato dental?",
    a: "O tratamento completo varia de 7 a 14 dias, incluindo consultas de planejamento, preparação dos dentes e cimentação definitiva.",
  },
  {
    q: "Implantes dentários são seguros?",
    a: "Sim. Com taxa de sucesso superior a 95%, usamos materiais de titânio biocompatíveis que se integram naturalmente ao osso.",
  },
  {
    q: "O tratamento é doloroso?",
    a: "Com técnicas modernas de anestesia e sedação, o desconforto é mínimo. A maioria dos pacientes relata apenas um leve incômodo nos dias seguintes.",
  },
  {
    q: "Quais formas de pagamento são aceitas?",
    a: "Aceitamos cartão de crédito, débito, transferência bancária e financiamento em até 24x sem juros. Descontos para pagamento à vista.",
  },
  {
    q: "Como funciona o agendamento?",
    a: "Agende pelo WhatsApp, telefone ou formulário do site. A primeira consulta inclui avaliação completa e radiografias digitais.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="text-label">FAQ</span>
          <h2 className={styles.title}>Perguntas Frequentes</h2>
        </div>

        <div className={styles.list}>
          {faqItems.map((item, i) => (
            <div
              key={i}
              className={`${styles.item} ${openIndex === i ? styles.open : ""}`}
            >
              <button
                className={styles.question}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span>{item.q}</span>
                <ChevronDown
                  size={20}
                  className={styles.icon}
                  strokeWidth={1.5}
                />
              </button>
              <div className={styles.answer}>
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
