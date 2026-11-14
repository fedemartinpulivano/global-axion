import { waLink } from "@/lib/data";
import HeroParticles from "./HeroParticles";
import styles from "./Hero.module.css";

function Arrow() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="portada-titulo" className={styles.hero}>
      <HeroParticles />

      <div className={`editorial-wrap ${styles.content}`}>
        <div className={styles.message}>
        <div className={styles.heading}>
          <p className={`editorial-label ${styles.eyebrow}`}>Comercio exterior · Desde 2002</p>
          <h1 id="portada-titulo">
            <span>Su negocio</span>{" "}
            <span>en el mundo.</span>
          </h1>
        </div>

        <div className={styles.intro}>
          <p>Tu equipo de comercio exterior. Te acompañamos en cada decisión para llevar tu negocio al mundo.</p>
          <a
            href={waLink("Hola, quiero solicitar asesoramiento en comercio exterior.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`button-primary ${styles.contact}`}
          >
            Solicitar asesoramiento <span className={styles.contactArrow}><Arrow /></span>
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}
