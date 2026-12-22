BEGIN;
ALTER TABLE publico.donas
DROP CONSTRAINT IF EXISTS fk_donas_tipo;

ALTER TABLE publico.configuracion
DROP CONSTRAINT IF EXISTS fk_configuracion_modalidad;

DROP TABLE publico.tipo;

DROP TABLE publico.modalidad;

COMMIT;

