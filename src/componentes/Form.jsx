import { useState } from "react";

export default function Form(){
    const [values, setValues] = useState({
        name : ""
    })
    const handleChange = (e) =>{
        const {name, value} = e.target;
        setValues({
            ...values,
            [name] : value
        });
    };

    const handleSubmit = (e) =>{
        e.preventDefault();
        const telefono = "5491136155839";
         const texto = `Hola! Tengo una nueva consulta`;
        const url = `https://wa.me/${telefono}?text=${encodeURIComponent(texto)}`;
        window.open(url, "_blank");
        console.log(values);
    }
    return(
        <>
        <section id="pedido">
            <div>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Nombre</label>
                        <input
                            name = "name"
                            value = {values.name}
                            placeholder="ingresá tu nombre"
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit">Solicitar Pedido</button>
                </form>



            </div>
        </section>
        </>
    )
}