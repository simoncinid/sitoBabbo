import React from 'react';
import styles from './MaiSenzaManutenzione.module.css';

const MaiSenzaManutenzione = () => (
  <section className={styles.section} id="mai-senza-manutenzione">
    <div className={styles.intro}>
      <p className={styles.eyebrow}>02 · Osservare</p>
      <h2 className="section-heading">Impara a osservare<br />prima di intervenire.</h2>
      <p className={styles.lead}>
        Fotografie reali, punti critici cerchiati e numerati.
        Il controllo visivo è il primo passo del metodo: capire dove guardare.
      </p>
      <div className={styles.metric}>
        <strong className={styles.metricValue}>3</strong>
        <span className={styles.metricText}>
          punti da osservare subito su un terrazzo piastrellato: ringhiera, fughe e scarico.
        </span>
      </div>
    </div>

    <div className={styles.comparison}>
      <article>
        <div className={styles.comparisonImage}>
          <img
            src="/assets/osservazione/terrazzo-punti-critici.jpg"
            alt="Terrazzo piastrellato con tre punti critici cerchiati: fissaggio ringhiera, fughe e scarico"
          />
        </div>
        <div className={styles.cardCopy}>
          <p className={styles.cardEyebrow}>Terrazzo</p>
          <h3>Tu cosa osservi?</h3>
          <p>Fissaggio della ringhiera, fughe della pavimentazione e raccordo con lo scarico.</p>
        </div>
      </article>
      <article className={styles.darkCard}>
        <div className={styles.comparisonImage}>
          <img
            src="/assets/osservazione/guaina-punti-critici.jpg"
            alt="Copertura con guaina bituminosa e quattro punti critici cerchiati: bolle, sormonti, risvolti e scarico"
          />
        </div>
        <div className={styles.cardCopy}>
          <p className={`${styles.cardEyebrow} ${styles.cardEyebrowDark}`}>Guaina</p>
          <h3>Stessi occhi, altro supporto</h3>
          <p>Sormonti, rigonfiamenti, risvolti verticali e scarichi: osserva prima di scegliere.</p>
        </div>
      </article>
    </div>

    <div className={styles.cta}>
      <p><strong>Il controllo visivo non sostituisce una diagnosi tecnica:</strong> serve a non intervenire alla cieca.</p>
      <a
        className="button-primary"
        href="https://wa.me/393938657606?text=Ciao Mauro! Vorrei capire cosa osservare sulla mia copertura."
        target="_blank"
        rel="noreferrer"
      >
        Valuta cosa osservare
      </a>
    </div>
  </section>
);

export default MaiSenzaManutenzione;
