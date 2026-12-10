import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import styles from "./portadaStyles";
const torre: string = require("./torre-del-reloj.jpg");
const escudo: string = require("./escudo-tdf.png");

export default function Portada() {
  const { hash } = useLocation();
  const section = hash.slice(1);
  const isContact = section.startsWith("contacto");
  const isPenal = section === "penal" || section === "contacto-victima" || section === "contacto-defensa";
  const isPractice = practices.has(section);
  const contactLabel = section === "contacto-victima" ? "Consultar como víctima" : section === "contacto-defensa" ? "Consultar por mi defensa" : "Solicitar una consulta";
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (section === "penal" || isPractice) {
      const slug = section === "penal" ? "litigio-penal" : section.slice("practica/".length);
      window.location.replace("/areas-" + slug + ".html");
      return;
    }
    const previousTitle = document.title;
    document.title = (isPenal ? "Defensa penal y representación de víctimas" : isPractice ? document.getElementById(section)?.querySelector("h1")?.textContent : "Abogados en Cartagena") + " | T•DEFENDEMOS";
    if (menu.current) menu.current.open = false;
    if (isContact || section === "areas" || section === "contenido") {
      document.getElementById(isContact ? "contacto" : section)?.scrollIntoView();
    } else { window.scrollTo(0, 0); }
    return () => { document.title = previousTitle; };
  }, [section, isContact, isPractice, isPenal]);

  useEffect(() => {
    const dismiss = (event: MouseEvent) => {
      if (menu.current && event.target instanceof Node && !menu.current.contains(event.target)) menu.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("click", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return <div className="portada"><style>{styles}</style>
<a className="skip" href="#contenido">Ir al contenido</a>
<header>
<div className="wrap head">
<a href="#inicio" className="brand">
<img src={escudo} alt="" />T•DEFENDEMOS</a>
<details className="site-menu" ref={menu}>
<summary aria-label="Menú de navegación">
<span className="bars" aria-hidden="true">
</span>
</summary>
<nav aria-label="Páginas de T•DEFENDEMOS">
<a href="/nosotros">Nosotros</a>
<a href="/servicios">Servicios</a>
<a href="/nuestro-equipo">Nuestro Equipo</a>
<a href="/publicaciones">Publicaciones</a>
<a href="/blog">Blog</a>
<a href="/contacto">Contacto</a>
</nav>
</details>
</div>
</header>
<main id="contenido">
<article id="inicio" hidden={isPenal || isPractice}>
<section className="hero">
<div className="wrap split">
<div className="lead">
<p className="ey">Firma de abogados · Cartagena, Colombia</p>
<h1>Una protección efectiva de tus <em>derechos humanos</em> no tiene precio</h1>
<p>Ejercemos la defensa penal y representamos a víctimas. También acompañamos procesos disciplinarios y asuntos ante el Sistema Interamericano de Derechos Humanos.</p>
<div className="actions">
<a className="btn" href="#contacto">Solicitar una consulta</a>
<a className="text" href="#areas">Explorar áreas de práctica</a>
</div>
</div>
<figure className="city">
<img src={torre} width="1400" height="933" alt="La Torre del Reloj sobre la puerta de entrada a la ciudad amurallada de Cartagena" />
<figcaption>Torre del Reloj · <a href="https://commons.wikimedia.org/wiki/File:Clock_Tower_CTG_11_2019_1349.jpg">Mario Roberto Durán Ortiz</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
</figcaption>
</figure>
</div>
</section>
<figure className="team-banner" aria-label="Abogados y socios de T•DEFENDEMOS">
<img src="/images/homepage/team-pic.png" alt="Equipo de T•DEFENDEMOS, con Andrés Felipe Soto Barrios y Elina Marcela Meriño Ortega en el centro" />
</figure>
<section id="areas" className="wrap section">
<p className="ey">Áreas de práctica</p>
<h2>¿Qué situación necesita atender?</h2>
<p className="intro">Elija el asunto que mejor describe su consulta.</p>
<div className="cards">
<div className="card">
<h3>Litigio penal</h3>
<p>Defensa de personas investigadas o acusadas y representación de quienes buscan intervenir como víctimas.</p>
<a className="text" href="/areas-litigio-penal.html">Ver defensa y representación de víctimas</a>
</div>
<div className="card">
<h3>Derecho disciplinario</h3>
<p>Estudio de la actuación y acompañamiento frente a investigaciones, decisiones y recursos disciplinarios.</p>
<a className="text" href="/areas-derecho-disciplinario.html">Ver derecho disciplinario</a>
</div>
<div className="card">
<h3>Sistema Interamericano de Derechos Humanos</h3>
<p>Evaluación de hechos, actuaciones internas y soportes para estudiar posibles vías de protección internacional.</p>
<a className="text" href="/areas-sistema-interamericano.html">Ver Sistema Interamericano</a>
</div>
</div>
<section className="directory">
<h2>Otras áreas de práctica</h2>
<div className="tiles">
<a className="tile" href="/areas-derecho-contravencional.html">
<h3>Derecho contravencional</h3>
<p>Defensa frente a comparendos y medidas correctivas.</p>
</a>
<a className="tile" href="/areas-derecho-constitucional-y-tutela.html">
<h3>Derecho constitucional y tutela</h3>
<p>Acciones para proteger sus derechos fundamentales.</p>
</a>
<a className="tile" href="/areas-tramites-catastrales.html">
<h3>Trámites catastrales</h3>
<p>Revisión y actualización de la información de su predio.</p>
</a>
<a className="tile" href="/areas-prescripcion-caducidad.html">
<h3>Prescripción y caducidad de multas e impuestos</h3>
<p>Estudio de los plazos para sancionar, determinar o cobrar.</p>
</a>
<a className="tile" href="/areas-derecho-privado.html">
<h3>Derecho privado</h3>
<p>Asesoría en contratos, obligaciones y conflictos entre particulares.</p>
</a>
<a className="tile" href="/areas-derecho-publico.html">
<h3>Derecho público</h3>
<p>Representación en controversias con el Estado.</p>
</a>
<a className="tile" href="/areas-derecho-laboral.html">
<h3>Derecho laboral</h3>
<p>Orientación en contratos de trabajo, prestaciones y despidos.</p>
</a>
<a className="tile" href="/areas-reclamos-administrativos.html">
<h3>Reclamos administrativos</h3>
<p>Peticiones y recursos ante las autoridades.</p>
</a>
<a className="tile" href="/areas-creacion-de-empresa.html">
<h3>Creación de empresa</h3>
<p>Acompañamiento en la constitución y formalización de su negocio.</p>
</a>
<a className="tile" href="/areas-marketing-juridico.html">
<h3>Marketing para firmas de abogados</h3>
<p>Estrategia para comunicar sus servicios y llegar a nuevos clientes.</p>
</a>
</div>
</section>
</section>
<section className="section dark">
<div className="wrap feature">
<div>
<p className="ey">Biblioteca jurídica</p>
<h2>El trabajo escrito de nuestro equipo</h2>
<p>Conozca las obras y artículos de los integrantes de la firma.</p>
<a href="/publicaciones" target="_blank" rel="noopener noreferrer">Ver publicaciones</a>
</div>
<div className="book">
<h3>Delitos sexuales, tipicidad e imputación objetiva</h3>
<p>Alfonso Montes Camelo y Andrés Felipe Soto Barrios</p>
<a href="/nuestro-equipo" target="_blank" rel="noopener noreferrer">Conocer al equipo</a>
</div>
</div>
</section>
</article>
<article id="penal" hidden={!isPenal}>
<section className="penhero">
<div className="wrap">
<a className="crumb" href="#inicio">Volver a la portada</a>
<p className="ey">Litigio penal · Cartagena</p>
<h1>Defensa penal y representación de víctimas</h1>
<p>Una citación, una denuncia y una sentencia plantean preguntas distintas. El primer paso es identificar su papel en el proceso, la última actuación y la decisión que necesita tomar.</p>
</div>
</section>
<section className="wrap section">
<h2>¿Desde qué posición consulta?</h2>
<p className="intro">Seleccione el recorrido que corresponde a su situación.</p>
<div className="paths">
<section className="card">
<h3>Necesito defensa penal</h3>
<p>Si recibió una citación, enfrenta una investigación o quiere que se estudie una decisión, la consulta empieza por reconstruir lo que ha ocurrido.</p>
<ul>
<li>Identificamos la autoridad y la actuación comunicada.</li>
<li>Revisamos las decisiones, los documentos disponibles y las fechas señaladas.</li>
<li>Delimitamos las opciones de defensa que ameritan estudio.</li>
</ul>
<a className="btn" href="#contacto-defensa">Consultar por mi defensa</a>
</section>
<section className="card">
<h3>Busco representación como víctima</h3>
<p>Si un hecho le causó un daño, podemos estudiar su situación y las actuaciones adelantadas para orientar su participación.</p>
<ul>
<li>Escuchamos su relato y organizamos los documentos que lo respaldan.</li>
<li>Revisamos la denuncia y las respuestas recibidas, si las hay.</li>
<li>Estudiamos las solicitudes de protección, participación o reparación pertinentes.</li>
</ul>
<a className="btn" href="#contacto-victima">Consultar como víctima</a>
</section>
</div>
</section>
<section className="section light">
<div className="wrap faq">
<p className="ey">Antes de la primera consulta</p>
<h2>Preguntas frecuentes</h2>
<details open>
<summary>¿Qué documentos preparo si recibí una citación?</summary>
<p>Tenga a mano la citación completa, la fecha en que la recibió, la autoridad que la envió y el número de proceso, si aparece. Indique si ya hay una diligencia programada.</p>
</details>
<details>
<summary>¿Qué llevo si quiero consultar como víctima?</summary>
<p>Prepare un relato breve con fechas aproximadas y reúna los documentos que ya tenga. Si presentó una denuncia, incluya el radicado y las comunicaciones recibidas.</p>
</details>
<details>
<summary>¿Qué pasa si ya existe una sentencia?</summary>
<p>Para estudiar la situación, el equipo necesita conocer la decisión completa, cómo y cuándo fue comunicada y qué actuaciones se adelantaron después.</p>
</details>
</div>
</section>
</article>
<article className="practice wrap section" id="practica/derecho-contravencional" hidden={section !== "practica/derecho-contravencional"}>
<a href="#areas">Volver a áreas de práctica</a>
<h1>Derecho contravencional</h1>
<p>Defensa frente a comparendos y medidas correctivas.</p>
<a className="btn" href="#contacto">Solicitar una consulta</a>
</article>
<article className="practice wrap section" id="practica/derecho-constitucional-y-tutela" hidden={section !== "practica/derecho-constitucional-y-tutela"}>
<a href="#areas">Volver a áreas de práctica</a>
<h1>Derecho constitucional y tutela</h1>
<p>Acciones para proteger sus derechos fundamentales.</p>
<a className="btn" href="#contacto">Solicitar una consulta</a>
</article>
<article className="practice wrap section" id="practica/tramites-catastrales" hidden={section !== "practica/tramites-catastrales"}>
<a href="#areas">Volver a áreas de práctica</a>
<h1>Trámites catastrales</h1>
<p>Revisión y actualización de la información de su predio.</p>
<a className="btn" href="#contacto">Solicitar una consulta</a>
</article>
<article className="practice wrap section" id="practica/prescripcion-caducidad" hidden={section !== "practica/prescripcion-caducidad"}>
<a href="#areas">Volver a áreas de práctica</a>
<h1>Prescripción y caducidad de multas e impuestos</h1>
<p>Estudio de los plazos para sancionar, determinar o cobrar.</p>
<a className="btn" href="#contacto">Solicitar una consulta</a>
</article>
<article className="practice wrap section" id="practica/derecho-privado" hidden={section !== "practica/derecho-privado"}>
<a href="#areas">Volver a áreas de práctica</a>
<h1>Derecho privado</h1>
<p>Asesoría en contratos, obligaciones y conflictos entre particulares.</p>
<a className="btn" href="#contacto">Solicitar una consulta</a>
</article>
<article className="practice wrap section" id="practica/derecho-publico" hidden={section !== "practica/derecho-publico"}>
<a href="#areas">Volver a áreas de práctica</a>
<h1>Derecho público</h1>
<p>Representación en controversias con el Estado.</p>
<a className="btn" href="#contacto">Solicitar una consulta</a>
</article>
<article className="practice wrap section" id="practica/derecho-laboral" hidden={section !== "practica/derecho-laboral"}>
<a href="#areas">Volver a áreas de práctica</a>
<h1>Derecho laboral</h1>
<p>Orientación en contratos de trabajo, prestaciones y despidos.</p>
<a className="btn" href="#contacto">Solicitar una consulta</a>
</article>
<article className="practice wrap section" id="practica/reclamos-administrativos" hidden={section !== "practica/reclamos-administrativos"}>
<a href="#areas">Volver a áreas de práctica</a>
<h1>Reclamos administrativos</h1>
<p>Peticiones y recursos ante las autoridades.</p>
<a className="btn" href="#contacto">Solicitar una consulta</a>
</article>
<article className="practice wrap section" id="practica/creacion-de-empresa" hidden={section !== "practica/creacion-de-empresa"}>
<a href="#areas">Volver a áreas de práctica</a>
<h1>Creación de empresa</h1>
<p>Acompañamiento en la constitución y formalización de su negocio.</p>
<a className="btn" href="#contacto">Solicitar una consulta</a>
</article>
<article className="practice wrap section" id="practica/marketing-juridico" hidden={section !== "practica/marketing-juridico"}>
<a href="#areas">Volver a áreas de práctica</a>
<h1>Marketing para firmas de abogados</h1>
<p>Estrategia para comunicar sus servicios y llegar a nuevos clientes.</p>
<a className="btn" href="#contacto">Solicitar una consulta</a>
</article>
</main>
<footer id="contacto" className="foot">
<div className="wrap">
<div className="firm-sign">
<img src={escudo} width="60" height="81" alt="Escudo de T•DEFENDEMOS" />
<p className="ey">T•DEFENDEMOS · Cartagena</p>
</div>
<h2 id="ctitle">{contactLabel}</h2>
<p>Lunes a viernes, de 8:00 a. m. a 6:00 p. m.</p>
<div className="contactlinks">
<a id="wa" className="btn" href={"https://wa.me/573102758946?text=" + encodeURIComponent(contactLabel)} target="_blank" rel="noopener noreferrer">Abrir WhatsApp de la firma</a>
<a className="text" href="mailto:T-DEFENDEMOS@outlook.com">T-DEFENDEMOS@outlook.com</a>
</div>
</div>
</footer>
</div>;
}
const practices = new Set([
  "practica/derecho-contravencional",
  "practica/derecho-constitucional-y-tutela",
  "practica/tramites-catastrales",
  "practica/prescripcion-caducidad",
  "practica/derecho-privado",
  "practica/derecho-publico",
  "practica/derecho-laboral",
  "practica/reclamos-administrativos",
  "practica/creacion-de-empresa",
  "practica/marketing-juridico"
]);
