import { useEffect, useRef, useState } from "react";
import california from "../datos/california.json";
import logo from "../../../src/componentes/logo-academy.svg";
import { Leccion, SECCIONES } from "./leccion/Leccion";
import { Clase } from "./leccion/Clase";
import { SIMBOLOS } from "./leccion/simbolos";
import { abrir, resumir } from "./nucleo/descenso";
import { AppNueva, SECCIONES_APP } from "./app/AppNueva";
import { Fichas } from "./piezas/formula";
import { Plan, SECCIONES_PLAN } from "./plan/Plan";

const d = abrir(california);
const r = resumir(d);

/** La página tiene tres vistas y los enlaces internos saben a cuál pertenecen: #figura-4 abre la lección y baja hasta ahí. */
const esDelPlan = (h: string) => !h || h === "plan" || h === "calendario" || SECCIONES_PLAN.some((s) => s.id === h);

const esDeLaApp = (h: string) => h === "app" || SECCIONES_APP.some((s) => s.id === h);

function usarRuta() {
  const [h, setH] = useState(() => location.hash.slice(1));
  useEffect(() => {
    const cambia = () => setH(location.hash.slice(1));
    window.addEventListener("hashchange", cambia);
    return () => window.removeEventListener("hashchange", cambia);
  }, []);
  return h;
}

/** En una pantalla ancha va al costado; en una angosta se abre desde la barra de arriba. */
function Indice({ secciones, titulo, abierto, alElegir }: { secciones: { id: string; t: string }[]; titulo: string; abierto: boolean; alElegir: () => void }) {
  const [activa, setActiva] = useState(secciones[0].id);
  useEffect(() => {
    const mira = () => {
      let cual = secciones[0].id;
      for (const s of secciones) if ((document.getElementById(s.id)?.getBoundingClientRect().top ?? 1e9) < innerHeight * 0.4) cual = s.id;
      // La última sección puede ser más baja que la pantalla: al llegar al final de la página, es la que se está viendo.
      if (scrollY > 0 && scrollY + innerHeight > document.documentElement.scrollHeight - 4) cual = secciones[secciones.length - 1].id;
      setActiva(cual);
    };
    mira();
    window.addEventListener("scroll", mira, { passive: true });
    // Abrir una demostración o cargar las letras cambia el alto sin mover la página.
    const alto = new ResizeObserver(mira);
    alto.observe(document.body);
    return () => {
      window.removeEventListener("scroll", mira);
      alto.disconnect();
    };
  }, [secciones]);
  return (
    <nav id="indice" className="indice glass-board" aria-label={titulo} data-abierto={abierto ? "" : undefined}>
      <p className="indice-titulo">{titulo}</p>
      {secciones.map((s, i) => <a key={s.id} href={`#${s.id}`} onClick={alElegir} aria-current={activa === s.id ? "true" : undefined}><span>{i + 1}</span><span>{s.t}</span></a>)}
    </nav>
  );
}

const VISTAS = {
  plan: { boton: ["El plan", ""], titulo: "Plan para mejorar Academy", indice: "En este plan", secciones: SECCIONES_PLAN },
  leccion: { boton: ["Lección", " de muestra"], titulo: "Descenso de gradiente · ML y Deep Learning · Academy", indice: "", secciones: [] },
  // La parte avanzada no tiene botón propio: se llega desde el final de la lección o por un enlace a un teorema.
  fondo: { boton: ["", ""], titulo: "Descenso de gradiente, a fondo · Academy", indice: "En esta lección", secciones: SECCIONES },
  app: { boton: ["La app", " nueva"], titulo: "La app nueva · Academy", indice: "En esta muestra", secciones: SECCIONES_APP },
};

