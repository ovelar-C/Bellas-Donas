import { useState } from "react";
import styles from '../componentes/stylescss/form.module.css'
import icon from '../assets/iconWSP.svg'
export default function Form({ opcion }) {
    const [values, setValues] = useState({
       tematica: "",
       decoracion: false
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
        //const telefono = "5491136155839";
        const telefono = "5493329476935"

       if(values.decoracion) {
          setValues.decoracion("Sí");
       } else {
          setValues.decoracion("No");
       }
        const texto = `
        Hola! Tengo una nueva consulta.
        Promoción: ${opcion.promo}
        Cantidad: ${opcion.cantidad} unidades
        Precio: $${opcion.precio}
        Temática: ${values.tematica}
        Con decoración: ${values.decoracion}
        `;

        const url = `https://wa.me/${telefono}?text=${encodeURIComponent(texto)}`;
        window.open(url, "_blank");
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
