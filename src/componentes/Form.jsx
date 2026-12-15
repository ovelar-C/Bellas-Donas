import { useState } from "react";
import styles from '../componentes/stylescss/form.module.css'
import icon from '../assets/iconWSP.svg'
import { handleWSP } from "../mensaje";
export default function Form({ opcion }) {
    const [values, setValues] = useState({
       tematica: "",
       decoracion: false
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setValues({
            ...values,
            [name]: type === "checkbox" ? checked : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const texto = `
        Hola! 👋 Quiero hacer un pedido. 🍩
        *Promoción:* ${opcion.nombre}
        *Tipo:* ${opcion.tipo ? opcion.tipo : opcion.nombre }
        *Cantidad:* ${opcion.cantidad} unidades
        *Precio:* $${opcion.precio}
        *Presentacion:* ${opcion.presentacion}
        *Temática:* ${values.tematica}
        *Con decoración:* ${values.decoracion ? "Sí" : "No"}
        *Tipo:* ${opcion.tipo }
        `;
       handleWSP(texto);
        console.log(values);
    }

    return (
       <>
      <div className="form">
         <div className={styles.cabecera}>
            <h1>¡Completá tu pedido!</h1>
         </div>
         <section className={styles.pedido}>
            <div className={styles.contenedor}>
                <form className={styles.formulario} onSubmit={handleSubmit}>
                    <div className={styles.campos}>
                        <label>Promo</label>
                        <input
                            className={styles.input}
                            type="text"
                            value={opcion.nombre}
                            onChange={handleChange}
                            readOnly
                        />

                        <label>Cantidad</label>
                        <input
                            className={styles.input}
                            type="text"
                            value={`${opcion.cantidad} unidades`}
                            readOnly
                        />

                        <label>Precio</label>
                        <input
                            className={styles.input}
                            type="text"
                            value={`$${opcion.precio.toLocaleString('es-AR')}`}
                            readOnly
                        />

                        <label>Temática</label>
                        <input
                            className={styles.input}
                            type="text"
                            name="tematica"
                            placeholder="Escribí la Temática"
                            value={values.tematica}
                            onChange={handleChange}
                        />

                        <label>Agregar decoración</label>
                        <input
                            className={styles.checkbox}
                            type="checkbox"
                            name="decoracion"
                            checked={values.decoracion}
                            onChange={handleChange}
                        />
                    </div>
                     <div className={styles.cuadroboton}>
                         <button className={styles.boton} type="submit">
                            Solicitar Pedido
                           <img className={styles.imagen} src={icon} />
                         </button>
                     </div>
                </form>
            </div>
         </section>
      </div>
    </>

    )
}
