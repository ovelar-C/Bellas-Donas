import { useState } from "react";
import { donas, unidades } from "../datos.js";
import style from "./stylescss/productos.module.css";
import { handleWSP } from "../mensaje.js";

export default function Productos() {
   const [cantidades, setCantidades] = useState({});
   const [tipos, setTipos] = useState({});

   function handlePrice(e, index) {
      setCantidades((prev) => ({
         ...prev,
         [index]: Number(e.target.value),
      }));
   }
   function handleText(dona, index) {
      const pedido = {
         ...dona,
         cantidad: cantidades[index] || 12,
         tipo: tipos[index] || dona.modo?.[0],
      };
      const precio = dona.precio[unidades.indexOf(pedido.cantidad)];

      const texto = `
         Hola! 👋 Quiero hacer un pedido! 🍩
         *Dona de:* ${pedido.modo}
         *Tipo:* ${pedido.tipo}
         *Cantidad:* ${pedido.cantidad} unidades
         *Precio:* $${precio.toLocaleString("es-AR")}
      `;
      handleWSP(texto);
      console.log(pedido);
   }
   return (
      <>
         <section id="productos" className={style.productos}>
            <div className={style.encabezado}>
               <h1>¡Elegí tus donas!</h1>
               <p>Pequeños placeres para disfrutar en cada momento.</p>
            </div>

            <div className={style.grid}>
               {donas.map((dona, index) => (
                  <article className={style.card} key={index}>
                     <div className={style.imagen}>
                        {dona.img ? (
                           <img src={dona.img} alt={dona.tipo} />
                        ) : (
                           <div className={style.sinImagen}>🍩</div>
                        )}
                        <span className={style.etiqueta}>Común</span>
                     </div>

                     <div className={style.contenido}>
                        <h2>{dona.tipo}</h2>

                        <p className={style.descripcion}>
                           Una deliciosa dona preparada con ingredientes
                           seleccionados.
                        </p>

                        <div className={style.detalles}>
                           <div className={style.precio}>
                              <span>Precio</span>
                              <strong>
                                 $
                                 {dona.precio[
                                    unidades.indexOf(cantidades[index] || 12)
                                 ].toLocaleString("es-AR")}
                              </strong>
                           </div>
                           <div>
                              <span>Unidades</span>
                              <select
                                 value={cantidades[index] || 12}
                                 onChange={(e) => handlePrice(e, index)}
                              >
                                 {unidades.map((opcion) => (
                                    <option key={opcion} value={opcion}>
                                       {opcion}
                                    </option>
                                 ))}
                              </select>
                           </div>
                           <div>
                              {dona.modo && dona.modo.length > 0 && (
                                 <div>
                                    <span>Tipo</span>
                                    <select
                                       value={tipos[index] || dona.modo[0]}
                                       onChange={(e) => {
                                          setTipos({
                                             ...tipos,
                                             [index]: e.target.value,
                                          });
                                       }}
                                    >
                                       {dona.modo.map((opcion) => (
                                          <option key={opcion} value={opcion}>
                                             {opcion}
                                          </option>
                                       ))}
                                    </select>
                                 </div>
                              )}
                           </div>
                        </div>
                        <button
                           className={style.boton}
                           onClick={() => handleText(dona, index)}
                        >
                           Solicitar pedido
                        </button>
                     </div>
                  </article>
               ))}
            </div>
         </section>
      </>
   );
}
