import React, { useState } from 'react';
import styles from './FAQ.module.css';

const questions = [
  {
    question: 'Da dove può entrare acqua in un terrazzo?',
    answer: 'Spesso da fissaggi delle ringhiere, fughe deteriorate, soglie, giunti e raccordi con lo scarico. Prima di impermeabilizzare, osserva questi punti critici.',
  },
  {
    question: 'Cosa controllare su una guaina bituminosa?',
    answer: 'Sormonti della membrana, rigonfiamenti, risvolti verticali, fessure visibili, scarichi e ristagni. Osserva ogni elemento in condizioni di sicurezza.',
  },
  {
    question: 'Posso impermeabilizzare senza togliere le piastrelle?',
    answer: 'In alcuni casi sì, ma solo dopo aver compreso il problema. Il controllo visivo non sostituisce una diagnosi tecnica: serve a non intervenire alla cieca.',
  },
  {
    question: 'Quando le fughe diventano un punto critico?',
    answer: 'Quando sono mancanti, crepate o scure per umidità. L’acqua può infiltrarsi sotto la pavimentazione e raggiungere lo strato impermeabile o la struttura.',
  },
  {
    question: 'Cosa controllare prima di acquistare un impermeabilizzante?',
    answer: 'Supporto, punti critici, ristagni e dettaglio costruttivo. Il prodotto giusto viene dopo l’osservazione: prima capisci, poi scegli.',
  },
];

const FAQ = () => {
  const [active, setActive] = useState(0);

  return (
    <section className={styles.section} id="faq">
      <div className="site-container">
        <header className={styles.header}>
          <p className="eyebrow">Domande frequenti</p>
          <h2 className="section-heading">Risposte chiare.<br />Prima di intervenire.</h2>
        </header>
        <div className={styles.layout}>
          <div className={styles.list}>
            {questions.map((item, index) => (
              <article className={`${styles.item} ${active === index ? styles.active : ''}`} key={item.question}>
                <button
                  type="button"
                  aria-expanded={active === index}
                  onClick={() => setActive(active === index ? -1 : index)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{active === index ? '−' : '+'}</span>
                </button>
                <div className={styles.answer}>
                  <p>{item.answer}</p>
                </div>
              </article>
            ))}
          </div>
          <aside className={styles.aside}>
            <span>Non trovi il tuo dubbio?</span>
            <h3>Ogni caso parte da un’osservazione.</h3>
            <p>Mandami due righe e, se puoi, una foto dei punti critici.</p>
            <a
              className="button-primary"
              href="https://wa.me/393938657606?text=Ciao Mauro! Ho una domanda su cosa osservare sulla mia copertura."
              target="_blank"
              rel="noreferrer"
            >
              Fai la tua domanda
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
