import { donasPromos } from "../data/donas.js";
import style from "../componentes/stylescss/promos.module.css";
import { useState } from "react";
import Form from "./Form.jsx";

export default function Promo() {
   const [showForm, setShowForm] = useState(false);
   const [opcion, setOpcion] = useState(null);
   const [cantidades, setCantidades] = useState({});
   const [modos, setModos] = useState({});
   const [presentaciones, setPresentaciones] = useState({});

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
   function handlePedido(promo) {
      const cantidad = cantidades[promo.id] ?? promo.info[0].cantidad;

      const info = promo.info.find((item) => item.cantidad === cantidad);

      const presentacion = presentaciones[promo.id] ?? promo.presentaciones[0];

      const tipo = modos[promo.id] ?? promo.tipos?.[0] ?? null;

      setOpcion({
         ...promo,
         cantidad,
         precio: info.precio,
         presentacion,
         tipo,
      });

      setShowForm(true);
   }

   return (
      <>
         <section className={style.productos}>
            <div className={style.encabezado}>
               <h1>¡Promos Personalizadas!</h1>
               <span>!Elegí la decoración y la temática a tu elección!</span>
            </div>
            <div className={style.grid}>
               {donasPromos.map((promo, id) => {
                  const cantidadSeleccionada =
                     cantidades[promo.id] ?? promo.info[0].cantidad;

                  const infoSeleccionada = promo.info.find(
                     (item) => item.cantidad === cantidadSeleccionada,
                  );
                  return (
                     <article className={style.card} key={id}>
                        <div className={style.imagen}>
                           {promo.img ? (
                              <img src={promo.img} alt="dona promo" />
                           ) : (
                              <div>
                                 <span>sin imagen</span>
                              </div>
                           )}
                           <span className={style.etiqueta}>Promo</span>
                        </div>

                        <div className={style.contenido}>
                           <h2>{promo.nombre}</h2>
                           <div className={style.detalles}>
                              <div className={style.precio}>
                                 <span>Precio</span>
                                 <strong>
                                    $
                                    {infoSeleccionada.precio.toLocaleString(
                                       "es-AR",
                                    )}
                                 </strong>
                              </div>

                              <div>
                                 <span>Unidades</span>
                                 <select
                                    value={cantidadSeleccionada}
                                    onChange={(e) => handlePrice(e, promo.id)}
                                 >
                                    {promo.info.map((opcion) => (
                                       <option
                                          key={opcion.cantidad}
                                          value={opcion.cantidad}
                                       >
                                          {opcion.cantidad}
                                       </option>
                                    ))}
                                 </select>
                              </div>
                              <div>
                                 <span>Presentación</span>
                                 <select
                                    value={
                                       presentaciones[promo.id] ??
                                       promo.presentaciones[0]
                                    }
                                    onChange={(e) =>
                                       handlePresentacion(e, promo.id)
                                    }
                                 >
                                    {promo.presentaciones.map((opcion) => (
                                       <option key={opcion} value={opcion}>
                                          {opcion}
                                       </option>
                                    ))}
                                 </select>
                              </div>
                              {/* TIPO DE CHOCOLATE */}
                              {promo.tipos?.length > 0 && (
                                 <div>
                                    <span>Tipo</span>
                                    <select
                                       value={modos[promo.id] ?? promo.tipos[0]}
                                       onChange={(e) => handleModo(e, promo.id)}
                                    >
                                       {promo.tipos.map((opcion) => (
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
                              onClick={() => {
                                 handlePedido(promo);
                              }}
                           >
                              Solicitar Pedido
                           </button>
                        </div>
                     </article>
                  );
               })}
            </div>
         </section>

         {showForm && (
            <div className={style.modalOverlay}>
               <div className={style.modal}>
                  <button
                     className={style.boton}
                     onClick={() => setShowForm(false)}>X</button>
                  <Form opcion={opcion} />
               </div>
            </div>
         )}
      </>
   );
}
