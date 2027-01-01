import type { ReactNode } from "react";
import cobertura from "../../datos/cobertura.json";
import lecciones from "../../datos/lecciones.json";
import { FigPaso } from "../figuras/FigPaso";
import type { Resumen } from "../nucleo/descenso";
import { num } from "../nucleo/numeros";
import { Calendario } from "./Calendario";
import { FigMemoria } from "./FigMemoria";
import { FigPotencia } from "./FigPotencia";
import { FigSalta } from "./FigSalta";
import { Lecciones } from "./Lecciones";
import { Avisos, Mapa } from "./Mapa";
import { OtrosCursos } from "./OtrosCursos";
import { TuDia } from "./TuDia";
import { APP, CAMBIOS, DECIDIDO, DECISIONES, DOCTORADO, EMPLEO, EVIDENCIA, FASES, REGLA, RONDAS } from "./textos";

export const SECCIONES_PLAN = [
  { id: "antes", t: "Antes y después" },
  { id: "cambios", t: "Qué cambia en cada lección" },
  { id: "regla", t: "Que se vea, no que se lea" },
  { id: "movimiento", t: "Que se mueva, no que salte" },
  { id: "lecciones", t: "Tus 15 lecciones, una por una" },
  { id: "cursos", t: "El mismo molde en los tres cursos" },
  { id: "la-app", t: "La app que rodea a la lección" },
  { id: "trabajo", t: "¿Con esto te contratan en 2027?" },
  { id: "entrevista", t: "La entrevista, ronda por ronda" },
  { id: "suma", t: "Lo que se suma al curso" },
  { id: "otros-cursos", t: "Los otros dos cursos, medidos igual" },
  { id: "orden", t: "En qué orden" },
  { id: "decisiones", t: "Lo que decides tú" },
  { id: "respaldo", t: "Respaldo y límites" },
];

const N = cobertura.numeros;

const Seccion = ({ id, titulo, clave, children }: { id: string; titulo: string; clave: ReactNode; children: ReactNode }) => (
  <section className="idea" id={id}>
    <h2><span>{titulo}</span></h2>
    <p className="clave">{clave}</p>
    {children}
  </section>
);

const PARA = ["", "Para que te contraten", "Para el nivel de doctorado", "Después"];

