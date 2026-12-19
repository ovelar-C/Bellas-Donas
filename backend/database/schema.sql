--
-- PostgreSQL database dump
--

\restrict sBSPvUwgBuODBVQU4Vt9TPwDvu2lxJLeoUbfp07qTEB86chQEtzNTNjAQ6beEcp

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
-- Name: donas; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.donas (
    id integer NOT NULL,
    nombre character varying(150) NOT NULL,
    tipo_id integer NOT NULL
);


--
-- Name: donas_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.donas ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.donas_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: modalidad; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.modalidad (
    id integer NOT NULL,
    nombre character varying(150) NOT NULL
);


--
-- Name: modalidad_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.modalidad ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.modalidad_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: presentaciones; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.presentaciones (
    id integer NOT NULL,
    nombre character varying(150) NOT NULL
);


--
-- Name: presentaciones_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.presentaciones ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.presentaciones_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: promociones; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.promociones (
    id integer NOT NULL,
    nombre character varying(150) NOT NULL,
    tematica character varying(150),
    presentacion_id integer NOT NULL,
    precio numeric(12,2) NOT NULL,
    CONSTRAINT chk_promociones_precio CHECK ((precio > (0)::numeric))
);


--
-- Name: promociones_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.promociones ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.promociones_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: tipo; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.tipo (
    id integer NOT NULL,
    nombre character varying(150) NOT NULL
);


--
-- Name: tipo_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.tipo ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.tipo_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: usuarios; Type: TABLE; Schema: publico; Owner: -
--

CREATE TABLE publico.usuarios (
    id integer NOT NULL,
    nombre character varying(100) NOT NULL,
    email character varying(150) NOT NULL,
    password_hash character varying(255) NOT NULL
);


--
-- Name: usuarios_id_seq; Type: SEQUENCE; Schema: publico; Owner: -
--

ALTER TABLE publico.usuarios ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME publico.usuarios_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: configuracion configuracion_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.configuracion
    ADD CONSTRAINT configuracion_pkey PRIMARY KEY (id);


--
-- Name: donas donas_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.donas
    ADD CONSTRAINT donas_pkey PRIMARY KEY (id);


--
-- Name: modalidad modalidad_nombre_key; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.modalidad
    ADD CONSTRAINT modalidad_nombre_key UNIQUE (nombre);


--
-- Name: modalidad modalidad_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.modalidad
    ADD CONSTRAINT modalidad_pkey PRIMARY KEY (id);


--
-- Name: presentaciones presentaciones_nombre_key; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.presentaciones
    ADD CONSTRAINT presentaciones_nombre_key UNIQUE (nombre);


--
-- Name: presentaciones presentaciones_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.presentaciones
    ADD CONSTRAINT presentaciones_pkey PRIMARY KEY (id);


--
-- Name: promociones promociones_nombre_key; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.promociones
    ADD CONSTRAINT promociones_nombre_key UNIQUE (nombre);


--
-- Name: promociones promociones_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.promociones
    ADD CONSTRAINT promociones_pkey PRIMARY KEY (id);


--
-- Name: tipo tipo_nombre_key; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.tipo
    ADD CONSTRAINT tipo_nombre_key UNIQUE (nombre);


--
-- Name: tipo tipo_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.tipo
    ADD CONSTRAINT tipo_pkey PRIMARY KEY (id);


--
-- Name: configuracion uq_configuracion; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.configuracion
    ADD CONSTRAINT uq_configuracion UNIQUE (dona_id, modalidad_id, cantidad);


--
-- Name: usuarios usuarios_email_key; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.usuarios
    ADD CONSTRAINT usuarios_email_key UNIQUE (email);


--
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- Name: configuracion fk_configuracion_dona; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.configuracion
    ADD CONSTRAINT fk_configuracion_dona FOREIGN KEY (dona_id) REFERENCES publico.donas(id);


--
-- Name: configuracion fk_configuracion_modalidad; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.configuracion
    ADD CONSTRAINT fk_configuracion_modalidad FOREIGN KEY (modalidad_id) REFERENCES publico.modalidad(id);


--
-- Name: donas fk_donas_tipo; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.donas
    ADD CONSTRAINT fk_donas_tipo FOREIGN KEY (tipo_id) REFERENCES publico.tipo(id);


--
-- Name: promociones fk_promociones_presentacion; Type: FK CONSTRAINT; Schema: publico; Owner: -
--

ALTER TABLE ONLY publico.promociones
    ADD CONSTRAINT fk_promociones_presentacion FOREIGN KEY (presentacion_id) REFERENCES publico.presentaciones(id);


--
-- PostgreSQL database dump complete
--

\unrestrict sBSPvUwgBuODBVQU4Vt9TPwDvu2lxJLeoUbfp07qTEB86chQEtzNTNjAQ6beEcp

