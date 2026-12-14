import { promos } from '../datos.js'
import style from '../componentes/stylescss/promos.module.css'
import { useState } from 'react'
import Form from './Form.jsx';
export default function Promo() {
   const [showForm, setShowForm] = useState(false);
   const [opcion, setOpcion] = useState(null);
   return (
        <>
            <section className={style.productos}>
                <div className={style.encabezado}>
                    <h1>¡Promos Personalizadas!</h1>
                    <span>!Elegí la decoración y la temática a tu elección!</span>
                </div>
                <div className={style.grid}>
                    {promos.map((promo, id) => (
                        <article className={style.card} key={id}>
                            <div className={style.imagen}>
                                {promo.img ?
                                    (
                                        <img src={promo.img} alt='dona promo' />
                                    ) :
                                    (
                                        <div>
                                            <span>sin imagen</span>
                                        </div>
                                    )}
                                <span className={style.etiqueta}>
                                    Promo
                                </span>
                            </div>

                            <div className={style.contenido}>
                                <h2>{promo.promo}</h2>
                                <div className={style.detalles}>
                                    <div className={style.precio}>
                                        <span>Precio</span>
                                        <strong>${promo.precio.toLocaleString('es-AR')}</strong>
                                    </div>

                                    <div className={style.cantidad}>
                                        <span>Cantidad</span>
                                        <strong>{promo.cantidad} unidades</strong>
                                    </div>
                                </div>
                                <button className={style.boton}
                                    onClick={() => {
                                       setOpcion(promo);
                                       setShowForm(true);
                                    }}
                                >
                                    Solicitar Pedido
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
           {showForm && (
              <div className={style.modalOverlay}>
                 <div className={style.modal}>
                    <button
                       onClick={() => setShowForm(false)}
                    >
                       X
                    </button>
                    <Form opcion={opcion} />
                 </div>
              </div>
           )}

        </>
    )
}
