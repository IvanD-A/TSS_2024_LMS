import { Link } from 'react-router-dom';

import plataformaEducativa from '../PaginaPrincipal/fotos/Contenido.jpeg';
import styles from './PaginaPrincipal.module.css';

export const PaginaPrincipal = () => {
  return (
    <main className={styles.landing}>
      <section className={styles.hero}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>Aprende haciendo</span>
          <h1>SimuLearn</h1>
          <h2>Explora la simulación de sistemas de forma interactiva.</h2>
          <p>
            Un espacio educativo para que estudiantes y docentes compartan
            materiales, practiquen y aprendan a su propio ritmo.
          </p>
          <div className={styles.links}>
            <Link to="/inicio-sesion" className={styles.primaryLink}>
              Iniciar sesión
            </Link>
            <Link to="/registro" className={styles.secondaryLink}>
              Crear una cuenta
            </Link>
          </div>
        </div>
        <div className={styles.visual}>
          <img src={plataformaEducativa} alt="Vista de la plataforma SimuLearn" />
          <span className={styles.visualCaption}>Aprendizaje práctico, en un solo lugar</span>
        </div>
      </section>
    </main>
  );
};
