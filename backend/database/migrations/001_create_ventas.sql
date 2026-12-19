BEGIN;
CREATE TABLE publico.estados_ventas (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR(50) UNIQUE NOT NULL
);
INSERT INTO publico.estados_ventas (nombre)
VALUES
    ('Pendiente'),
    ('Vendido'),
    ('Cancelado');

CREATE TABLE publico.ventas (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    estado_id INTEGER NOT NULL,
    fecha TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    total NUMERIC(12,2) NOT NULL,

 CONSTRAINT fk_ventas_estado
        FOREIGN KEY (estado_id)
        REFERENCES publico.estados_ventas(id),

    CONSTRAINT chk_ventas_total
        CHECK (total >= 0)
);
CREATE TABLE publico.detalle_ventas (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    venta_id INTEGER NOT NULL,
    configuracion_id INTEGER NOT NULL,
    cantidad INTEGER NOT NULL,
    total NUMERIC(12,2) NOT NULL,

    CONSTRAINT fk_detalle_ventas
        FOREIGN KEY (venta_id)
        REFERENCES publico.ventas(id),

    CONSTRAINT fk_detalle_configuracion
        FOREIGN KEY (configuracion_id)
        REFERENCES publico.configuracion(id),

    CONSTRAINT chk_detalle_cantidad
        CHECK (cantidad > 0),

    CONSTRAINT chk_detalle_total
        CHECK (total >= 0)
);
COMMIT;
