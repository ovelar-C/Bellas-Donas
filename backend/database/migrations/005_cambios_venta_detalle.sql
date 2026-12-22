BEGIN;
-- Eliminar columna total
ALTER TABLE publico.venta_detalle
DROP COLUMN IF EXISTS total;

-- Agregar nuevas columnas
ALTER TABLE publico.venta_detalle
ADD COLUMN presentacion_id INTEGER,
ADD COLUMN promocion_detalle_id INTEGER,
ADD COLUMN precio_unitario NUMERIC(10,2),
ADD COLUMN subtotal NUMERIC(10,2);
COMMIT
