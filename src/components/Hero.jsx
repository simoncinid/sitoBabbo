import React from 'react';
import { Link } from 'react-scroll';
import styles from './Hero.module.css';

const Hero = () => (
  <section className={styles.hero} id="home">
    <div className={styles.copyColumn}>
      <div className={styles.copy}>
        <p className="eyebrow">Mai Senza Metodo · Mauro Simoncini</p>
        <h1 className="display-title">Prima di impermeabilizzare,<br />impara a osservare.</h1>
        <p className={styles.subtitle}>
          Riconosci i punti critici del terrazzo prima di scegliere
          prodotto o intervento.
        </p>
        <div className={styles.actions}>
          <Link to="mai-senza-consigli" smooth duration={550} offset={-96} className="button-primary">
            Impara a osservare
          </Link>
          <a
            className="button-secondary"
            href="https://www.amazon.it/dp/B0HQPGQXMF"
            target="_blank"
            rel="noreferrer"
          >
            Acquista la guida
          </a>
        </div>
        <img
          src="/assets/mauro/heromauro.png"
          alt=""
          aria-hidden="true"
          draggable="false"
          decoding="async"
          className={styles.copyBucket}
        />
      </div>
    </div>

    <div className={styles.productSequence}>
      <div className={styles.productStage}>
        <div className={styles.productHeroCopy}>
          <h2><span>Il metodo</span> <em>pratico</em></h2>
          <div className={styles.productActions}>
            <Link to="mai-senza-esperienza" smooth duration={550} offset={-96} className="button-primary">
              Vedi i casi
            </Link>
            <a
              className="button-secondary"
              href="https://wa.me/393938657606?text=Ciao Mauro! Vorrei capire cosa osservare sulla mia copertura."
              target="_blank"
              rel="noreferrer"
            >
              Chiedi consiglio
            </a>
          </div>
        </div>

        <div className={styles.bucketSequence}>
          <div
            className={`${styles.bucketMedia} ${styles.videoFrame} ${styles.mediaReady}`}
          >
            <div className={styles.hotspotStage}>
              <img
                className={styles.bucketVideo}
                src="/assets/osservazione/terrazzo-punti-critici.jpg"
                alt="Terrazzo piastrellato con tre punti critici cerchiati: fissaggio ringhiera, fughe e scarico"
                decoding="async"
              />
              {[
                { id: '1', className: styles.hotspotOne, label: 'Fissaggio ringhiera' },
                { id: '2', className: styles.hotspotTwo, label: 'Fughe pavimentazione' },
                { id: '3', className: styles.hotspotThree, label: 'Raccordo scarico' },
              ].map((spot) => (
                <a
                  key={spot.id}
                  href="#casi-reali-foto"
                  className={`${styles.hotspot} ${spot.className}`}
                  aria-label={`${spot.label}: clicca per capire`}
                  onClick={(event) => {
                    event.preventDefault();
                    const target = document.getElementById('casi-reali-foto');
                    if (!target) return;
                    const navOffset = 112;
                    const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
                    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
                  }}
                >
                  <span className={styles.hotspotTip}>Clicca per capire</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className={styles.pillars}>
      <Link to="mai-senza-consigli" smooth duration={550} offset={-96} className={styles.pillar}>
        <span>01</span>
        <strong>Osservare</strong>
        <small>Capire prima di intervenire</small>
      </Link>
      <Link to="mai-senza-manutenzione" smooth duration={550} offset={-96} className={styles.pillar}>
        <span>02</span>
        <strong>Comprendere</strong>
        <small>Riconoscere i punti critici</small>
      </Link>
      <Link to="mai-senza-esperienza" smooth duration={550} offset={-96} className={styles.pillar}>
        <span>03</span>
        <strong>Decidere</strong>
        <small>Solo dopo aver capito</small>
      </Link>
    </div>
  </section>
);

export default Hero;
