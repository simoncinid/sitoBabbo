import React from 'react';
import { FiShoppingCart } from 'react-icons/fi';
import styles from './MetodoManual.module.css';

const amazonUrl = 'https://www.amazon.it/dp/B0HQPGQXMF';

export default function MetodoManual() {
  return (
    <section id="manuale" className={styles.section} aria-labelledby="manual-title">
      <div className="site-container">
        <div className={styles.intro}>
          <div className={styles.copy}>
            <p className="eyebrow">La guida pratica</p>
            <h2 id="manual-title" className="section-heading">Mai Senza Metodo.</h2>
            <p className={styles.subtitle}>Prima di impermeabilizzare,<br />osserva.</p>
            <p className={styles.description}>
              La guida pratica per osservare le coperture passo dopo passo:
              riconoscere i punti critici, capire il problema e solo dopo decidere.
              Con schede di controllo e checklist da tenere a portata di mano.
            </p>
            <p className={styles.details}>Guida ebook · Disponibile su Amazon</p>
            <div className={styles.actions}>
              <a
                className="button-primary"
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiShoppingCart aria-hidden="true" /> Acquista ora su Amazon
              </a>
            </div>
          </div>
          <a
            className={styles.cover}
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Acquista Mai Senza Metodo su Amazon"
          >
            <img
              src="/assets/documents/mai-senza-cover.png"
              alt="Copertina della guida Mai Senza Metodo di Mauro Simoncini"
              width="1200"
              height="849"
              loading="lazy"
            />
            <span>
              <FiShoppingCart aria-hidden="true" /> Acquista ora su Amazon{' '}
              <span aria-hidden="true">↗</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
