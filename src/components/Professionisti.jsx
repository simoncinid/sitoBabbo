import React from 'react';
import styles from './Professionisti.module.css';

const points = [
  ['Imprese', 'Supporto per leggere i punti critici in cantiere prima di proporre un intervento.'],
  ['Amministratori', 'Un metodo chiaro per valutare segnalazioni e capire quando serve una diagnosi tecnica.'],
  ['Progettisti', 'Osservazione indipendente dai marchi, utile per confrontare soluzioni e dettagli costruttivi.'],
];

const Professionisti = () => (
  <section className={styles.section} id="professionisti" aria-labelledby="professionisti-title">
    <div className="site-container">
      <header className={styles.header}>
        <p className="eyebrow">Percorso dedicato</p>
        <h2 id="professionisti-title" className="section-heading">
          Per imprese, amministratori<br />e progettisti.
        </h2>
        <p className={styles.lead}>
          Stesso metodo, linguaggio tecnico. Separato dal percorso per i privati:
          qui si parla di lettura critica, dettagli e decisioni condivise.
        </p>
      </header>

      <div className={styles.grid}>
        {points.map(([title, copy]) => (
          <article className={styles.card} key={title}>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>

      <div className={styles.cta}>
        <p>Hai un caso da valutare con un professionista?</p>
        <a
          className="button-primary"
          href="https://wa.me/393938657606?text=Ciao Mauro! Ti contatto come professionista per un confronto tecnico."
          target="_blank"
          rel="noreferrer"
        >
          Parliamone da professionista
        </a>
      </div>
    </div>
  </section>
);

export default Professionisti;
