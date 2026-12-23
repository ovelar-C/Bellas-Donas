-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "publico";

-- CreateTable
CREATE TABLE "publico"."configuracion" (
    "id" SERIAL NOT NULL,
    "dona_id" INTEGER NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "precio" DECIMAL(12,2) NOT NULL,
    "activo" BOOLEAN DEFAULT true,

    CONSTRAINT "configuracion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publico"."dona" (
    "id" SERIAL NOT NULL,
    "nombre" VARCHAR(150) NOT NULL,
    "activo" BOOLEAN DEFAULT true,

    CONSTRAINT "donas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publico"."estado_venta" (
    "id" SERIAL NOT NULL,
    "nombre" VARCHAR(50) NOT NULL,

    CONSTRAINT "estados_ventas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publico"."presentacion" (
    "id" SERIAL NOT NULL,
    "nombre" VARCHAR(150) NOT NULL,
    "precio" DECIMAL(10,2),
    "activo" BOOLEAN DEFAULT true,

    CONSTRAINT "presentaciones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publico"."promocion" (
    "id" SERIAL NOT NULL,
    "nombre" VARCHAR(150) NOT NULL,
    "tematica" VARCHAR(150),
    "presentacion_id" INTEGER NOT NULL,
    "precio" DECIMAL(12,2) NOT NULL,
    "fecha_inicio" DATE,
    "fecha_fin" DATE,
    "activo" BOOLEAN DEFAULT true,

    CONSTRAINT "promociones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publico"."promocion_detalle" (
    "id" SERIAL NOT NULL,
    "promocion_id" INTEGER NOT NULL,
    "configuracion_id" INTEGER NOT NULL,
    "presentacion_id" INTEGER NOT NULL,
    "precio_promocional" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "promocion_detalle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publico"."usuario" (
    "id" SERIAL NOT NULL,
    "nombre" VARCHAR(100) NOT NULL,
    "email" VARCHAR(150) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publico"."venta_detalle" (
    "id" SERIAL NOT NULL,
    "venta_id" INTEGER NOT NULL,
    "configuracion_id" INTEGER NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "presentacion_id" INTEGER,
    "promocion_detalle_id" INTEGER,
    "precio_unitario" DECIMAL(10,2),
    "subtotal" DECIMAL(10,2),

    CONSTRAINT "detalle_ventas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publico"."ventas" (
    "id" SERIAL NOT NULL,
    "estado_venta_id" INTEGER NOT NULL,
    "fecha" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "total" DECIMAL(12,2) NOT NULL,
    "telefono_cliente" VARCHAR(20),

    CONSTRAINT "ventas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "uq_configuracion" ON "publico"."configuracion"("dona_id" ASC, "cantidad" ASC);

-- CreateIndex
CREATE UNIQUE INDEX "estados_ventas_nombre_key" ON "publico"."estado_venta"("nombre" ASC);

-- CreateIndex
CREATE UNIQUE INDEX "presentaciones_nombre_key" ON "publico"."presentacion"("nombre" ASC);

-- CreateIndex
CREATE UNIQUE INDEX "promociones_nombre_key" ON "publico"."promocion"("nombre" ASC);

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_email_key" ON "publico"."usuario"("email" ASC);

-- AddForeignKey
ALTER TABLE "publico"."configuracion" ADD CONSTRAINT "fk_configuracion_dona" FOREIGN KEY ("dona_id") REFERENCES "publico"."dona"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "publico"."promocion" ADD CONSTRAINT "fk_promociones_presentacion" FOREIGN KEY ("presentacion_id") REFERENCES "publico"."presentacion"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "publico"."promocion_detalle" ADD CONSTRAINT "fk_promocion_detalle_configuracion" FOREIGN KEY ("configuracion_id") REFERENCES "publico"."configuracion"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "publico"."promocion_detalle" ADD CONSTRAINT "fk_promocion_detalle_presentacion" FOREIGN KEY ("presentacion_id") REFERENCES "publico"."presentacion"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "publico"."promocion_detalle" ADD CONSTRAINT "fk_promocion_detalle_promocion" FOREIGN KEY ("promocion_id") REFERENCES "publico"."promocion"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "publico"."venta_detalle" ADD CONSTRAINT "fk_detalle_configuracion" FOREIGN KEY ("configuracion_id") REFERENCES "publico"."configuracion"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "publico"."venta_detalle" ADD CONSTRAINT "fk_detalle_ventas" FOREIGN KEY ("venta_id") REFERENCES "publico"."ventas"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "publico"."ventas" ADD CONSTRAINT "fk_ventas_estado" FOREIGN KEY ("estado_venta_id") REFERENCES "publico"."estado_venta"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
-- Check constraints
ALTER TABLE "publico"."configuracion"
ADD CONSTRAINT "chk_configuracion_cantidad"
CHECK ("cantidad" > 0);

ALTER TABLE "publico"."configuracion"
ADD CONSTRAINT "chk_configuracion_precio"
CHECK ("precio" > 0);

ALTER TABLE "publico"."venta_detalle"
ADD CONSTRAINT "chk_detalle_cantidad"
CHECK ("cantidad" > 0);

ALTER TABLE "publico"."promocion"
ADD CONSTRAINT "chk_promociones_precio"
CHECK ("precio" > 0);

ALTER TABLE "publico"."ventas"
ADD CONSTRAINT "chk_ventas_total"
CHECK ("total" >= 0);