export function Plan({ r }: { r: Resumen }) {
  return (
    <article className="glass-reader lectura">
      <header className="portada glass-destacada">
        <div className="fila">
          <span className="insignia">Estudio y plan</span>
          <span className="insignia">1 de enero de 2027</span>
          <span className="insignia">Nada de esto está publicado</span>
        </div>
        <h1>Plan para mejorar Academy</h1>
        <p className="bajada">Revisé tu app, tus temarios y lo que hoy piden los empleos, las entrevistas y los doctorados. Este es el plan, con una lección ya hecha.</p>
        <p className="texto"><b>No es una sección nueva.</b> Es un borrador para que lo revises: todo va dentro de las lecciones que Academy ya tiene.</p>
        <div className="demo-pie" style={{ marginTop: 26 }}>
          <a className="boton-luz" href="#leccion">Ver la lección de muestra</a>
          <a className="pill" href="#decisiones">Ir a las decisiones</a>
        </div>
        <dl className="datos">
          <div><dt>temas del oficio que ya se pueden estudiar completos</dt><dd>{N.listos} <small>de {N.temas}</small></dd></div>
          <div><dt>quedan cubiertos si terminas el temario de hoy</dt><dd>{N.c} <small>de {N.temas}</small></dd></div>
          <div><dt>quedan con lección, práctica y prueba con este plan</dt><dd>{N.temas} <small>de {N.temas}</small></dd></div>
        </dl>
      </header>

      <div className="cuerpo">
        <Seccion id="antes" titulo="Antes y después" clave="La escena de hoy es correcta y se deja tocar. Le faltan los datos al lado, los ejes con unidad y un reloj para volver atrás.">
          <figure className="figura glass-card" aria-label="La escena publicada hoy">
            <div className="figura-cabeza"><span className="figura-numero">Hoy en la app</span><span className="figura-titulo">La escena publicada</span></div>
            <img className="captura" src="./capturas/descenso-hoy.webp" width={1400} height={745} alt="La escena publicada: una parábola con la pendiente en azul, cuatro lecturas al lado y un botón para dar el paso 2." />
            <figcaption className="figura-pie">Captura de la lección publicada, tomada el 1 de enero de 2027.</figcaption>
          </figure>
          <p className="texto"><b>Lo mismo, con el molde nuevo.</b> Los datos, el error y la ecuación avanzan juntos. Puedes pausar, arrastrar o leer los valores.</p>
          <FigPaso r={r} />
        </Seccion>

        <Seccion id="cambios" titulo="Qué cambia en cada lección" clave="Nueve cambios: lo que medí en lo publicado, lo nuevo y un ejemplo que ya funciona.">
          <div className="apila tabla-caja ancha">
            <table>
              <thead><tr><th scope="col">Qué</th><th scope="col">Hoy</th><th scope="col">Nuevo</th><th scope="col">Míralo</th></tr></thead>
              <tbody>{CAMBIOS.map((c) => <tr key={c.que}><td><b>{c.que}</b></td><td data-t="Hoy">{c.hoy}</td><td data-t="Nuevo">{c.nuevo}</td><td data-t="Míralo">{c.ver[0] ? <a href={c.ver[0]}>{c.ver[1]}</a> : c.ver[1]}</td></tr>)}</tbody>
            </table>
          </div>
        </Seccion>

        <Seccion id="regla" titulo="Que se vea, no que se lea" clave="Tu gran condición: matemática avanzada, pero visual y entretenida. Una lección que no cumple esto no se publica.">
          <div className="apila tabla-caja ancha">
            <table>
              <thead><tr><th scope="col">Regla</th><th scope="col">Cómo se ve en la lección</th><th scope="col">Cómo se comprueba</th></tr></thead>
              <tbody>{REGLA.map((c) => <tr key={c.que}><td><b>{c.que}</b></td><td data-t="En la lección">{c.como}</td><td data-t="Se comprueba">{c.prueba}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="figura-pie">La lección de muestra ya se rehízo con estas reglas: 11 pantallas y ningún texto de más de 30 palabras. Su parte avanzada conserva el formato anterior.</p>
        </Seccion>

        <Seccion id="movimiento" titulo="Que se mueva, no que salte" clave="Cuando un gráfico cambia de golpe, tienes que adivinar qué pasó. Cuando se calcula cada cuadro del medio, lo ves.">
          <FigSalta r={r} />
          <ul className="puntos">
            <li><b>Hoy, en las 14 lecciones de ML:</b> {lecciones.movimiento.dice}</li>
            <li><b>Nuevo:</b> un solo reloj para todas las figuras. Con «reducir movimiento» activado, quedan quietas en el resultado.</li>
          </ul>
        </Seccion>

        <Seccion id="lecciones" titulo="Tus 15 lecciones, una por una" clave="Qué se corrige, cómo se va a mover, qué demuestra y la falla que va a traer. Cada número ya está calculado.">
          <p className="texto">Cada cuadrito es un cambio de paso de esa lección, medido en tu sitio. Elige una para ver su plan y su figura nueva.</p>
          <Lecciones />
        </Seccion>

        <Seccion id="cursos" titulo="El mismo molde en los tres cursos" clave="Una pregunta de ingeniería, la fórmula que la responde y la medición encima. En ML es la lección de muestra; aquí van los otros dos.">
          <FigMemoria />
          <FigPotencia />
        </Seccion>

        <Seccion id="la-app" titulo="La app que rodea a la lección" clave="Hoy la app te da una lista. Lo nuevo te dice qué hacer hoy, qué repasar y qué ya dominas.">
          <p className="texto"><a href="#app">Abre la muestra de la app nueva</a>: el Inicio, la página del curso y un buscador que funciona.</p>
          <TuDia />
          <div className="apila tabla-caja ancha">
            <table>
              <thead><tr><th scope="col">Qué</th><th scope="col">Hoy</th><th scope="col">Nuevo</th></tr></thead>
              <tbody>{APP.map((c) => <tr key={c.que}><td><b>{c.que}</b></td><td data-t="Hoy">{c.hoy}</td><td data-t="Nuevo">{c.nuevo}</td></tr>)}</tbody>
            </table>
          </div>
        </Seccion>

        <Seccion id="trabajo" titulo="¿Con esto te contratan en 2027?" clave={<>Hoy, no: hay {N.mlPublicadas} de {N.mlHoy} lecciones de ML publicadas. El plan cierra lo que falta de teoría y criterio. Escribir código a mano, que algunas empresas prueban, queda fuera porque así lo decidiste.</>}>
          <p className="texto">Junté {N.temas} temas que piden los empleos, los exámenes, las entrevistas y los doctorados. Cada casilla es uno. Toca un área para ver sus temas.</p>
          <Mapa />
          <h3 className="sub">Lo que nombran 648 avisos de ML engineer</h3>
          <Avisos />
          <p className="figura-pie">Jobpedia, 90 días hasta el 25 de diciembre de 2026, leído en el buscador. «Deseable» quiere decir que suma, pero no es requisito.</p>
          <div className="cuatro">
            <div className="glass-card">
              <h4>Lo que asegura el plan completo</h4>
              <ul className="puntos chicos">
                <li>Cada tema de la lista queda con lección, práctica y prueba.</li>
                <li>Un programa revisa la lista y falla si un tema queda sin lección.</li>
                <li>Explicas cada algoritmo y defiendes lo que hizo la IA.</li>
              </ul>
            </div>
            <div className="glass-card">
              <h4>Lo que nadie puede asegurar</h4>
              <ul className="puntos chicos">
                <li><b>Que pases una ronda de código sin IA.</b> Si postulas a una empresa que la pide, se practica aparte.</li>
                <li><b>Que te contraten «con facilidad».</b> En Estados Unidos, el 6&nbsp;% de los avisos de IA y ML es de entrada.</li>
                <li>Cuando un aviso dice años, el 64&nbsp;% pide cinco o más.</li>
                <li>Ahí mismo, los avisos de entrada bajaron 7,5&nbsp;% en un año, en todos los oficios.</li>
              </ul>
            </div>
          </div>
          <ul className="puntos">
            <li><b>Lo que más sube tus opciones:</b> un sistema tuyo en producción, con datos reales, funcionando durante meses. Es lo más parecido a los años que piden.</li>
            <li><b>Postula también a los puestos de al lado:</b> datos, backend o DevOps. La guía de AWS para ML engineer los cuenta como experiencia.</li>
            <li><b>El ritmo:</b> son {N.rutaPlan} lecciones esenciales. A tres por semana desde enero, postulas en septiembre. <a href="#calendario">Mira el calendario</a>.</li>
          </ul>
        </Seccion>

        <Seccion id="entrevista" titulo="La entrevista, ronda por ronda" clave="Tu temario explica muy bien. Lo que falta es hacer: encontrar el error, auditar a la IA y defender una decisión en voz alta.">
          <div className="apila tabla-caja ancha">
            <table>
              <thead><tr><th scope="col">Ronda</th><th scope="col">Qué te piden</th><th scope="col">Hoy</th><th scope="col">Con el plan</th></tr></thead>
              <tbody>{RONDAS.map((f) => <tr key={f.ronda}><td><b>{f.ronda}</b></td><td data-t="Piden">{f.piden}</td><td data-t="Hoy">{f.hoy}</td><td data-t="Con el plan">{f.plan}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="texto">Ya hay un ejemplo funcionando: <a href="#laboratorio">predice qué hará el algoritmo</a> y encuentra el paso que lo hace explotar.</p>
        </Seccion>

        <Seccion id="suma" titulo="Lo que se suma al curso" clave={<>{N.nuevas} lecciones nuevas en ocho módulos: {N.nuevasTrabajo} para que te contraten, {N.nuevasDoctorado} para el nivel de doctorado y una para después.</>}>
          <dl className="datos">
            <div><dt>lecciones de ML, con los repasos</dt><dd><small>{N.mlHoy} → </small>{N.mlPlan}</dd></div>
            <div><dt>esenciales para la salida de Industria</dt><dd><small>{N.rutaHoy} → </small>{N.rutaPlan}</dd></div>
            <div><dt>optativas que pasan a esenciales</dt><dd>{N.suben}</dd></div>
          </dl>
          <div className="modulos">
            {cobertura.nuevas.map((m) => (
              <details key={m.m}>
                <summary><b>{m.m}</b><span>{num(m.l.length)} {m.l.length === 1 ? "lección" : "lecciones"}</span></summary>
                <ul>{m.l.map((l) => <li key={l.i}>{l.t}<span>{PARA[l.p]}</span></li>)}</ul>
              </details>
            ))}
            <details>
              <summary><b>Repasos con enlace a AI Engineering</b><span>{N.puentes} repasos</span></summary>
              <ul>{Object.values(cobertura.puentes).map((p) => <li key={p.t}>{p.t}<span>A fondo en «{p.d}»</span></li>)}</ul>
            </details>
          </div>
          <h3 className="sub">Contra un doctorado de verdad</h3>
          <p className="texto">Comparé el temario con los cursos del doctorado en ML de Carnegie Mellon.</p>
          <div className="apila tabla-caja ancha">
            <table>
              <thead><tr><th scope="col">Curso</th><th scope="col">Qué exige</th><th scope="col">Hoy</th><th scope="col">Con el plan</th></tr></thead>
              <tbody>{DOCTORADO.map((f) => <tr key={f.curso}><td><b>{f.curso}</b></td><td data-t="Exige">{f.exige}</td><td data-t="Hoy">{f.hoy}</td><td data-t="Con el plan">{f.plan}</td></tr>)}</tbody>
            </table>
          </div>
        </Seccion>

        <Seccion id="otros-cursos" titulo="Los otros dos cursos, medidos igual" clave="Los dos temarios cubren casi todo el trabajo diario. Lo que les falta se nota en la entrevista y en el nivel de doctorado.">
          <OtrosCursos />
        </Seccion>

        <Seccion id="orden" titulo="En qué orden" clave="Primero se mejora por completo lo que ya existe. De sus errores sale el estándar, y con él se crea todo lo demás.">
          <ol className="fases">
            {FASES.map((f, i) => <li key={f.t}><span className="paso">{i + 1}</span><div><h3>{f.t}</h3><p>{f.que}</p><p className="listo"><b>Está listo cuando</b> {f.listo}</p></div></li>)}
          </ol>
          <h3 className="sub" id="calendario">Y así se estudia: tu 2027</h3>
          <p className="texto">La salida de Industria, a tres lecciones por semana desde el lunes 4 de enero.</p>
          <Calendario />
          <ul className="puntos">
            <li><b>Lo que manda es publicar:</b> faltan {N.faltaPublicar} de las {N.rutaPlan} lecciones. En noviembre quedaron 13 listas en tres días; desde entonces, una.</li>
            <li><b>Más lento también sirve:</b> a dos por semana terminas en enero de 2028.</li>
            <li><b>Después del trabajo:</b> las {N.nuevasDoctorado} lecciones de doctorado y la salida de Research.</li>
          </ul>
        </Seccion>

        <Seccion id="decisiones" titulo="Lo que decides tú" clave="Lo que ya decidiste, y la pregunta que queda. Ninguna lección se edita hasta que termines tu feedback.">
          <ul className="puntos">{DECIDIDO.map((d) => <li key={d.t}><b>{d.t}.</b> {d.que}</li>)}</ul>
          <ol className="decisiones">
            {DECISIONES.map((d, i) => <li key={d.t} className="glass-card"><span className="figura-numero">Decisión {i + 1}</span><h3>{d.t}</h3><p className="reco">Recomiendo: {d.r}.</p><p>{d.porque}</p></li>)}
          </ol>
          <p className="texto"><b>Y necesito algo de tu computador:</b> 13 de las 14 lecciones de ML publicadas no están en GitHub. Sin esa rama no puedo mejorarlas.</p>
        </Seccion>

        <Seccion id="respaldo" titulo="Respaldo y límites" clave="De dónde sale cada recomendación, y lo que no hice.">
          <details className="tabla" open>
            <summary>Lo que dice la evidencia sobre aprender</summary>
            <div className="apila tabla-caja">
              <table>
                <thead><tr><th scope="col">Hallazgo</th><th scope="col">Qué cambia aquí</th><th scope="col">Fuente</th></tr></thead>
                <tbody>{EVIDENCIA.map((e) => <tr key={e.url}><td>{e.dice}</td><td data-t="Aquí">{e.cambia}</td><td data-t="Fuente"><a href={e.url} target="_blank" rel="noreferrer">{e.fuente}</a>{e.leido === "original" ? "" : " · leí el resumen"}</td></tr>)}</tbody>
              </table>
            </div>
          </details>
          <details className="tabla">
            <summary>Lo que dicen los empleos y los programas</summary>
            <ul className="puntos chicos">{EMPLEO.map((e) => <li key={e.url}>{e.dice}. <a href={e.url} target="_blank" rel="noreferrer">{e.fuente}</a></li>)}</ul>
            <p className="figura-pie">Estas páginas las leí en el buscador, no en el original: mi red no las deja abrir. Antes de citarlas en una lección hay que abrirlas.</p>
          </details>
          <h3 className="sub">Lo que no hice</h3>
          <ul className="puntos">
            <li>No toqué ninguna lección tuya ni publiqué nada en tu sitio.</li>
            <li>No medí la fluidez en un celular de verdad. Aquí no hay tarjeta gráfica.</li>
            <li>La cobertura juzga títulos y notas del temario, no lecciones que todavía no existen.</li>
            <li>Nadie más que yo revisó las demostraciones. Antes de publicar conviene que las lea alguien del área.</li>
          </ul>
        </Seccion>
      </div>
    </article>
  );
}
