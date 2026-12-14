import { useState } from "react";
//import { dona, unidades } from "../datos.js";
import style from "./stylescss/productos.module.css";
import { handleWSP } from "../mensaje.js";
import { donasComunes } from "../data/donas.js";

export default function Productos() {
   const [cantidades, setCantidades] = useState({});
   const [modos, setModos] = useState({});
   const [presentaciones, setPresentaciones] = useState({});

   console.log(donasComunes);

   function handlePrice(e, id) {
      setCantidades((prev) => ({
         ...prev,
         [id]: Number(e.target.value),
      }));
   }
   function handleModo(e, id) {
      setModos((prev) => ({
         ...prev,
         [id]: e.target.value,
      }));
   }
   function handlePresentacion(e, id) {
      setPresentaciones((prev) => ({
         ...prev,
         [id]: e.target.value,
      }));
   }
   function handleText(dona) {
      const cantidad = cantidades[dona.id] ?? dona.info[0].cantidad;

      const infoSeleccionada = dona.info.find(
         (item) => item.cantidad === cantidad,
      );

      const tipo = modos[dona.id] ?? dona.tipos?.[0] ?? "No aplica";

      const presentacion = presentaciones[dona.id] ?? dona.presentaciones[0];

      const texto = `
         Hola! 👋 Quiero hacer un pedido! 🍩
         *Dona:* ${dona.nombre}
         *Presentación:* ${presentacion}
         *Tipo:* ${tipo}
         *Cantidad:* ${infoSeleccionada.cantidad} unidades
         *Precio:* $${infoSeleccionada.precio.toLocaleString("es-AR")}
      `;
      handleWSP(texto);
      console.log(texto);
   }
   return (
      <>
         <section id="productos" className={style.productos}>
            <div className={style.encabezado}>
               <h1>¡Elegí tus donas!</h1>
               <p>Pequeños placeres para disfrutar en cada momento.</p>
            </div>

            <div className={style.grid}>
               {donasComunes.map((dona) => {
                  const cantidadSeleccionada =
                     cantidades[dona.id] ?? dona.info[0].cantidad;

                  const infoSeleccionada = dona.info.find(
                     (item) => item.cantidad === cantidadSeleccionada,
                  );

                  return (
                     <article className={style.card} key={dona.id}>
                        <div className={style.imagen}>
                           {dona.img ? (
                              <img src={dona.img} alt={dona.nombre} />
                           ) : (
                              <div className={style.sinImagen}>🍩</div>
                           )}

                           <span className={style.etiqueta}>Común</span>
                        </div>

                        <div className={style.contenido}>
                           <h2>{dona.nombre}</h2>

                           <p className={style.descripcion}>
                              Una deliciosa dona preparada con ingredientes
                              seleccionados.
                           </p>

                           <div className={style.detalles}>
                              {/* PRECIO */}
                              <div className={style.precio}>
                                 <span>Precio</span>
                                 <strong>
                                    $
                                    {infoSeleccionada.precio.toLocaleString(
                                       "es-AR",
                                    )}
                                 </strong>
                              </div>
                              {/* CANTIDAD */}
                              <div>
                                 <span>Unidades</span>
                                 <select
                                    value={cantidadSeleccionada}
                                    onChange={(e) => handlePrice(e, dona.id)}
                                 >
                                    {dona.info.map((opcion) => (
                                       <option
                                          key={opcion.cantidad}
                                          value={opcion.cantidad}
                                       >
                                          {opcion.cantidad}
                                       </option>
                                    ))}
                                 </select>
                              </div>

                              {/* PRESENTACIÓN */}
                              <div>
                                 <span>Presentación</span>
                                 <select
                                    value={
                                       presentaciones[dona.id] ??
                                       dona.presentaciones[0]
                                    }
                                    onChange={(e) =>
                                       handlePresentacion(e, dona.id)
                                    }
                                 >
                                    {dona.presentaciones.map((opcion) => (
                                       <option key={opcion} value={opcion}>
                                          {opcion}
                                       </option>
                                    ))}
                                 </select>
                              </div>
                              {/* TIPO DE CHOCOLATE */}
                              {dona.tipos?.length > 0 && (
                                 <div>
                                    <span>Tipo</span>
                                    <select
                                       value={modos[dona.id] ?? dona.tipos[0]}
                                       onChange={(e) => handleModo(e, dona.id)}
                                    >
                                       {dona.tipos.map((opcion) => (
                                          <option key={opcion} value={opcion}>
                                             {opcion}
                                          </option>
                                       ))}
                                    </select>
                                 </div>
                              )}
                           </div>

                           <button
                              className={style.boton}
                              onClick={() => handleText(dona)}
                           >
                              Solicitar pedido
                           </button>
                        </div>
                     </article>
                  );
               })}
            </div>
         </section>
      </>
   );
}
