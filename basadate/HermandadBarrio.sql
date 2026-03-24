--
-- PostgreSQL database dump
--

\restrict xTzwnoettwyYGVqZ164GsJDJ4K73Yzcf1Mwx28L0mK1iwQo1bALj9Q6vnzgCsjO

-- Dumped from database version 18.3
-- Dumped by pg_dump version 18.1

-- Started on 2026-03-17 15:41:24

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 253 (class 1259 OID 16736)
-- Name: actas_adjuntos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.actas_adjuntos (
    id integer NOT NULL,
    acta_id integer NOT NULL,
    nombre_original character varying(255) NOT NULL,
    nombre_archivo character varying(255) NOT NULL,
    ruta_archivo text NOT NULL,
    tipo_mime character varying(100) NOT NULL,
    tamano_bytes integer,
    subido_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    es_oficial boolean DEFAULT false,
    subido_por character varying(150),
    fecha_subida timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.actas_adjuntos OWNER TO postgres;

--
-- TOC entry 252 (class 1259 OID 16735)
-- Name: actas_adjuntos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.actas_adjuntos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.actas_adjuntos_id_seq OWNER TO postgres;

--
-- TOC entry 5248 (class 0 OID 0)
-- Dependencies: 252
-- Name: actas_adjuntos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.actas_adjuntos_id_seq OWNED BY public.actas_adjuntos.id;


--
-- TOC entry 251 (class 1259 OID 16716)
-- Name: actas_junta; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.actas_junta (
    id integer NOT NULL,
    numero_acta character varying(30),
    titulo character varying(255) NOT NULL,
    fecha date NOT NULL,
    tipo_reunion character varying(100) NOT NULL,
    asistentes text NOT NULL,
    contenido text NOT NULL,
    acuerdos text,
    tareas text,
    observaciones text,
    estado character varying(30) DEFAULT 'Borrador'::character varying,
    redactor character varying(150),
    creado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    actualizado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.actas_junta OWNER TO postgres;

--
-- TOC entry 250 (class 1259 OID 16715)
-- Name: actas_junta_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.actas_junta_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.actas_junta_id_seq OWNER TO postgres;

--
-- TOC entry 5249 (class 0 OID 0)
-- Dependencies: 250
-- Name: actas_junta_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.actas_junta_id_seq OWNED BY public.actas_junta.id;


--
-- TOC entry 249 (class 1259 OID 16660)
-- Name: agenda_hermandad; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.agenda_hermandad (
    id integer NOT NULL,
    titulo character varying(255) NOT NULL,
    tipo character varying(100) NOT NULL,
    fecha date NOT NULL,
    hora time without time zone,
    lugar character varying(255),
    descripcion text,
    recordatorio boolean DEFAULT false,
    notificacion boolean DEFAULT false,
    creado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.agenda_hermandad OWNER TO postgres;

--
-- TOC entry 248 (class 1259 OID 16659)
-- Name: agenda_hermandad_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.agenda_hermandad_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.agenda_hermandad_id_seq OWNER TO postgres;

--
-- TOC entry 5250 (class 0 OID 0)
-- Dependencies: 248
-- Name: agenda_hermandad_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.agenda_hermandad_id_seq OWNED BY public.agenda_hermandad.id;


--
-- TOC entry 243 (class 1259 OID 16590)
-- Name: asignacion_pasos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.asignacion_pasos (
    id integer NOT NULL,
    costalero_id integer,
    anio integer NOT NULL,
    paso character varying(50) NOT NULL,
    posicion character varying(50),
    pago_cuadrilla boolean DEFAULT false,
    suplemento integer DEFAULT 0
);


ALTER TABLE public.asignacion_pasos OWNER TO postgres;

--
-- TOC entry 242 (class 1259 OID 16589)
-- Name: asignacion_pasos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.asignacion_pasos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.asignacion_pasos_id_seq OWNER TO postgres;

--
-- TOC entry 5251 (class 0 OID 0)
-- Dependencies: 242
-- Name: asignacion_pasos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.asignacion_pasos_id_seq OWNED BY public.asignacion_pasos.id;


--
-- TOC entry 247 (class 1259 OID 16617)
-- Name: asistencia_ensayos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.asistencia_ensayos (
    id integer NOT NULL,
    evento_id integer,
    costalero_id integer,
    asistio character varying(50) DEFAULT false
);


ALTER TABLE public.asistencia_ensayos OWNER TO postgres;

--
-- TOC entry 246 (class 1259 OID 16616)
-- Name: asistencia_ensayos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.asistencia_ensayos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.asistencia_ensayos_id_seq OWNER TO postgres;

--
-- TOC entry 5252 (class 0 OID 0)
-- Dependencies: 246
-- Name: asistencia_ensayos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.asistencia_ensayos_id_seq OWNED BY public.asistencia_ensayos.id;


--
-- TOC entry 222 (class 1259 OID 16416)
-- Name: cajas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cajas (
    id integer NOT NULL,
    numero_caja integer,
    ubicacion text,
    estado character varying(20)
);


ALTER TABLE public.cajas OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 16415)
-- Name: cajas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cajas_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cajas_id_seq OWNER TO postgres;

--
-- TOC entry 5253 (class 0 OID 0)
-- Dependencies: 221
-- Name: cajas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.cajas_id_seq OWNED BY public.cajas.id;


--
-- TOC entry 237 (class 1259 OID 16542)
-- Name: cuadrillas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cuadrillas (
    id integer NOT NULL,
    hermano_id integer,
    paso character varying(50) NOT NULL,
    anio integer NOT NULL,
    posicion character varying(50)
);


ALTER TABLE public.cuadrillas OWNER TO postgres;

--
-- TOC entry 236 (class 1259 OID 16541)
-- Name: cuadrillas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cuadrillas_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cuadrillas_id_seq OWNER TO postgres;

--
-- TOC entry 5254 (class 0 OID 0)
-- Dependencies: 236
-- Name: cuadrillas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.cuadrillas_id_seq OWNED BY public.cuadrillas.id;


--
-- TOC entry 229 (class 1259 OID 16486)
-- Name: ediciones_semana_santa; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ediciones_semana_santa (
    anio integer NOT NULL
);


ALTER TABLE public.ediciones_semana_santa OWNER TO postgres;

--
-- TOC entry 239 (class 1259 OID 16559)
-- Name: ensayos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ensayos (
    id integer NOT NULL,
    cuadrilla_id integer,
    fecha_ensayo date NOT NULL,
    asistio boolean DEFAULT false
);


ALTER TABLE public.ensayos OWNER TO postgres;

--
-- TOC entry 238 (class 1259 OID 16558)
-- Name: ensayos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.ensayos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.ensayos_id_seq OWNER TO postgres;

--
-- TOC entry 5255 (class 0 OID 0)
-- Dependencies: 238
-- Name: ensayos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.ensayos_id_seq OWNED BY public.ensayos.id;


--
-- TOC entry 245 (class 1259 OID 16609)
-- Name: eventos_cuadrilla; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.eventos_cuadrilla (
    id integer NOT NULL,
    titulo character varying(100),
    tipo character varying(50),
    fecha date,
    hora time without time zone,
    paso character varying(50),
    anio integer
);


ALTER TABLE public.eventos_cuadrilla OWNER TO postgres;

--
-- TOC entry 244 (class 1259 OID 16608)
-- Name: eventos_cuadrilla_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.eventos_cuadrilla_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.eventos_cuadrilla_id_seq OWNER TO postgres;

--
-- TOC entry 5256 (class 0 OID 0)
-- Dependencies: 244
-- Name: eventos_cuadrilla_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.eventos_cuadrilla_id_seq OWNED BY public.eventos_cuadrilla.id;


--
-- TOC entry 220 (class 1259 OID 16406)
-- Name: hermanos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.hermanos (
    id integer NOT NULL,
    numero_hermano integer,
    nombre character varying(100),
    apellidos character varying(150),
    dni character varying(20),
    fecha_nacimiento date,
    direccion text,
    telefono character varying(20),
    email character varying(100),
    fecha_alta date,
    estado character varying(20),
    observaciones text,
    cuota_tipo character varying(50),
    iban character varying(34),
    metodo_pago character varying(50) DEFAULT 'Efectivo'::character varying,
    titular_cuenta character varying(255) DEFAULT NULL::character varying
);


ALTER TABLE public.hermanos OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16405)
-- Name: hermanos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.hermanos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.hermanos_id_seq OWNER TO postgres;

--
-- TOC entry 5257 (class 0 OID 0)
-- Dependencies: 219
-- Name: hermanos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.hermanos_id_seq OWNED BY public.hermanos.id;


--
-- TOC entry 226 (class 1259 OID 16456)
-- Name: historial_tunicas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.historial_tunicas (
    id integer NOT NULL,
    nombre_hermano character varying(255),
    numero_caja integer,
    fecha_devolucion timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    notas text
);


ALTER TABLE public.historial_tunicas OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16455)
-- Name: historial_tunicas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.historial_tunicas_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.historial_tunicas_id_seq OWNER TO postgres;

