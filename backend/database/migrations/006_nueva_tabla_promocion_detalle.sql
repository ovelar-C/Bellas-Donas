BEGIN;
CREATE TABLE publico.promocion_detalle (
    id SERIAL PRIMARY KEY,
    promocion_id INTEGER NOT NULL,
    configuracion_id INTEGER NOT NULL,
    presentacion_id INTEGER NOT NULL,
    precio_promocional NUMERIC(10,2) NOT NULL,

    CONSTRAINT fk_promocion_detalle_promocion
        FOREIGN KEY (promocion_id)
        REFERENCES publico.promocion(id),

    CONSTRAINT fk_promocion_detalle_configuracion
        FOREIGN KEY (configuracion_id)
        REFERENCES publico.configuracion(id),

    CONSTRAINT fk_promocion_detalle_presentacion
        FOREIGN KEY (presentacion_id)
        REFERENCES publico.presentacion(id)
);
COMMIT;
