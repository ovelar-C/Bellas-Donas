import "./App.css";
import Nav from "./componentes/Nav";
import dona1 from "./assets/dona1.webp";
import dona2 from "./assets/dona2.webp";
import dona0 from "./assets/dona0.webp";
import Productos from "./componentes/Productos";
import Promo from "./componentes/Promo";
import Presentacion from "./componentes/Presentaciones";
import Footer from "./componentes/Footer";

//separar en componentes
// agregar router
// y context,creo
function App() {
   return (
      <>
         <section className="portada">
            <Nav />

            <div className="contenido">
               <div className="presentacion">
                  <h1>BELLAS DONAS</h1>
                  <p>Un mundo lleno de dulzura</p>
               </div>
               <div className="donas">
                  <img className="dona1" alt="dona" src={dona1} />
                  <img className="dona2" alt="dona" src={dona2} />
                  <img className="dona0" alt="dona" src={dona0} />
               </div>
            </div>
         </section>

         <section id="presentaciones">
            <Presentacion />
         </section>
         <section className="productos">
            <Productos />
         </section>
         <section id="promos">
            <Promo />
         </section>
         <section id="contacto">
            <Footer/>
         </section>
      </>
   );
}

export default App;
