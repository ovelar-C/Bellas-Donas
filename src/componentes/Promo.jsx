import { promos } from '../datos.js'
import style from '../componentes/stylescss/promos.module.css'
export default function Promo() {

    return (
        <>
            <section className={style.productos}>
                <div className={style.encabezado}>
                    <h1>¡Promos Personalizadas!</h1>
                    <span>!Elegí la decoración y la temática a tu elección!</span>
                </div>
                <div className={style.grid}>
                    {promos.map((promo, index) => (
                        <article className={style.card} key={index}>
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
                                    <div>
                                        <span>Precio</span>
                                        <strong>${promo.precio.toLocaleString('es-AR')}</strong>
                                    </div>

                                    <div className={style.cantidad}>
                                        <span>Pedido mínimo</span>
                                        <strong>{promo.cantidad} unidades</strong>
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
        </>
    )
}