--
-- TOC entry 5258 (class 0 OID 0)
-- Dependencies: 225
-- Name: historial_tunicas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.historial_tunicas_id_seq OWNED BY public.historial_tunicas.id;


--
-- TOC entry 241 (class 1259 OID 16574)
-- Name: maestro_costaleros; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.maestro_costaleros (
    id integer NOT NULL,
    hermano_id integer,
    nombre character varying(100) NOT NULL,
    apellidos character varying(100) NOT NULL,
    telefono character varying(20),
    altura numeric(5,2),
    fecha_alta timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    edad integer
);


ALTER TABLE public.maestro_costaleros OWNER TO postgres;

--
-- TOC entry 240 (class 1259 OID 16573)
-- Name: maestro_costaleros_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.maestro_costaleros_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.maestro_costaleros_id_seq OWNER TO postgres;

--
-- TOC entry 5259 (class 0 OID 0)
-- Dependencies: 240
-- Name: maestro_costaleros_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.maestro_costaleros_id_seq OWNED BY public.maestro_costaleros.id;


--
-- TOC entry 228 (class 1259 OID 16470)
-- Name: pagos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.pagos (
    id integer NOT NULL,
    hermano_id integer,
    anio integer NOT NULL,
    fecha_pago timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    concepto text,
    estado text DEFAULT 'Pendiente'::text,
    importe numeric DEFAULT 0,
    fecha date DEFAULT CURRENT_DATE
);


ALTER TABLE public.pagos OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 16469)
-- Name: pagos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.pagos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.pagos_id_seq OWNER TO postgres;

