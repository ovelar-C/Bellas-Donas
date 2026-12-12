
import {donas} from '../datos.js'
import style from './stylescss/productos.module.css'

export default function Productos() {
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
                                Artesanal
                            </span>
                        </div>

                        <div className={style.contenido}>
                            <h2>{dona.tipo}</h2>

                            <p className={style.descripcion}>
                                Una deliciosa dona preparada con ingredientes seleccionados.
                            </p>

                            <div className={style.detalles}>
                                <div>
                                    <span>Precio</span>
                                    <strong>${dona.precio.toLocaleString('es-AR')}</strong>
                                </div>

                                <div className={style.cantidad}>
                                    <span>Pedido mínimo</span>
                                    <strong>{dona.cantMin} unidades</strong>
                                </div>
                            </div>

                            <button className={style.boton}>
                                Consultar producto
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