export function App() {
  const hash = usarRuta();
  const vista = esDelPlan(hash) ? "plan" : esDeLaApp(hash) ? "app" : hash === "leccion" ? "leccion" : "fondo";
  const [tema, setTema] = useState(() => document.documentElement.dataset.tema);
  useEffect(() => {
    const o = new MutationObserver(() => setTema(document.documentElement.dataset.tema));
    o.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    document.title = VISTAS[vista].titulo;
  }, [vista]);
  useEffect(() => {
    const el = hash && !(hash in VISTAS) ? document.getElementById(hash) : null;
    if (!el) {
      // Sin `return`: en los navegadores nuevos scrollTo devuelve una promesa, y React la tomaría por la limpieza del efecto.
      window.scrollTo(0, 0);
      return;
    }
    el.scrollIntoView();
    // Cuando terminan de cargar las letras todo cambia de alto: se vuelve a llevar, salvo que la persona ya se haya movido.
    let vale = true;
    const suelta = () => (vale = false);
    const gestos = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    for (const g of gestos) window.addEventListener(g, suelta, { passive: true });
    document.fonts.ready.then(() => requestAnimationFrame(() => vale && el.scrollIntoView()));
    return () => {
      suelta();
      for (const g of gestos) window.removeEventListener(g, suelta);
    };
  }, [hash]);
  const [abierto, setAbierto] = useState(false);
  const botonIndice = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!abierto) return;
    document.querySelector<HTMLElement>("#indice [aria-current]")?.focus({ preventScroll: true });
    const fuera = (e: PointerEvent) => !(e.target as Element).closest("#indice, .hud-indice") && setAbierto(false);
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      botonIndice.current?.focus();
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", escape);
    };
  }, [abierto]);
  const cambiaTema = () => {
    const nuevo = tema === "claro" ? "oscuro" : "claro";
    document.documentElement.dataset.tema = nuevo;
    try {
      localStorage.setItem("academy-tema", nuevo);
    } catch {
      /* sin permiso para guardar: el tema vale solo para esta visita */
    }
  };
  return (
    <div className="marco">
      <header className="hud glass-board">
        {vista !== "leccion" && <button ref={botonIndice} type="button" className="pill redonda hud-indice" aria-label={{ plan: "Índice del plan", fondo: "Índice de la lección", app: "Índice de la app" }[vista]} aria-expanded={abierto} aria-controls="indice" onClick={() => setAbierto((a) => !a)}>
          <svg viewBox="0 0 24 24" width={19} height={19} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">{abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01" />}</svg>
        </button>}
        <span className="hud-marca"><img src={logo} alt="" width={26} height={26} /><span>Academy</span></span>
        <div className="segmentado" role="group" aria-label="Qué quieres ver">
          {Object.entries(VISTAS).filter(([id]) => id !== "fondo").map(([id, v]) => <button key={id} type="button" aria-pressed={vista === id || (id === "leccion" && vista === "fondo")} onClick={() => (location.hash = id)}>{v.boton[0]}{v.boton[1] && <span className="solo-ancho">{v.boton[1]}</span>}</button>)}
        </div>
        <button type="button" className="pill redonda" aria-label={tema === "claro" ? "Cambiar a oscuro" : "Cambiar a claro"} onClick={cambiaTema}>
          <svg viewBox="0 0 24 24" width={19} height={19} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
            {tema === "claro" ? <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" strokeLinejoin="round" /> : <><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5" /></>}
          </svg>
        </button>
      </header>
      <main className={vista === "leccion" ? "hoja sola" : "hoja"}>
        {vista !== "leccion" && <Indice key={vista} secciones={VISTAS[vista].secciones} titulo={VISTAS[vista].indice} abierto={abierto} alElegir={() => setAbierto(false)} />}
        {vista === "plan" ? <Plan r={r} /> : vista === "app" ? <AppNueva r={r} /> : vista === "leccion" ? <Clase d={d} r={r} /> : <Leccion d={d} r={r} />}
      </main>
      <Fichas simbolos={SIMBOLOS} />
    </div>
  );
}