--
-- TOC entry 5260 (class 0 OID 0)
-- Dependencies: 227
-- Name: pagos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.pagos_id_seq OWNED BY public.pagos.id;


--
-- TOC entry 232 (class 1259 OID 16494)
-- Name: participaciones; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.participaciones (
    id integer NOT NULL,
    hermano_id integer,
    anio integer,
    rol character varying(50),
    papeleta_numero integer NOT NULL,
    cuota_pagada boolean DEFAULT false,
    fecha_registro timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.participaciones OWNER TO postgres;

--
-- TOC entry 230 (class 1259 OID 16492)
-- Name: participaciones_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.participaciones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.participaciones_id_seq OWNER TO postgres;

--
-- TOC entry 5261 (class 0 OID 0)
-- Dependencies: 230
-- Name: participaciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.participaciones_id_seq OWNED BY public.participaciones.id;


--
-- TOC entry 231 (class 1259 OID 16493)
-- Name: participaciones_papeleta_numero_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.participaciones_papeleta_numero_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.participaciones_papeleta_numero_seq OWNER TO postgres;

--
-- TOC entry 5262 (class 0 OID 0)
-- Dependencies: 231
-- Name: participaciones_papeleta_numero_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.participaciones_papeleta_numero_seq OWNED BY public.participaciones.papeleta_numero;


--
-- TOC entry 235 (class 1259 OID 16519)
-- Name: planificacion_semana_santa; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.planificacion_semana_santa (
    id integer NOT NULL,
    hermano_id integer,
    anio integer NOT NULL,
    puesto character varying(50) NOT NULL,
    papeleta_numero integer NOT NULL,
    pagado boolean DEFAULT false,
    observaciones text,
    metodo_pago character varying(20) DEFAULT 'Efectivo'::character varying,
    nombre_manual text,
    apellidos_manual text,
    dni_manual text,
    importe numeric DEFAULT 0
);


ALTER TABLE public.planificacion_semana_santa OWNER TO postgres;

--
-- TOC entry 233 (class 1259 OID 16517)
-- Name: planificacion_semana_santa_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.planificacion_semana_santa_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.planificacion_semana_santa_id_seq OWNER TO postgres;

--
-- TOC entry 5263 (class 0 OID 0)
-- Dependencies: 233
-- Name: planificacion_semana_santa_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.planificacion_semana_santa_id_seq OWNED BY public.planificacion_semana_santa.id;


--
-- TOC entry 234 (class 1259 OID 16518)
-- Name: planificacion_semana_santa_papeleta_numero_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.planificacion_semana_santa_papeleta_numero_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.planificacion_semana_santa_papeleta_numero_seq OWNER TO postgres;

--
-- TOC entry 5264 (class 0 OID 0)
-- Dependencies: 234
-- Name: planificacion_semana_santa_papeleta_numero_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.planificacion_semana_santa_papeleta_numero_seq OWNED BY public.planificacion_semana_santa.papeleta_numero;


--
-- TOC entry 224 (class 1259 OID 16426)
-- Name: tunicas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tunicas (
    id integer NOT NULL,
    caja_id integer,
    hermano_id integer,
    estado character varying(20),
    descripcion text
);


ALTER TABLE public.tunicas OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 16425)
-- Name: tunicas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tunicas_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tunicas_id_seq OWNER TO postgres;

--
-- TOC entry 5265 (class 0 OID 0)
-- Dependencies: 223
-- Name: tunicas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tunicas_id_seq OWNED BY public.tunicas.id;


--
-- TOC entry 255 (class 1259 OID 16765)
-- Name: usuarios; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuarios (
    id integer NOT NULL,
    nombre character varying(150) NOT NULL,
    username character varying(100) NOT NULL,
    email character varying(150),
    password_hash text NOT NULL,
    rol character varying(30) NOT NULL,
    activo boolean DEFAULT true,
    ultimo_acceso timestamp without time zone,
    creado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    hermano_id integer,
    CONSTRAINT usuarios_rol_check CHECK (((rol)::text = ANY ((ARRAY['administrador'::character varying, 'secretario'::character varying, 'tesorero'::character varying, 'capataz'::character varying, 'hermano'::character varying])::text[])))
);


ALTER TABLE public.usuarios OWNER TO postgres;

--
-- TOC entry 254 (class 1259 OID 16764)
-- Name: usuarios_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.usuarios_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.usuarios_id_seq OWNER TO postgres;

--
-- TOC entry 5266 (class 0 OID 0)
-- Dependencies: 254
-- Name: usuarios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuarios_id_seq OWNED BY public.usuarios.id;


--
-- TOC entry 4982 (class 2604 OID 16739)
-- Name: actas_adjuntos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actas_adjuntos ALTER COLUMN id SET DEFAULT nextval('public.actas_adjuntos_id_seq'::regclass);


--
-- TOC entry 4978 (class 2604 OID 16719)
-- Name: actas_junta id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actas_junta ALTER COLUMN id SET DEFAULT nextval('public.actas_junta_id_seq'::regclass);


--
-- TOC entry 4974 (class 2604 OID 16663)
-- Name: agenda_hermandad id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.agenda_hermandad ALTER COLUMN id SET DEFAULT nextval('public.agenda_hermandad_id_seq'::regclass);


--
-- TOC entry 4968 (class 2604 OID 16593)
-- Name: asignacion_pasos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.asignacion_pasos ALTER COLUMN id SET DEFAULT nextval('public.asignacion_pasos_id_seq'::regclass);


