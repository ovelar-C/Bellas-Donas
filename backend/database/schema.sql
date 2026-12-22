--
-- PostgreSQL database dump
--

\restrict bhVNwnpIa8Pb6flu9VBcPe5zl2dAFhcF9ye35mxOdf2l4ukoQng29wJc7wJt2SH

-- Dumped from database version 16.15 (Ubuntu 16.15-0ubuntu0.24.04.1)
-- Dumped by pg_dump version 16.15 (Ubuntu 16.15-0ubuntu0.24.04.1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: publico; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA publico;


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: configuracion; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.configuracion (
    id integer NOT NULL,
    dona_id integer NOT NULL,
    modalidad_id integer NOT NULL,
    cantidad integer NOT NULL,
    precio numeric(12,2) NOT NULL,
    activo boolean DEFAULT true,
    CONSTRAINT chk_configuracion_cantidad CHECK ((cantidad > 0)),
    CONSTRAINT chk_configuracion_precio CHECK ((precio > (0)::numeric))
);


--
-- Name: configuracion_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.configuracion ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.configuracion_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: venta_detalle; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.venta_detalle (
    id integer NOT NULL,
    venta_id integer NOT NULL,
    configuracion_id integer NOT NULL,
    cantidad integer NOT NULL,
    presentacion_id integer,
    promocion_detalle_id integer,
    precio_unitario numeric(10,2),
    subtotal numeric(10,2),
    CONSTRAINT chk_detalle_cantidad CHECK ((cantidad > 0))
);


--
-- Name: detalle_ventas_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.venta_detalle ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.detalle_ventas_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: dona; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.dona (
    id integer NOT NULL,
    nombre character varying(150) NOT NULL,
    tipo_id integer NOT NULL,
    activo boolean DEFAULT true
);


--
-- Name: donas_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.dona ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.donas_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: estado_venta; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.estado_venta (
    id integer NOT NULL,
    nombre character varying(50) NOT NULL
);


--
-- Name: estados_ventas_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.estado_venta ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.estados_ventas_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: presentacion; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.presentacion (
    id integer NOT NULL,
    nombre character varying(150) NOT NULL,
    precio numeric(10,2),
    activo boolean DEFAULT true
);


--
-- Name: presentaciones_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.presentacion ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.presentaciones_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: promocion; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.promocion (
    id integer NOT NULL,
    nombre character varying(150) NOT NULL,
    tematica character varying(150),
    presentacion_id integer NOT NULL,
    precio numeric(12,2) NOT NULL,
    fecha_inicio date,
    fecha_fin date,
    activo boolean DEFAULT true,
    CONSTRAINT chk_promociones_precio CHECK ((precio > (0)::numeric))
);


--
-- Name: promocion_detalle; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.promocion_detalle (
    id integer NOT NULL,
    promocion_id integer NOT NULL,
    configuracion_id integer NOT NULL,
    presentacion_id integer NOT NULL,
    precio_promocional numeric(10,2) NOT NULL
);


--
-- Name: promocion_detalle_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

CREATE SEQUENCE publico.promocion_detalle_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: promocion_detalle_id_seq; Type: SEQUENCE OWNED BY; Schema: publico; Owner: -
--

ALTER SEQUENCE publico.promocion_detalle_id_seq OWNED BY publico.promocion_detalle.id;


--
-- Name: promociones_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.promocion ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.promociones_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: usuario; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.usuario (
    id integer NOT NULL,
    nombre character varying(100) NOT NULL,
    email character varying(150) NOT NULL,
    password_hash character varying(255) NOT NULL
);


--
-- Name: usuarios_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.usuario ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.usuarios_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: ventas; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.ventas (
    id integer NOT NULL,
    estado_venta_id integer NOT NULL,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    total numeric(12,2) NOT NULL,
    telefono_cliente character varying(20),
    CONSTRAINT chk_ventas_total CHECK ((total >= (0)::numeric))
);


--
-- Name: ventas_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.ventas ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.ventas_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: promocion_detalle id; Type: DEFAULT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.promocion_detalle ALTER COLUMN id SET DEFAULT nextval('publico.promocion_detalle_id_seq'::regclass);


--
-- Name: configuracion configuracion_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.configuracion
    ADD CONSTRAINT configuracion_pkey PRIMARY KEY (id);


--
-- Name: venta_detalle detalle_ventas_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.venta_detalle
    ADD CONSTRAINT detalle_ventas_pkey PRIMARY KEY (id);


--
-- Name: dona donas_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.dona
    ADD CONSTRAINT donas_pkey PRIMARY KEY (id);


--
-- Name: estado_venta estados_ventas_nombre_key; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.estado_venta
    ADD CONSTRAINT estados_ventas_nombre_key UNIQUE (nombre);


--
-- Name: estado_venta estados_ventas_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.estado_venta
    ADD CONSTRAINT estados_ventas_pkey PRIMARY KEY (id);


--
-- Name: presentacion presentaciones_nombre_key; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.presentacion
    ADD CONSTRAINT presentaciones_nombre_key UNIQUE (nombre);


--
-- Name: presentacion presentaciones_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.presentacion
    ADD CONSTRAINT presentaciones_pkey PRIMARY KEY (id);


--
-- Name: promocion_detalle promocion_detalle_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.promocion_detalle
    ADD CONSTRAINT promocion_detalle_pkey PRIMARY KEY (id);


--
-- Name: promocion promociones_nombre_key; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.promocion
    ADD CONSTRAINT promociones_nombre_key UNIQUE (nombre);


--
-- Name: promocion promociones_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.promocion
    ADD CONSTRAINT promociones_pkey PRIMARY KEY (id);


--
-- Name: configuracion uq_configuracion; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.configuracion
    ADD CONSTRAINT uq_configuracion UNIQUE (dona_id, modalidad_id, cantidad);


--
-- Name: usuario usuarios_email_key; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.usuario
    ADD CONSTRAINT usuarios_email_key UNIQUE (email);


--
-- Name: usuario usuarios_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.usuario
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- Name: ventas ventas_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.ventas
    ADD CONSTRAINT ventas_pkey PRIMARY KEY (id);


--
-- Name: configuracion fk_configuracion_dona; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.configuracion
    ADD CONSTRAINT fk_configuracion_dona FOREIGN KEY (dona_id) REFERENCES publico.dona(id);


--
-- Name: venta_detalle fk_detalle_configuracion; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.venta_detalle
    ADD CONSTRAINT fk_detalle_configuracion FOREIGN KEY (configuracion_id) REFERENCES publico.configuracion(id);


--
-- Name: venta_detalle fk_detalle_ventas; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.venta_detalle
    ADD CONSTRAINT fk_detalle_ventas FOREIGN KEY (venta_id) REFERENCES publico.ventas(id);


--
-- Name: promocion_detalle fk_promocion_detalle_configuracion; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.promocion_detalle
    ADD CONSTRAINT fk_promocion_detalle_configuracion FOREIGN KEY (configuracion_id) REFERENCES publico.configuracion(id);


--
-- Name: promocion_detalle fk_promocion_detalle_presentacion; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.promocion_detalle
    ADD CONSTRAINT fk_promocion_detalle_presentacion FOREIGN KEY (presentacion_id) REFERENCES publico.presentacion(id);


--
-- Name: promocion_detalle fk_promocion_detalle_promocion; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.promocion_detalle
    ADD CONSTRAINT fk_promocion_detalle_promocion FOREIGN KEY (promocion_id) REFERENCES publico.promocion(id);


--
-- Name: promocion fk_promociones_presentacion; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.promocion
    ADD CONSTRAINT fk_promociones_presentacion FOREIGN KEY (presentacion_id) REFERENCES publico.presentacion(id);


--
-- Name: ventas fk_ventas_estado; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.ventas
    ADD CONSTRAINT fk_ventas_estado FOREIGN KEY (estado_venta_id) REFERENCES publico.estado_venta(id);


--
-- PostgreSQL database dump complete
--

\unrestrict bhVNwnpIa8Pb6flu9VBcPe5zl2dAFhcF9ye35mxOdf2l4ukoQng29wJc7wJt2SH

