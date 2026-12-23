BEGIN;

-- Eliminar la restricción UNIQUE anterior
ALTER TABLE publico.configuracion
DROP CONSTRAINT uq_configuracion;

-- Eliminar columnas que ya no pertenecen al modelo
ALTER TABLE publico.dona
DROP COLUMN tipo_id;

ALTER TABLE publico.configuracion
DROP COLUMN modalidad_id;

-- Crear nueva restricción UNIQUE
ALTER TABLE publico.configuracion
ADD CONSTRAINT uq_configuracion
UNIQUE (dona_id, cantidad);

COMMIT;