--
-- TOC entry 4972 (class 2604 OID 16620)
-- Name: asistencia_ensayos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.asistencia_ensayos ALTER COLUMN id SET DEFAULT nextval('public.asistencia_ensayos_id_seq'::regclass);


--
-- TOC entry 4945 (class 2604 OID 16419)
-- Name: cajas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cajas ALTER COLUMN id SET DEFAULT nextval('public.cajas_id_seq'::regclass);


--
-- TOC entry 4963 (class 2604 OID 16545)
-- Name: cuadrillas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cuadrillas ALTER COLUMN id SET DEFAULT nextval('public.cuadrillas_id_seq'::regclass);


--
-- TOC entry 4964 (class 2604 OID 16562)
-- Name: ensayos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ensayos ALTER COLUMN id SET DEFAULT nextval('public.ensayos_id_seq'::regclass);


--
-- TOC entry 4971 (class 2604 OID 16612)
-- Name: eventos_cuadrilla id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.eventos_cuadrilla ALTER COLUMN id SET DEFAULT nextval('public.eventos_cuadrilla_id_seq'::regclass);


--
-- TOC entry 4942 (class 2604 OID 16409)
-- Name: hermanos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hermanos ALTER COLUMN id SET DEFAULT nextval('public.hermanos_id_seq'::regclass);


--
-- TOC entry 4947 (class 2604 OID 16459)
-- Name: historial_tunicas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.historial_tunicas ALTER COLUMN id SET DEFAULT nextval('public.historial_tunicas_id_seq'::regclass);


--
-- TOC entry 4966 (class 2604 OID 16577)
-- Name: maestro_costaleros id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maestro_costaleros ALTER COLUMN id SET DEFAULT nextval('public.maestro_costaleros_id_seq'::regclass);


--
-- TOC entry 4949 (class 2604 OID 16473)
-- Name: pagos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pagos ALTER COLUMN id SET DEFAULT nextval('public.pagos_id_seq'::regclass);


--
-- TOC entry 4954 (class 2604 OID 16497)
-- Name: participaciones id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.participaciones ALTER COLUMN id SET DEFAULT nextval('public.participaciones_id_seq'::regclass);


--
-- TOC entry 4955 (class 2604 OID 16498)
-- Name: participaciones papeleta_numero; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.participaciones ALTER COLUMN papeleta_numero SET DEFAULT nextval('public.participaciones_papeleta_numero_seq'::regclass);


--
-- TOC entry 4958 (class 2604 OID 16522)
-- Name: planificacion_semana_santa id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.planificacion_semana_santa ALTER COLUMN id SET DEFAULT nextval('public.planificacion_semana_santa_id_seq'::regclass);


--
-- TOC entry 4959 (class 2604 OID 16523)
-- Name: planificacion_semana_santa papeleta_numero; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.planificacion_semana_santa ALTER COLUMN papeleta_numero SET DEFAULT nextval('public.planificacion_semana_santa_papeleta_numero_seq'::regclass);


--
-- TOC entry 4946 (class 2604 OID 16429)
-- Name: tunicas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tunicas ALTER COLUMN id SET DEFAULT nextval('public.tunicas_id_seq'::regclass);


--
-- TOC entry 4986 (class 2604 OID 16768)
-- Name: usuarios id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios ALTER COLUMN id SET DEFAULT nextval('public.usuarios_id_seq'::regclass);


--
-- TOC entry 5240 (class 0 OID 16736)
-- Dependencies: 253
-- Data for Name: actas_adjuntos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.actas_adjuntos (id, acta_id, nombre_original, nombre_archivo, ruta_archivo, tipo_mime, tamano_bytes, subido_en, es_oficial, subido_por, fecha_subida) FROM stdin;
\.


--
-- TOC entry 5238 (class 0 OID 16716)
-- Dependencies: 251
-- Data for Name: actas_junta; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.actas_junta (id, numero_acta, titulo, fecha, tipo_reunion, asistentes, contenido, acuerdos, tareas, observaciones, estado, redactor, creado_en, actualizado_en) FROM stdin;
\.


--
-- TOC entry 5236 (class 0 OID 16660)
-- Dependencies: 249
-- Data for Name: agenda_hermandad; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.agenda_hermandad (id, titulo, tipo, fecha, hora, lugar, descripcion, recordatorio, notificacion, creado_en) FROM stdin;
\.


--
-- TOC entry 5230 (class 0 OID 16590)
-- Dependencies: 243
-- Data for Name: asignacion_pasos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.asignacion_pasos (id, costalero_id, anio, paso, posicion, pago_cuadrilla, suplemento) FROM stdin;
1	1	2026	Virgen	1	f	0
2	2	2026	Virgen	1	f	0
3	3	2026	Virgen	2	f	0
4	4	2026	Virgen	6	f	0
5	5	2026	Virgen	3	f	0
6	1	2026	Virgen	3	f	5
7	4	2026	Virgen	3	f	8
8	4	2026	Virgen	3	f	8
9	1	2025	Cristo	\N	f	6
\.


--
-- TOC entry 5234 (class 0 OID 16617)
-- Dependencies: 247
-- Data for Name: asistencia_ensayos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.asistencia_ensayos (id, evento_id, costalero_id, asistio) FROM stdin;
1	2	2	true
2	2	1	true
3	2	3	true
4	2	4	true
5	2	5	true
6	1	2	false
\.


