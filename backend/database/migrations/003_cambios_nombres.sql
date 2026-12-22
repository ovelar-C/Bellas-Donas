BEGIN;
ALTER TABLE publico.donas RENAME TO dona;
ALTER TABLE publico.presentaciones RENAME TO presentacion;
ALTER TABLE publico.promociones RENAME TO promocion;
ALTER TABLE publico.estado_ventas RENAME TO estado_venta;
ALTER TABLE publico.venta_detalles RENAME TO venta_detalle;
ALTER TABLE publico.ventas
RENAME COLUMN estado_id TO estado_venta_id;
COMMIT;
