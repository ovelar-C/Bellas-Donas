
import { useState } from 'react'
import { donas, unidades } from '../datos.js'
import style from './stylescss/productos.module.css'

export default function Productos() {
    const [cantidades, setCantidades] = useState({});

    function handlePrice(e, index) {
        setCantidades({
            ...cantidades,
            [index]: Number(e.target.value)
        });

    }
    return (
        <section id='productos' className={style.productos}>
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
                                <div className={style.sinImagen}>
                                    🍩
                                </div>
                            )}
                            <span className={style.etiqueta}>
                                Común
                            </span>
                        </div>

                        <div className={style.contenido}>
                            <h2>{dona.tipo}</h2>

                            <p className={style.descripcion}>
                                Una deliciosa dona preparada con ingredientes seleccionados.
                            </p>

                            <div className={style.detalles}>
                                <div className={style.precio}>
                                    <span>Precio</span>
                                    <strong>${dona.precio[unidades.indexOf(cantidades[index] || 12)].toLocaleString('es-AR')}</strong>
                                </div>
                                <div>
                                    <span>Unidades</span>
                                    <select
                                        value={cantidades[index] || 6}
                                        onChange={(e) =>
                                            handlePrice(e, index)
                                        }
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
                                            <select>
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

                            <button className={style.boton}>
                                Solicitar pedido
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section >
    )
}