--
-- TOC entry 5209 (class 0 OID 16416)
-- Dependencies: 222
-- Data for Name: cajas; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.cajas (id, numero_caja, ubicacion, estado) FROM stdin;
1	1	Armario General	Disponible
4	4	Armario General	Disponible
5	5	Armario General	Disponible
6	6	Armario General	Disponible
7	7	Armario General	Disponible
8	8	Armario General	Disponible
9	9	Armario General	Disponible
10	10	Armario General	Disponible
11	11	Armario General	Disponible
12	12	Armario General	Disponible
13	13	Armario General	Disponible
14	14	Armario General	Disponible
15	15	Armario General	Disponible
16	16	Armario General	Disponible
17	17	Armario General	Disponible
18	18	Armario General	Disponible
19	19	Armario General	Disponible
21	21	Armario General	Disponible
22	22	Armario General	Disponible
23	23	Armario General	Disponible
24	24	Armario General	Disponible
25	25	Armario General	Disponible
26	26	Armario General	Disponible
27	27	Armario General	Disponible
28	28	Armario General	Disponible
29	29	Armario General	Disponible
30	30	Armario General	Disponible
31	31	Armario General	Disponible
32	32	Armario General	Disponible
33	33	Armario General	Disponible
34	34	Armario General	Disponible
35	35	Armario General	Disponible
36	36	Armario General	Disponible
37	37	Armario General	Disponible
38	38	Armario General	Disponible
39	39	Armario General	Disponible
40	40	Armario General	Disponible
41	41	Armario General	Disponible
42	42	Armario General	Disponible
43	43	Armario General	Disponible
44	44	Armario General	Disponible
45	45	Armario General	Disponible
46	46	Armario General	Disponible
47	47	Armario General	Disponible
48	48	Armario General	Disponible
49	49	Armario General	Disponible
50	50	Armario General	Disponible
2	2	Armario General	Ocupada
20	20	Armario General	Ocupada
3	3	Armario General	Disponible
\.


--
-- TOC entry 5224 (class 0 OID 16542)
-- Dependencies: 237
-- Data for Name: cuadrillas; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.cuadrillas (id, hermano_id, paso, anio, posicion) FROM stdin;
\.


--
-- TOC entry 5216 (class 0 OID 16486)
-- Dependencies: 229
-- Data for Name: ediciones_semana_santa; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.ediciones_semana_santa (anio) FROM stdin;
\.


--
-- TOC entry 5226 (class 0 OID 16559)
-- Dependencies: 239
-- Data for Name: ensayos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.ensayos (id, cuadrilla_id, fecha_ensayo, asistio) FROM stdin;
\.


--
-- TOC entry 5232 (class 0 OID 16609)
-- Dependencies: 245
-- Data for Name: eventos_cuadrilla; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.eventos_cuadrilla (id, titulo, tipo, fecha, hora, paso, anio) FROM stdin;
1	ss	Igualá	2026-04-03	21:00:00	Virgen	2026
2	ss	Igualá	2026-03-07	21:00:00	Virgen	2026
3	sdsdsd	Ensayo	2026-02-26	21:00:00	Cristo	2026
5	eNSAYO	Ensayo	2026-03-21	21:00:00	Cristo	2025
6	Iiguala	Igualá	2026-03-18	21:00:00	Cristo	2026
\.


--
-- TOC entry 5207 (class 0 OID 16406)
-- Dependencies: 220
-- Data for Name: hermanos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.hermanos (id, numero_hermano, nombre, apellidos, dni, fecha_nacimiento, direccion, telefono, email, fecha_alta, estado, observaciones, cuota_tipo, iban, metodo_pago, titular_cuenta) FROM stdin;
2	3	Juan	Ferrea Lopez	23456789K	\N	\N		\N	\N	\N	\N	\N	\N	Efectivo	\N
3	1	Tania	Gutierrez Recio	49987551H	\N	\N		\N	\N	\N	\N	\N	\N	Efectivo	\N
4	257	Manuel 	Gutierrez Recio	49987551H	2005-05-11	Calle Alfareros 4a	651768237	manuelgutirecio@gmail.com	2024-03-19	Activo		\N	Es00000000000000000000000000	Domiciliado	Manuel Gutierrez Recio
5	578	Manuel	Recio	34567890Y	2015-02-01	Calle Alfareros 4a	629283601	manuelgutirecio@gmail.com	\N	Activo	\N	\N	ES0000000000000000000000000	Domiciliado	Maria Jesus Recio Garcia
\.


--
-- TOC entry 5213 (class 0 OID 16456)
-- Dependencies: 226
-- Data for Name: historial_tunicas; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.historial_tunicas (id, nombre_hermano, numero_caja, fecha_devolucion, notas) FROM stdin;
\.


--
-- TOC entry 5228 (class 0 OID 16574)
-- Dependencies: 241
-- Data for Name: maestro_costaleros; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.maestro_costaleros (id, hermano_id, nombre, apellidos, telefono, altura, fecha_alta, edad) FROM stdin;
1	\N	Manuel	Gutierrez Recio	651768237	\N	2026-03-15 19:33:11.455305	\N
2	\N	Antonio	Castro Flor	88888	\N	2026-03-15 19:38:37.482249	20
3	\N	Sergio	Perez Quiros	3333	\N	2026-03-15 19:39:13.453524	31
4	\N	Ruben 	Sanchez Gonzalez	333	\N	2026-03-15 19:39:43.382001	20
5	\N	Pablo	Garcia	629283601	\N	2026-03-15 19:44:16.383063	25
\.


