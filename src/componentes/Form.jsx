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
        console.log(values);
    }
    return(
        <>
        <section>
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