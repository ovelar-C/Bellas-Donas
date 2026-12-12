import { useState } from "react";
import styles from '../componentes/stylescss/form.module.css'

export default function Form({ opcion }) {
    const [values, setValues] = useState({
        name: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({
            ...values,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const telefono = "5491136155839";

        const texto = `
        Hola! Tengo una nueva consulta.
        Nombre: ${values.name}
        Promoción: ${opcion.promo}
        Cantidad: ${opcion.cantidad} unidades
        Precio: $${opcion.precio}
        `;

        const url = `https://wa.me/${telefono}?text=${encodeURIComponent(texto)}`;
        window.open(url, "_blank");
        console.log(values);
    }

    return (
        <>
        <div className="cabezara">
            <h1>Hace tu pedido</h1>
        </div>
        <section className={styles.pedido}>
            <div className={styles.contenedor}>
                <form className={styles.formulario} onSubmit={handleSubmit}>
                    <div className={styles.campos}>
                        <label>Nombre</label>
                        <input
                            className={styles.input}
                            type="text"
                            value={opcion.promo}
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
                            placeholder="Escribí la Temática"
                        />

                        <label>Agregar decoración</label>
                        <input
                            className={styles.checkbox}
                            type="checkbox"
                        />
                    </div>

                    <button className={styles.boton} type="submit">
                        Solicitar Pedido
                    </button>
                </form>
            </div>
        </section>
    </>

    )
}
