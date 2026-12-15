
import styles from './stylescss/footer.module.css'
import favicon from '../assets/favicon.svg'
import iconWSP from '../assets/iconWSP.svg'
import iconEmail from '../assets/iconEmail.svg'
import iconIG from '../assets/iconIG.svg'
import iconRegalo from '../assets/iconRegalo1.svg'
import iconLocacion from '../assets/iconLocacion.svg'

export default function Footer() {
   return (
      <footer className={styles.footer}>
         <div className={styles.contenedor}>

            <div className={styles.marca}>
               <h2>Bellas <span>Donas</span></h2>
               <p>
                  Pequeños momentos, grandes dulzuras.
                  Creamos donas para hacer especial cada ocasión.
               </p>
            </div>

            <div className={styles.contacto}>
               <h3>Contacto</h3>

               <a href="https://wa.me/5491136155839" target="_blank" rel="noreferrer">
                 <img src={iconWSP} alt='WhatsApp'/>
                  WhatsApp
               </a>

               <a href="">
                  <img src={iconEmail} alt='Gmail'/>
                  Correo electrónico
               </a>

               <a href="https://instagram.com/belladonas.sp" target="_blank" rel="noreferrer">
                  <img src={iconIG} alt='Instagram'/>
                  Instagram
               </a>
            </div>

            <div className={styles.info}>
               <h3>Encontranos</h3>
               <p>
                  <img src={iconLocacion} alt=''/>
                  San Pedro, Buenos Aires</p>
               <p>
                  <img src={favicon} alt=''/>
                  Pedidos personalizados</p>
               <p>
                  <img src={iconRegalo}/>
                  Momentos especiales</p>
            </div>

         </div>

         <div className={styles.divisor}></div>

         <div className={styles.copy}>
            <p>© {new Date().getFullYear()} Bellas Donas. Todos los derechos reservados.</p>
            <span>Hecho con ❤️ y mucho chocolate.</span>
         </div>
      </footer>
   )
}