--
-- TOC entry 5215 (class 0 OID 16470)
-- Dependencies: 228
-- Data for Name: pagos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.pagos (id, hermano_id, anio, fecha_pago, concepto, estado, importe, fecha) FROM stdin;
8	3	2026	2026-03-15 19:20:17.51234	Cuota Anual	Pagado	0	2026-03-16
6	4	2026	2026-03-15 19:02:17.477702	Cuota Anual	Pagado	0	2026-03-16
10	2	2026	2026-03-16 14:33:18.366851	Cuota Anual	Pagado	0	2026-03-17
\.


--
-- TOC entry 5219 (class 0 OID 16494)
-- Dependencies: 232
-- Data for Name: participaciones; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.participaciones (id, hermano_id, anio, rol, papeleta_numero, cuota_pagada, fecha_registro) FROM stdin;
\.


--
-- TOC entry 5222 (class 0 OID 16519)
-- Dependencies: 235
-- Data for Name: planificacion_semana_santa; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.planificacion_semana_santa (id, hermano_id, anio, puesto, papeleta_numero, pagado, observaciones, metodo_pago, nombre_manual, apellidos_manual, dni_manual, importe) FROM stdin;
1	3	2025	Acólito	1	f	\N	Efectivo	\N	\N	\N	0
\.


--
-- TOC entry 5211 (class 0 OID 16426)
-- Dependencies: 224
-- Data for Name: tunicas; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tunicas (id, caja_id, hermano_id, estado, descripcion) FROM stdin;
3	2	2	\N	
4	20	3	Prestada	TIener e
\.


--
-- TOC entry 5242 (class 0 OID 16765)
-- Dependencies: 255
-- Data for Name: usuarios; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.usuarios (id, nombre, username, email, password_hash, rol, activo, ultimo_acceso, creado_en, hermano_id) FROM stdin;
1	Administrador General	admin	admin@hermandad.com	$2b$10$ws.F6JKft1NdzGZBZURnNe1LKPjpgB/N.PSmI97FXpnzR5QLdPqzm	administrador	t	\N	2026-03-16 23:09:50.831837	\N
\.


--
-- TOC entry 5267 (class 0 OID 0)
-- Dependencies: 252
-- Name: actas_adjuntos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.actas_adjuntos_id_seq', 2, true);


--
-- TOC entry 5268 (class 0 OID 0)
-- Dependencies: 250
-- Name: actas_junta_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.actas_junta_id_seq', 2, true);


--
-- TOC entry 5269 (class 0 OID 0)
-- Dependencies: 248
-- Name: agenda_hermandad_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.agenda_hermandad_id_seq', 3, true);


--
-- TOC entry 5270 (class 0 OID 0)
-- Dependencies: 242
-- Name: asignacion_pasos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.asignacion_pasos_id_seq', 9, true);


--
-- TOC entry 5271 (class 0 OID 0)
-- Dependencies: 246
-- Name: asistencia_ensayos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.asistencia_ensayos_id_seq', 20, true);


--
-- TOC entry 5272 (class 0 OID 0)
-- Dependencies: 221
-- Name: cajas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cajas_id_seq', 50, true);


--
-- TOC entry 5273 (class 0 OID 0)
-- Dependencies: 236
-- Name: cuadrillas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cuadrillas_id_seq', 1, false);


--
-- TOC entry 5274 (class 0 OID 0)
-- Dependencies: 238
-- Name: ensayos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.ensayos_id_seq', 1, false);


--
-- TOC entry 5275 (class 0 OID 0)
-- Dependencies: 244
-- Name: eventos_cuadrilla_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.eventos_cuadrilla_id_seq', 7, true);


--
-- TOC entry 5276 (class 0 OID 0)
-- Dependencies: 219
-- Name: hermanos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.hermanos_id_seq', 5, true);


--
-- TOC entry 5277 (class 0 OID 0)
-- Dependencies: 225
-- Name: historial_tunicas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.historial_tunicas_id_seq', 1, false);


--
-- TOC entry 5278 (class 0 OID 0)
-- Dependencies: 240
-- Name: maestro_costaleros_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.maestro_costaleros_id_seq', 5, true);


--
-- TOC entry 5279 (class 0 OID 0)
-- Dependencies: 227
-- Name: pagos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.pagos_id_seq', 10, true);


--
-- TOC entry 5280 (class 0 OID 0)
-- Dependencies: 230
-- Name: participaciones_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.participaciones_id_seq', 1, false);


--
-- TOC entry 5281 (class 0 OID 0)
-- Dependencies: 231
-- Name: participaciones_papeleta_numero_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.participaciones_papeleta_numero_seq', 1, false);


--
-- TOC entry 5282 (class 0 OID 0)
-- Dependencies: 233
-- Name: planificacion_semana_santa_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.planificacion_semana_santa_id_seq', 4, true);


--
-- TOC entry 5283 (class 0 OID 0)
-- Dependencies: 234
-- Name: planificacion_semana_santa_papeleta_numero_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.planificacion_semana_santa_papeleta_numero_seq', 4, true);


--
-- TOC entry 5284 (class 0 OID 0)
-- Dependencies: 223
-- Name: tunicas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tunicas_id_seq', 4, true);


