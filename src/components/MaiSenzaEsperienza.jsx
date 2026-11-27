import React from 'react';
import { Link } from 'react-router-dom';
import styles from './MaiSenzaEsperienza.module.css';

const cases = [
  {
    title: 'Fissaggio ringhiera',
    problem: 'Piastra e bulloni esposti',
    solution: 'Osservazione del punto critico',
    result: 'Capire prima di impermeabilizzare',
    time: 'Dettaglio 01',
    slug: 'use-case-lastrico-solare-senza-demolire',
    image: '/assets/osservazione/fissaggio-ringhiera.jpg',
    alt: 'Fissaggio della ringhiera al pavimento con punto critico cerchiato e numerato',
  },
  {
    title: 'Soglie e raccordi',
    problem: 'Giunto soglia-parete a rischio',
    solution: 'Lettura del dettaglio costruttivo',
    result: 'Individuare da dove può entrare acqua',
    time: 'Dettaglio 02',
    slug: 'use-case-lamiere-coibentate-protette',
    image: '/assets/osservazione/soglia-raccordo.jpg',
    alt: 'Soglia della porta e raccordo a parete con punto critico cerchiato e numerato',
  },
  {
    title: 'Guaina bituminosa',
    problem: 'Bolle, sormonti e risvolti',
    solution: 'Checklist visiva della membrana',
    result: 'Osservare ogni elemento in sicurezza',
    time: 'Dettaglio 03',
    slug: 'use-case-guaina-bituminosa-rinnovata',
    image: '/assets/osservazione/guaina-punti-critici.jpg',
    alt: 'Copertura con guaina bituminosa e punti critici cerchiati e numerati',
  },
];

const MaiSenzaEsperienza = () => (
  <section className={styles.section} id="mai-senza-esperienza">
    <div className="site-container">
      <header className={styles.header}>
        <p className={styles.eyebrow}>03 · Casi reali</p>
        <h2 className="section-heading">Fotografie di cantiere,<br />non immagini decorative.</h2>
        <p>
          Terrazzi, coperture, ringhiere e soglie: i punti critici cerchiati e numerati
          sono la prova del metodo. Niente secchi in primo piano, niente operai generici.
        </p>
      </header>

      <div className={styles.grid} id="casi-reali-foto">
        {cases.map((item, index) => (
          <Link className={styles.card} to={`/novita/${item.slug}`} key={item.title}>
            <div className={styles.caseImage}>
              <img src={item.image} alt={item.alt} />
            </div>
            <div className={styles.cardBody}>
              <div className={styles.cardTopline}>
                <span>Caso 0{index + 1}</span>
                <span>{item.time}</span>
              </div>
              <h3>{item.title}</h3>
              <dl>
                <div><dt>Partenza</dt><dd>{item.problem}</dd></div>
                <div><dt>Metodo</dt><dd>{item.solution}</dd></div>
                <div><dt>Risultato</dt><dd>{item.result}</dd></div>
              </dl>
              <span className={styles.readCase}>
                Leggi il caso completo <span aria-hidden="true">›</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default MaiSenzaEsperienza;
