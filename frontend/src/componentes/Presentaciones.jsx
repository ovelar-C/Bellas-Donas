
import { presentaciones } from '../presentaciones.js'
import styles from './stylescss/presentacion.module.css'

export default function Presentacion() {
   return (
      <section className={styles.seccion}>
         <div className={styles.encabezado}>
            <h2>Nuestras presentaciones</h2>
            <p>
               Elegí la presentación ideal para tus donas.
               Tenemos opciones para cada ocasión.
            </p>
         </div>

         <div className={styles.grid}>
            {presentaciones.map((item) => (
               <article className={styles.card} key={item.tipo}>
                  <div className={styles.imagen}>
                     <img src={item.img} alt={item.tipo} />
                  </div>

                  <div className={styles.contenido}>
                     <h3>{item.tipo}</h3>
                     <p>{item.descripcion}</p>
                  </div>
               </article>
            ))}
         </div>
      </section>
   )
}