--
-- TOC entry 5285 (class 0 OID 0)
-- Dependencies: 254
-- Name: usuarios_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuarios_id_seq', 1, true);


--
-- TOC entry 5039 (class 2606 OID 16750)
-- Name: actas_adjuntos actas_adjuntos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actas_adjuntos
    ADD CONSTRAINT actas_adjuntos_pkey PRIMARY KEY (id);


--
-- TOC entry 5035 (class 2606 OID 16734)
-- Name: actas_junta actas_junta_numero_acta_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actas_junta
    ADD CONSTRAINT actas_junta_numero_acta_key UNIQUE (numero_acta);


--
-- TOC entry 5037 (class 2606 OID 16732)
-- Name: actas_junta actas_junta_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actas_junta
    ADD CONSTRAINT actas_junta_pkey PRIMARY KEY (id);


--
-- TOC entry 5033 (class 2606 OID 16674)
-- Name: agenda_hermandad agenda_hermandad_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.agenda_hermandad
    ADD CONSTRAINT agenda_hermandad_pkey PRIMARY KEY (id);


--
-- TOC entry 5025 (class 2606 OID 16599)
-- Name: asignacion_pasos asignacion_pasos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.asignacion_pasos
    ADD CONSTRAINT asignacion_pasos_pkey PRIMARY KEY (id);


--
-- TOC entry 5029 (class 2606 OID 16624)
-- Name: asistencia_ensayos asistencia_ensayos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.asistencia_ensayos
    ADD CONSTRAINT asistencia_ensayos_pkey PRIMARY KEY (id);


--
-- TOC entry 4993 (class 2606 OID 16424)
-- Name: cajas cajas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cajas
    ADD CONSTRAINT cajas_pkey PRIMARY KEY (id);


--
-- TOC entry 5017 (class 2606 OID 16552)
-- Name: cuadrillas cuadrillas_hermano_id_anio_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cuadrillas
    ADD CONSTRAINT cuadrillas_hermano_id_anio_key UNIQUE (hermano_id, anio);


--
-- TOC entry 5019 (class 2606 OID 16550)
-- Name: cuadrillas cuadrillas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cuadrillas
    ADD CONSTRAINT cuadrillas_pkey PRIMARY KEY (id);


--
-- TOC entry 5005 (class 2606 OID 16491)
-- Name: ediciones_semana_santa ediciones_semana_santa_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ediciones_semana_santa
    ADD CONSTRAINT ediciones_semana_santa_pkey PRIMARY KEY (anio);


--
-- TOC entry 5021 (class 2606 OID 16567)
-- Name: ensayos ensayos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ensayos
    ADD CONSTRAINT ensayos_pkey PRIMARY KEY (id);


--
-- TOC entry 5027 (class 2606 OID 16615)
-- Name: eventos_cuadrilla eventos_cuadrilla_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.eventos_cuadrilla
    ADD CONSTRAINT eventos_cuadrilla_pkey PRIMARY KEY (id);


--
-- TOC entry 4991 (class 2606 OID 16414)
-- Name: hermanos hermanos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hermanos
    ADD CONSTRAINT hermanos_pkey PRIMARY KEY (id);


--
-- TOC entry 4997 (class 2606 OID 16465)
-- Name: historial_tunicas historial_tunicas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.historial_tunicas
    ADD CONSTRAINT historial_tunicas_pkey PRIMARY KEY (id);


--
-- TOC entry 5023 (class 2606 OID 16583)
-- Name: maestro_costaleros maestro_costaleros_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maestro_costaleros
    ADD CONSTRAINT maestro_costaleros_pkey PRIMARY KEY (id);


--
-- TOC entry 4999 (class 2606 OID 16480)
-- Name: pagos pagos_hermano_id_anio_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pagos
    ADD CONSTRAINT pagos_hermano_id_anio_key UNIQUE (hermano_id, anio);


--
-- TOC entry 5001 (class 2606 OID 16478)
-- Name: pagos pagos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pagos
    ADD CONSTRAINT pagos_pkey PRIMARY KEY (id);


--
-- TOC entry 5007 (class 2606 OID 16506)
-- Name: participaciones participaciones_hermano_id_anio_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.participaciones
    ADD CONSTRAINT participaciones_hermano_id_anio_key UNIQUE (hermano_id, anio);


--
-- TOC entry 5009 (class 2606 OID 16504)
-- Name: participaciones participaciones_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.participaciones
    ADD CONSTRAINT participaciones_pkey PRIMARY KEY (id);


--
-- TOC entry 5011 (class 2606 OID 16534)
-- Name: planificacion_semana_santa planificacion_semana_santa_hermano_id_anio_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.planificacion_semana_santa
    ADD CONSTRAINT planificacion_semana_santa_hermano_id_anio_key UNIQUE (hermano_id, anio);


--
-- TOC entry 5013 (class 2606 OID 16532)
-- Name: planificacion_semana_santa planificacion_semana_santa_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.planificacion_semana_santa
    ADD CONSTRAINT planificacion_semana_santa_pkey PRIMARY KEY (id);


--
-- TOC entry 4995 (class 2606 OID 16432)
-- Name: tunicas tunicas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tunicas
    ADD CONSTRAINT tunicas_pkey PRIMARY KEY (id);


