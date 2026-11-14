import CarruselServicios from "./CarruselServicios";
import { SERVICE_IMG } from "./scene/ServiceScenes";
import { SERVICIOS } from "@/lib/data";
import styles from "./ServiciosDetalle.module.css";

export default function ServiciosDetalle() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className={`container-x ${styles.section}`}>
      <div className={styles.masthead}>
        <h2 id="servicios-titulo" className={`editorial-label ${styles.label}`}>
          Servicios
        </h2>
        <nav aria-label="Tipos de servicios" className={styles.navigation}>
          <a href="#importacion">Importación <span aria-hidden="true">↓</span></a>
          <a href="#exportacion">Exportación <span aria-hidden="true">↓</span></a>
        </nav>
      </div>

      <section id="importacion" aria-labelledby="importacion-titulo">
        <h3 id="importacion-titulo" className={styles.title}>
          Decidí antes de <em>importar.</em>
        </h3>
        <CarruselServicios
          etiqueta="Servicios de importación"
          servicios={SERVICIOS}
          imagenes={SERVICE_IMG}
        />
      </section>

      <section id="exportacion" aria-labelledby="exportacion-titulo" className={styles.export}>
        <h3 id="exportacion-titulo">Exportación</h3>
        <a href="#contacto">
          Consultar por exportación <span aria-hidden="true">↗</span>
        </a>
      </section>
    </section>
  );
}