--
-- TOC entry 5003 (class 2606 OID 16653)
-- Name: pagos unico_pago_anual; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pagos
    ADD CONSTRAINT unico_pago_anual UNIQUE (hermano_id, anio, concepto);


--
-- TOC entry 5031 (class 2606 OID 16636)
-- Name: asistencia_ensayos unique_asistencia; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.asistencia_ensayos
    ADD CONSTRAINT unique_asistencia UNIQUE (evento_id, costalero_id);


--
-- TOC entry 5015 (class 2606 OID 16658)
-- Name: planificacion_semana_santa unique_papeleta_por_anio; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.planificacion_semana_santa
    ADD CONSTRAINT unique_papeleta_por_anio UNIQUE (anio, papeleta_numero);


--
-- TOC entry 5041 (class 2606 OID 16784)
-- Name: usuarios usuarios_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_email_key UNIQUE (email);


--
-- TOC entry 5043 (class 2606 OID 16780)
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- TOC entry 5045 (class 2606 OID 16782)
-- Name: usuarios usuarios_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_username_key UNIQUE (username);


--
-- TOC entry 5058 (class 2606 OID 16751)
-- Name: actas_adjuntos actas_adjuntos_acta_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actas_adjuntos
    ADD CONSTRAINT actas_adjuntos_acta_id_fkey FOREIGN KEY (acta_id) REFERENCES public.actas_junta(id) ON DELETE CASCADE;


--
-- TOC entry 5055 (class 2606 OID 16600)
-- Name: asignacion_pasos asignacion_pasos_costalero_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.asignacion_pasos
    ADD CONSTRAINT asignacion_pasos_costalero_id_fkey FOREIGN KEY (costalero_id) REFERENCES public.maestro_costaleros(id) ON DELETE CASCADE;


--
-- TOC entry 5056 (class 2606 OID 16630)
-- Name: asistencia_ensayos asistencia_ensayos_costalero_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.asistencia_ensayos
    ADD CONSTRAINT asistencia_ensayos_costalero_id_fkey FOREIGN KEY (costalero_id) REFERENCES public.maestro_costaleros(id);


--
-- TOC entry 5057 (class 2606 OID 16625)
-- Name: asistencia_ensayos asistencia_ensayos_evento_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.asistencia_ensayos
    ADD CONSTRAINT asistencia_ensayos_evento_id_fkey FOREIGN KEY (evento_id) REFERENCES public.eventos_cuadrilla(id) ON DELETE CASCADE;


--
-- TOC entry 5052 (class 2606 OID 16553)
-- Name: cuadrillas cuadrillas_hermano_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cuadrillas
    ADD CONSTRAINT cuadrillas_hermano_id_fkey FOREIGN KEY (hermano_id) REFERENCES public.hermanos(id) ON DELETE CASCADE;


--
-- TOC entry 5053 (class 2606 OID 16568)
-- Name: ensayos ensayos_cuadrilla_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ensayos
    ADD CONSTRAINT ensayos_cuadrilla_id_fkey FOREIGN KEY (cuadrilla_id) REFERENCES public.cuadrillas(id) ON DELETE CASCADE;


--
-- TOC entry 5054 (class 2606 OID 16584)
-- Name: maestro_costaleros maestro_costaleros_hermano_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maestro_costaleros
    ADD CONSTRAINT maestro_costaleros_hermano_id_fkey FOREIGN KEY (hermano_id) REFERENCES public.hermanos(id) ON DELETE SET NULL;


--
-- TOC entry 5048 (class 2606 OID 16481)
-- Name: pagos pagos_hermano_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pagos
    ADD CONSTRAINT pagos_hermano_id_fkey FOREIGN KEY (hermano_id) REFERENCES public.hermanos(id) ON DELETE CASCADE;


--
-- TOC entry 5049 (class 2606 OID 16512)
-- Name: participaciones participaciones_anio_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.participaciones
    ADD CONSTRAINT participaciones_anio_fkey FOREIGN KEY (anio) REFERENCES public.ediciones_semana_santa(anio);


--
-- TOC entry 5050 (class 2606 OID 16507)
-- Name: participaciones participaciones_hermano_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.participaciones
    ADD CONSTRAINT participaciones_hermano_id_fkey FOREIGN KEY (hermano_id) REFERENCES public.hermanos(id) ON DELETE CASCADE;


--
-- TOC entry 5051 (class 2606 OID 16535)
-- Name: planificacion_semana_santa planificacion_semana_santa_hermano_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.planificacion_semana_santa
    ADD CONSTRAINT planificacion_semana_santa_hermano_id_fkey FOREIGN KEY (hermano_id) REFERENCES public.hermanos(id) ON DELETE CASCADE;


--
-- TOC entry 5046 (class 2606 OID 16433)
-- Name: tunicas tunicas_caja_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tunicas
    ADD CONSTRAINT tunicas_caja_id_fkey FOREIGN KEY (caja_id) REFERENCES public.cajas(id);


--
-- TOC entry 5047 (class 2606 OID 16438)
-- Name: tunicas tunicas_hermano_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tunicas
    ADD CONSTRAINT tunicas_hermano_id_fkey FOREIGN KEY (hermano_id) REFERENCES public.hermanos(id);


-- Completed on 2026-03-17 15:41:24

--
-- PostgreSQL database dump complete
--

\unrestrict xTzwnoettwyYGVqZ164GsJDJ4K73Yzcf1Mwx28L0mK1iwQo1bALj9Q6vnzgCsjO

