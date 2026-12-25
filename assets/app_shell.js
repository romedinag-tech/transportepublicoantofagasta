/* Shell ÚNICO y city-agnóstico del tablero de transporte público — navegación por comuna (territorio) y
   línea (operador). Todo lo propio de la ciudad entra por window.CITY (config.js) y por data/. */
const IC={
  bus:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 10h12"/><circle cx="9" cy="20" r="1"/><circle cx="15" cy="20" r="1"/><path d="M6 17v4M18 17v4"/></svg>',
  zap:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
  stop:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>',
  park:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>',
  pause:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
  sleep:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  freq:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
  home:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  map:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
  ruler:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0z"/><path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2"/></svg>',
  cycle:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>',
  chart:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  timer:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="8"/><path d="M12 6v4l2 2"/><path d="M10 2h4"/></svg>',
  trend:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  sat:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5"/><path d="M6 8a3 3 0 0 1 3-3c1 0 1.5.5 2 1l1 2a3 3 0 0 0 3 2h2"/></svg>',
  warn:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  nseUp:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  nseMd:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/></svg>',
  nseDn:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>',
};
const NF = new Intl.NumberFormat("es-CL");
const fmt = n => NF.format(Math.round(n||0));
const fmt1 = n => NF.format(Math.round((n||0)*10)/10);
const HORAS = [...Array(24).keys()].map(h=>String(h).padStart(2,"0")+"h");
const $ = id => document.getElementById(id);
// ── CONFIG DE CIUDAD (window.CITY, inyectada por config.js) — el shell es idéntico entre ciudades ──
const CITY = (typeof window!=="undefined" && window.CITY) || {};
CITY.lat0=CITY.lat0??-33.45; CITY.lon0=CITY.lon0??-70.66; CITY.nombre=CITY.nombre||"la ciudad";
CITY.comunas=CITY.comunas||[]; CITY.comunasGeojson=CITY.comunasGeojson||"comunas.geojson";
CITY.live=!!CITY.live; CITY.liveBase=CITY.liveBase||""; CITY.voz=CITY.voz||{ejeSing:"eje",ejePlur:"ejes",EjePlur:"Ejes"};
const _cap=t=>t?t.charAt(0).toUpperCase()+t.slice(1):t;
const _liveUrl=n=> (CITY.live&&CITY.liveBase?CITY.liveBase:"data/")+n;
const J = n => fetch(`data/${n}?v=259`).then(r=>{if(!r.ok)throw 0;return r.json();});
// reloj en vivo (fecha + hora Chile) en el header — útil para las capturas
function tickReloj(){
  const el = document.getElementById("hdr-reloj-txt"); if(!el) return;
  const now = new Date();
  let f = new Intl.DateTimeFormat("es-CL", {timeZone:"America/Santiago", weekday:"long", day:"numeric", month:"long"}).format(now).replace(",", "");
  f = f.charAt(0).toUpperCase() + f.slice(1);
  const h = new Intl.DateTimeFormat("es-CL", {timeZone:"America/Santiago", hour:"2-digit", minute:"2-digit", hour12:false}).format(now);
  el.textContent = `${f} · ${h}`;
}
try{ tickReloj(); setInterval(tickReloj, 30000); }catch(e){}
const BUILD = "2026-07-06 02:30";

let TREN=null;   // tren.json: estaciones y oferta publicada por EFE (Biotren / Merval), 2-oct-2026
let T, GEOM, GEO, CUMP, PAR={}, CSEM={lineas:{}}, LIVE=null, COB=null, EQ={lineas:{}}, GRID=null, OP={lineas:{}}, EMPL={}, CLIN={}, CONGRED=null, RFREQ=null, SGSTATS=null, TERMCONF=null, AYERFREQ=null;
let DIA=null, BASE30=null;   // vivo (dia.json) y baseline histórico 30min — recuadros del inicio
let BVAR=null;               // baseline por VARIANTE (baseline_var.json) — Bloque 3 comparación por recorrido
let RANK=null;               // ranking_lineas.json: exc100 (excesos/100km) + gini (trabajo en equipo) por línea
let eqChart, nseChart, rankChart, cmpChart, empresasChart, heatChart, recChart, evolChart;
let EMPR=[], MESH=[], DOWH=[], DET2=[], TERM={terminales:[]}, DEST={destinos:[]}, REC={top:[],lentos:[],reg:[],corr:[]}, EVOL={meses:[],comunas:{}};
let VFREQ=null, VTREND=null, curVar=null, lastFitScope=null, TLIN={}, PESP={stops:[]};
let VCICLO=null, vcChart=null, vcPer="agregado", vcSm=7;
let DETP=null, CLINE={lineas:[]}, BUNCH=null, BUNCHA=null, CICLO=null;
let _nseTerciles=null;
let state = {comuna:"TODAS", linea:"TODAS", csDia:"L", csVar:"freq", mapMode:(CITY.live?"live":"conges"), vista:"normal", periodo:"agg", purpose:"all", coverSub:"est", sentido:"amb", detTipo:"cong", congSub:"prom", freqDia:"L", rankCat:"prud", cmpA:null, cmpB:null, modo:"operacion", infraSub:"realidad", infraDia:"L", infraSel:null, perfilSent:null};
let INFRAE=null, imap=null, infraChart=null, infraLayers=[], FLUJOEJES=null;   // observatorio de infraestructura
let infraVelChart=null, infraExcChart=null, infraPerfilChart=null, VELEJE=null;   // velocidad física + excesos + perfil territorial por eje (v_1km)
let EJEDIAG=null, ejeDiagLayers=[];   // diagnóstico: bloques (eslabones) que alimentan cada eje
/* lee un token CSS del tema activo (definido temprano para que la paleta de abajo lo use) */
const cssv = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const ITIPO={"Corredor":cssv("--infra-corredor"),"Pista Solo Bus":cssv("--infra-pistabus"),"Vía Exclusiva":cssv("--infra-exclusiva"),"Mixto":cssv("--infra-mixto"),"—":cssv("--infra-none")};
const IEFECT=cssv("--infra-efectivo");   // capa "ejes efectivos" (corredores reales dibujados a mano) — color propio
const SHOW_EFECTIVOS=false;   // Carrera/PAC ya están en el plan → la capa efectivos quedó redundante; se oculta (reversible)
let csChart, freqChart, linFreqChart, lineFreqHistChart, rankProgChart, lmap, baseLayers, routeLayer, comunaLayer, stopLayer, liveLayer, liveCanvas, coverLayer, coverCanvas, speedLegend, coverLegend;
const LIVE_URL = _liveUrl("live.json");
// Modos del mapa gateados por lo que la ciudad TIENE datos: 'live'/'exc' solo con feed; trans/salud/edu/nse
// requieren EOD + catastro SII (CITY.rich, hoy solo GCCP). Así una ciudad estática no muestra modos vacíos.
// Los modos temáticos se gateaban EN BLOQUE por `CITY.rich`, así que una ciudad no-rich perdía
// los 4 aunque tuviera el dato. Medido: Antofagasta, Temuco y Punta Arenas tienen `nse` en el
// 100% de sus manzanas (3.260/3.260, 3.878/3.878, 1.865/1.865) y aun así el modo NSE estaba
// oculto; `salud` y `edu`, en cambio, vienen NULOS en las tres (falta materializar los
// establecimientos). Un flag único no puede decidir por cuatro capas distintas.
// Ahora cada modo se gatea POR SU PROPIO DATO, medido sobre las manzanas ya cargadas.
// `trans` también, desde 2026-09-17: estaba amarrado a `CITY.rich` porque el transbordo dependía de
// la demanda EOD, pero hoy `kpi_censo_od_laboral.py` + `kpi_censo_acceso_laboral.py` derivan el
// campo `lab` de cada manzana desde la OD laboral del Censo 2024, que existe para cualquier ciudad
// de Chile. Medido: 3.260/3.260 manzanas en Antofagasta, 3.878/3.878 en Temuco y 1.865/1.865 en
// Punta Arenas ya traen `lab`, y el modo seguía oculto por el flag.
function cobTiene(campo){
  try{
    const fs = (COB && (COB.features || COB)) || [];
    for(const f of fs){ const p = f.properties || f; if(p && p[campo] != null) return true; }
  }catch(e){}
  return false;
}
function cobDiscrimina(get, minDistintos){
  /* Un modo temático no se habilita porque el campo EXISTA, sino porque el dato DISCRIMINE.
     Medido: en una ciudad de UNA comuna el transbordo laboral se degenera — Antofagasta toma 2
     valores (0 y 94,6) con `tr`=0 en el 100% de las manzanas, y Punta Arenas igual, porque la
     única distinción posible es "hay o no una línea que sirva la comuna": la misma información
     que la cobertura estática. El mapa saldría casi uniforme y se leería como un análisis de
     transbordo que no existe. Temuco sí discrimina (dir 0..92, tr 0..7,2 en 3.269 manzanas). */
  try{
    const fs = (COB && (COB.features || COB)) || [];
    const vis = new Set();
    for(const f of fs){
      const v = get(f.properties || f);
      if(v != null) vis.add(Math.round(v*10));
      if(vis.size >= (minDistintos||4)) return true;
    }
  }catch(e){}
  return false;
}
/* 2026-12-24: el apelotonamiento POR TRAMO de una línea (bunching_arco.json) guardaba sólo la primera pasada de cada bus en el
   día y daba intervalos 2 a 4 veces mayores en la punta tarde. La capa queda oculta en la vista de línea hasta publicar el
   recálculo (Rodrigo). La vista de ciudad usa otro dato (red_freq) y no cambia. El dato recalculado (kpi_linea.py) trae
   `meta.metodo`: con él la capa vuelve sola; con el antiguo, sigue oculta. */
const _bunchOculto = () => state.linea!=="TODAS" && !(BUNCHA && BUNCHA.meta && BUNCHA.meta.metodo && BUNCHA.lineas[state.linea]);
function mapModes(){
  return [
    ...(CITY.live ? [["live","En vivo"]] : []),
    ["conges","Congestión"], ["cover","Cobertura"], ["wait","Espera"], ...(_bunchOculto() ? [] : [["bunch","Bunching"]]),
    ["det","Detenciones"], ["terms","Terminales"],
    ...(CITY.live ? [["exc","Excesos vel."]] : []),        // capa viva: se alimenta de live.json
    ...(cobDiscrimina(p => p.lab && p.lab.dir, 4) ? [["trans","Transbordo"]] : []),
    ...(cobTiene("salud") ? [["salud","Salud"]] : []),
    ...(cobTiene("edu")   ? [["edu","Educación"]] : []),
    ...(cobTiene("nse")   ? [["nse","NSE"]] : []),
  ];
}
const PEAK_H = [7,8,9,17,18,19];
const PERIODOS = [["agg","Agregado"],["am","Punta AM"],["md","Mediodía"],["pm","Punta PM"],["off","Fuera punta"],["noche","Noche"]];
const PERIODO_H = {agg:[6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22], am:[7,8,9], md:[12,13,14], pm:[17,18,19], off:[10,11,15,16,20,21,22], noche:[21,22,23]};
const periodoLbl = p => (PERIODOS.find(x=>x[0]===p)||["","Agregado"])[1];
const SENTIDOS = [["amb","Ambos"],["0","Ida"],["1","Regreso"]];
const DET_TIPOS = [["cong","Congestión"],["par","Paraderos"]];
const CONG_SUBS = [["prom","Promedio"],["crit","Día crítico"],["estab","Estabilidad"]];
const nseColors = {0:cssv("--nse-bajo"), 1:cssv("--nse-medio"), 2:cssv("--nse-alto")};
const nseLabel = n => n===0?"NSE bajo":n===1?"NSE medio":n===2?"NSE alto":"sin dato NSE";

const CS_DIAS = [["L","Laboral"],["S","Sábado"],["D","Domingo"]];
const CS_VARS = [
  {k:"freq", lbl:"Frecuencia", suf:"%", ref:[80,100], pct:true, desc:"expediciones/día observadas ÷ programadas (GTFS)"},
  {k:"cob",  lbl:"Cobertura horaria", suf:"%", ref:[80,100], pct:true, desc:"horas con servicio ÷ horas de operación programadas"},
  {k:"reg",  lbl:"Regularidad", suf:"", ref:[], pct:false, desc:"consistencia de los intervalos (headways) observados, índice 0–100"},
  {k:"flota",lbl:"Flota operativa", suf:" buses", ref:[], pct:false, desc:"buses operativos por día (nivel observado)"},
];

/* velocidad -> color rojo→amarillo→verde (8..28 km/h) */
function speedColor(v){
  if(v==null) return cssv("--infra-none");
  const t = Math.max(0, Math.min(1, (v-8)/20));   // 8 km/h rojo, 28 verde
  const hue = t*120;                               // 0=rojo 60=amarillo 120=verde
  return `hsl(${hue},72%,50%)`;
}

/* tema (claro/oscuro): TH() para que los charts ECharts sigan el tema (cssv se define arriba) */
const TH = () => ({tx:cssv("--tx"), mut:cssv("--muted"), axis:cssv("--ch-axis"), grid:cssv("--ch-grid"), tip:cssv("--ch-tip"), tipB:cssv("--line2"), font:cssv("--font-ui")||"IBM Plex Sans,system-ui,sans-serif"});
// Clave de tema por-RUTA: los sitios de GitHub Pages comparten origen (romedinag-tech.github.io) → una clave
// única "gccp-theme" filtraba el tema de un dashboard (p.ej. la cara PULSO del lab) a los demás (GCCP prod).
// Con la ruta en la clave, cada tablero persiste su tema por separado.
const THEME_KEY = "tp-theme:"+((typeof location!=="undefined" && location.pathname.split('/')[1])||'root');
function applyTheme(t){
  document.documentElement.dataset.theme = t;
  try{ localStorage.setItem(THEME_KEY, t); }catch(e){}
  const btn=$("theme-btn"); if(btn) btn.textContent = (t==="light"||/-light$/.test(t)||t==="gore") ? "☾" : "☀";
}
function toggleTheme(){
  const t=document.documentElement.dataset.theme||"";
  // Cara GORE: alternar claro (gore) ↔ oscuro ámbar (gore-dark) SIN recargar — es el layout ORIGINAL (no
  // cliente → no hay re-layout que reconstruir); render() re-colorea los charts con los tokens nuevos.
  if(/^gore/.test(t)){ applyTheme(t==="gore-dark"?"gore":"gore-dark"); if(typeof render==="function") render(); return; }
  // Cara de cliente: alternar entre la variante oscura y su gemela "-light" RECARGANDO. El re-layout
  // (nav/acordeones/.view-content) y ECharts/Leaflet cachean estado al construirse; un reload reconstruye
  // TODO limpio en el tema nuevo (la head-init honra la variante cliente-* persistida en localStorage).
  if(/^cliente/.test(t)){
    const nx = t.endsWith("-light") ? t.replace(/-light$/,"") : t+"-light";
    try{ localStorage.setItem(THEME_KEY, nx); }catch(e){}
    location.reload(); return;
  }
  applyTheme(t==="light" ? "dark" : "light");
  if(typeof render==="function") render();   // redibuja charts con los colores nuevos
}

const cellOf = () => (T.cells[`${state.comuna}|${state.linea}`] || {kpi:null, horas:[]});

/* ═══ UNIDAD DEL PADRÓN DE LA CAPA DE MANZANAS: `hog` con fallback a `n` ═══════════════════════════
   Dos generadores distintos alimentan cobertura.json y NO escriben el mismo campo:
     · cobertura RICA (censo + catastro SII; hoy solo GCCP) → `hog` = HOGARES por manzana.
     · cobertura PORTABLE (kpi_cobertura_censo.py, ciudades sin SII) → `n` = PERSONAS (n_per del Censo);
       `hog` puede venir ausente, o en CERO cuando la fuente no publica n_hog (el script hace
       `int(round(n_hog or 0))`, así que un NULL aguas arriba llega como 0, no como ausente).
   Leer `p.hog` a secas dejaba la ciudad en 0/—/null. Medido en Antofagasta: Σhog = 0 contra
   Σn = 388.478 en 3.260 manzanas (0 manzanas con hog>0); Temuco 3.876/3.878 con hog>0.

   DOS REGLAS que importan:
   1) La decisión es por CAPA, UNA sola vez — no por manzana. Mezclar hogares en unas y personas en
      otras daría un total sin significado. Por eso `hog` se acepta solo si la capa TIENE hogares
      utilizables (algún valor finito > 0); si no, toda la capa se lee por `n`.
   2) El RÓTULO sigue al campo efectivamente usado. Si se están contando personas, no se dice
      "hogares": no existe conversión población→hogares y no se inventa ninguna.
   `cobertura_din_lineas.json` (DINL) se deriva de esta MISMA capa con el mismo campo — verificado
   midiendo: DINL.lineas["102"].hog = 168.579 = Σn exacta de las manzanas de la 102 en Antofagasta, y
   DINL.lineas["1"].hog = 45.301 = Σhog exacta en Temuco. Por eso su rótulo usa este mismo flag. */
let _COB_UNIT = null;
const _COB_UNIT_HOG = {campo:"hog", esHog:true,  plural:"hogares",    Cap:"Hogares",    corto:"hog"};
const _COB_UNIT_POB = {campo:"n",   esHog:false, plural:"habitantes", Cap:"Habitantes", corto:"hab"};
function cobUnit(){
  if(_COB_UNIT) return _COB_UNIT;
  const fs = (COB && COB.features) || null;
  if(!fs || !fs.length) return _COB_UNIT_HOG;            // aún sin cargar: no se cachea (se re-evalúa)
  const hayHog = fs.some(f => { const v = f.properties && f.properties.hog;
                                return typeof v === "number" && isFinite(v) && v > 0; });
  return (_COB_UNIT = hayHog ? _COB_UNIT_HOG : _COB_UNIT_POB);
}
/* valor del padrón de UNA manzana, ya resuelto al campo de la capa (con `n` como último recurso) */
function mzHog(p){
  if(!p) return 0;
  const v = p[cobUnit().campo];
  if(typeof v === "number" && isFinite(v)) return v;
  return (typeof p.n === "number" && isFinite(p.n)) ? p.n : 0;
}
const HOGL = () => cobUnit().plural;   // "hogares" | "habitantes"
const HOGC = () => cobUnit().Cap;      // "Hogares" | "Habitantes"
const HOGS = () => cobUnit().corto;    // "hog"     | "hab"
/* ¿la capa trae avalúo (NSE) en alguna manzana? Sin SII viene null en TODAS (Antofagasta: 3.260/3.260),
   y entonces los desgloses por tercil deben decir "sin dato", no afirmar un 0 medido. */
let _COB_HAS_NSE = null;
function cobHasNSE(){
  if(_COB_HAS_NSE !== null) return _COB_HAS_NSE;
  const fs = (COB && COB.features) || null;
  if(!fs || !fs.length) return false;                    // sin cargar: no se cachea
  return (_COB_HAS_NSE = fs.some(f => { const v = f.properties && f.properties.nse;
                                        return typeof v === "number" && isFinite(v) && v > 0; }));
}
/* % del padrón a ≤300 m de la red. Lo normal es leerlo de `resumen.cob_est.pct_hogares_cubiertos`, pero
   la cobertura portable lo deja en null (Antofagasta) y el resumen quedaba en "—".
   Se reconstruye ponderando el `cob_est` de cada manzana (% de la manzana a ≤300 m) por su padrón:
        pct = Σ(padrón_i × cob_est_i/100) / Σ padrón_i
   VALIDADO contra la cifra oficial de las dos ciudades que sí la publican, antes de usarlo:
     Temuco       94,6 % reconstruido vs 94,6 % publicado   (y 91,4 % vs 91,4 % en el corte ≥80 %)
     Punta Arenas 92,7 % reconstruido vs 92,7 % publicado   (y 89,7 % vs 89,7 %)
   4 de 4 exactos ⇒ es la MISMA definición del generador, no una variante. `derivado` queda en true para
   poder decirlo en pantalla. */
function cobEstPct(){
  const pub = COB && COB.resumen && COB.resumen.cob_est && COB.resumen.cob_est.pct_hogares_cubiertos;
  if(typeof pub === "number" && isFinite(pub)) return {pct:pub, derivado:false};
  const fs = (COB && COB.features) || null;
  if(!fs || !fs.length) return {pct:null, derivado:false};
  let num = 0, den = 0;
  for(const f of fs){
    const p = f.properties, ce = p && p.cob_est;
    if(typeof ce !== "number" || !isFinite(ce)) continue;
    const v = mzHog(p); den += v; num += v * ce / 100;
  }
  return den > 0 ? {pct: Math.round(1000*num/den)/10, derivado:true} : {pct:null, derivado:false};
}
const empresaDe = ln => { const x=(T.lineas||[]).find(l=>l.linea===ln); return (x&&x.empresa)?x.empresa:(x&&x.nombre)?x.nombre:""; };

/* ---------- menús ---------- */
const COVER_SUBS = [["est","Estática"],["din","Dinámica"],["od","Oferta/demanda"]];
// Cobertura con TREN (Rodrigo, 2-oct-2026): manzana a ≤300 m de un recorrido de bus o ≤800 m de una estación.
// Sólo aparece si cobertura.json trae resumen.cob_tp (kpi_cobertura_tren.py); «Estática» queda como bus solo.
const _hayTren = () => !!(COB && COB.resumen && COB.resumen.cob_tp);
const coverSubs = () => _hayTren() ? [["tp","Bus + tren"],["est","Estática (bus)"],["din","Dinámica"],["od","Oferta/demanda"]] : COVER_SUBS;   // 'din' reemplaza 'of' (2026-06-28): modelo cápsula 2 min + 300 m, frac=min(1,f/30)
const _dinFoto = () => !!(COB && COB.resumen && COB.resumen.cob_din && COB.resumen.cob_din.params && COB.resumen.cob_din.params.metodo==="foto_gps");   // medida con la posición de los buses (kpi_cobertura_foto.py)
let DINL = null;   // cobertura_din_lineas.json — KPIs por línea (cargado en init)
// _dinValueFor: en vista SISTEMA devuelve P_total de la manzana; en vista LÍNEA el frac_línea uniforme (color uniforme dentro de las manzanas cubiertas)
function _dinValueFor(p){
  const per = state.periodo;
  if(state.linea!=="TODAS"){
    return (DINL?.lineas?.[state.linea]?.frac?.[per]) ?? null;
  }
  return (p.cob_din && p.cob_din[per]!=null) ? p.cob_din[per] : null;
}
let ODMAX = null;   // máximo cociente oferta/demanda (referencia 100% para la escala relativa)
function odMax(){
  if(ODMAX!=null) return ODMAX;
  if(!COB) return 1;
  // referencia = mejor zona RESIDENCIAL (San Pedro/Chiguayante/Talcahuano), no el centro atractor
  const ref = COB.resumen && COB.resumen.cob_od && COB.resumen.cob_od.ref_residencial;
  ODMAX = ref || 1; return ODMAX;
}
const CAP_SEAT = 27;   // capacidad sentada del bus en Concepción (para personas/hora)
const PURPOSES = [["all","Todos"],["trab","Trabajo"],["est","Estudio"],["sal","Salud"],["otr","Otros"]];
const PURP_FIELD = {all:"viajes",trab:"trabajo",est:"estudio",sal:"salud",otr:"otros"};
const purposeLbl = p => (PURPOSES.find(x=>x[0]===p)||["","Todos"])[1];

// Rellena el "chrome" estático del tablero (portada, logo, header, encabezados de infra) desde CITY,
// para que index.html/assets sean idénticos entre ciudades. Se llama una vez al arrancar.
function initCityChrome(){
  const nom=CITY.nombre||"la ciudad", V=CITY.voz||{ejeSing:"eje",ejePlur:"ejes",EjePlur:"Ejes"};
  if(CITY.demanda||CITY.demandaStgo){ const _db=document.getElementById("modo-demanda-btn"); if(_db) _db.style.display=""; }   // 3er modo solo si hay medio de pago
  const set=(sel,html,attr)=>{ const el=typeof sel==="string"?document.querySelector(sel):sel; if(el){ if(attr) el.setAttribute(attr,html); else el.innerHTML=html; } };
  set(".hero-logo", CITY.sigla||nom.slice(0,2).toUpperCase());
  if(CITY.eyebrow) set(".eyebrow", CITY.eyebrow);
  set(".hero-content h1", CITY.heroTitle || ("TRANSPORTE PÚBLICO<br>"+nom.toUpperCase()));
  if(CITY.heroSub) set(".hero-content p", CITY.heroSub);
  set("#tb-title", CITY.tbTitle || ("Transporte · "+nom));
  if(CITY.tbSub) set(".tb-sub", CITY.tbSub);   // subtítulo del header (marca white-label)
  // indicador de estado: feed en vivo (dot + edad) para ciudades LIVE; análisis histórico para estáticas
  set("#hdr-status", CITY.live
      ? `<span class="dot-live"></span><span>actualizado hace <span id="live-age" class="font-mono text-[var(--tx)]">—</span></span>`
      : `<span>GPS · <span id="hdr-ventana">—</span></span>`);
  set("#hdr-status", CITY.live ? "Última actualización del feed GTFS-RT" : "Análisis sobre registros GPS históricos (sin feed en vivo)", "title");
  // encabezados del lente de infraestructura (voz: ejes / corredores)
  set("#infra-map-title", `Principales ${V.ejePlur} con transporte público`);
  set("#infra-detail-title", `Detalle del ${V.ejeSing}`);
  const isc=$("infra-search"); if(isc) isc.setAttribute("placeholder", `Buscar ${V.ejeSing}…`);
  const ilt=$("infra-list-title"); if(ilt) ilt.textContent = `${V.EjePlur} con transporte público`;
  // link de GitHub del header → repo de la ciudad
  if(CITY.repo){ const gh=$("hdr-github"); if(gh) gh.setAttribute("href", `https://github.com/romedinag-tech/${CITY.repo}`); }
  // metadatos de la página (título, descripción, canonical/OG) desde CITY
  const tituloPag = CITY.marca ? `${CITY.marca} · ${nom}` : `Centro de Mando · Transporte ${nom}`;
  const desc = `Analítica del transporte público de ${nom}: flota, velocidad, cobertura y cumplimiento sobre registros GPS.`;
  set('meta[name="description"]', desc, "content");
  document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]').forEach(m=>m.setAttribute("content",tituloPag));
  document.querySelectorAll('meta[property="og:description"],meta[name="twitter:description"]').forEach(m=>m.setAttribute("content",desc));
  set('meta[property="og:site_name"]', `Transporte · ${nom}`, "content");
  if(CITY.repo){ const u=`https://romedinag-tech.github.io/${CITY.repo}/`;
    set('link[rel="canonical"]', u, "href");
    document.querySelectorAll('meta[property="og:url"]').forEach(m=>m.setAttribute("content",u));
    document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]').forEach(m=>m.setAttribute("content",u+"assets/og.png"));
  }
  try{ document.title = CITY.marca ? `${nom} · ${CITY.marca}` : `${nom} · Centro de Mando`; }catch(e){}
  // Cara de cliente: renombrar los modos (config) y llevar el selector a un riel vertical a la izquierda (tema).
  if(CITY.modoLabels){ document.querySelectorAll('#modo-switch button[data-modo]').forEach(b=>{
    const t=CITY.modoLabels[b.dataset.modo], sp=b.querySelector('span'); if(t&&sp) sp.textContent=t; }); }
  if(/^cliente/.test(document.documentElement.dataset.theme||"")){
    const fr=document.querySelector('.flex.flex-1.overflow-hidden'), mb=document.querySelector('.modo-bar');
    if(fr&&mb&&mb.parentElement!==fr){
      fr.insertBefore(mb, fr.firstChild);   // nav de modos a la izquierda
      // Consolidar la navegación: Ciudad (comunas) y Línea (bus) como secciones colapsables del nav.
      if(!mb.querySelector('.nav-accordions')){
        const acc=document.createElement('div'); acc.className='nav-accordions';
        acc.innerHTML=
          '<div class="nav-sec open" data-sec="ciudad"><button class="nav-sec-h" type="button">Ciudad<span class="chev">▾</span></button><div class="nav-sec-b" id="nav-ciudad"></div></div>'+
          '<div class="nav-sec" data-sec="linea"><button class="nav-sec-h" type="button">Línea<span class="chev">▸</span></button><div class="nav-sec-b" id="nav-linea"></div></div>';
        mb.appendChild(acc);
        const ct=document.getElementById('comuna-tabs'); if(ct) acc.querySelector('#nav-ciudad').appendChild(ct);
        const os=document.getElementById('oper-sidebar'); if(os) acc.querySelector('#nav-linea').appendChild(os);  // bloque buscar+lista de líneas
        acc.querySelectorAll('.nav-sec-h').forEach(h=>h.addEventListener('click',()=>{
          const s=h.parentElement; s.classList.toggle('open');
          const c=h.querySelector('.chev'); if(c) c.textContent=s.classList.contains('open')?'▾':'▸';
        }));
      }
    }
    const _exc=document.getElementById('excesos-card'), _nv=document.getElementById('normal-view');
    if(_exc&&_nv&&_exc.parentElement!==_nv) _nv.appendChild(_exc);   // Excesos de velocidad al fondo de operación
    // Envolver el contenido NO-KPI de cada vista en .view-content → layout flex [riel | contenido].
    // Evita el gotcha de grid-row:1/-1 (grilla implícita) que inflaba la fila 1 y rompía el infra-view.
    ['normal-view','infra-view','demanda-view'].forEach(vid=>{
      const v=document.getElementById(vid); if(!v || v.querySelector(':scope > .view-content')) return;
      const kpi=v.querySelector('#kpis2,#infra-kpis,#dem-kpis'); if(!kpi) return;
      const wrap=document.createElement('div'); wrap.className='view-content';
      [...v.children].forEach(ch=>{ if(ch!==kpi) wrap.appendChild(ch); });
      v.appendChild(wrap);
    });
    // Reemplazar los 3 LEDs de "telemetría" por DOS ondas de pulsos animadas (datos en vivo, ritmos/colores distintos).
    const _rt=document.querySelector('.tb-router');
    if(_rt) _rt.innerHTML='<svg viewBox="0 0 40 20" preserveAspectRatio="none" aria-hidden="true">'+
      '<path class="wv wv1" fill="none" d="M0 14 H16 L19 4 L22 14 H40 M40 14 H56 L59 4 L62 14 H80"><animateTransform attributeName="transform" type="translate" from="0 0" to="-40 0" dur="1.4s" repeatCount="indefinite"/></path>'+
      '<path class="wv wv2" fill="none" d="M0 10 H7 L9 17 L11 10 H40 M40 10 H47 L49 17 L51 10 H80"><animateTransform attributeName="transform" type="translate" from="0 0" to="-40 0" dur="2.1s" repeatCount="indefinite"/></path>'+
      '</svg>';
  }
  // Cara GORE Biobío (data-theme="gore"): SOLO re-color claro + logo, sobre el layout ORIGINAL (no cliente-*).
  // Emblema oficial del Gobierno Regional en el header + co-marca institucional en el subtítulo.
  if(/^gore/.test(document.documentElement.dataset.theme||"")){
    const hc=document.querySelector(".hdr-center");
    if(hc && !hc.querySelector(".gore-emblem")){
      const img=document.createElement("img");
      img.className="gore-emblem"; img.src="assets/gore_emblema.png"; img.alt="Gobierno Regional del Biobío";
      hc.insertBefore(img, hc.firstChild);
    }
    const sub=document.querySelector(".tb-sub"); if(sub) sub.textContent="Gobierno Regional del Biobío · Región del Biobío";
  }
}
function buildComunaTabs(){
  const order = (GEO.features||[]).map(f=>f.properties.name);
  const multi = order.length > 1;   // multicomuna (GCCP): tabs por comuna + ranking/comparador. Una sola comuna (Antofagasta): solo el sistema.
  const cityName = order.length===1 ? order[0] : CITY.nombre;
  let html = `<span class="ctab" data-c="TODAS" data-v="normal">${cityName}</span>`;
  if(multi){
    order.forEach(c=> html += `<span class="ctab" data-c="${c}" data-v="normal">${c}</span>`);
    html += `<span class="vsep"></span><span class="ctab special" data-v="ranking">▦ Ranking</span><span class="ctab special" data-v="comparador">⇄ Comparador</span>`;
  }
  $("comuna-tabs").innerHTML = html;
  $("comuna-tabs").querySelectorAll(".ctab").forEach(el=>{
    el.onclick = ()=>{ const v=el.dataset.v;
      if(v==="normal"){ state.vista="normal"; state.comuna=el.dataset.c; state.linea="TODAS"; }
      else { state.vista=v; state.comuna="TODAS"; state.linea="TODAS"; }
      buildLineaList($("linea-search")?$("linea-search").value:""); render(); };
  });
}
function buildPeriodo(){
  const box=$("periodo-sel"); if(!box) return;
  box.innerHTML = `<span class="lbl">Período</span><div class="seg">`+
    PERIODOS.map(([k,l])=>`<b data-p="${k}" class="${state.periodo===k?"on":""}">${l}</b>`).join("")+`</div>`;
  box.querySelectorAll("b").forEach(el=>el.onclick=()=>{ state.periodo=el.dataset.p;
    box.querySelectorAll("b").forEach(b=>b.classList.toggle("on",b.dataset.p===state.periodo));
    if(state.mapMode==="conges" || state.mapMode==="wait" || state.mapMode==="bunch" || state.mapMode==="det" || state.mapMode==="cover" || state.vista==="ranking") render(); });
}
function buildCoverSub(){
  const box=$("cover-sub"); if(!box) return;
  box.innerHTML = `<span class="lbl">Cobertura</span><div class="seg">`+
    coverSubs().map(([k,l])=>`<b data-s="${k}" class="${state.coverSub===k?"on":""}">${l}</b>`).join("")+`</div>`;
  box.querySelectorAll("b").forEach(el=>el.onclick=()=>{ state.coverSub=el.dataset.s;
    box.querySelectorAll("b").forEach(b=>b.classList.toggle("on",b.dataset.s===state.coverSub));
    if(state.mapMode==="cover") render(); });
}
function buildPurpose(){
  const box=$("purpose-sel"); if(!box) return;
  box.innerHTML = `<span class="lbl">Propósito</span><div class="seg">`+
    PURPOSES.map(([k,l])=>`<b data-p="${k}" class="${state.purpose===k?"on":""}">${l}</b>`).join("")+`</div>`;
  box.querySelectorAll("b").forEach(el=>el.onclick=()=>{ state.purpose=el.dataset.p;
    box.querySelectorAll("b").forEach(b=>b.classList.toggle("on",b.dataset.p===state.purpose));
    if(["cover","trans","wait"].includes(state.mapMode)) render(); });
}
function buildSentido(){
  const box=$("sentido-sel"); if(!box) return;
  box.innerHTML = `<span class="lbl">Sentido</span><div class="seg">`+
    SENTIDOS.map(([k,l])=>`<b data-p="${k}" class="${state.sentido===k?"on":""}">${l}</b>`).join("")+`</div>`;
  box.querySelectorAll("b").forEach(el=>el.onclick=()=>{ state.sentido=el.dataset.p;
    box.querySelectorAll("b").forEach(b=>b.classList.toggle("on",b.dataset.p===state.sentido));
    if(["conges","bunch","cover","det"].includes(state.mapMode)) render(); });
}
function buildDettipo(){
  const box=$("dettipo-sel"); if(!box) return;
  box.innerHTML = `<span class="lbl">Detención</span><div class="seg">`+
    DET_TIPOS.map(([k,l])=>`<b data-p="${k}" class="${state.detTipo===k?"on":""}">${l}</b>`).join("")+`</div>`;
  box.querySelectorAll("b").forEach(el=>el.onclick=()=>{ state.detTipo=el.dataset.p;
    box.querySelectorAll("b").forEach(b=>b.classList.toggle("on",b.dataset.p===state.detTipo));
    if(state.mapMode==="det") render(); });
}
function buildCongsub(){
  const box=$("congsub-sel"); if(!box) return;
  box.innerHTML = `<span class="lbl">Medida</span><div class="seg">`+
    CONG_SUBS.map(([k,l])=>`<b data-p="${k}" class="${state.congSub===k?"on":""}">${l}</b>`).join("")+`</div>`;
  box.querySelectorAll("b").forEach(el=>el.onclick=()=>{ state.congSub=el.dataset.p;
    box.querySelectorAll("b").forEach(b=>b.classList.toggle("on",b.dataset.p===state.congSub));
    if(state.mapMode==="conges") render(); });
}
function buildLineaList(filter=""){
  const f = filter.trim().toLowerCase();
  const setC = (state.comuna!=="TODAS" && CLIN[state.comuna]) ? new Set(CLIN[state.comuna]) : null;
  const items = (T.lineas||[])
    .filter(l => !setC || setC.has(l.linea))
    .filter(l => !f || l.linea.includes(f) || (l.empresa||"").toLowerCase().includes(f));
  const hint = $("linea-hint");
  if(hint) hint.textContent = setC ? `${items.length} líneas operan en ${state.comuna}` : `${items.length} líneas · sistema`;
  $("linea-list").innerHTML = items.map(l =>
    `<div class="litem" data-l="${l.linea}"><span class="ln">${l.linea}</span><span class="nm">${l.empresa||l.nombre||""}</span></div>`).join("");
  $("linea-list").querySelectorAll(".litem").forEach(el=>{
    el.onclick = ()=>{ state.linea = state.linea===el.dataset.l ? "TODAS" : el.dataset.l;
      state.vista = "normal";
      if(state.linea!=="TODAS") state.comuna = "TODAS";   // elegir línea limpia la comuna
      buildLineaList($("linea-search")?$("linea-search").value:""); render(); };
  });
}

/* ---------- render ---------- */
function render(){
  if(state.mapMode==="bunch" && _bunchOculto()) state.mapMode="conges"; buildMapModes();   // la barra depende de si hay línea elegida
  try{ setHdrVentana(); }catch(e){}   // el período del dato en el encabezado (ciudad estática)
  // ETAPA 2: por defecto NO estamos en la vista de línea compuesta (oferta+demanda apiladas); el hook al
  // final del bloque de operación la reactiva si corresponde. Esto limpia el estado al cambiar de modo/vista
  // (p.ej. al entrar al modo demanda independiente, donde el ranking de líneas SÍ debe verse).
  document.body.classList.remove("linea-page"); lineaSectionHeaders(false);
  // resaltar menús: comuna-bar (territorio + vistas especiales) y líneas (sidebar)
  document.querySelectorAll("#comuna-tabs .ctab").forEach(e=>{
    const on = state.vista==="normal" ? (e.dataset.v==="normal" && e.dataset.c===state.comuna) : (e.dataset.v===state.vista);
    e.classList.toggle("active", on);
  });
  document.querySelectorAll(".litem").forEach(e=>e.classList.toggle("active", e.dataset.l===state.linea && state.vista==="normal"));
  // Cobertura dinámica también depende del período. El sub-selector está disponible en vista
  // SISTEMA (sin línea), pero el modo Cobertura+din también aplica en vista de LÍNEA.
  const coverDyn = state.mapMode==="cover" && (state.coverSub==="din" || state.coverSub==="od");
  const periodoRelevante = state.vista==="ranking" || (state.vista==="normal" && (state.mapMode==="conges"||state.mapMode==="wait"||state.mapMode==="bunch"||state.mapMode==="det"||coverDyn));
  // F1: período visible siempre en home (vista normal). Si no aplica al modo actual,
  // se marca data-inactive=1 (opacity .5) — sigue siendo un control de contexto presente.
  const periodoVisible = state.vista==="normal" || state.vista==="ranking";
  $("periodo-sel").style.display = periodoVisible ? "flex" : "none";
  $("periodo-sel").dataset.inactive = (periodoVisible && !periodoRelevante) ? "1" : "";
  const purposeRel = false;   // Espera ya NO se vincula a destino/propósito (EOD): es la espera al próximo bus por manzana
  if($("purpose-sel")) $("purpose-sel").style.display = "none";
  // Sub-selector de cobertura: visible en vista normal con mapMode=cover (sistema o línea)
  const coverSubRel = state.vista==="normal" && state.mapMode==="cover";
  if($("cover-sub")) $("cover-sub").style.display = coverSubRel ? "flex" : "none";
  const sentidoRel = state.vista==="normal" && (["conges","bunch"].includes(state.mapMode) || (state.linea!=="TODAS" && ["cover","det"].includes(state.mapMode)));
  if($("sentido-sel")) $("sentido-sel").style.display = sentidoRel ? "flex" : "none";
  const dettipoRel = state.vista==="normal" && state.mapMode==="det";
  if($("dettipo-sel")) $("dettipo-sel").style.display = dettipoRel ? "flex" : "none";
  // sub-selector de congestión (promedio/día crítico/estabilidad): solo en vista de RED (sin línea);
  // por línea aún no hay estadística día-a-día por arco (fase posterior).
  const congsubRel = state.vista==="normal" && state.mapMode==="conges";   // ahora también en vista línea (crit/estab por arco)
  if($("congsub-sel")) $("congsub-sel").style.display = congsubRel ? "flex" : "none";

  // MODO DEMANDA (3er lente): validaciones del medio de pago = abordajes
  // Santiago tiene su propia pestaña de demanda (viajes, OD, zonas 777): módulo aparte, cargado a demanda
  const _dsv=$("demanda-stgo-view");
  if(state.modo==="demanda" && CITY.demandaStgo && _dsv){
    document.body.classList.remove("modo-infra"); document.body.classList.add("modo-demanda");
    _dsv.style.display=""; $("demanda-view").style.display="none"; $("infra-view").style.display="none";
    document.body.classList.add("demstgo");   // sin sidebar de líneas ni barra de comunas: la pestaña es metropolitana
    $("scope-title").textContent="Demanda del transporte"; $("scope-sub").textContent=CITY.nombre+" · viajes registrados con tarjeta bip!";
    $("reset-btn").style.display="none";
    if(window.DemStgo) window.DemStgo.render();
    else if(!document.getElementById("demstgo-js")){ const sc=document.createElement("script"); sc.id="demstgo-js";
      const _sv=((document.querySelector('script[src*="app_shell.js"]')||{}).src||"").match(/v=(\d+)/); sc.src="assets/demanda_stgo.js?v="+(_sv?_sv[1]:Date.now()); sc.onload=()=>window.DemStgo&&window.DemStgo.render(); document.head.appendChild(sc); }
    return;
  }
  if(_dsv){ _dsv.style.display="none"; document.body.classList.remove("demstgo"); }
  if(state.modo==="demanda"){
    document.body.classList.remove("modo-infra"); document.body.classList.add("modo-demanda");
    $("demanda-view").style.display=""; $("infra-view").style.display="none";
    $("scope-title").textContent="Demanda del transporte"; $("scope-sub").textContent=CITY.nombre+" · abordajes (validaciones del medio de pago)";
    $("reset-btn").style.display="none";
    buildLineaList($("linea-search")?$("linea-search").value:"");   // sidebar = líneas para elegir y ver su perfil
    renderDemanda();
    return;
  }
  document.body.classList.remove("modo-demanda");
  $("demanda-view").style.display="none";

  // MODO INFRAESTRUCTURA (lente de nivel superior): oculta la vista operacional y muestra el observatorio de red
  if(state.modo==="infra"){
    document.body.classList.add("modo-infra");
    $("infra-view").style.display="";
    $("scope-title").textContent="Infraestructura de transporte"; $("scope-sub").textContent=CITY.nombre+" · red y flujo de buses";
    $("reset-btn").style.display="none";
    renderInfra();
    return;
  }
  document.body.classList.remove("modo-infra");
  $("infra-view").style.display="none";

  // VISTAS ESPECIALES (territorio): ranking / comparador de comunas
  if(state.vista==="ranking" || state.vista==="comparador"){
    $("normal-view").style.display="none"; $("special-view").style.display="";
    $("reset-btn").style.display="";
    $("scope-title").textContent = state.vista==="ranking" ? "Ranking de comunas" : "Comparador de comunas";
    $("scope-sub").textContent = CITY.nombre;
    if(state.vista==="ranking") renderRankingView(); else renderComparador();
    return;
  }
  $("normal-view").style.display=""; $("special-view").style.display="none";

  const hasFilter = state.comuna!=="TODAS" || state.linea!=="TODAS";
  $("reset-btn").style.display = hasFilter ? "" : "none";

  // título de ámbito
  let title, sub;
  const emp = state.linea!=="TODAS" ? empresaDe(state.linea) : "";
  const _nl=(T.lineas||[]).length, _nc=(T.comunas||[]).length;
  const _cityName=_nc===1 ? (T.comunas[0]||CITY.nombre) : CITY.nombre;
  if(state.linea==="TODAS" && state.comuna==="TODAS"){ title=_cityName; sub=`${_nl} líneas · ${_nc} comuna${_nc>1?"s":""}`; }
  else if(state.linea==="TODAS"){ title=state.comuna; sub="todas las líneas que operan aquí"; }
  else if(state.comuna==="TODAS"){ title=`Línea ${state.linea} · ${emp}`; sub=_nc>1?"en todo el sistema":`en ${_cityName}`; }
  else { title=`Línea ${state.linea} · ${emp}`; sub=`en ${state.comuna}`; }
  $("scope-title").textContent = title;
  $("scope-sub").textContent = sub;

  const cell = cellOf();
  renderKPIs(cell);
  renderExcesos();
  renderFreqChart();
  renderLineFreqChart();
  renderLineFreqHist();
  renderVarObserved();
  renderCobDinLinea();
  renderMapa();
  renderLineaKpis();
  renderCoverTable();
  renderBunchTable();
  renderRanking();
  renderCumpSem();
  renderEquidad();
  renderNseGap();
  renderOpNow();
  renderOperacion();
  renderVarFreq();
  renderCalidad();
  renderEmpresas();
  renderHeat();
  renderRecorridos();
  renderEvolucion();
  renderVelCiclo();
  // El alto del mapa se ajusta al de velociclo+equidad (vista línea); se mide tras el resize async de los charts.
  setTimeout(syncMapHeight, 150);
  // ETAPA 2 · VISTA DE LÍNEA compuesta: bajo la oferta operacional, apila el bloque de DEMANDA de la MISMA
  // línea (reusa renderDemanda, ya line-aware). Prod-safe: solo si la ciudad tiene medio de pago (CITY.demanda)
  // y la línea tiene dato → una ciudad/línea sin demanda muestra solo la oferta, como antes.
  const lineaDem = state.linea!=="TODAS" && CITY.demanda && DEM && (DEM.lineas||[]).some(l=>l.linea===state.linea);
  document.body.classList.toggle("linea-page", !!lineaDem);
  lineaSectionHeaders(!!lineaDem);
  if(lineaDem){ $("demanda-view").style.display=""; renderDemanda(); }
}
// ETAPA 2 · encabezados de sección de la vista de línea (① Oferta / ② Demanda). Se insertan como HERMANOS
// SOBRE cada vista (fuera del flex interno de las vistas → no rompen el re-layout de la cara de cliente).
function lineaSectionHeaders(on){
  [["normal-view","Oferta — cómo opera la línea","frecuencia · velocidad · cumplimiento · flota · ruta"],
   ["demanda-view","Demanda — quién y cuánto sube","abordajes (tap-in, sin bajadas) · composición · recaudación · perfil de subidas"]
  ].forEach(([vid,tt,sub],i)=>{
    const v=$(vid); if(!v||!v.parentElement) return;
    let h=document.getElementById("lsh-"+vid);
    if(on){
      if(!h){ h=document.createElement("div"); h.id="lsh-"+vid; h.className="linea-sec-h"; v.parentElement.insertBefore(h,v); }
      h.innerHTML=`<span class="lsh-n">${i+1}</span><span class="lsh-txt"><span class="lsh-t">${tt}</span><span class="lsh-s">${sub}</span></span>`;
      h.style.display="";
    } else if(h){ h.style.display="none"; }
  });
  // Forzar el ORDEN visual: en el DOM demanda-view viene ANTES que normal-view; para la vista de línea
  // (oferta arriba, demanda abajo) reubicamos [h2, demanda-view] justo después de normal-view.
  if(on){
    const nv=$("normal-view"), dv=$("demanda-view"), h1=$("lsh-normal-view"), h2=$("lsh-demanda-view");
    if(nv&&dv&&nv.parentElement){ if(h1) nv.parentElement.insertBefore(h1,nv); nv.after(h2||dv, dv); }
  }
}
// Vista de LÍNEA: iguala el alto del mapa a la suma de las tarjetas de la columna derecha
// (velocidad a lo largo del ciclo + equidad de flota). En otras vistas o en móvil, usa el alto por clase.
function syncMapHeight(){
  const mh=$("map-hero"); if(!mh) return;
  const lineView = state.vista==="normal" && state.linea!=="TODAS";
  if(!lineView || window.innerWidth < 1280){ if(mh.style.height){ mh.style.height=""; if(lmap) setTimeout(()=>lmap.invalidateSize(),0); } return; }
  const vc=$("velciclo-card"), eq=$("eq-flota-card");
  if(!vc||!eq||vc.offsetParent===null||eq.offsetParent===null){ if(mh.style.height){ mh.style.height=""; if(lmap) setTimeout(()=>lmap.invalidateSize(),0); } return; }
  const h = vc.offsetHeight + eq.offsetHeight + 16;   // +16 = gap-4 entre ambas tarjetas
  if(h>360 && String(Math.round(h))+"px" !== mh.style.height){ mh.style.height = Math.round(h) + "px"; if(lmap) setTimeout(()=>lmap.invalidateSize(),0); }
}

// estado semántico: "good"|"warning"|"critical"|"neutral" -> clases de valor y de tarjeta
const SEM_CLS = {good:"is-good", warning:"is-warning", critical:"is-critical", neutral:"is-neutral"};
const SEM_CARD = {good:"k-good", warning:"k-warning", critical:"k-critical", neutral:""};
function kpiCard(l,v,s,icon,stt){   // stt = good|warning|critical|neutral
  const st = stt||"neutral";
  return `<div class="kpi ${SEM_CARD[st]}"><div class="lab">${icon?`<span class="ic">${icon}</span>`:""}${l}</div>`+
    `<div class="val ${SEM_CLS[st]}">${v}</div><div class="sub">${s}</div></div>`;
}
// umbral "más alto es mejor" (velocidad) y "más bajo es mejor" (detenido)
const semHigh = (v,g,w) => v>=g?"good":v>=w?"warning":"critical";
const semLow  = (v,g,w) => v<g?"good":v<w?"warning":"critical";
// ===== MODO DEMANDA: banda de KPIs + curva intradía + ranking + mapa de calor de abordajes =====
let DEM=null, DEMESL=null, DEMESLP=null, DEMEJE=null, DEMPERF=null, demCurva=null, demCurvaTipo=null, demPerfChart=null, demSemana=null, demMes=null, dmap=null, dmapLayer=null, demCanvas=null;
let demPerfSen="I", demPerfDesc="tot", demPerfVar=null;   // perfil de carga: sentido (I/R), descomposición, y variante (shape)
let demPerfPts=null, demCursorMk=null;   // coordenadas del perfil (por km-bin) + marcador-cursor en el mapa
let demPer="tot", demSen="amb", demMet="pat";   // ventana horaria + sentido + método de detección de sentido
// método de sentido: geométrico (bloque más cercano) vs por patente (sentido REAL del bus vía GPS, Nivel 2)
const DEM_MET=[["pat","Por patente"],["geom","Geométrico"]];
// ventanas definidas por el usuario 2026-08-19 (media hora de precisión): pmam 07:00–08:30, fpam 10:00–11:30,
// pmd 12:00–14:00, pt 16:00–19:00.
const DEM_PER=[["tot","Todo el día"],["pmam","Punta mañana"],["fpam","Fuera punta AM"],["pmd","Punta mediodía"],["pt","Punta tarde"]];
// sentido GEOMÉTRICO del bloque (costado de la calle): útil en calzadas separadas, ambiguo en vía compartida.
const DEM_SEN=[["amb","Ambos"],["I","Ida"],["R","Regreso"]];
function demEslVal(b){ return (b&&b[demPer])||0; }   // valor de un bloque (punto) en la ventana activa
function renderDemCtrls(){
  const pp=$("dem-per"); if(pp){ pp.innerHTML=DEM_PER.map(([k,l])=>`<b data-dp="${k}" class="${demPer===k?"on":""}">${l}</b>`).join("");
    pp.querySelectorAll("b").forEach(b=>b.onclick=()=>{ demPer=b.dataset.dp; renderDemCtrls(); renderDemMap(); }); }
  const ps=$("dem-sen"); if(ps){ ps.innerHTML=DEM_SEN.map(([k,l])=>`<b data-ds="${k}" class="${demSen===k?"on":""}">${l}</b>`).join("");
    ps.querySelectorAll("b").forEach(b=>b.onclick=()=>{ demSen=b.dataset.ds; renderDemCtrls(); renderDemMap(); }); }
  const pm=$("dem-met"); if(pm){ const hayP=DEMESLP&&DEMESLP.length;
    pm.innerHTML=DEM_MET.map(([k,l])=>`<b data-dm2="${k}" class="${demMet===k?"on":""}"${(k==="pat"&&!hayP)?" style='opacity:.4'":""}>${l}</b>`).join("");
    pm.querySelectorAll("b").forEach(b=>b.onclick=()=>{ demMet=b.dataset.dm2; renderDemCtrls(); renderDemMap(); }); }
}
function renderDemanda(){
  /* PERÍODO DE LA DEMANDA — y el aviso cuando NO es el mismo que el de la oferta.
     En Antofagasta la demanda es de jul-2026 y el GPS de jun-2025: indicadores como
     "pasajeros por bus" cruzan un numerador de un año con un denominador de otro. La cifra sirve
     igual (la flota se mantuvo: 88,3% de las patentes calzan), pero quien la lee tiene que saberlo. */
  try{
    const n = $("dem-note");
    if(n && DEM && DEM.periodo){
      const dd = (DEM.periodo.desde||"").slice(0,7), hh = (DEM.periodo.hasta||"").slice(0,7);
      const per = (dd===hh||!hh) ? dd : `${dd} a ${hh}`;
      const of0 = (typeof T!=="undefined" && T && T.desde) ? T.desde.slice(0,7) : null;
      const of1 = (typeof T!=="undefined" && T && T.hasta) ? T.hasta.slice(0,7) : null;
      const cruza = of0 && (hh < of0 || dd > (of1||of0));   // sin solape entre demanda y oferta
      n.innerHTML = `<span class="dot"></span><span>Validaciones del medio de pago de <b>${per}</b>`
        + (cruza ? ` — la <b>oferta</b> (flota, velocidad, frecuencia) es de <b>${of0===of1?of0:of0+" a "+of1}</b>:
             los indicadores que cruzan ambas, como <b>pasajeros por bus</b>, comparan períodos distintos.` : "")
        + `</span>`;
      n.hidden = false;
    }
  }catch(e){}

  if(!DEM){ $("dem-kpis").innerHTML='<div class="empty">Cargando demanda…</div>'; return; }
  // Banda de 9 KPIs: del SISTEMA, o de la LÍNEA elegida (empresa/recorrido) si hay una seleccionada.
  const lb = (state.linea && state.linea!=="TODAS") ? (DEM.lineas||[]).find(l=>l.linea===state.linea) : null;
  let s;
  if(lb){ const dL=lb.diaria_L||0;
    s={diaL:dL, diaS:lb.diaria_S||0, diaD:lb.diaria_D||0, rfS:dL?lb.diaria_S/dL:null, rfD:dL?lb.diaria_D/dL:null,
       pax_bus:lb.pax_bus_dia, flota:lb.flota, hp:lb.hora_punta||{}, comp:lb.comp_dia||{}, grat:lb.gratuidad,
       rec:lb.recaudacion_L, recBus:lb.recaudacion_bus_dia}; }
  else { const di=DEM.diaria||{}, rf=DEM.ratio_finde||{};
    s={diaL:di.L||0, diaS:di.S||0, diaD:di.D||0, rfS:rf.S, rfD:rf.D, pax_bus:DEM.pax_bus_dia, flota:DEM.flota_sistema,
       hp:DEM.hora_punta||{}, comp:(DEM.comp_dia&&DEM.comp_dia.L)||{}, grat:DEM.gratuidad,
       rec:DEM.recaudacion_L, recBus:DEM.recaudacion_bus_dia}; }
  const pctL=v=>s.diaL?Math.round(100*(v||0)/s.diaL)+"% del día laboral":"";
  const sc = lb ? " · línea "+state.linea : "";
  const $M=n=>{ n=Math.round(n||0); if(Math.abs(n)>=1e6) return "$"+(n/1e6).toLocaleString("es-CL",{minimumFractionDigits:1,maximumFractionDigits:1})+" M"; if(Math.abs(n)>=1e4) return "$"+Math.round(n/1e3)+" mil"; return "$"+fmt(n); };
  $("dem-kpis").innerHTML=[
    kpiCard("Demanda diaria · laboral", fmt(s.diaL), "abordajes/día laboral"+sc, "🧑‍🤝‍🧑","neutral"),
    kpiCard("Diaria · sábado", fmt(s.diaS), (s.rfS!=null?Math.round(s.rfS*100)+"% del laboral":""), "📅","neutral"),
    kpiCard("Diaria · domingo", fmt(s.diaD), (s.rfD!=null?Math.round(s.rfD*100)+"% del laboral":""), "🗓️","neutral"),
    kpiCard("Pasajeros por bus · día", fmt(s.pax_bus||0), (s.flota?"día laboral · flota "+fmt(s.flota)+" buses"+sc:"abordajes/bus·día laboral"), "🚌","neutral"),
    kpiCard("Recaudación · día laboral", $M(s.rec), (s.recBus!=null?$M(s.recBus)+"/bus·día"+sc:"medio de pago"), "💰","neutral"),
    kpiCard("Hora punta", (s.hp.h!=null?s.hp.h+":00":"—"), (s.hp.pct!=null?Math.round(s.hp.pct*100)+"% del día":""), "⏰","neutral"),
    kpiCard("Adultos · día laboral", fmt(s.comp.adulto||0), pctL(s.comp.adulto), "🧑","neutral"),
    kpiCard("Estudiantes · día laboral", fmt(s.comp.estudiante||0), pctL(s.comp.estudiante), "🎓","neutral"),
    kpiCard("Adultos mayores · día laboral", fmt(s.comp.mayor||0), pctL(s.comp.mayor), "🧓","neutral"),
  ].join("");
  renderDemCurva();
  renderDemCurvaTipo();
  renderDemSemana();
  renderDemMes();
  $("dem-ranking").innerHTML=(DEM.lineas||[]).map(l=>`<div class="litem${state.linea===l.linea?" active":""}" data-l="${l.linea}"><span class="ln">${l.linea}</span><span class="nm">${empresaDe(l.linea)||""}</span><span class="mt" style="margin-left:auto;font-variant-numeric:tabular-nums;color:var(--muted)">${fmt(l.diaria_L)}</span></div>`).join("");
  $("dem-ranking").querySelectorAll(".litem").forEach(el=>el.onclick=()=>{ state.linea = state.linea===el.dataset.l?"TODAS":el.dataset.l; render(); });
  renderDemCtrls();
  renderDemMap();
  // modo LÍNEA: perfil de carga de la línea elegida; si no hay línea, la curva del sistema
  const lineMode = state.linea && state.linea!=="TODAS" && DEMPERF && DEMPERF.lineas && DEMPERF.lineas[state.linea];
  const pc=$("dem-perfil-card"), cc=$("dem-curva-card");
  if(pc) pc.style.display = lineMode ? "" : "none";
  if(cc) cc.style.display = lineMode ? "none" : "";
  if(lineMode) renderDemPerfil();
}
// Perfil de carga: abordajes ACUMULADOS a lo largo del recorrido (km) de la línea elegida, por sentido.
// Descomponible en Total / por Tipo (área apilada) / por Período (líneas). Creciente: tap-in no ve bajadas.
const DEM_PDESC=[["tot","Total"],["tipo","Por tipo"],["per","Por período"]];
const DEM_PSEN=[["I","Ida"],["R","Regreso"]];
function cumsum(a){ let s=0; return (a||[]).map(x=>s+=(x||0)); }
function renderDemPerfil(){
  const L=state.linea, root=DEMPERF&&DEMPERF.lineas&&DEMPERF.lineas[L]; if(!root) return;
  // SENTIDO (existe si tiene variantes)
  const ss=$("dem-perfil-sen"); if(ss){ ss.innerHTML=DEM_PSEN.map(([k,l])=>{const hay=root[k]&&root[k].variantes&&Object.keys(root[k].variantes).length; return `<b data-ps2="${k}" class="${demPerfSen===k?"on":""}"${hay?"":" style='opacity:.4'"}>${l}</b>`;}).join("");
    ss.querySelectorAll("b").forEach(b=>b.onclick=()=>{ demPerfSen=b.dataset.ps2; demPerfVar=null; renderDemPerfil(); }); }
  const node=root[demPerfSen]||root.I||root.R; if(!node||!node.variantes){ if(demPerfChart) demPerfChart.clear(); return; }
  // VARIANTE (shape): km inequívoco de una traza concreta; default = principal (★). Selector solo si hay >1.
  const vars=Object.entries(node.variantes).sort((a,b)=>(b[1].tot_abordajes||0)-(a[1].tot_abordajes||0)).map(x=>x[0]);
  if(!demPerfVar||!node.variantes[demPerfVar]) demPerfVar=node.principal||vars[0];
  const vc=$("dem-perfil-var"), vl=$("dem-perfil-var-lbl");
  if(vc){ if(vars.length>1){ if(vl) vl.style.display=""; vc.style.display="";
      vc.innerHTML=vars.map(v=>`<b data-pv="${v}" class="${demPerfVar===v?"on":""}">${v}${v===node.principal?" ★":""}</b>`).join("");
      vc.querySelectorAll("b").forEach(b=>b.onclick=()=>{ demPerfVar=b.dataset.pv; renderDemPerfil(); });
    } else { if(vl) vl.style.display="none"; vc.style.display="none"; } }
  const ds=$("dem-perfil-desc"); if(ds){ ds.innerHTML=DEM_PDESC.map(([k,l])=>`<b data-pd="${k}" class="${demPerfDesc===k?"on":""}">${l}</b>`).join("");
    ds.querySelectorAll("b").forEach(b=>b.onclick=()=>{ demPerfDesc=b.dataset.pd; renderDemPerfil(); }); }
  const D=node.variantes[demPerfVar]; if(!D||!D.km){ if(demPerfChart) demPerfChart.clear(); return; }
  const km=D.km;
  if(!demPerfChart) demPerfChart=echarts.init($("dem-perfil-chart"));
  const TIPO=[["adulto","Adultos",cssv("--c1")],["estudiante","Estudiantes",cssv("--c2")],["mayor","Adultos mayores",cssv("--c3")]];
  const PER=[["pmam","Punta mañana",cssv("--c3")],["fpam","Fuera punta AM",cssv("--nodata")],["pmd","Punta mediodía",cssv("--c1")],["pt","Punta tarde",cssv("--c7")]];
  let series, leg;
  if(demPerfDesc==="tipo"){ leg=TIPO.map(t=>t[1]);
    series=TIPO.map(([k,nm,col])=>({name:nm,type:"line",stack:"c",smooth:true,symbol:"none",areaStyle:{opacity:.55},lineStyle:{width:0},itemStyle:{color:col},data:cumsum(D[k])})); }
  else if(demPerfDesc==="per"){ leg=PER.map(t=>t[1]);
    series=PER.map(([k,nm,col])=>({name:nm,type:"line",smooth:true,symbol:"none",lineStyle:{width:2,color:col},itemStyle:{color:col},data:cumsum(D[k])})); }
  else { leg=["Carga acumulada"];
    series=[{name:"Carga acumulada",type:"line",smooth:true,symbol:"none",areaStyle:{opacity:.18},lineStyle:{width:2.5},itemStyle:{color:cssv("--c1")},data:cumsum(D.tot)}]; }
  demPerfChart.setOption({grid:{left:52,right:14,top:30,bottom:34},tooltip:{trigger:"axis"},
    legend:{data:leg,top:0,textStyle:{color:cssv("--muted"),fontSize:10}},
    xAxis:{type:"category",data:km.map(k=>k.toFixed(1)),name:"km",nameLocation:"middle",nameGap:20,nameTextStyle:{color:cssv("--muted"),fontSize:9},axisLabel:{color:cssv("--muted"),fontSize:9},axisLine:{lineStyle:{color:cssv("--ch-line")}}},
    yAxis:{type:"value",name:"abordajes acum.",nameTextStyle:{color:cssv("--muted"),fontSize:9},axisLabel:{color:cssv("--muted"),fontSize:9},splitLine:{lineStyle:{color:cssv("--ch-line")}}},
    series},true);
  // CURSOR sincronizado mapa↔perfil: al pasar el mouse por el gráfico, mueve un marcador en el mapa a la
  // posición along-track de ese km (así se ve dónde la carga sube, se aplana o nadie sube).
  demPerfPts = D.pts || null; showDemCursor(null);
  demPerfChart.off("updateAxisPointer");
  demPerfChart.on("updateAxisPointer", ev=>{ const ai=ev&&ev.axesInfo&&ev.axesInfo[0]; showDemCursor((ai!=null&&ai.value!=null)?Math.round(+ai.value):null); });
  try{ const zr=demPerfChart.getZr(); zr.off("globalout"); zr.on("globalout", ()=>showDemCursor(null)); }catch(e){}
  const tot=(D.tot||[]).reduce((a,b)=>a+(b||0),0);
  const esPr=(root[demPerfSen]||{}).principal===demPerfVar;
  $("dem-perfil-sub").textContent=`línea ${L} · variante ${demPerfVar}${esPr?" (principal)":""} · ${demPerfSen==="R"?"regreso":"ida"} · día laboral`;
  $("dem-perfil-title").textContent=`Perfil de carga · Línea ${L}`;
  const ft=$("dem-perfil-foot"); if(ft) ft.textContent=`${fmt(tot)} abordajes acumulados en ${km.length?km[km.length-1].toFixed(1):"—"} km (variante ${demPerfVar}) · carga de SUBIDAS (tap-in no detecta bajadas)`;
  setTimeout(()=>{try{demPerfChart.resize();}catch(e){}},50);
}
// marcador-cursor en el mapa de demanda en la posición del km-bin sobre el que está el mouse en el perfil
function showDemCursor(idx){
  if(!dmap) return;
  const p=(idx!=null && demPerfPts && demPerfPts[idx]) ? demPerfPts[idx] : null;
  if(!p){ if(demCursorMk){ dmap.removeLayer(demCursorMk); demCursorMk=null; } return; }
  const ll=[p[0],p[1]];
  if(!demCursorMk){
    demCursorMk=L.marker(ll,{icon:L.divIcon({className:"dem-cursor",html:"",iconSize:[18,18],iconAnchor:[9,9]}),interactive:false,keyboard:false,zIndexOffset:1000}).addTo(dmap);
  } else demCursorMk.setLatLng(ll);
}
function renderDemCurva(){
  const el=$("dem-curva"); if(!el||!DEM||!DEM.curva) return;
  if(!demCurva) demCurva=echarts.init(el);
  const hrs=[]; for(let h=5;h<=23;h++) hrs.push(h);
  const ser=dt=>hrs.map(h=>(DEM.curva[dt]||[])[h]||0);
  demCurva.setOption({grid:{left:46,right:12,top:28,bottom:22},tooltip:{trigger:"axis"},
    legend:{data:["Laboral","Sábado","Domingo"],top:0,textStyle:{color:cssv("--muted"),fontSize:10}},
    xAxis:{type:"category",data:hrs.map(h=>h+"h"),axisLabel:{color:cssv("--muted"),fontSize:9},axisLine:{lineStyle:{color:cssv("--ch-line")}}},
    yAxis:{type:"value",axisLabel:{color:cssv("--muted"),fontSize:9},splitLine:{lineStyle:{color:cssv("--ch-line")}}},
    series:[
      {name:"Laboral",type:"line",smooth:true,symbol:"none",areaStyle:{opacity:.12},data:ser("L"),lineStyle:{width:2.5},itemStyle:{color:cssv("--c1")}},
      {name:"Sábado",type:"line",smooth:true,symbol:"none",data:ser("S"),lineStyle:{width:1.5},itemStyle:{color:cssv("--warning")}},
      {name:"Domingo",type:"line",smooth:true,symbol:"none",data:ser("D"),lineStyle:{width:1.5},itemStyle:{color:cssv("--nodata")}},
    ]});
  setTimeout(()=>{try{demCurva.resize();}catch(e){}},50);
}
// Barra apilada: composición por tipo de usuario a lo largo del día (día laboral) → a qué hora se mueve cada segmento.
function renderDemCurvaTipo(){
  const el=$("dem-curva-tipo"); if(!el||!DEM||!DEM.curva_tipo) return;
  const ct=DEM.curva_tipo.L||{};
  if(!demCurvaTipo) demCurvaTipo=echarts.init(el);
  const hrs=[]; for(let h=5;h<=23;h++) hrs.push(h);
  const TIPOS=[["adulto","Adultos",cssv("--c1")],["estudiante","Estudiantes",cssv("--c2")],["mayor","Adultos mayores",cssv("--c3")]];
  const series=TIPOS.filter(([k])=>ct[k]).map(([k,nm,col])=>({
    name:nm,type:"bar",stack:"tipo",data:hrs.map(h=>(ct[k]||[])[h]||0),itemStyle:{color:col},barMaxWidth:22,emphasis:{focus:"series"}
  }));
  demCurvaTipo.setOption({grid:{left:54,right:14,top:30,bottom:24},
    tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},
    legend:{data:TIPOS.map(t=>t[1]),top:0,textStyle:{color:cssv("--muted"),fontSize:10}},
    xAxis:{type:"category",data:hrs.map(h=>h+"h"),axisLabel:{color:cssv("--muted"),fontSize:9},axisLine:{lineStyle:{color:cssv("--ch-line")}}},
    yAxis:{type:"value",name:"abordajes/h",nameTextStyle:{color:cssv("--muted"),fontSize:9},axisLabel:{color:cssv("--muted"),fontSize:9},splitLine:{lineStyle:{color:cssv("--ch-line")}}},
    series
  },true);
  setTimeout(()=>{try{demCurvaTipo.resize();}catch(e){}},50);
}
// helper: barras apiladas por tipo de usuario sobre un eje categórico (semana o meses)
const DEM_TIPOS=[["adulto","Adultos",cssv("--c1")],["estudiante","Estudiantes",cssv("--c2")],["mayor","Adultos mayores",cssv("--c3")]];
function _demStackedBar(chart, cats, dataByCat, subLabel){
  const series=DEM_TIPOS.map(([k,nm,col])=>({name:nm,type:"bar",stack:"t",barMaxWidth:34,itemStyle:{color:col},emphasis:{focus:"series"},
    data:cats.map(c=>Math.round((dataByCat[c.lbl]||{})[k]||0))}));
  chart.setOption({grid:{left:54,right:12,top:30,bottom:24},tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},
    legend:{data:DEM_TIPOS.map(t=>t[1]),top:0,textStyle:{color:cssv("--muted"),fontSize:10}},
    xAxis:{type:"category",data:cats.map(c=>c.lbl),axisLabel:{color:cssv("--muted"),fontSize:9},axisLine:{lineStyle:{color:cssv("--ch-line")}}},
    yAxis:{type:"value",name:subLabel,nameTextStyle:{color:cssv("--muted"),fontSize:9},axisLabel:{color:cssv("--muted"),fontSize:9},splitLine:{lineStyle:{color:cssv("--ch-line")}}},
    series},true);
  setTimeout(()=>{try{chart.resize();}catch(e){}},50);
}
// Variabilidad por DÍA DE LA SEMANA (isodow 1=Lun..7=Dom), abordajes prom/día apilados por tipo
function renderDemSemana(){
  const el=$("dem-semana"); if(!el||!DEM||!DEM.dow_tipo) return;
  if(!demSemana) demSemana=echarts.init(el);
  const NAMES={1:"Lun",2:"Mar",3:"Mié",4:"Jue",5:"Vie",6:"Sáb",7:"Dom"};
  const dows=[1,2,3,4,5,6,7].filter(d=>DEM.dow_tipo[d]);
  const cats=dows.map(d=>({lbl:NAMES[d]}));
  const data={}; dows.forEach(d=>data[NAMES[d]]=DEM.dow_tipo[d]);
  _demStackedBar(demSemana, cats, data, "abordajes/día");
}
// Variabilidad por MES (YYYY-MM ordenado), abordajes prom/día apilados por tipo → estacionalidad
function renderDemMes(){
  const el=$("dem-mes"); if(!el||!DEM||!DEM.mes_tipo) return;
  if(!demMes) demMes=echarts.init(el);
  const MES=["","ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
  const keys=Object.keys(DEM.mes_tipo).sort();
  const cats=keys.map(k=>{ const m=+k.slice(5,7); return {lbl:MES[m]+" "+k.slice(2,4)}; });
  const data={}; keys.forEach((k,i)=>data[cats[i].lbl]=DEM.mes_tipo[k]);
  _demStackedBar(demMes, cats, data, "abordajes/día");
}
function demColor(f){const s=[[254,240,150],[253,180,74],[240,90,40],[189,0,38]];const t=Math.min(f*3,3),i=Math.min(Math.floor(t),2),k=t-i,a=s[i],b=s[i+1];return `rgb(${Math.round(a[0]+(b[0]-a[0])*k)},${Math.round(a[1]+(b[1]-a[1])*k)},${Math.round(a[2]+(b[2]-a[2])*k)})`;}
function renderDemMap(){
  const el=$("dmap"); if(!el) return;
  if(!dmap){
    dmap=L.map("dmap",{center:[CITY.lat0,CITY.lon0],zoom:12,zoomControl:true,preferCanvas:true});
    L.layerGroup([L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",{maxNativeZoom:16,maxZoom:20,attribution:"Tiles © Esri"}),L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",{maxNativeZoom:16,maxZoom:20})]).addTo(dmap);
    demCanvas=L.canvas({padding:0.5});
  }
  if(dmapLayer){ dmap.removeLayer(dmapLayer); dmapLayer=null; }
  dmapLayer=L.layerGroup();
  // NUBE DE PUNTOS: cada bloque (eslabón) donde suben pasajeros = un punto; tamaño + color por intensidad de
  // abordajes en la ventana activa. Escala perceptual por cuantiles (rank) para distinguir la densidad. Paso 1
  // hacia el mapa de calor. (Renderer canvas por volumen: miles de puntos.)
  const usaPat = demMet==="pat" && DEMESLP && DEMESLP.length;
  const SRC = usaPat ? DEMESLP : DEMESL;
  const lineMode = state.linea && state.linea!=="TODAS";
  // recorrido de la línea elegida (debajo de los puntos), para ver DÓNDE sube más gente sobre su traza
  if(lineMode && GEOM[state.linea]){
    GEOM[state.linea].forEach(sg=>{ if(sg.p&&sg.p.length>1)
      L.polyline(sg.p.map(p=>[p[0],p[1]]),{color:cssv("--ref"),weight:2,opacity:.5}).addTo(dmapLayer); });
  }
  if(SRC&&SRC.length){
    const pts=SRC.filter(b=>(demSen==="amb"||b.s===demSen) && (!lineMode||b.l===state.linea)).map(b=>({b,v:demEslVal(b)})).filter(x=>x.v>0);
    const vals=pts.map(x=>x.v).sort((a,b)=>a-b);
    const rank=v=>{ if(!vals.length) return 0; let lo=0,hi=vals.length; while(lo<hi){const m=(lo+hi)>>1; if(vals[m]<v)lo=m+1;else hi=m;} return vals.length>1?lo/(vals.length-1):1; };
    pts.forEach(({b,v})=>{ const f=rank(v);
      L.circleMarker([b.lat,b.lon],{renderer:demCanvas,radius:(lineMode?3:2.5)+Math.sqrt(f)*(lineMode?9:8),color:demColor(f),weight:0,fillOpacity:.65})
        .bindTooltip(`${fmt(v)} abordajes · ${b.s==="R"?"regreso":"ida"}`,{sticky:true}).addTo(dmapLayer);
    });
    const lbl=(DEM_PER.find(x=>x[0]===demPer)||["","Todo el día"])[1];
    const sl=demSen==="amb"?"ambos sentidos":(demSen==="I"?"ida":"regreso");
    const ms=$("dem-map-sub"); if(ms) ms.textContent=(lineMode?"línea "+state.linea+" · ":"")+"abordajes por bloque · "+lbl.toLowerCase()+" · "+sl+" · sentido "+(usaPat?"por patente":"geométrico")+" · "+fmt(pts.length)+" puntos";
  }
  dmapLayer.addTo(dmap);
  setTimeout(()=>{try{dmap.invalidateSize();}catch(e){}},60);
}
/* nota de procedencia bajo la banda de KPIs; _kpiNote(null) la oculta */
/* Tarjeta de KPI HISTÓRICO (no vivo). La usan la vista por comuna —donde el capturador no
   desglosa— y la banda de una ciudad ESTÁTICA, que no tiene "ahora" contra el cual comparar.
   Lleva el sello "histórico" para que nadie lea la cifra como si fuera de este minuto. */
function histCard(lab,val,sub,icon,stt,tip){
  const st = stt || "neutral";
  return `<div class="kpi k-hist ${SEM_CARD[st]}" data-k="hist">`+
    `<div class="lab">${icon?`<span class="ic">${icon}</span>`:""}<span>${lab}</span>`+
    `<span class="hist-tag" title="${tip||"Cifra del registro histórico, no del vivo"}">histórico</span></div>`+
    `<div class="val ${SEM_CLS[st]}">${val}</div><div class="sub">${sub}</div></div>`;
}

/* Encabezado de una ciudad ESTÁTICA: en vez del rótulo vago "análisis histórico", el PERÍODO REAL
   del dato. GCCP muestra algo concreto ("actualizado hace 20s") y acá corresponde lo equivalente:
   de cuándo son las cifras que se están mirando. Se alimenta de `desde/hasta` de territorio.json,
   que escribe refresh_historico midiendo el agregado. */
const _MESES = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
function _mesAnio(iso){
  const m = String(iso||"").match(/^(\d{4})-(\d{2})/);
  return m ? `${_MESES[+m[2]-1]}-${m[1]}` : null;
}
let _hdrVentanaOk=false;
function setHdrVentana(){
  if(_hdrVentanaOk) return;
  const el = $("hdr-ventana"); if(!el || typeof T==="undefined" || !T) return;
  _hdrVentanaOk=true;
  const a = _mesAnio(T.desde), b = _mesAnio(T.hasta);
  if(!a && !b) return;
  // `meses` cuenta solo los meses con >=7 días de dato (lo calcula refresh_historico). Con uno
  // solo se muestra ESE mes: decir "jun-2025 a jul-2025" cuando julio son 2.159 pulsos de una
  // madrugada implicaría dos meses de operación que no existen.
  el.textContent = (T.meses === 1 || a === b || !b) ? a : `${a} a ${b}`;
  const st = $("hdr-status");
  if(st) st.setAttribute("title",
    `Registros GPS históricos${T.dias?` · ${T.dias} días con dato`:""} — esta ciudad no tiene feed en vivo`);
}

function _kpiNote(html){
  const n = $("kpis2-note"); if(!n) return;
  if(!html){ n.hidden = true; n.innerHTML = ""; return; }
  n.innerHTML = `<span class="dot"></span><span>${html}</span>`;
  n.hidden = false;
}
function renderKPIs(cell){
  const home = state.vista==="normal" && state.linea==="TODAS" && state.comuna==="TODAS";
  const lineView = state.vista==="normal" && state.linea!=="TODAS";
  const comView = state.vista==="normal" && state.comuna!=="TODAS" && state.linea==="TODAS";
  // COMUNA: el vivo NO sirve a esta escala (ver renderComunaKPIs) → banda histórica, nunca la vacía.
  if(comView){ renderComunaKPIs(); return; }
  if((home || lineView) && DIA && BASE30){ renderLiveKPIs(); return; }
  const k = cell.kpi;
  if(!k){ $("kpis2").innerHTML = `<div class="empty">Sin datos para este ámbito.</div>`; _kpiNote(null); return; }
  // CIUDAD ESTÁTICA (o vivo aún sin cargar): antes se mostraban 4 KPIs planos donde GCCP muestra
  // 8 gauges, y la diferencia salta a la vista. No hay "ahora" que comparar contra "lo normal",
  // pero `baseline_30min` YA calcula la partición histórica de la flota (en ruta / en terminal /
  // fuera de servicio / sin operar) por bin de 30 min, más velocidad, detención y frecuencia.
  // Se muestra el DÍA LABORAL TÍPICO EN SU PUNTA, con el sello "histórico" en cada tarjeta.
  if(BASE30 && BASE30.L && Array.isArray(BASE30.L.buses_op)){
    const L = BASE30.L, bins = BASE30.bins || [];
    // bin de PUNTA = el de mayor flota en ruta. No una hora fija: cada ciudad puntea distinto.
    let ip = -1, mx = -1;
    L.buses_op.forEach((v,i)=>{ if(v!=null && v>mx){ mx=v; ip=i; } });
    if(ip >= 0){
      // VENTANA DE OPERACIÓN = bins con al menos 10% de la flota punta. El promedio del día se
      // calcula SOLO ahí: incluir la madrugada (0 buses, 90% "detenido") hundiría el promedio de
      // flota e inflaría el de detención, y el arco compararía contra un día que no existe.
      const act = [];
      L.buses_op.forEach((v,i)=>{ if(v!=null && v >= mx*0.10) act.push(i); });
      const prom = k => {
        const a = L[k]; if(!Array.isArray(a)) return null;
        const v = act.map(i=>a[i]).filter(x=>x!=null);
        return v.length ? v.reduce((s,x)=>s+x,0)/v.length : null;
      };
      const hh = bins[ip] || "";
      const tip = `Día laboral típico a las ${hh} · registro GPS histórico`;
      // Sin arco ni flecha (pct=null): «punta contra promedio del día» con ▲ +47 % se leía como «ahora
      // contra lo normal». El promedio queda como referencia en texto, y el sello dice de qué hora es.
      // No se muestra «el típico de la hora actual»: un valor que cambia con el reloj sobre un dato que
      // no cambia refuerza justo la lectura de vivo que se quiere evitar.
      const opts = {hist:true, normLbl:"promedio del día", tip, tag:`típico ${hh}`};
      const cards = LIVE_KPIS.map(sp=>{
        const a = L[sp.k];
        const val = (Array.isArray(a) && a[ip]!=null) ? a[ip] : null;
        return liveBox(sp, val, prom(sp.k), null, opts);
      });
      // 8ª tarjeta: líneas. Sin comparador (no tiene "promedio del día"), mismo formato de arco.
      cards.push(liveBox({k:"lineas", lab:"Líneas", ic:"🚏", dir:0, unit:"",
                          f:v=>fmt(Math.round(v))}, k.n_lineas, null, null,
                         {hist:true, tip:"Líneas con dato en el período"}));
      $("kpis2").classList.add("kpis-8");
      $("kpis2").dataset.lin = "";                 // invalida el cache de tarjetas de renderLiveKPIs
      $("kpis2").innerHTML = cards.join("");
      _kpiNote(`<b>No es dato de este momento.</b> Cifras del <b>día laboral típico a las ${hh}</b> `
               + `(la media hora de mayor flota en ruta), con el promedio del día de operación como referencia, `
               + `del registro GPS histórico`
               + (CITY.live ? " (el vivo aún no carga)" : " — esta ciudad no tiene feed en vivo") + ".");
      return;
    }
  }
  const ctx = kpiCard("Líneas", k.n_lineas, "operando en el ámbito", IC.bus, "neutral");
  $("kpis2").innerHTML = [
    kpiCard("Flota en punta", fmt(k.flota_pico), "buses activos máx/hora", IC.bus, "neutral"),
    kpiCard("Velocidad media", fmt1(k.vel)+" km/h", "efectiva, en ruta", IC.zap, semHigh(k.vel,22,14)),
    kpiCard("Tiempo detenido", fmt1(k.pct_det)+" %", "en ruta · excl. terminales", IC.stop, semLow(k.pct_det,18,28)),
    ctx,
  ].join("");
  _kpiNote(null);
}
/* ═══ BANDA DE KPIs EN VISTA DE COMUNA ════════════════════════════════════════════════════════════
   Antes esta vista pedía KPIs VIVOS y la banda salía vacía: siete tarjetas en 0 y "—" (medido en
   Temuco: buses_op/term/descanso/inact = 0, vel/det = "—", freq = 0/h). Dos razones, las dos de fondo:
     · `dia.json` del capturador NO desglosa por comuna — solo trae sistema y línea; y
     · la agregación de respaldo (sumar las líneas de la comuna) se apoya en CLIN, que viene de
       `comuna_lineas.json`; ese archivo existe en GCCP pero NO en las ciudades portadas, así que
       CLIN = {} y toda suma por comuna recorre un conjunto vacío.
   No se le pide el desglose al capturador: costaría CPU por invocación y el presupuesto es acotado.
   Se muestran entonces las cifras ESTÁTICAS de la celda `<comuna>|TODAS` de territorio.json, con sello
   "histórico" por tarjeta y una nota bajo la banda para que nadie las lea como si fueran del vivo.
   La tarjeta "Cobertura ahora" sí es del vivo y sí es correcta por comuna (se calcula en el navegador
   sobre live.json + cobertura.json), así que se conserva: la agrega renderLiveExtras() y su propio
   rótulo dice "ahora". */
function renderComunaKPIs(){
  const cont = $("kpis2"); if(!cont) return;
  const C = state.comuna;
  const cell = (T && T.cells && T.cells[`${C}|TODAS`]) || null;
  const k = cell && cell.kpi;
  if(!k){                                  // degradación limpia: sin celda no hay banda, y sin excepción
    $("kpis2") && $("kpis2").classList.remove("kpis-8");
  cont.dataset.lin = "";
    cont.innerHTML = `<div class="empty">Sin cifras agregadas para ${C} en territorio.json.</div>`;
    _kpiNote(null);
    return;
  }
  // histCard vive a nivel de módulo (ver arriba): la usan la banda por comuna Y la
  // banda histórica de ciudad estática.

  const nl = k.n_lineas==null ? "—" : fmt(k.n_lineas);
  cont.dataset.lin = "";                   // invalida el cache de tarjetas vivas de renderLiveKPIs
  cont.innerHTML = [
    histCard("Flota en punta", k.flota_pico==null?"—":fmt(k.flota_pico), "buses activos máx/hora", IC.bus, "neutral"),
    histCard("Velocidad media", k.vel==null?"—":fmt1(k.vel)+" km/h", "efectiva, en ruta", IC.zap, k.vel==null?"neutral":semHigh(k.vel,22,14)),
    histCard("Tiempo detenido", k.pct_det==null?"—":fmt1(k.pct_det)+" %", "en ruta · excl. terminales", IC.stop, k.pct_det==null?"neutral":semLow(k.pct_det,18,28)),
    histCard("Líneas", nl, `operando en ${C}`, IC.bus, "neutral"),
  ].join("");
  // "Cobertura ahora" (vivo, correcta por comuna). Silenciosa si la ciudad es estática o el feed no cargó.
  try{ renderLiveExtras(); }catch(e){}
  const vivo = !!cont.querySelector('.klive');
  _kpiNote(`Cifras de <b>${C}</b> tomadas del <b>registro histórico</b> (territorio.json): el seguimiento `+
           `en vivo se publica por sistema y por línea, no por comuna.`+
           (vivo ? ` La tarjeta <b>Cobertura ahora</b> sí es del vivo.` : ``));
}

/* ---------- Recuadros del INICIO: vivo (dia.json) vs baseline histórico del bin actual ----------
   Los KPIs se definen en data/kpis_spec.json (declarativo). Agregar uno = añadir un objeto allí.
   Fallback inline por si el spec no cargó. */
const _LIVE_FMT = {int:v=>fmt(Math.round(v)), dec1:v=>fmt1(v), pct:v=>fmt1(v)+"%"};
let LIVE_KPIS = [
  // los 4 estados de flota (en ruta + en terminal + fuera de servicio + sin operar = flota)
  {k:"buses_op", lab:"Buses en ruta",          ic:IC.bus,   dir:1,  unit:"",       f:v=>fmt(Math.round(v))},
  {k:"term",     lab:"Buses en terminal",      ic:IC.park,  dir:-1, unit:"",       f:v=>fmt(Math.round(v))},  // más que lo normal = malo (rojo)
  {k:"descanso", lab:"Fuera de servicio",      ic:IC.pause, dir:-1, unit:"",       f:v=>fmt(Math.round(v))},  // más fuera de servicio = malo (rojo)
  {k:"inact",    lab:"Sin operar hoy",         ic:IC.sleep, dir:-1, unit:"",       f:v=>fmt(Math.round(v))},
  // calidad de operación
  {k:"vel",      lab:"Velocidad media",        ic:IC.zap,  dir:1,  unit:" km/h",  f:v=>fmt1(v)},
  {k:"det",      lab:"Tiempo detenido",        ic:IC.stop, dir:-1, unit:" %",     f:v=>fmt1(v)},
  {k:"freq",     lab:"Frecuencia salida",  ic:IC.freq, dir:1,  unit:"/h", f:v=>fmt(Math.round(v))},
];
// Block 5 — resuelve un token CSS a su hex computado, para usarlo donde var() NO resuelve (atributos SVG
// stroke/fill, e inline `${col}30`). Cachea por tema; se invalida al alternar claro/oscuro. Así los colores
// de estado quedan atados EXACTAMENTE a los tokens semánticos (--live/--warn/--alert/--text-lo).
let _tokC={}, _tokTh=null;
function _tok(n){
  const th=document.documentElement.getAttribute('data-theme')||'dark';
  if(th!==_tokTh){ _tokC={}; _tokTh=th; }
  return _tokC[n] || (_tokC[n]=getComputedStyle(document.documentElement).getPropertyValue(n).trim()||n);
}
function gaugeColor(pct,dir){
  if(pct==null) return _tok('--text-lo');
  const g = dir>0 ? pct : dir<0 ? 200-pct : pct;
  return g>=95 ? _tok('--live') : g>=75 ? _tok('--warn') : _tok('--alert');
}
function liveBox(s, live, norm, pct, opts){
  // opts.normLbl: rotulo del comparador (el vivo dice "normal"; la banda historica de una
  // ciudad estatica compara la PUNTA contra el promedio del dia de operacion).
  // opts.hist: agrega el sello "historico" para que la cifra no se lea como de este minuto.
  opts = opts || {};
  // F1: reloj semicírculo más compacto; valor dentro del arco, aguja, % al final de la aguja.
  // Baseline "normal a esta hora" abajo en mono/--muted + delta semántico (▲/▼/=).
  const col = gaugeColor(pct, s.dir);
  const cx=100, cy=98, r=84;                             // r baja de 80 a 72 (más aire)
  const p = Math.max(0, Math.min(pct==null?0:pct, 200));
  const a = Math.PI*(1 - p/200);                         // 0%→izq, 100%→arriba, 200%→der
  const tx=(cx+r*Math.cos(a)).toFixed(1), ty=(cy-r*Math.sin(a)).toFixed(1);
  const lx=(cx+(r+16)*Math.cos(a)).toFixed(1), ly=(cy-(r+16)*Math.sin(a)).toFixed(1);
  const valTxt = live==null ? "—" : s.f(live);
  const pctTxt = pct==null ? "—" : (pct>300 ? "300%+" : Math.round(pct)+"%");   // cap visual
  const normTxt = norm==null ? "—" : s.f(norm)+s.unit;
  // delta semántico: ▲ mejor, ▼ peor, = igual (según dir del KPI)
  let deltaTxt = "", deltaCol = "var(--muted)";
  if(pct!=null && s.dir!==0){
    const diff = Math.round(pct-100);
    const arrow = diff>2 ? "▲" : diff<-2 ? "▼" : "=";
    const diffTxt = Math.abs(diff)>200 ? (diff>0?"+200%+":"-200%+") : `${diff>=0?"+":""}${diff}%`;
    deltaCol = gaugeColor(pct, s.dir);
    deltaTxt = `<span class="g-delta" style="color:${deltaCol}">${arrow} ${diffTxt}</span>`;
  } else if(pct!=null){
    deltaTxt = `<span class="g-delta" style="color:${col}"> · ${pctTxt}</span>`;
  }
  // Block 3 — ARCO DE RELLENO puro (sin aguja, sin hub, sin % encima). El relleno mapea pct (live/normal)
  // sobre el rango 0–200%: mínimo=0%, TÍPICO=100% (=medio arco), máximo=200% (cap). Rango derivado del
  // baseline "normal a esta hora" (no decorativo). Color del arco = estado (gaugeColor); pista = --line-soft.
  const prog = pct==null ? "" :
    `<path d="M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${tx} ${ty}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`;
  return `<div class="kpi klive${opts.hist?" k-hist":""}" data-k="${s.k}" style="border-color:${col}30"`+
    (opts.hist?` title="${opts.tip||"Del registro GPS histórico"}"`:"")+`>`+
    `<div class="lab"><span class="ic">${s.ic}</span>${s.lab}`+
    // El vivo no lleva sello. La banda de una ciudad SIN vivo sí (opts.tag): el 4-nov-2026 Rodrigo leyó
    // «5.125 en ruta, +47 %» como dato de las 13:59 cuando era la punta típica de las 08:00; la nota
    // chica bajo la banda no bastó contra el reloj y la flecha.
    (opts.tag ? `<span class="hist-tag">${opts.tag}</span>` : "")+
    `</div>`+
    `<svg class="gauge" viewBox="-8 -12 216 118">`+
      `<path class="g-track" d="M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}" fill="none" stroke="var(--line-soft)" stroke-width="8" stroke-linecap="round"/>`+
      prog+
      // NÚMERO PROTAGONISTA: centrado en el arco, limpio, color --text-hi (vía CSS), sin nada encima
      `<text x="${cx}" y="58" text-anchor="middle" dominant-baseline="middle" class="g-val">${valTxt}<tspan class="g-unit" dx="2">${s.unit}</tspan></text>`+
    `</svg>`+
    `<div class="sub">${norm!=null ? `${opts.normLbl||"normal"}: <b class="g-norm">${normTxt}</b>${deltaTxt}` : `<span style="color:var(--muted)">${valTxt}${s.unit}</span>`}</div></div>`;
}
// F2: animación count-up; respeta prefers-reduced-motion
const REDUCED_MOTION = matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const LIVE_PREV = {};
function animateNumber(setter, from, to, ms, fmt){
  if(REDUCED_MOTION || from==null || to==null){ setter(fmt(to)); return; }
  if(Math.abs(to-from) < 0.5){ setter(fmt(to)); return; }
  const t0 = performance.now();
  let done = false;
  (function step(t){
    if(done) return;
    const k = Math.min(1, ((t||performance.now())-t0)/ms);
    const e = k<.5 ? 2*k*k : 1-Math.pow(-2*k+2,2)/2;
    setter(fmt(from + (to-from)*e));
    if(k<1) requestAnimationFrame(step); else done = true;
  })(performance.now());
  // Fallback: garantiza valor final aunque rAF se retrase (preview headless / pestaña en background)
  setTimeout(()=>{ if(!done){ done = true; setter(fmt(to)); } }, ms+80);
}
// F2: actualizar una tarjeta KPI in-place (sin reescribir el SVG entero) → count-up suave
function updateLiveCard(card, s, live, norm, pct, prev){
  const cx=100, cy=98, r=84;
  const col = gaugeColor(pct, s.dir);
  card.style.borderColor = col+"30";
  const p = Math.max(0, Math.min(pct==null?0:pct, 200));
  const a = Math.PI*(1 - p/200);
  const tx=(cx+r*Math.cos(a)).toFixed(1), ty=(cy-r*Math.sin(a)).toFixed(1);
  const lx=(cx+(r+16)*Math.cos(a)).toFixed(1), ly=(cy-(r+16)*Math.sin(a)).toFixed(1);
  const pctTxt = pct==null ? "—" : Math.round(pct)+"%";
  const normTxt = norm==null ? "—" : s.f(norm)+s.unit;
  const valNode = card.querySelector('.g-val');
  const valText = valNode && valNode.firstChild;
  const unitT = valNode && valNode.querySelector('.g-unit');
  // animar el textNode del valor; mantener el tspan de unidad (color --text-hi vía CSS, no se toca aquí)
  if(valText && live!=null){
    const fromV = (prev==null) ? 0 : prev;
    animateNumber(t => { valText.nodeValue = t; }, fromV, live, 650, s.f);
  } else if(valText){ valText.nodeValue = "—"; }
  if(unitT) unitT.textContent = s.unit;
  // Block 3 — solo se actualiza el ARCO DE RELLENO (paths[1] = arco; paths[0] = pista); sin aguja/hub/%
  const paths = card.querySelectorAll('svg.gauge path');
  if(paths[1]){ paths[1].setAttribute('d', `M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${tx} ${ty}`); paths[1].setAttribute('stroke', col); }
  // subtítulo
  const gNorm = card.querySelector('.g-norm');
  if(gNorm) gNorm.textContent = normTxt;
  const gDelta = card.querySelector('.g-delta');
  if(gDelta){
    if(pct!=null && s.dir!==0){
      const diff = Math.round(pct-100);
      const arrow = diff>2 ? "▲" : diff<-2 ? "▼" : "=";
      gDelta.textContent = `${arrow} ${diff>=0?"+":""}${diff}%`;
      gDelta.style.color = col;
    } else if(pct!=null){
      gDelta.textContent = pctTxt; gDelta.style.color = col;
    } else { gDelta.textContent = ""; }
  }
}
let _comGPSdata=null, _comGPStag="";
function _comGPS(){
  const C = state.comuna!=="TODAS" ? state.comuna : null;
  if(!C||!LIVE||!LIVE.buses) return null;
  const tag=C+"|"+(LIVE.snapshot_utc||"");
  if(_comGPSdata&&_comGPStag===tag) return _comGPSdata;
  const buses=LIVE.buses.filter(b=>b[2]&&inComuna(b[0],b[1]));
  const n=buses.length;
  if(!n){_comGPSdata={buses_op:0,vel:null,det:null,term:0};_comGPStag=tag;return _comGPSdata;}
  let sumSpd=0,nMov=0,stopped=0,atTerm=0;
  for(const b of buses){
    if(b[4]){nMov++;sumSpd+=b[3];}
    else if(nearTerminal(b[0],b[1],b[2])){atTerm++;}
    else{stopped++;}
  }
  const vel=nMov>0?Math.round(sumSpd/nMov*10)/10:null;
  const inRoute=nMov+stopped;
  const det=inRoute>0?Math.round(1000*stopped/inRoute)/10:null;
  _comGPSdata={buses_op:n,vel,det,term:atTerm};_comGPStag=tag;
  return _comGPSdata;
}
function _linEnVivo(L){
  // ¿la línea aparece en el vivo de hoy? Una línea sin un solo pulso (302/304 de Lota, sin feed desde el
  // 1-oct-2026) devolvía 0 contra su habitual y se leía como servicio caído: se muestra «—» sin comparar.
  return ["buses_op_lin","term_lin","descanso_lin","vel_lin"].some(k=>DIA[k] && DIA[k][L]!=null);
}
function _liveVal(s, L){
  // freq vivo = frecuencia por RUNS (freq_trm): expedición = tramo continuo (recorrido+sentido), ventana
  // 60 min = buses/hora. Es el método coherente con el registro histórico (el de terminal sobre-contaba).
  if(L){
    if(!_linEnVivo(L)) return null;
    if(s.k==="freq") return (DIA.freq_trm_serie_lin||{})[L] ? (DIA.freq_trm_serie_lin[L][DIA.bin]||0) : 0;
    const ld = DIA[s.k+"_lin"];
    if(!ld) return null;
    // inact_lin del vivo trae TODA línea de su registro (0 incluido): si falta, no se calculó (registro a
    // 2 dígitos sin 401/411/421/201/302/304), no es cero. Sin esto la 401 marcaba «0 contra 31, −100 %».
    if(s.k==="inact" && !(L in ld)) return null;
    return ld[L] ?? 0;
  }
  const C = state.comuna!=="TODAS" ? state.comuna : null;
  if(C){
    // COMUNA = agrega las líneas que operan en ella, con el MISMO método que sistema/línea
    // (deriva de DIA.*_lin del capturador, no del GPS instantáneo). Coherente y comparable al baseline.
    const lines = CLIN[C]||[];
    if(s.k==="freq"){
      const fsl = DIA.freq_trm_serie_lin||{};
      return lines.reduce((sum,l)=>sum+((fsl[l]||[])[DIA.bin]||0),0);
    }
    if(s.k==="vel"||s.k==="det"){            // promedio ponderado por volumen (buses en ruta por línea)
      const vl=DIA[s.k+"_lin"]||{}, w=DIA.buses_op_lin||{};
      let sv=0,sw=0;
      for(const l of lines){ const v=vl[l], ww=w[l]||0; if(v!=null&&ww>0){sv+=v*ww;sw+=ww;} }
      return sw>0 ? Math.round(sv/sw*10)/10 : null;
    }
    const ld=DIA[s.k+"_lin"];                // buses_op, term, inact, descanso: suma de líneas
    if(!ld) return null;
    return lines.reduce((sum,l)=>sum+(ld[l]||0),0);
  }
  if(s.k==="freq") return DIA.freq_trm ?? 0;
  return DIA[s.k];
}
function _baseVal(s, base, b, L){
  // freq: el KPI compara la frecuencia en vivo por RUNS (freq_trm, buses/h) contra la EXIGIDA por el
  // GTFS a esta hora (no contra baseline histórico) -> "¿salen tan seguido como se debe?".
  if(s.k==="freq"){
    if(typeof CUMP==="undefined" || !CUMP || !CUMP.horas || !CUMP.lineas) return null;
    const dia=(DIA&&DIA.dia_tipo)||"L", hi=CUMP.horas.indexOf(Math.floor(b/2));
    if(hi<0) return null;
    const exig=l=>{ const p=CUMP.lineas[l]&&CUMP.lineas[l].prog&&CUMP.lineas[l].prog[dia]; return (p&&p[hi]!=null)?p[hi]:0; };
    if(L) return exig(L)||null;
    const C = state.comuna!=="TODAS"?state.comuna:null;
    if(C){ const sum=(CLIN[C]||[]).reduce((a,l)=>a+exig(l),0); return sum||null; }
    return Object.keys(CUMP.lineas).reduce((a,l)=>a+exig(l),0)||null;
  }
  if(L){
    const bl = base[s.k+"_lin"];
    return bl && bl[L] ? bl[L][b] : null;
  }
  const C = state.comuna!=="TODAS" ? state.comuna : null;
  if(C){
    const lines = CLIN[C]||[];
    if(s.k==="vel"||s.k==="det"){
      const bl=base[s.k+"_lin"], bbl=base.buses_op_lin;
      if(!bl||!bbl) return null;
      let sw=0,sv=0;
      for(const l of lines){ const v=bl[l]?bl[l][b]:null,w=bbl[l]?bbl[l][b]:0; if(v!=null&&w>0){sv+=v*w;sw+=w;} }
      return sw>0 ? Math.round(sv/sw*10)/10 : null;
    }
    const bl=base[s.k+"_lin"];
    if(!bl) return null;
    return lines.reduce((sum,l)=>sum+((bl[l]||[])[b]||0),0);
  }
  return (base[s.k]||[])[b];
}
function renderLiveKPIs(){
  // si la banda histórica de 8 dejó su clase de grilla puesta (el vivo puede cargar después),
  // se limpia: con vivo la banda vuelve a 5 columnas.
  $("kpis2") && $("kpis2").classList.remove("kpis-8");
  // CHOKE POINT: la vista de COMUNA no se sirve del vivo (dia.json no desglosa por comuna). Se redirige
  // acá y no en cada llamador, porque además de render() entran loadDia() y loadLive() cada refresco —
  // si uno se olvidaba, volvía a pintar la banda vacía encima de la histórica sin fallar en nada.
  if(state.vista==="normal" && state.comuna!=="TODAS" && state.linea==="TODAS"){ renderComunaKPIs(); return; }
  if(!DIA || !BASE30) return;                       // ciudad estática o feed aún sin cargar
  _kpiNote(null);                                   // sistema/línea SÍ son vivo → sin nota de histórico
  const base = BASE30[DIA.dia_tipo] || {}, b = DIA.bin;
  const L = state.linea!=="TODAS" ? state.linea : null;
  const cont = $("kpis2");
  const baseCount = LIVE_KPIS.reduce((n,s)=> n + (cont.querySelector(`.klive[data-k="${s.k}"]`)?1:0), 0);
  const prevL = cont.dataset.lin || null;
  if(baseCount !== LIVE_KPIS.length || prevL !== (L||"")){
    cont.dataset.lin = L||"";
    cont.innerHTML = LIVE_KPIS.map(s=>{
      const live = _liveVal(s, L);
      const norm = _baseVal(s, base, b, L);
      const pct = (norm!=null && norm>0 && live!=null) ? 100*live/norm : null;
      return liveBox(s, live, norm, pct);
    }).join("");
    LIVE_KPIS.forEach(s=>{
      const card = cont.querySelector(`.klive[data-k="${s.k}"]`); if(!card) return;
      const live = _liveVal(s, L);
      const vn = card.querySelector('.g-val'), tn = vn && vn.firstChild;
      if(tn && live!=null) animateNumber(t => { tn.nodeValue = t; }, 0, live, 850, s.f);
      LIVE_PREV[s.k] = live;
    });
    renderLiveExtras();
    return;
  }
  LIVE_KPIS.forEach(s=>{
    const card = cont.querySelector(`.klive[data-k="${s.k}"]`); if(!card) return;
    const live = _liveVal(s, L);
    const norm = _baseVal(s, base, b, L);
    const pct = (norm!=null && norm>0 && live!=null) ? 100*live/norm : null;
    updateLiveCard(card, s, live, norm, pct, LIVE_PREV[s.k]);
    LIVE_PREV[s.k] = live;
  });
  renderLiveExtras();
}
function loadDia(){
  fetch(_liveUrl("dia.json")+"?t="+Date.now(),{cache:"no-store"})
    .then(r=>r.json()).then(d=>{ DIA=d;
      if(state.vista==="normal" && BASE30){
        renderLiveKPIs(); renderFreqChart(); renderExcesos();
        renderLineFreqChart();
        if(state.mapMode==="exc") renderMapa();
      }
    }).catch(()=>{});
  // "Ayer" = último día completo (lo persiste el capturador al cambiar de fecha). 404 hasta el 1er cierre.
  if(AYERFREQ===null) fetch(_liveUrl("ayer.json")+"?t="+Date.now(),{cache:"no-store"})
    .then(r=>r.ok?r.json():null).then(d=>{ if(d){ AYERFREQ=d; if(state.vista==="normal"&&state.linea!=="TODAS") renderLineFreqChart(); } }).catch(()=>{});
}

/* ===== KPIs en vivo EXTRA: cobertura instantánea + déficit por línea =====
   "Foto" en cada refresh de live.json: una manzana está cubierta AHORA si hay ≥1 bus a ≤300 m
   de su centroide. KPI 1 = % del padrón cubierto de la ciudad (hogares, o habitantes donde la capa no
   trae hogares — ver cobUnit()). KPI 2 = mismo % por comuna.
   KPI 3 = top-5 líneas con menor (buses_ahora / flota_pico).
   Costo: cero en cloud — todo se computa en el navegador sobre live.json + cobertura.json. */
let MANZ_GRID = null;                     // grid espacial: bucket → [{i, cy, cx, hog, com}]
const COB_BUCKET = 0.003;                 // ~330 m por bucket (suficiente para BUF=300 m con 9 buckets)
const COB_BUF = 300, COB_BUF2 = COB_BUF*COB_BUF;   // radio de cápsula instantánea
let TOT_HOG_GLOBAL = 0;
const TOT_HOG_COM = {};                   // {comuna: total del padrón} — hogares o habitantes, ver cobUnit()
const FLOTA_PICO_LIN = {};                // {linea: flota_pico}
const COM_ORDER = CITY.comunas;

function _pipPoly(la, lo, geom){
  const polys = geom.type==="Polygon" ? [geom.coordinates] : geom.coordinates;
  for(const poly of polys){
    if(pipRing(lo, la, poly[0])){
      let inHole = false;
      for(let i=1;i<poly.length;i++){ if(pipRing(lo, la, poly[i])){ inHole=true; break; } }
      if(!inHole) return true;
    }
  }
  return false;
}
function buildManzanaIndex(){
  if(MANZ_GRID || !COB || !GEO) return;
  const comunas = (GEO.features||[]).map(f=>({name:f.properties.name, geom:f.geometry}));
  MANZ_GRID = {};
  COB.features.forEach((f, i) => {
    const p = f.properties; if(p.cy==null||p.cx==null) return;
    if(!p._com){
      for(const c of comunas){ if(_pipPoly(p.cy, p.cx, c.geom)){ p._com = c.name; break; } }
    }
    const k = `${Math.floor(p.cy/COB_BUCKET)}_${Math.floor(p.cx/COB_BUCKET)}`;
    (MANZ_GRID[k] = MANZ_GRID[k] || []).push({i, cy:p.cy, cx:p.cx, hog:mzHog(p), com:p._com||null});
    TOT_HOG_GLOBAL += mzHog(p);
    if(p._com) TOT_HOG_COM[p._com] = (TOT_HOG_COM[p._com]||0) + mzHog(p);
  });
  if(T && T.cells){
    Object.entries(T.cells).forEach(([k, v]) => {
      const m = /^TODAS\|(.+)$/.exec(k); if(!m) return;
      const fp = ((v||{}).kpi||{}).flota_pico;
      if(fp) FLOTA_PICO_LIN[m[1]] = fp;
    });
  }
}
function computeLiveExtras(filterL){
  if(!LIVE || !LIVE.buses || !MANZ_GRID) return null;
  let buses = LIVE.buses.filter(b => b[2]);                         // con línea = en servicio
  if(filterL) buses = buses.filter(b => b[2]===filterL);
  const MX = 111320*Math.cos(CITY.lat0*Math.PI/180), MY = 110540;
  const covered = new Set(), NX = Math.ceil(COB_BUF/(COB_BUCKET*MX));   // 0,003° de longitud son 200 m en Punta Arenas: ahí se miran 2 casillas por lado
  for(const b of buses){
    const la=b[0], lo=b[1];
    const ky=Math.floor(la/COB_BUCKET), kx=Math.floor(lo/COB_BUCKET);
    for(let dy=-1; dy<=1; dy++) for(let dx=-NX; dx<=NX; dx++){
      const arr = MANZ_GRID[`${ky+dy}_${kx+dx}`]; if(!arr) continue;
      for(const m of arr){
        if(covered.has(m.i)) continue;
        const ex=(m.cx-lo)*MX, ey=(m.cy-la)*MY;
        if(ex*ex+ey*ey <= COB_BUF2) covered.add(m.i);
      }
    }
  }
  let cob_hog = 0; const cob_hog_com = {};
  for(const i of covered){
    const p = COB.features[i].properties, h = mzHog(p);
    cob_hog += h;
    if(p._com) cob_hog_com[p._com] = (cob_hog_com[p._com]||0) + h;
  }
  const byLine = {};
  for(const b of buses){ byLine[b[2]] = (byLine[b[2]]||0) + 1; }
  const all_lineas = Object.entries(FLOTA_PICO_LIN).map(([L, fp]) => ({
    L, now: byLine[L]||0, max: fp, pct: 100*(byLine[L]||0)/fp
  })).filter(d => d.max > 0);
  const def_lineas = all_lineas.slice().sort((a,b) => a.pct - b.pct).filter(d => d.L !== "TODAS").slice(0, 5);
  const top_lineas = all_lineas.slice().sort((a,b) => b.pct - a.pct).filter(d => d.L !== "TODAS").slice(0, 5);
  return { cob_hog, cob_hog_com, def_lineas, top_lineas, n_buses: buses.length };
}
function renderLiveExtras(){
  buildManzanaIndex();
  const L = state.linea!=="TODAS" ? state.linea : null;
  const C = state.comuna!=="TODAS" ? state.comuna : null;
  const ex = computeLiveExtras(L); if(!ex) return;
  const cont = $("kpis2"); if(!cont) return;
  // 10º KPI: Eventos de excesos de velocidad (línea / comuna / sistema). Se agrega SIEMPRE al final.
  const _exc=(DIA&&DIA.excesos_lin)||{}, _excVR=(DIA&&DIA.excesos_lin_vr)||{};
  let _en, _esub="≥70 km/h sostenidos · hoy";
  if(L){ _en=_exc[L]||0; _esub=`≥70 km/h sostenidos · línea ${L}`+((_excVR[L]||0)?` · ${_excVR[L]} en vía rápida`:""); }
  else if(C){ const _s=new Set(CLIN[C]||[]); _en=Object.entries(_exc).filter(([l])=>_s.has(l)).reduce((a,[,v])=>a+v,0); _esub=`≥70 km/h sostenidos · ${C}`; }
  else { _en=Object.values(_exc).reduce((a,v)=>a+v,0); _esub="≥70 km/h sostenidos · sistema"; }
  const _pushExc=()=>{ const e=cont.querySelector('.klive[data-k="excesos"]'); const h=liveBoxExcesos(_en,_esub); if(e) e.outerHTML=h; else cont.insertAdjacentHTML("beforeend",h); };
  // Block 3b — el KPI de excesos SOLO va en vista LÍNEA; en vista ciudad (Antofagasta / comuna) se quita
  const _removeExc=()=>{ const e=cont.querySelector('.klive[data-k="excesos"]'); if(e) e.remove(); };
  if(C){
    const comHog = ex.cob_hog_com[C]||0, comTot = TOT_HOG_COM[C]||0;
    const pct = comTot>0 ? 100*comHog/comTot : null;
    const gps = _comGPS();
    const nb = gps ? gps.buses_op : 0;
    const c1 = cont.querySelector('.klive[data-k="cob_now"]');
    const c1HTML = liveBoxCobAhora(comHog, comTot, pct, nb);
    if(c1) c1.outerHTML = c1HTML; else cont.insertAdjacentHTML("beforeend", c1HTML);
    const c2 = cont.querySelector('.klive[data-k="cob_com"]'); if(c2) c2.remove();
    const c3 = cont.querySelector('.klive[data-k="fleet_lin"]'); if(c3) c3.remove();
    _removeExc();          // comuna = vista ciudad → sin excesos
    return;
  }
  // una línea se mide contra los hogares a ≤300 m de SU recorrido, no contra los de toda la ciudad
  const _hogLin = L && COB && COB.features ? COB.features.reduce((a,f)=>a+((f.properties.cob_lineas||[]).includes(L)?mzHog(f.properties):0),0) : 0;
  const _totCob = L ? _hogLin : TOT_HOG_GLOBAL;
  const pct_tot = _totCob>0 ? 100*ex.cob_hog/_totCob : null;
  const c1 = cont.querySelector('.klive[data-k="cob_now"]');
  const c1HTML = liveBoxCobAhora(ex.cob_hog, _totCob, pct_tot, ex.n_buses);
  if(c1) c1.outerHTML = c1HTML; else cont.insertAdjacentHTML("beforeend", c1HTML);
  const c2 = cont.querySelector('.klive[data-k="cob_com"]');
  const c2HTML = liveBoxCobComuna(ex.cob_hog_com);
  if(c2) c2.outerHTML = c2HTML; else cont.insertAdjacentHTML("beforeend", c2HTML);
  if(!L){
    const c3 = cont.querySelector('.klive[data-k="fleet_lin"]');
    const c3HTML = liveBoxFleetLineas(ex.def_lineas, ex.top_lineas);
    if(c3) c3.outerHTML = c3HTML; else cont.insertAdjacentHTML("beforeend", c3HTML);
  } else {
    const c3 = cont.querySelector('.klive[data-k="fleet_lin"]');
    if(c3) c3.remove();
  }
  if(L) _pushExc(); else _removeExc();   // excesos solo en vista LÍNEA
}
function liveBoxExcesos(n, sub){
  const col = n>=5 ? _tok('--alert') : n>0 ? _tok('--warn') : _tok('--text-lo');
  return `<div class="kpi klive" data-k="excesos" style="border-color:${col}30"><div class="lab"><span class="ic">⚠️</span>Eventos de excesos de velocidad</div>`+
    `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1;min-height:0;gap:2px">`+
    `<span style="font-size:2.4rem;font-weight:800;line-height:1;color:${col}">${NF.format(Math.round(n))}</span>`+
    `<span style="color:var(--muted);font-size:12px;text-align:center">${sub}</span></div></div>`;
}
function liveBoxCobAhora(hog, tot, pct, nb){
  const col = pct==null ? _tok('--text-lo') : pct>=60 ? _tok('--live') : pct>=30 ? _tok('--warn') : _tok('--alert');
  const cx=100, cy=98, r=84;
  const p = Math.max(0, Math.min(pct==null?0:pct, 100));
  const a = Math.PI*(1 - p/100);                                  // 0..100 → izq..der
  const tx=(cx+r*Math.cos(a)).toFixed(1), ty=(cy-r*Math.sin(a)).toFixed(1);
  const lx=(cx+(r+16)*Math.cos(a)).toFixed(1), ly=(cy-(r+16)*Math.sin(a)).toFixed(1);
  const valTxt = NF.format(Math.round(hog));
  const pctTxt = pct==null ? "—" : pct.toFixed(1)+"%";
  // Block 3 — arco de relleno puro (sin aguja/hub/%). Rango 0–100% = fracción del padrón cubierto ≤300 m
  // (hogares donde la capa los trae; habitantes en las ciudades sin catastro SII — ver cobUnit()).
  const prog = pct==null ? "" :
    `<path d="M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${tx} ${ty}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`;
  return `<div class="kpi klive" data-k="cob_now" style="border-color:${col}30"><div class="lab"><span class="ic">${IC.home}</span>Cobertura ahora</div>`+
    `<svg class="gauge" viewBox="-8 -12 216 118">`+
      `<path class="g-track" d="M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}" fill="none" stroke="var(--line-soft)" stroke-width="8" stroke-linecap="round"/>`+
      prog+
      `<text x="${cx}" y="58" text-anchor="middle" dominant-baseline="middle" class="g-val">${valTxt}<tspan class="g-unit" dx="2"> ${HOGS()}</tspan></text>`+
    `</svg>`+
    `<div class="sub">de <b class="g-norm">${NF.format(tot)}</b> ${HOGL()} · <b>${nb}</b> buses</div></div>`;
}
function liveBoxCobComuna(byCom){
  const rows = COM_ORDER.map(name => {
    const tot = TOT_HOG_COM[name]||0, cob = byCom[name]||0;
    const pct = tot>0 ? 100*cob/tot : null;
    const col = pct==null ? _tok('--text-lo') : pct>=60 ? _tok('--live') : pct>=30 ? _tok('--warn') : _tok('--alert');
    const w = pct==null ? 0 : Math.min(100, pct);
    const pctTxt = pct==null ? "—" : pct.toFixed(0)+"%";
    return `<div class="kcr"><div class="kcr-nm">${name}</div>`+
      `<div class="kcr-bar"><div class="kcr-fill" style="width:${w}%;background:${col}"></div></div>`+
      `<div class="kcr-vp" style="color:${col}">${pctTxt}</div></div>`;
  }).join("");
  return `<div class="kpi klive" data-k="cob_com"><div class="lab"><span class="ic">${IC.map}</span>Cobertura por comuna</div>`+
    `<div class="kcr-list">${rows}</div>`+
    `<div class="sub">% ${HOGL()} con ≥1 bus ≤300 m</div></div>`;
}
function _linFleetRow(d, top){
  const pct = d.pct;
  const col = top
    ? (pct>=100 ? cssv("--good") : pct>=80 ? cssv("--c8") : cssv("--warning"))
    : (pct>=70 ? cssv("--warning") : pct>=40 ? cssv("--c9") : cssv("--critical"));
  const w = Math.min(100, pct);
  const emp = empresaDe(d.L);
  const nm = emp ? `<span class="lncode">${d.L}</span> ${emp}` : `<span class="lncode">${d.L}</span>`;
  return `<div class="kcr kcr--lin">`+
    `<div class="kcr-nm">${nm}<span class="kcr-vp" style="color:${col}">${d.now}/${Math.round(d.max)}</span></div>`+
    `<div class="kcr-row"><div class="kcr-bar"><div class="kcr-fill" style="width:${w}%;background:${col}"></div><span class="bar-pct">${pct.toFixed(0)}%</span></div></div>`+
    `</div>`;
}
let _fleetMode = "menos";
function liveBoxFleetLineas(def, top){
  // Block 3b — máx 3 líneas para que el alto del KPI iguale al de la primera fila (grilla pareja)
  const defRows = def.slice(0,3).map(d=>_linFleetRow(d,false)).join("");
  const topRows = top.slice(0,3).map(d=>_linFleetRow(d,true)).join("");
  const empty = `<div class="sub" style="text-align:center;padding:6px 0">sin datos</div>`;
  const isMenos = _fleetMode==="menos";
  return `<div class="kpi klive" data-k="fleet_lin"><div class="lab"><span class="ic">${IC.bus}</span>Flota por línea</div>`+
    `<div class="fleet-toggle">`+
      `<button class="${isMenos?"on":""}" onclick="_fleetMode='menos';renderLiveExtras()"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>Menos</button>`+
      `<button class="${!isMenos?"on":""}" onclick="_fleetMode='mas';renderLiveExtras()"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>Más</button>`+
    `</div>`+
    `<div class="kcr-list">${isMenos ? (defRows||empty) : (topRows||empty)}</div>`+
    `<div class="sub">buses ahora / flota pico</div></div>`;
}
// Gráfico: frecuencia de salida de terminales — promedio histórico del tipo de día vs observado hoy
// F6: widget de 6 KPIs en vista LÍNEA cuando el modo es Cobertura Dinámica
function renderCobDinLinea(){
  const card = $("cob-din-line"); if(!card) return;
  const lineActive = state.vista==="normal" && state.linea!=="TODAS";
  const cdMode = state.mapMode==="cover" && state.coverSub==="din";
  if(!(lineActive && cdMode) || !DINL){ card.style.display="none"; return; }
  const L = state.linea, info = DINL.lineas?.[L];
  if(!info){ card.style.display="none"; return; }
  card.style.display="";
  const per = state.periodo;
  const frac = info.frac?.[per] ?? null;
  const f = info.f_obs?.[per] ?? null;
  const H = (f && f>0) ? (60/f) : null;
  const pct = frac==null ? null : Math.round(frac*100);
  const hogDin = (info.hog && frac!=null) ? Math.round(info.hog * frac) : null;
  const nseLoDin = (info.nse_lo && frac!=null) ? Math.round(info.nse_lo * frac) : null;
  const nseMdDin = (info.nse_md && frac!=null) ? Math.round(info.nse_md * frac) : null;
  const nseHiDin = (info.nse_hi && frac!=null) ? Math.round(info.nse_hi * frac) : null;
  const pill = (ic,lab,val,sub) =>
    `<div class="cdl-pill"><div class="lab">${ic?`<span>${ic}</span>`:""}${lab}</div>`+
    `<div class="val">${val}</div>${sub?`<div class="sub">${sub}</div>`:""}</div>`;
  // El NSE viene del avalúo del catastro SII: sin SII, info.nse_* llega en 0 para TODOS los terciles y
  // un "0" afirmaría una medición que no existe → se declara "sin dato NSE".
  const _nseOk = cobHasNSE() && ((info.nse_lo||0)+(info.nse_md||0)+(info.nse_hi||0)) > 0;
  const _pillNSE = (ic,lab,v,base) => _nseOk
    ? pill(ic, lab, v==null?"—":NF.format(v), `de ${NF.format(base)} ${HOGS()}`)
    : pill(ic, lab, "—", "sin dato NSE");
  $("cdl-grid").innerHTML = [
    pill(IC.home,`${HOGC()} cubiertos`, hogDin==null?"—":NF.format(hogDin), `${pct==null?"—":pct+"%"} del tiempo · base ${NF.format(info.hog)}`),
    _pillNSE(IC.nseDn,"NSE bajo", nseLoDin, info.nse_lo),
    _pillNSE(IC.nseMd,"NSE medio", nseMdDin, info.nse_md),
    _pillNSE(IC.nseUp,"NSE alto", nseHiDin, info.nse_hi),
    pill(IC.ruler,`${HOGC()} por km`, info.hog_por_km==null?"—":NF.format(info.hog_por_km), `línea ${info.km} km`),
    pill(IC.cycle,"Ciclos/bus/día", info.ciclos_bus_dia==null?"—":info.ciclos_bus_dia.toFixed(1), `flota ${info.buses??"—"} · ${info.despachos_dia_L??"—"} desp/día`),
  ].join("");
  $("cdl-sub").textContent = `línea ${L} · ${periodoLbl(per)} · f=${f==null?"—":f.toFixed(1)} bus/h · headway ${H==null?"—":H.toFixed(1)+" min"}`;
  const narr = $("cdl-narr");
  if(narr){
    narr.innerHTML = (_dinFoto()
      ? `Medido con el GPS: cada 5 minutos se traza un <b>círculo de 300 m</b> alrededor de cada bus de la línea. En ${periodoLbl(per)}, los ${HOGL()} a 300 m de su recorrido tienen un bus de la línea cerca el <b>${pct==null?"—":pct+"%"}</b> del tiempo. `
      : `Modelo <b>cápsula 2 min + 300 m</b>: cada bus cubre su trazado durante ~2 min al pasar. `+
      `Con <b>${f==null?"—":f.toFixed(1)} bus/h</b> el headway es <b>${H==null?"—":H.toFixed(1)} min</b> → cobertura del <b>${pct==null?"—":pct+"%"}</b> del tiempo en ${periodoLbl(per)}. `)+
      (_dinFoto() ? `Los ${HOGL()} cubiertos son el promedio de esos instantes. ` : `Los ${HOGL()} cubiertos dinámicamente son los <b>estáticos × frac</b>. `)+
      (_nseOk
        ? `Los KPIs por NSE muestran cómo se distribuyen entre terciles (bajo &lt; ${NF.format(DINL.nse_terciles?.lo_lt||0)} / medio &lt; ${NF.format(DINL.nse_terciles?.md_lt||0)} / alto ≥ ${NF.format(DINL.nse_terciles?.md_lt||0)} CLP/m²).`
        : `El desglose por NSE requiere el avalúo del catastro SII, que esta ciudad no tiene cargado: queda <b>sin dato</b>.`);
  }
}
function renderFreqChart(){
  const card=$("freq-card"); if(!card) return;
  const home = state.vista==="normal" && state.linea==="TODAS" && state.comuna==="TODAS";
  const comView = state.vista==="normal" && state.comuna!=="TODAS" && state.linea==="TODAS";
  if((!home && !comView) || !BASE30 || !CUMP || !CUMP.horas){ card.style.display="none"; return; }
  card.style.display="";
  if(!freqChart) freqChart = echarts.init($("ch-freq"));
  const dia = state.freqDia || "L";
  const DL = {L:"Laborable", S:"Sábado", D:"Domingo"};
  const horas = CUMP.horas;
  const lines = comView ? (CLIN[state.comuna]||[]) : Object.keys(CUMP.lineas||{});
  // OBSERVADA (promedio histórico), agregada a hora: sistema = BASE30[dia].freq; comuna = suma de freq_lin
  const bd = BASE30[dia]||{};
  const obsBin = comView
    ? Array.from({length:48},(_,i)=>lines.reduce((s,l)=>s+(((bd.freq_lin||{})[l]||[])[i]||0),0))
    : (bd.freq||[]);
  const salida = horas.map(h=>{ const a=obsBin[2*h], b=obsBin[2*h+1]; return (a==null&&b==null)?null:Math.round(((a||0)+(b||0))*10)/10; });
  // EXIGIDA (GTFS): suma de despachos/hora programados sobre las líneas (todas = sistema, o de la comuna)
  const exigida = horas.map((h,idx)=>{ let s=0,any=false; for(const l of lines){ const p=CUMP.lineas[l]&&CUMP.lineas[l].prog&&CUMP.lineas[l].prog[dia]; if(p&&p[idx]!=null){s+=p[idx];any=true;} } return any?Math.round(s):null; });
  const th=TH(), x=horas.map(h=>h+"h");
  freqChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:8,right:12,top:30,bottom:20,containLabel:true},
    legend:{data:["Programada (GTFS)","Salida (observada)"],textStyle:{color:th.mut},top:0},
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      formatter:p=>{const t=p[0].axisValue; let s=`${t}<br>`; p.forEach(x=>{if(x.value!=null)s+=`${x.marker}${x.seriesName}: <b>${Math.round(x.value)}</b><br>`;}); return s;}},
    xAxis:{type:"category",data:x,axisLabel:{color:th.mut,fontSize:9,interval:1},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:{type:"value",name:"despachos/hora",nameTextStyle:{color:th.mut,fontSize:10},axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    series:[
      {name:"Programada (GTFS)",type:"line",data:exigida,smooth:true,symbol:"none",lineStyle:{width:2.5,color:cssv("--warning"),type:"dashed"},itemStyle:{color:cssv("--warning")}},
      {name:"Salida (observada)",type:"line",data:salida,smooth:true,symbol:"none",lineStyle:{width:2,color:cssv("--live")},itemStyle:{color:cssv("--live")},areaStyle:{color:cssv("--live")+"18"}},
    ],
  },true);
  setTimeout(()=>freqChart.resize(),60);
  const dsel = ["L","S","D"].map(d=>`<b data-fd="${d}" style="cursor:pointer;padding:1px 7px;border-radius:5px;${d===dia?"background:var(--live-tint);color:var(--live);font-weight:700":"color:var(--muted)"}">${DL[d]}</b>`).join(" ");
  const sub=$("freq-sub");
  sub.innerHTML = `${comView?state.comuna+" · ":""}despachos/hora · salida vs programada &nbsp; ${dsel}`;
  sub.querySelectorAll("b[data-fd]").forEach(el=>el.onclick=()=>{ state.freqDia=el.dataset.fd; renderFreqChart(); });
}

function renderLineFreqChart(){
  // Panel superior de la vista LÍNEA: FRECUENCIA DE SALIDA EN TIEMPO REAL. Despacho = bus que sale de su
  // terminal a la ruta (capturador; ventana móvil de 60 min = buses/hora). Se superpone la frecuencia
  // EXIGIDA (GTFS) del día como referencia. La curva viva se dibuja hasta el bin actual.
  const card=$("lin-freq-panel"); if(!card) return;
  const lineActive = state.vista==="normal" && state.linea!=="TODAS";
  if(!lineActive){ card.style.display="none"; return; }
  card.style.display="";
  const L = state.linea, el=$("ch-lin-freq");
  // fb_lines = líneas cuyo feed en vivo el operador re-sirve CONGELADO (mismo reporte viejo repetido: sin
  // trip_id, posición y bearing estancados). No hay dato vivo útil; el histórico sí sirve. Avisarlo honesto.
  const _feedFrozen = ((DIA && DIA.fb_lines) || []).includes(L);
  const _sinId = _feedFrozen
    ? ` · <b style="color:var(--warn)" title="El operador re-sirve un reporte GPS viejo (misma posición repetida, sin identificador de viaje). No hay frecuencia ni ubicación en vivo; el histórico sí está disponible.">⚠ sin datos en vivo (feed del operador congelado)</b>` : "";
  const ser = (DIA && DIA.freq_trm_serie_lin && DIA.freq_trm_serie_lin[L]) || null;
  const b = (DIA && typeof DIA.bin==="number") ? DIA.bin : -1;
  if(!ser || b<0 || !CUMP || !CUMP.horas){
    if(linFreqChart){ try{linFreqChart.dispose();}catch(e){} linFreqChart=null; }
    // Feed congelado (fb_lines): el operador re-sirve un reporte viejo → sin dato vivo útil. Honesto:
    const _sig = _feedFrozen
      ? `El operador manda una <b style="color:var(--warn)">posición congelada</b> para esta línea (mismo reporte viejo<br>repetido, sin identificador de viaje). No hay frecuencia ni ubicación en vivo — el histórico sí está disponible.`
      : `sin despachos en tiempo real todavía para la línea ${L}`;
    if(el) el.innerHTML = `<div style="display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;height:100%;min-height:180px;text-align:center;color:var(--muted);font-size:12.5px;padding:0 16px"><span>${_feedFrozen?`Sin datos en vivo · línea ${L}`:`Aún sin despachos en tiempo real hoy · línea ${L}`}</span><span style="font-size:11.5px;line-height:1.5">${_sig}</span></div>`;
    $("lin-freq-sub").innerHTML = `línea ${L} · frecuencia de salida en tiempo real` + _sinId;
    return;
  }
  // Solo limpiar (quita el placeholder) al INICIALIZAR; si el chart ya existe, no borrar su canvas
  // (hacerlo lo dejaba huérfano y el gráfico salía en blanco al cambiar de línea).
  if(!linFreqChart){ if(el) el.innerHTML=""; linFreqChart = echarts.init(el); }
  const horas = CUMP.horas, dia = (DIA && DIA.dia_tipo) || "L";
  // curva viva: hasta el bin actual; cada bin YA es buses/hora (ventana 60 min). Usa :30 si ya llegó.
  // Anula los ceros ANTERIORES al primer despacho del día (bins no capturados: p.ej. el día del deploy).
  let first=-1; for(let k=0;k<=b&&k<ser.length;k++){ if(ser[k]>0){ first=k; break; } }
  const vivo = horas.map(h=>{ const i0=2*h, i1=2*h+1; if(i0>b) return null; if(first>=0 && i1<first) return null; const v=(i1<=b)?ser[i1]:ser[i0]; return (v==null)?null:v; });
  const exig = horas.map((h,idx)=>{ const p=CUMP.lineas[L]&&CUMP.lineas[L].prog&&CUMP.lineas[L].prog[dia]; return (p&&p[idx]!=null)?Math.round(p[idx]):null; });
  const th=TH(), x=horas.map(h=>h+"h");
  linFreqChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:8,right:12,top:30,bottom:20,containLabel:true},
    legend:{data:["Programada (GTFS)","Salida en vivo"],textStyle:{color:th.mut},top:0},
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      formatter:p=>{const t=p[0].axisValue; let s=`${t}<br>`; p.forEach(x=>{if(x.value!=null)s+=`${x.marker}${x.seriesName}: <b>${Math.round(x.value)}</b><br>`;}); return s;}},
    xAxis:{type:"category",data:x,axisLabel:{color:th.mut,fontSize:9,interval:1},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:{type:"value",name:"despachos/hora",nameTextStyle:{color:th.mut,fontSize:10},axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    series:[
      {name:"Programada (GTFS)",type:"line",data:exig,smooth:true,symbol:"none",lineStyle:{width:2.5,color:cssv("--warning"),type:"dashed"},itemStyle:{color:cssv("--warning")}},
      {name:"Salida en vivo",type:"line",data:vivo,smooth:true,symbol:"none",lineStyle:{width:2.4,color:cssv("--live")},itemStyle:{color:cssv("--live")},areaStyle:{color:cssv("--live")+"20"}},
    ],
  },true);
  setTimeout(()=>{ if(linFreqChart) linFreqChart.resize(); },60);
  const cur = (b>=0 && ser[b]!=null) ? ser[b] : 0;
  const sent = (DIA.freq_trm_sent_lin&&DIA.freq_trm_sent_lin[L]) || null;   // freq_trm no emite sentido -> null (sin split, ok)
  const sTxt = sent ? ` · <span style="color:var(--muted)">ida/regreso ${sent["0"]||0}/${sent["1"]||0}</span>` : "";
  $("lin-freq-sub").innerHTML = `línea ${L} · <b style="color:var(--live)">${Math.round(cur)}</b> buses/h en vivo (últ. 60 min)${sTxt} · vs programada GTFS` + _sinId;
}
function renderLineFreqHist(){
  // Panel derecho del tercer panel (vista línea): frecuencia de salida OBSERVADA (promedio histórico)
  // vs EXIGIDA (GTFS), despachos/hora, con selector de tipo de día. Comparación puramente histórica.
  const el=$("ch-lin-freqhist"); if(!el) return;
  const dselBox=$("lin-freqhist-daysel"), nn=$("lin-freqhist-narr");
  const lineActive = state.vista==="normal" && state.linea!=="TODAS";
  if(!lineActive) return;
  const dia = state.freqDia || "L";
  const DL = {L:"Laborable", S:"Sábado", D:"Domingo"};
  const cd = CUMP && CUMP.lineas && CUMP.lineas[state.linea];
  if(!cd || !cd.prog || !CUMP.horas || !BASE30){
    if(lineFreqHistChart){ try{lineFreqHistChart.dispose();}catch(e){} lineFreqHistChart=null; }
    el.innerHTML=`<div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:180px;text-align:center;color:var(--muted);font-size:12.5px;padding:0 16px">Sin frecuencia programada (GTFS) para esta línea.</div>`;
    if(dselBox) dselBox.innerHTML=""; if(nn) nn.innerHTML=""; return;
  }
  if(dselBox){
    dselBox.innerHTML = `<span style="font-size:11px;color:var(--muted);margin-right:2px">Día:</span>`+["L","S","D"].map(d=>`<b data-d="${d}" style="cursor:pointer;padding:2px 9px;border-radius:6px;font-size:11px;${d===dia?"background:var(--live-tint);color:var(--live);font-weight:700":"color:var(--muted)"}">${DL[d]}</b>`).join("");
    dselBox.querySelectorAll("b[data-d]").forEach(elx=>elx.onclick=()=>{ state.freqDia=elx.dataset.d; renderLineFreqHist(); });
  }
  const th=TH(), x=CUMP.horas.map(h=>h+"h");
  const fl=(BASE30[dia]&&BASE30[dia].freq_lin||{})[state.linea];
  const propia = CUMP.meta && cd.obs && cd.obs[dia] && cd.obs[dia].some(v=>v>0) ? cd.obs[dia] : null;   // mismo archivo y período que lo programado
  const salida=propia || CUMP.horas.map(h=>{ if(!fl) return null; const a=fl[2*h], b=fl[2*h+1]; return (a==null&&b==null)?null:Math.round(((a||0)+(b||0))*10)/10; });
  const exigida=cd.prog[dia]||[];
  if(!lineFreqHistChart){ el.innerHTML=""; lineFreqHistChart = echarts.init(el); }
  lineFreqHistChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:8,right:12,top:30,bottom:20,containLabel:true},
    legend:{data:["Programada (GTFS)","Salida (observada)"],textStyle:{color:th.mut},top:0},
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      formatter:p=>{let s=`${p[0].axisValue}<br>`; p.forEach(x=>{if(x.value!=null)s+=`${x.marker}${x.seriesName}: <b>${x.value}</b><br>`;}); return s;}},
    xAxis:{type:"category",data:x,axisLabel:{color:th.mut,fontSize:9,interval:1},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:{type:"value",name:"despachos/hora",nameTextStyle:{color:th.mut,fontSize:10},axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    series:[
      {name:"Programada (GTFS)",type:"line",data:exigida,smooth:true,symbol:"none",lineStyle:{width:2.5,color:cssv("--warning"),type:"dashed"},itemStyle:{color:cssv("--warning")}},
      {name:"Salida (observada)",type:"line",data:salida,smooth:true,symbol:"none",connectNulls:false,lineStyle:{width:2,color:cssv("--live")},itemStyle:{color:cssv("--live")},areaStyle:{color:cssv("--live")+"12"}},
    ],
  },true);
  setTimeout(()=>{ if(lineFreqHistChart) lineFreqHistChart.resize(); },60);
  if(nn) nn.innerHTML=`Línea ${state.linea} · ${DL[dia]}: <b style="color:#fbbf24">programada (GTFS)</b> vs <b style="color:var(--live)">salida observada</b> (${CUMP.periodo_obs||"promedio histórico"}), en despachos/hora. Donde la observada cae bajo la programada hay <b>subprestación</b>. Clic en el día para comparar.${notaCump(cd,dia)}`;
}
const fechaCL = f => f ? f.split("-").reverse().join("-") : "";
// Cumplimiento de la línea y lo que hay que saber antes de usarlo: días sin datos y programa que rige desde después de lo observado.
function notaCump(cd,dia){
  if(!CUMP.meta) return "";
  const a=cd.aviso&&cd.aviso[dia], v=CUMP.meta.programa_rige, m=CUMP.meta.meses||[]; let t="";
  if(a&&a.trazado) t+=`<br><b>Sin medir:</b> el trazado de la línea pasa dos veces por las mismas calles y los viajes no se pueden separar con seguridad.`;
  else if(a) t+=a.dias?`<br><b>Sin porcentaje de cumplimiento:</b> hay datos de la línea sólo en ${a.dias} de ${a.de} días (del ${fechaCL(a.desde)} al ${fechaCL(a.hasta)}). No se sabe si dejó de operar o de transmitir.`:`<br><b>Sin datos</b> de la línea en los ${a.de} días de este tipo.`;
  else if(cd.cumpl&&cd.cumpl[dia]!=null) t+=`<br>Se cumple el <b>${fmt1(cd.cumpl[dia])} %</b> de las salidas programadas, hora por hora en el promedio del período.`;
  if(v&&m.length&&v[0]>m[0]+"-15") t+=`<br>El programa con que se compara rige desde el ${fechaCL(v[0])}, después de iniciado el período observado.`;
  return t;
}
// Bloque 3 (vista línea): frecuencia observada EN VIVO por VARIANTE/recorrido (DIA.freq_trm_serie_var).
// Cada recorrido de la línea es una serie; permite ver el detalle fino (ej. la 40 = 401 + 40BP + 40GN).
let varObsCharts = {};   // recorrido -> instancia echarts (small-multiples, cacheadas)
function renderVarObserved(){
  const card=$("var-obs-panel"), grid=$("var-obs-grid"); if(!card||!grid) return;
  const lineActive = state.vista==="normal" && state.linea!=="TODAS";
  const fv=(DIA&&DIA.freq_trm_serie_var)||{};
  const bv=(BVAR&&BVAR.var)||{};
  const L=state.linea;
  // recorridos de la línea = los que tienen dato vivo O histórico
  const vars=[...new Set([...Object.keys(fv),...Object.keys(bv)])]
    .filter(k=>k.slice(0,2)===L && ((Array.isArray(fv[k])&&fv[k].some(x=>x>0)) || (bv[k]&&["L","S","D"].some(dt=>(bv[k][dt]||[]).some(x=>x>0)))))
    .sort();
  if(!lineActive || !vars.length || !CUMP || !CUMP.horas){ card.style.display="none"; return; }
  card.style.display="";
  // limpiar charts de recorridos que ya no aplican
  Object.keys(varObsCharts).forEach(r=>{ if(!vars.includes(r)){ try{varObsCharts[r].dispose();}catch(e){} delete varObsCharts[r]; const c=grid.querySelector(`[data-rec="${r}"]`); if(c) c.remove(); } });
  const b=(DIA&&typeof DIA.bin==="number")?DIA.bin:-1;
  const dia=(DIA&&DIA.dia_tipo)||"L";
  const horas=CUMP.horas, th=TH(), x=horas.map(h=>h+"h");
  let sinHist=0;
  vars.forEach(v=>{
    // serie viva (rolling buses/h hasta el bin) y serie histórica (slot[2h]+slot[2h+1])
    const sv=fv[v]||null;
    const vivo=horas.map(h=>{ if(!sv) return null; const i0=2*h,i1=2*h+1; if(i0>b) return null; const val=(i1<=b)?sv[i1]:sv[i0]; return (val==null)?null:val; });
    const hb=(bv[v]&&bv[v][dia])||null;
    const hist=horas.map(h=>{ if(!hb) return null; const a=hb[2*h],c=hb[2*h+1]; return (a==null&&c==null)?null:Math.round(((a||0)+(c||0))*10)/10; });
    const tieneHist=hb && hist.some(z=>z);
    if(!tieneHist) sinHist++;
    // tarjeta
    let cardEl=grid.querySelector(`[data-rec="${v}"]`);
    if(!cardEl){
      cardEl=document.createElement("div"); cardEl.dataset.rec=v;
      cardEl.className="widget"; cardEl.style.cssText="padding:0;background:var(--chip);border:1px solid var(--line2)";
      cardEl.innerHTML=`<div style="display:flex;align-items:baseline;gap:8px;padding:8px 10px 0"><b style="font-size:13px">${v}</b><span class="hint" data-note style="font-size:10.5px"></span></div><div data-ch style="height:150px"></div>`;
      grid.appendChild(cardEl);
    }
    cardEl.querySelector("[data-note]").innerHTML = tieneHist ? "en vivo vs histórico" : `<span style="color:#fbbf24">histórico en construcción</span>`;
    const chEl=cardEl.querySelector("[data-ch]");
    let ch=varObsCharts[v];
    if(!ch){ ch=echarts.init(chEl); varObsCharts[v]=ch; }
    const series=[];
    if(tieneHist) series.push({name:"histórico",type:"line",data:hist,smooth:true,symbol:"none",lineStyle:{width:2,color:cssv("--warning"),type:"dashed"},itemStyle:{color:cssv("--warning")}});
    series.push({name:"en vivo",type:"line",data:vivo,smooth:true,symbol:"none",connectNulls:false,lineStyle:{width:2.2,color:cssv("--live")},itemStyle:{color:cssv("--live")},areaStyle:{color:cssv("--live")+"14"}});
    ch.setOption({
      textStyle:{fontFamily:th.font,color:th.tx},
      grid:{left:6,right:8,top:22,bottom:16,containLabel:true},
      legend:{show:true,data:series.map(s=>s.name),textStyle:{color:th.mut,fontSize:9.5},top:0,right:4,itemWidth:14,itemHeight:8},
      tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx,fontSize:11},
        formatter:p=>{let s=`${p[0].axisValue}<br>`; p.forEach(q=>{if(q.value!=null)s+=`${q.marker}${q.seriesName}: <b>${Math.round(q.value)}</b><br>`;}); return s;}},
      xAxis:{type:"category",data:x,axisLabel:{color:th.mut,fontSize:8,interval:3},axisLine:{lineStyle:{color:th.axis}}},
      yAxis:{type:"value",axisLabel:{color:th.mut,fontSize:9},splitLine:{lineStyle:{color:th.grid}}},
      series,
    },true);
    setTimeout(()=>{ if(varObsCharts[v]) varObsCharts[v].resize(); },60);
  });
  const DL={L:"laborable",S:"sábado",D:"domingo"};
  $("var-obs-sub").innerHTML=`línea ${L} · ${vars.length} recorridos · despachos/hora · <b style="color:var(--live)">vivo</b> vs <b style="color:#fbbf24">histórico</b> (${DL[dia]})`;
  const nn=$("var-obs-narr");
  if(nn) nn.innerHTML=`Cada recorrido de la línea ${L} comparado consigo mismo: frecuencia <b style="color:var(--live)">en vivo</b> vs su <b style="color:#fbbf24">histórico</b> capturado (mismo vocabulario granular).`+
    (sinHist?` ${sinHist} recorrido(s) aún sin histórico comparable suficiente — se muestran solo en vivo, sin juzgar sub/sobreoferta.`:``);
}
// ==================== OBSERVATORIO DE INFRAESTRUCTURA ====================
function iflowCol(p){ return p>=200?cssv("--critical"):p>=100?cssv("--infra-pistabus"):p>=40?cssv("--c6"):cssv("--infra-none"); }
function ibrechaCol(s){ return s>=120?cssv("--critical"):s>=60?cssv("--c3"):s>=25?cssv("--warning"):cssv("--infra-none"); }
function ikpi(l,v,u,c){ return `<div class="kpi" style="border-color:${c}30"><div class="lab"><span class="ic-dot" style="background:${c};margin-right:6px;width:10px;height:10px;border-radius:3px;display:inline-block"></span>${l}</div><div class="val" style="color:${c};font-size:26px;margin-top:6px">${v}<span style="font-size:13px;color:var(--muted);font-weight:600"> ${u||""}</span></div></div>`; }
function iInitMap(){
  if(imap) return;
  imap=L.map("imap",{center:[CITY.lat0,CITY.lon0],zoom:12,zoomControl:true});
  L.layerGroup([L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",{maxNativeZoom:16,maxZoom:20,attribution:"Tiles © Esri"}),L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",{maxNativeZoom:16,maxZoom:20})]).addTo(imap);
}
function iClear(){ infraLayers.forEach(l=>{try{imap.removeLayer(l);}catch(e){}}); infraLayers=[]; }
function _ediagClear(){ ejeDiagLayers.forEach(l=>{try{imap.removeLayer(l);}catch(e){}}); ejeDiagLayers=[]; }
// DIAGNÓSTICO 'eslabones': dibuja los bloques que alimentan el conteo del eje seleccionado.
//   verde = sentido + (avanza s_eje) · rojo = sentido − · tamaño ∝ pulsos de bus reales · gris = bloque de OTRO eje (contexto → revela fugas)
function _renderEjeDiag(){
  _ediagClear();
  if(!EJEDIAG||!imap) return;
  const sel=state.infraSel, selName=sel&&sel.kind==="plangrp"?sel.name:null;
  const ei = selName!=null ? EJEDIAG.ejes.indexOf(selName) : -1;
  const B=EJEDIAG.blocks;
  let bb=null, maxP=1;
  if(ei>=0){ for(const b of B){ if(b[2]===ei){ maxP=Math.max(maxP,b[4]);
    if(!bb) bb=[b[0],b[0],b[1],b[1]]; else { bb[0]=Math.min(bb[0],b[0]);bb[1]=Math.max(bb[1],b[0]);bb[2]=Math.min(bb[2],b[1]);bb[3]=Math.max(bb[3],b[1]); } } } }
  const M=0.004;   // ~400 m de margen para ver los bloques vecinos (fugas)
  for(const b of B){
    const lat=b[0],lon=b[1],bi=b[2],ds=b[3],np_=b[4], mine=bi===ei;
    if(bb){ if(lat<bb[0]-M||lat>bb[1]+M||lon<bb[2]-M||lon>bb[3]+M) continue; } else if(!mine) continue;
    const col = mine ? (ds>0?cssv("--c1"):cssv("--critical")) : cssv("--infra-none");
    const r = mine ? 2.4+3.6*Math.sqrt(np_/maxP) : 2, op = mine?0.9:0.32;
    const cm=L.circleMarker([lat,lon],{radius:r,color:col,weight:mine?1:0.4,fillColor:col,fillOpacity:op,stroke:mine})
      .bindTooltip(`${EJEDIAG.ejes[bi]}${mine?(ds>0?" · sentido +":" · sentido −"):" · (otro eje)"} · ${np_.toLocaleString()} pulsos`,{sticky:true});
    cm.addTo(imap); ejeDiagLayers.push(cm);
  }
}
// «Entre qué calles» va un eje (pedido de Rodrigo, 24-oct-2026): el plan declarado trae desde/hasta por tramo (GCCP);
// el de red OSM trae `entre` = calles con nombre en sus extremos (`_infra_entre_calles.py`). Sin dato, cadena vacía.
function ejeEntre(name){
  const items=(INFRAE&&INFRAE.plan||[]).filter(p=>p.eje===name); if(!items.length) return "";
  const dh=items.filter(p=>p.desde||p.hasta).map(p=>`${p.desde||"?"} – ${p.hasta||"?"}`);
  if(dh.length) return [...new Set(dh)].slice(0,3).join(" · ")+(dh.length>3?" · …":"");
  const en=items.map(p=>p.entre).filter(e=>e&&(e[0]||e[1]));
  if(!en.length) return "";
  const [a,b]=en[0]; return a&&b ? `entre ${a} y ${b}` : `desde ${a||b}`;
}
// selección en el mapa: color propio que no usa ninguna capa (tipos, velocidad verde→rojo, flujo) + borde de contraste,
// y el resto de la red se atenúa; al cambiar de eje el mapa se encuadra en él
const ISEL=()=>cssv("--infra-sel")||"#ffffff";
const ISELHALO=()=>cssv("--infra-sel-borde")||"#0b1220";
function iHighlight(segs, tip){
  if(!segs||!segs.length) return;
  iPoly(segs,ISELHALO(),13,null,null,null,0.85);
  iPoly(segs,ISEL(),7,null,null,tip,1);
  const key=JSON.stringify(segs[0]&&segs[0][0]);
  if(imap._iselKey!==key){ imap._iselKey=key;
    const b=L.latLngBounds(segs.flat().map(c=>[c[1],c[0]]));
    if(b.isValid()) imap.fitBounds(b,{padding:[40,40],maxZoom:16}); }
}
function iPoly(segs,color,weight,dash,onClick,tip,opacity){
  // segs = lista de segmentos [[[lon,lat],...],...] → multi-polilínea (no conecta tramos disjuntos)
  const latlngs=segs.map(seg=>seg.map(c=>[c[1],c[0]]));
  const pl=L.polyline(latlngs,{color,weight,opacity:opacity==null?.92:opacity,dashArray:dash||null,lineCap:"round"}).addTo(imap);
  if(tip) pl.bindTooltip(tip,{sticky:true}); if(onClick) pl.on("click",onClick); infraLayers.push(pl); return pl;
}
window.__isel=function(kind,key){
  if(kind==="plan") state.infraSel={kind:"plan",e:INFRAE.plan[+key]};
  else if(kind==="efec") state.infraSel={kind:"efec",e:(INFRAE.efectivos||[])[+key]};
  else { const c=INFRAE.corredores.find(x=>x.nm===decodeURIComponent(key)); if(c) state.infraSel={kind:"cor",c}; }
  renderInfra();
};
function infraStrip(){
  // Tira de KPI plan-céntrica (trabajamos solo con el Plan). Los km por tipo usan los MISMOS colores
  // que el mapa y la leyenda → lectura coherente.
  const t=INFRAE.agg_tipo||{};
  const km1=v=>(v==null?0:(Math.round(v*10)/10));
  const proy=(INFRAE.total_km-INFRAE.km_operacion);
  const kel=$("infra-kpis"); kel.className="";   // grilla auto-fit por estilo (xl:grid-cols-8 no está en el tw.css compilado)
  kel.style.display="grid"; kel.style.gap="12px"; kel.style.gridTemplateColumns="repeat(auto-fit,minmax(135px,1fr))";
  // Data-driven: los KPIs "Red plan / En operación / En proyecto" solo tienen sentido si HAY obras en proyecto
  // (el plan difiere de lo que ya opera). Sin proyecto (p.ej. Temuco: plan=operación, 0 en proyecto) las tres
  // cifras son redundantes y confunden → se colapsan a un único indicador honesto.
  const hayPlan = proy > 0.1;
  const fijos = hayPlan ? [
    ["Red plan",INFRAE.total_km,"km",cssv("--text-hi")],
    ["En operación",INFRAE.km_operacion,"km",cssv("--good")],
    ["En proyecto",km1(proy),"km",cssv("--warning")],
  ] : [
    ["Red con transporte público",INFRAE.km_operacion,"km",cssv("--good")],
  ];
  if(SHOW_EFECTIVOS) fijos.push(["Ejes efectivos",INFRAE.km_efectivo||0,"km",IEFECT]);
  // km por tipo de infraestructura (solo los presentes), mismos colores que el mapa
  const porTipo=Object.entries(t).filter(([,v])=>v>0.05).sort((a,b)=>b[1]-a[1])
    .map(([k,v])=>[k,km1(v),"km",ITIPO[k]||cssv("--infra-none")]);
  kel.innerHTML=fijos.concat(porTipo).map(k=>ikpi(...k)).join("");
}
// Banderita: marca el ESLABÓN PICO (dónde se mide el flujo del corredor) del eje seleccionado. El flujo
// no es parejo a lo largo del eje (los buses entran y viran); acá se reporta el punto más cargado.
function _renderFlujoMarker(){
  if(!imap || !FLUJOEJES || !FLUJOEJES.ejes) return;
  const sel=state.infraSel; if(!sel || sel.kind!=="plangrp") return;
  const fe=FLUJOEJES.ejes[sel.name]; if(!fe) return;
  [["mk1",(fe.lbl&&fe.lbl[0]),fe.s1],["mk2",(fe.lbl&&fe.lbl[1]),fe.s2]].forEach(([k,dlbl,ser])=>{
    const mk=fe[k]; if(!mk||mk.length!==2) return;
    const pk=(ser&&ser.L)?Math.round(Math.max(...ser.L)):0; if(!pk) return;
    const html=`<div style="transform:translate(-50%,-100%);white-space:nowrap;font:700 11px system-ui;color:#04211d;background:var(--live,#34E1C4);padding:2px 7px;border-radius:9px;box-shadow:0 1px 5px rgba(0,0,0,.45);border:1px solid rgba(0,0,0,.25)">📍 ${pk} <span style="font-weight:500">b/h ${dlbl||""}</span></div>`;
    const m=L.marker([mk[0],mk[1]],{icon:L.divIcon({className:"flujo-mk",html,iconSize:[0,0],iconAnchor:[0,0]}),interactive:true,zIndexOffset:1000}).addTo(imap);
    m.bindTooltip(`Medición: <b>eslabón pico</b> del corredor${dlbl?(" · "+dlbl):""} · <b>${pk}</b> b/h.<br>El flujo varía a lo largo del eje; acá está el punto más cargado.`,{direction:"top",sticky:true});
    infraLayers.push(m);
  });
}
function renderInfra(){
  if(!INFRAE){ $("infra-kpis").innerHTML='<div class="sub" style="color:var(--muted);padding:20px">Cargando red de infraestructura…</div>'; return; }
  iInitMap();
  infraStrip();
  // Trabajamos SOLO con el Plan: se ocultan las pestañas (Realidad/Brechas) y el toggle de día.
  state.infraSub="plan";
  const subEl=$("infra-sub"); if(subEl) subEl.style.display="none";
  const diaEl=$("infra-dia"); if(diaEl) diaEl.style.display="none";
  $("infra-sub-hint").textContent="infraestructura declarada";
  iClear();
  renderInfraPlan();
  _renderFlujoMarker();
  _ediagClear();
  if(state.ejeDiag){ _renderEjeDiag();
    const selN=state.infraSel&&state.infraSel.kind==="plangrp"?state.infraSel.name:null;
    const lg=$("infra-legend");
    if(lg) lg.innerHTML = `<span style="font-size:11.5px;color:var(--text-mid);font-weight:600">🔍 Eslabones${selN?" · "+selN:""}:</span>`+
      `<span style="display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--muted)"><i class="ic-dot" style="background:#34E1C4"></i>sentido +</span>`+
      `<span style="display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--muted)"><i class="ic-dot" style="background:#f87171"></i>sentido −</span>`+
      `<span style="display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--muted)"><i class="ic-dot" style="background:#64748b"></i>otro eje</span>`+
      `<span style="font-size:11px;color:var(--text-lo)">tamaño ∝ pulsos de bus</span>`;
    if(!selN){ const nr=$("infra-narr"); if(nr) nr.innerHTML=`<b>Diagnóstico de eslabones activo</b>: seleccioná un eje (lista o mapa) para ver los bloques que alimentan su conteo — sentido y pulsos reales de bus. Los bloques grises son de ejes vecinos (revela fugas entre corredores colineales).`; }
  }
  if(!imap._ifit){ const bb=INFRAE.bbox; imap.fitBounds([[bb[1],bb[0]],[bb[3],bb[2]]]); imap._ifit=1; }
  setTimeout(()=>{ if(imap) imap.invalidateSize(); },90);
  renderInfraDetail(state.infraSel);
}
const ISUB=`text-transform:uppercase;letter-spacing:.11em;font-size:10px;font-weight:600;color:var(--dim);padding:10px 11px 4px`;
function iSwatch(tipos){   // indicador de tipo en el slot .ln (mismo lugar que el nº de línea en Operación)
  const ts=Object.keys(tipos);
  if(ts.length===1) return `<span class="ln" style="min-width:26px"><i style="background:${ITIPO[ts[0]]||'#64748b'};width:14px;height:4px;border-radius:2px;display:inline-block;vertical-align:middle"></i></span>`;
  return `<span class="ln" style="min-width:26px;display:inline-flex;gap:2px;justify-content:flex-end;align-items:center">${ts.slice(0,3).map(t=>`<i style="background:${ITIPO[t]||'#64748b'};width:6px;height:6px;border-radius:50%;display:inline-block"></i>`).join("")}</span>`;
}
// ---- capas nuevas del mapa de infra: velocidad (verde→rojo) y flujo direccional (cintas offset) ----
function _ejeVelRep(nm){                 // v50 representativa (mediana horas de servicio) del eje
  const ve=VELEJE&&VELEJE.ejes&&VELEJE.ejes[nm]; if(!ve||!ve.vel) return null;
  const xs=ve.vel.filter((v,h)=>v!=null&&h>=6&&h<=22).sort((a,b)=>a-b);
  return xs.length?xs[Math.floor(xs.length/2)]:null;
}
function _velColor(v){                    // verde (rápido) → rojo (lento)
  if(v==null) return cssv("--infra-none");
  const t=Math.max(0,Math.min(1,(v-8)/20)); return `hsl(${Math.round(t*120)},68%,44%)`;
}
function _ejeVelVal(nm){                   // velocidad a mapear: media (normal) o día crítico (estabilidad)
  const ve=VELEJE&&VELEJE.ejes&&VELEJE.ejes[nm];
  if(state.velCrit && ve && ve.vcrit!=null) return ve.vcrit;
  return _ejeVelRep(nm);
}
function _ejeFlowPk(nm){                   // pico de flujo por sentido del eje
  const fe=FLUJOEJES&&FLUJOEJES.ejes&&FLUJOEJES.ejes[nm]; if(!fe) return null;
  const mx=a=>Math.max(0,...(a&&a.L||[0]));
  return { s1:mx(fe.s1), s2:mx(fe.s2), tot:mx(fe.tot), ow:!!fe.ow };
}
const _MXc=111320*Math.cos(CITY.lat0*Math.PI/180), _MYc=110540;
function _offsetRing(pts, side, innerM, outerM){   // anillo (polígono) offset perpendicular al centerline
  const n=pts.length; if(n<2) return null;
  const per=[];
  for(let i=0;i<n;i++){ const a=pts[Math.max(0,i-1)], b=pts[Math.min(n-1,i+1)];
    let dx=(b[0]-a[0])*_MXc, dy=(b[1]-a[1])*_MYc; const L=Math.hypot(dx,dy)||1; dx/=L; dy/=L;
    per.push([side*dy, -side*dx]); }               // perpendicular unitaria (metros)
  const off=m=>pts.map((p,i)=>[ p[1]+per[i][1]*m/_MYc, p[0]+per[i][0]*m/_MXc ]);  // [lat,lon]
  return off(innerM).concat(off(outerM).reverse());
}
function _drawFlowRibbon(segs, side, flow, col, onClick, tip){   // cinta de ancho ∝ flujo a un lado del eje
  if(!(flow>0)) return;
  const w=Math.min(6+flow*0.55, 170);              // ancho en metros
  segs.forEach(seg=>{ if(seg.length<2) return;
    const ring=_offsetRing(seg, side, 4, 4+w); if(!ring) return;
    const pg=L.polygon(ring,{stroke:false,fillColor:col,fillOpacity:0.6,smoothFactor:1.2}).addTo(imap);
    if(tip) pg.bindTooltip(tip,{sticky:true}); if(onClick) pg.on("click",onClick); infraLayers.push(pg); });
}
function renderInfraPlan(){
  const P=INFRAE.plan, EF=SHOW_EFECTIVOS?(INFRAE.efectivos||[]):[];
  // agrupar los ejes del plan por NOMBRE (Colón, Carrera… aparecen varias veces con distintos tramos/tipos)
  const groups={};
  P.forEach(e=>{ const g=groups[e.eje]||(groups[e.eje]={eje:e.eje,km:0,tipos:{},estados:{}});
    g.km+=e.km; g.tipos[e.tipo]=(g.tipos[e.tipo]||0)+e.km; g.estados[e.estado]=(g.estados[e.estado]||0)+1; });
  const GA=Object.values(groups).sort((a,b)=>b.km-a.km);
  const selName=state.infraSel&&state.infraSel.kind==="plangrp"?state.infraSel.name:null;
  const selEf=state.infraSel&&state.infraSel.kind==="efec"?state.infraSel.e:null;
  // MAPA: modo Tipo (infra) / Velocidad (verde→rojo) / Flujo (cintas direccionales). Selección resalta el eje.
  const MM=state.infraMapMode||"tipo";
  const clk=e=>()=>{state.infraSel={kind:"plangrp",name:e.eje};renderInfra();};
  const hay=!!(selName||selEf), dimOp=0.28;                     // con un eje elegido, el resto queda tenue
  const tipE=e=>{ const en=ejeEntre(e.eje); return `${e.eje}${en?" · "+en:""}`; };
  if(MM==="flujo"){
    P.forEach(e=>{ const on=selName===e.eje; iPoly(e.segs,cssv("--infra-mixto"),on?2.2:1.3,null,clk(e),tipE(e),hay&&!on?0.25:0.55); });
    P.forEach(e=>{ const pk=_ejeFlowPk(e.eje); if(!pk||pk.tot<=0) return;
      const fe=FLUJOEJES.ejes[e.eje], lb=fe&&fe.lbl||["",""];
      // una cinta por CADA sentido con flujo>0: una-vía dibuja una sola (da igual s1 o s2); bidireccional, ambas
      _drawFlowRibbon(e.segs,+1,pk.s1,iflowCol(pk.s1),clk(e),`${e.eje} · ${Math.round(pk.s1)} b/h ${lb[0]}`);
      _drawFlowRibbon(e.segs,-1,pk.s2,iflowCol(pk.s2),clk(e),`${e.eje} · ${Math.round(pk.s2)} b/h ${lb[1]}`); });
  } else if(MM==="vel"){
    P.forEach(e=>{ const on=selName===e.eje; const v=_ejeVelVal(e.eje);
      iPoly(e.segs,_velColor(v),on?7:5,null,clk(e),`${tipE(e)}${v!=null?" · "+Math.round(v)+" km/h":" · sin dato"}`,hay&&!on?dimOp:null); });
  } else {
    P.forEach(e=>{ const on=selName===e.eje; iPoly(e.segs,ITIPO[e.tipo]||cssv("--infra-none"),on?7:(e.tipo==="Corredor"?5:4.2),e.estado!=="Operación"?"6 7":null,clk(e),`${tipE(e)} · ${e.tipo} · ${e.km} km · ${e.estado}`,hay&&!on?dimOp:null); });
  }
  if(MM==="tipo") EF.forEach(e=>{ const on=selEf===e; iPoly(e.segs,IEFECT,on?7.5:5.5,null,()=>{state.infraSel={kind:"efec",e};renderInfra();},`${e.eje} · efectivo · ${e.km} km`,hay&&!on?dimOp:0.95); });
  // el elegido, encima de todo y en su color propio
  if(selName){ const segs=P.filter(e=>e.eje===selName).flatMap(e=>e.segs); const en=ejeEntre(selName); iHighlight(segs, `${selName}${en?" · "+en:""}`); }
  else if(selEf) iHighlight(selEf.segs, `${selEf.eje} · efectivo`);
  else imap._iselKey=null;
  // LEYENDA + narrativa según el modo del mapa
  const tAgg=INFRAE.agg_tipo||{};
  const lg=$("infra-legend");
  if(MM==="vel"){
    const hasCrit=VELEJE&&Object.values(VELEJE.ejes||{}).some(e=>e.vcrit!=null);
    lg.innerHTML=`<span style="font-size:12px;color:var(--muted)">Velocidad ${state.velCrit?"día crítico":"media"} (física, laborable):</span>`+
      `<span class="grad" style="display:inline-block;height:9px;width:150px;border-radius:5px;background:linear-gradient(90deg,hsl(0,68%,44%),hsl(60,68%,44%),hsl(120,68%,44%))"></span>`+
      `<span style="display:inline-flex;gap:26px;font-size:11px;color:var(--muted)"><i style="font-style:normal">≤8 km/h</i><i style="font-style:normal">28+</i></span>`+
      (hasCrit?`<span class="seg" style="padding:2px"><b data-vc="0" class="${!state.velCrit?'on':''}" style="font-size:11px;padding:4px 9px">media</b><b data-vc="1" class="${state.velCrit?'on':''}" style="font-size:11px;padding:4px 9px">día crítico</b></span>`:"");
    lg.querySelectorAll('[data-vc]').forEach(b=>b.onclick=()=>{ state.velCrit=b.dataset.vc==="1"; renderInfra(); });
    $("infra-narr").innerHTML = state.velCrit
      ? `<b>Velocidad en día crítico · HORA PUNTA</b> por eje (percentil 15 de los días, 7-9 y 17-19 h). Comparar con <b>media</b> revela la <b>robustez</b>: un corredor segregado casi no cae; uno mixto colapsa en punta (rojo). Clic para su curva.`
      : `<b>Velocidad operativa media por eje</b> (v50 física). <span style="color:hsl(120,68%,44%)">Verde</span> = fluido · <span style="color:hsl(0,68%,44%)">rojo</span> = lento.${hasCrit?' Alterná a <b>día crítico</b> para ver estabilidad.':''}`;
  } else if(MM==="flujo"){
    lg.innerHTML=[[">=200",cssv("--critical")],["100–199",cssv("--infra-pistabus")],["40–99",cssv("--c6")],["<40",cssv("--infra-none")]].map(([l,c])=>`<span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><i class="ic-dot" style="background:${c}"></i>${l} b/h</span>`).join("")+`<span style="font-size:11px;color:var(--text-lo)">ancho ∝ flujo · una cinta por sentido (2 lados = bidireccional)</span>`;
    $("infra-narr").innerHTML=`<b>Flujo de buses por eje</b> (pico horario, histórico laborable). El <b>ancho</b> de la cinta es proporcional al flujo; se dibuja <b>a un lado por sentido</b> — un solo lado = una vía, ambos = bidireccional. Clic para el detalle.`;
  } else {
    lg.innerHTML=Object.entries(ITIPO).filter(([k])=>k!=="—" && (tAgg[k]||0)>0.05).map(([k,c])=>`<span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><i class="ic-dot" style="background:${c}"></i>${k}</span>`).join("")+`<span style="font-size:12px;color:var(--muted)">╌ en proyecto</span>`+(EF.length?`<span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><i class="ic-dot" style="background:${IEFECT}"></i>Efectivo (real)</span>`:"");
    { const _p=(INFRAE.total_km-INFRAE.km_operacion);
      $("infra-narr").innerHTML=(_p>0.1
        ? `<b>Plan de infraestructura declarada</b>: ${GA.length} ejes (${INFRAE.km_operacion} km en operación · ${_p.toFixed(1)} en proyecto). Color por <b>tipo</b> de infraestructura; punteado = proyectado.`
        : `<b>Red con transporte público</b>: ${GA.length} ejes · ${INFRAE.km_operacion} km. Color por <b>tipo</b> de infraestructura.`
      )+(EF.length?` En <span style="color:${IEFECT}">magenta</span>, los <b>ejes efectivos</b>, ${INFRAE.km_efectivo||0} km.`:""); }
  }
  $("infra-list-title").textContent="Ejes del plan"; $("infra-list-hint").textContent=`${GA.length} ejes · ${INFRAE.total_km} km`;
  // LISTA: mismo formato que las líneas del modo Operación (.litem/.ln/.nm), agrupada por nombre → cada fila = un link a la ficha del eje.
  const kmR=v=>`<span style="margin-left:auto;font-family:var(--font-data);font-size:11.5px;color:var(--muted);white-space:nowrap;padding-left:8px">${v.toFixed(1)} km</span>`;
  let html=GA.map(g=>`<div class="litem${selName===g.eje?" active":""}" data-eje="${encodeURIComponent(g.eje)}">${iSwatch(g.tipos)}<span class="nm">${g.eje}</span>${kmR(g.km)}</div>`).join("");
  if(EF.length) html+=`<div style="${ISUB}">Ejes efectivos</div>`+EF.map((e,i)=>`<div class="litem${selEf===e?" active":""}" data-efec="${i}"><span class="ln" style="min-width:26px"><i style="background:${IEFECT};width:14px;height:4px;border-radius:2px;display:inline-block;vertical-align:middle"></i></span><span class="nm">${e.eje}</span>${kmR(e.km)}</div>`).join("");
  const L=$("infra-list"); L.innerHTML=html;
  L.querySelectorAll(".litem[data-eje]").forEach(el=>el.onclick=()=>{ state.infraSel={kind:"plangrp",name:decodeURIComponent(el.dataset.eje)}; renderInfra(); });
  L.querySelectorAll(".litem[data-efec]").forEach(el=>el.onclick=()=>{ state.infraSel={kind:"efec",e:EF[+el.dataset.efec]}; renderInfra(); });
}
function renderInfraFlujo(sub){
  const dia=state.infraDia, selNm=state.infraSel&&state.infraSel.kind==="cor"?state.infraSel.c.nm:null;
  let C=INFRAE.corredores.map(c=>({...c,_pico:Math.max(...(c.flujo[dia]||[0]))}));
  const brechaSet=INFRAE.corredores.filter(c=>c.cov<0.30 && Math.max(...(c.flujo.L||[0]))>=8);
  if(sub==="brechas"){ C=C.filter(c=>c.cov<0.30 && c._pico>=8).sort((a,b)=>b.brecha-a.brecha); }
  else C.sort((a,b)=>b._pico-a._pico);
  C.forEach(c=>{ const on=selNm===c.nm, col=sub==="brechas"?ibrechaCol(c.brecha):iflowCol(c._pico), p=c._pico;
    const w = p>=200?6.5 : p>=100?4.5 : p>=40?2.8 : 1.4;   // grosor por flujo → los menores adelgazan
    const op = on?1 : (p<40?0.4 : p<100?0.75 : 0.95);       // los de bajo flujo se atenúan → legible
    iPoly(c.segs,col,on?w+3:w,null,()=>{state.infraSel={kind:"cor",c};renderInfra();},`${c.nm} · pico ${Math.round(p)} b/h · ${c.vel} km/h · infra ${Math.round(c.cov*100)}%`,op); });
  $("infra-legend").innerHTML= sub==="brechas"
    ? `<span style="font-size:12px;color:var(--muted)">Color = severidad (flujo × déficit de infra × lentitud) · grosor = flujo</span>`
    : [[">=200",cssv("--critical")],["100–199",cssv("--infra-pistabus")],["40–99",cssv("--c6")],["<40",cssv("--infra-none")]].map(([l,c])=>`<span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><i class="ic-dot" style="background:${c}"></i>${l} b/h</span>`).join("");
  $("infra-narr").innerHTML= sub==="brechas"
    ? `<b>Brechas</b>: ${C.length} ${CITY.voz.ejePlur} con operación intensa y baja cobertura de infraestructura exclusiva — prioridades de inversión. Clic para ver su perfil horario.`
    : `<b>Operación real</b> (histórico, ${DL2(dia)}): flujo de buses/hora por ${CITY.voz.ejeSing}. Color/grosor = pico de flujo. Clic para ver la curva.`;
  $("infra-list-title").textContent= sub==="brechas"?"Brechas (prioridades)":`${CITY.voz.EjePlur} por flujo`;
  $("infra-list-hint").textContent=`${C.length} ${CITY.voz.ejePlur} · ${DL2(dia)}`;
  $("infra-list").innerHTML=C.map(c=>{ const col=sub==="brechas"?ibrechaCol(c.brecha):iflowCol(c._pico);
    return `<div class="icard${selNm===c.nm?" sel":""}" onclick="__isel('cor','${encodeURIComponent(c.nm).replace(/'/g,'%27')}')"><span class="nm"><span class="ic-dot" style="background:${col};margin-right:6px"></span>${c.nm}</span><span class="mt">${Math.round(c._pico)} b/h${sub==="brechas"?` · ${Math.round(c.cov*100)}%`:""}</span></div>`; }).join("");
}
function DL2(d){ return {L:"laborable",S:"sábado",D:"domingo"}[d]||d; }
// #1+#3 — velocidad operativa del corredor por hora (v50) + banda de dispersión p15–p85 (física, v_1km)
function _renderInfraVel(ejeName){
  const wrap=$("infra-vel-wrap"), ve=VELEJE&&VELEJE.ejes&&VELEJE.ejes[ejeName];
  if(!wrap) return;
  if(!ve || !ve.vel || !ve.vel.some(v=>v!=null)){ wrap.style.display="none"; return; }
  wrap.style.display="";
  const th=TH(), col=(getComputedStyle(document.documentElement).getPropertyValue('--live').trim()||'#34E1C4');
  const horas=[...Array(24).keys()].filter(h=>h>=5&&h<=23), x=horas.map(h=>h+"h");
  const v50=horas.map(h=>ve.vel[h]), v15=horas.map(h=>ve.v15[h]), v85=horas.map(h=>ve.v85[h]);
  const band=horas.map((h,i)=>(v85[i]!=null&&v15[i]!=null)?Math.round((v85[i]-v15[i])*10)/10:null);
  // POR SENTIDO (cuerpo central del eje): si hay datos, dos curvas — una por dirección de circulación
  const sd=ve.sent, lbl=ve.lbl||["sentido +","sentido −"];
  const hasSent = sd && ["s1","s2"].some(k=>sd[k]&&sd[k].vel&&sd[k].vel.some(v=>v!=null));
  if(!infraVelChart) infraVelChart=echarts.init($("infra-chart-vel"));
  let series, legend={show:false}, tipFmt, top=14;
  if(hasSent){
    const S=["s1","s2"], SC=[cssv("--c1"),cssv("--critical")];
    series=S.map((k,i)=> (sd[k]&&sd[k].vel) ? {name:lbl[i]||("sentido "+(i?"−":"+")),type:"line",smooth:true,symbol:"none",
        connectNulls:true,data:horas.map(h=>sd[k].vel[h]),lineStyle:{width:2.6,color:SC[i]},itemStyle:{color:SC[i]}} : null).filter(Boolean);
    legend={data:series.map(s=>s.name),textStyle:{color:th.mut,fontSize:10},top:0}; top=28;
    tipFmt=p=>{ if(!p||!p.length) return ""; let s=`${p[0].axisValue} · km/h`;
      p.forEach(z=>{ if(z.value!=null) s+=`<br><span style="color:${z.color}">●</span> ${z.seriesName}: <b>${Math.round(z.value)}</b>`; }); return s; };
  } else {
    series=[
      {name:"_base",type:"line",data:v15,stack:"b",lineStyle:{opacity:0},symbol:"none",silent:true,areaStyle:{opacity:0},tooltip:{show:false}},
      {name:"_band",type:"line",data:band,stack:"b",lineStyle:{opacity:0},symbol:"none",silent:true,areaStyle:{color:col,opacity:0.12},tooltip:{show:false}},
      {name:"v50",type:"line",data:v50,smooth:true,symbol:"none",lineStyle:{width:2.6,color:col},itemStyle:{color:col}}
    ];
    tipFmt=p=>{const q=p.find(z=>z.seriesName==="v50"); if(!q||q.value==null) return p[0].axisValue;
      const i=horas.indexOf(parseInt(p[0].axisValue)); return `${p[0].axisValue}<br><b>${Math.round(q.value)}</b> km/h (mediana)<br>p15–p85: ${v15[i]}–${v85[i]} km/h`;};
  }
  infraVelChart.setOption({textStyle:{fontFamily:th.font,color:th.tx},grid:{left:8,right:12,top,bottom:20,containLabel:true},
    legend,
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},formatter:tipFmt},
    xAxis:{type:"category",data:x,axisLabel:{color:th.mut,fontSize:9,interval:1},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:{type:"value",name:"km/h",nameTextStyle:{color:th.mut,fontSize:10},axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    series},true);
  setTimeout(()=>{if(infraVelChart)infraVelChart.resize();},60);
}
// #2 — excesos de velocidad sostenidos por línea × mes (barras apiladas)
function _renderInfraExc(ejeName){
  const wrap=$("infra-exc-wrap"), ve=VELEJE&&VELEJE.ejes&&VELEJE.ejes[ejeName], meses=(VELEJE&&VELEJE.meses)||[];
  if(!wrap) return;
  const lines = ve&&ve.exc ? Object.keys(ve.exc) : [];
  if(!lines.length || !meses.length){ wrap.style.display="none"; return; }
  wrap.style.display="";
  const th=TH();
  const PAL=["--c1","--c2","--c3","--c4","--c5","--c6","--c7","--c8","--c9","--c10"].map(cssv);
  const tot=L=>meses.reduce((s,m)=>s+((ve.exc[L]||{})[m]||0),0);
  const ord=lines.slice().sort((a,b)=>tot(b)-tot(a)).slice(0,10);
  const xlbl=meses.map(m=>m.slice(5)+"/"+m.slice(2,4));
  const series=ord.map((L,i)=>({name:"L"+L,type:"bar",stack:"exc",barMaxWidth:26,
    data:meses.map(m=>(ve.exc[L]||{})[m]||0),itemStyle:{color:PAL[i%PAL.length]}}));
  if(!infraExcChart) infraExcChart=echarts.init($("infra-chart-exc"));
  infraExcChart.setOption({textStyle:{fontFamily:th.font,color:th.tx},grid:{left:8,right:12,top:30,bottom:18,containLabel:true},
    legend:{data:series.map(s=>s.name),textStyle:{color:th.mut,fontSize:10},top:0,type:"scroll"},
    tooltip:{trigger:"axis",axisPointer:{type:"shadow"},backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      order:"valueDesc",valueFormatter:v=>v?v+" excesos":"—"},
    xAxis:{type:"category",data:xlbl,axisLabel:{color:th.mut,fontSize:9,interval:0},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:{type:"value",name:"excesos",nameTextStyle:{color:th.mut,fontSize:10},axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    series},true);
  setTimeout(()=>{if(infraExcChart)infraExcChart.resize();},60);
}
// #4 — VELOCIDAD A LO LARGO DEL EJE: perfil territorial (X = km desde el extremo km0) por período del día.
// Ventana física corta (~400 m): revela DÓNDE cae la velocidad (cuellos) a lo largo del eje, no solo el promedio.
const _PERF_PER=[["pam","Punta AM",cssv("--infra-pistabus")],["mediodia","Mediodía",cssv("--c6")],["ppm","Punta PM",cssv("--critical")],["fuera","Fuera punta",cssv("--infra-mixto")]];
function _perfN(sd){ let n=0; for(const p in sd) (sd[p]||[]).forEach(r=>n+=r[4]||0); return n; }
// suaviza el ruido bin-a-bin del perfil (media móvil ponderada 1-2-1, respeta huecos y conserva los cuellos)
function _smooth(a){ return a.map((v,i)=>{ if(v==null) return null; const l=a[i-1],r=a[i+1];
  let s=2*v,w=2; if(l!=null){s+=l;w++;} if(r!=null){s+=r;w++;} return Math.round(s/w*10)/10; }); }
function _renderInfraPerfil(ejeName){
  const wrap=$("infra-perfil-wrap"), ve=VELEJE&&VELEJE.ejes&&VELEJE.ejes[ejeName], pf=ve&&ve.perfil;
  if(!wrap) return;
  const sents = pf&&pf.sent ? Object.keys(pf.sent).filter(k=>pf.sent[k]&&Object.keys(pf.sent[k]).length) : [];
  if(!sents.length){ wrap.style.display="none"; return; }
  wrap.style.display="";
  const lbl=ve.lbl||["sentido +","sentido −"];
  const sentName=k=>k==="s1"?(lbl[0]||"sentido +"):(lbl[1]||"sentido −");
  if(!state.perfilSent || !sents.includes(state.perfilSent))
    state.perfilSent = sents.slice().sort((a,b)=>_perfN(pf.sent[b])-_perfN(pf.sent[a]))[0];
  const sk=state.perfilSent, sd=pf.sent[sk];
  // toggle de sentido (misma dirección que las flechas del flujo)
  $("infra-perfil-sent").innerHTML = sents.map(k=>`<b data-ps="${k}" class="${k===sk?'on':''}">${sentName(k)}</b>`).join("");
  $("infra-perfil-sent").querySelectorAll("[data-ps]").forEach(el=>el.onclick=()=>{ state.perfilSent=el.dataset.ps; _renderInfraPerfil(ejeName); });
  // referencia del km 0 (orientación del eje)
  const card=pf.ref0&&pf.ref0.card, len=pf.len_km;
  $("infra-perfil-ref").innerHTML = `<b>km 0</b> = extremo <b>${card||"—"}</b>${len!=null?` · eje de <b>${len} km</b>`:""} · el sentido “${sentName(sk)}” avanza ${sk==="s1"?"según":"contra"} el kilometraje`;
  // eje X = unión ordenada de km de los períodos mostrados
  const kmset=new Set(); _PERF_PER.forEach(([p])=>{ (sd[p]||[]).forEach(r=>kmset.add(r[0])); });
  const xs=[...kmset].sort((a,b)=>a-b), th=TH();
  const series=_PERF_PER.map(([p,nm,col])=>{
    const m={}; (sd[p]||[]).forEach(r=>m[r[0]]=r[1]);
    const data=_smooth(xs.map(k=>m[k]!=null?m[k]:null));
    return data.some(v=>v!=null) ? {name:nm,type:"line",smooth:true,symbol:"none",connectNulls:true,data,
      lineStyle:{width:(p==="ppm"||p==="pam")?2.6:1.8,color:col},itemStyle:{color:col}} : null;
  }).filter(Boolean);
  if(!infraPerfilChart) infraPerfilChart=echarts.init($("infra-chart-perfil"));
  infraPerfilChart.setOption({textStyle:{fontFamily:th.font,color:th.tx},grid:{left:8,right:14,top:28,bottom:36,containLabel:true},
    legend:{data:series.map(s=>s.name),textStyle:{color:th.mut,fontSize:10},top:0},
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      formatter:p=>{ if(!p||!p.length) return ""; let s=`km ${p[0].axisValue}`;
        p.forEach(z=>{ if(z.value!=null) s+=`<br>${z.marker}${z.seriesName}: <b>${Math.round(z.value)}</b> km/h`; }); return s; }},
    xAxis:{type:"category",data:xs.map(k=>k.toFixed(1)),name:"km desde el extremo "+(card||"km0"),nameLocation:"middle",nameGap:22,
      nameTextStyle:{color:th.mut,fontSize:10},axisLabel:{color:th.mut,fontSize:9},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:{type:"value",name:"km/h",nameTextStyle:{color:th.mut,fontSize:10},axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    series},true);
  setTimeout(()=>{if(infraPerfilChart)infraPerfilChart.resize();},60);
}
// cada gráfico del eje lleva arriba de qué eje y entre qué calles se trata (con el color de la selección del mapa)
function _tagEje(name){
  const en=ejeEntre(name);
  ["infra-vel-wrap","infra-perfil-wrap","infra-exc-wrap"].forEach(id=>{ const w=$(id); if(!w) return;
    let t=w.querySelector(".infra-eje-tag");
    if(!t){ t=document.createElement("div"); t.className="infra-eje-tag";
      t.style.cssText="margin:14px 0 -8px;font-size:11.5px;font-weight:600;color:var(--tx)"; w.insertBefore(t,w.firstChild); }
    t.innerHTML=`<span style="display:inline-block;width:12px;height:4px;border-radius:2px;background:${ISEL()};vertical-align:middle;margin-right:6px"></span>${name}${en?`<span style="font-weight:400;color:var(--text-mid)"> · ${en}</span>`:""}`; });
}
function renderInfraDetail(sel){
  const empty=$("infra-detail-empty"), chartEl=$("infra-chart");
  if(empty && !empty.dataset.def) empty.dataset.def=empty.innerHTML;
  if(sel && sel.kind==="efec"){
    const e=sel.e; if(chartEl)chartEl.style.display="none";
    if(empty){ empty.style.display=""; empty.innerHTML=`<b style="color:${IEFECT}">${e.eje}</b> — corredor <b>efectivo</b> (${e.km} km). Trazo de dónde circulan los buses; su <b>flujo horario de buses/h</b> aparecerá aquí cuando se procese el barrido físico por segmento.`; }
    $("infra-detail-title").textContent=e.eje; $("infra-detail-sub").innerHTML=`corredor efectivo · ${e.km} km`; $("infra-detail-narr").innerHTML=""; return;
  }
  if(sel && sel.kind==="plangrp"){
    const items=(INFRAE.plan||[]).filter(p=>p.eje===sel.name);
    const km=items.reduce((s,p)=>s+p.km,0);
    const porTipo={}; items.forEach(p=>porTipo[p.tipo]=(porTipo[p.tipo]||0)+p.km);
    const estados=[...new Set(items.map(p=>p.estado))];
    const tiposTxt=Object.entries(porTipo).sort((a,b)=>b[1]-a[1]).map(([t,k])=>`<span style="color:${ITIPO[t]||'#64748b'}">${t}</span> ${k.toFixed(1)}km`).join(" · ");
    const enT=ejeEntre(sel.name);
    $("infra-detail-title").innerHTML=`<span style="display:inline-block;width:12px;height:4px;border-radius:2px;background:${ISEL()};vertical-align:middle;margin-right:7px"></span>${sel.name}${enT?`<span style="font-weight:500;color:var(--text-mid)"> · ${enT}</span>`:""}`;
    $("infra-detail-sub").innerHTML=`${Object.keys(porTipo).join(" · ")} · <b>${km.toFixed(1)} km</b> · ${estados.join(", ")}`;
    const fe=FLUJOEJES&&FLUJOEJES.ejes&&FLUJOEJES.ejes[sel.name];
    if(fe){
      if(empty)empty.style.display="none"; if(chartEl)chartEl.style.display="";
      const th=TH(), horas=[...Array(24).keys()].filter(h=>h>=5&&h<=23), x=horas.map(h=>h+"h");
      const series=[["s1",(fe.lbl&&fe.lbl[0])||"sentido A",cssv("--c6")],["s2",(fe.lbl&&fe.lbl[1])||"sentido B",cssv("--c3")]].map(([k,nm,col])=>({
        name:nm,type:"line",smooth:true,symbol:"none",connectNulls:false,
        data:horas.map(h=>(fe[k]&&fe[k].L&&fe[k].L[h])?Math.round(fe[k].L[h]):null),
        lineStyle:{width:2.4,color:col},itemStyle:{color:col},areaStyle:{color:col+"14"}}))
        .filter(s=>s.data.some(v=>v!=null&&v>0));   // una-vía: no dibujar el sentido sin flujo
      if(!infraChart) infraChart=echarts.init($("infra-chart"));
      infraChart.setOption({textStyle:{fontFamily:th.font,color:th.tx},grid:{left:8,right:12,top:28,bottom:20,containLabel:true},
        legend:{data:series.map(s=>s.name),textStyle:{color:th.mut,fontSize:10},top:0},
        tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},formatter:p=>{let s=`${p[0].axisValue}<br>`;p.forEach(q=>{if(q.value!=null)s+=`${q.marker}${q.seriesName}: <b>${q.value}</b> b/h<br>`;});return s;}},
        xAxis:{type:"category",data:x,axisLabel:{color:th.mut,fontSize:9,interval:1},axisLine:{lineStyle:{color:th.axis}}},
        yAxis:{type:"value",name:"buses/hora",nameTextStyle:{color:th.mut,fontSize:10},axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
        series},true);
      setTimeout(()=>{if(infraChart)infraChart.resize();},60);
      const pk=Math.max(...(fe.tot&&fe.tot.L||[0]));
      $("infra-detail-narr").innerHTML=`Flujo de buses/hora ${fe.ow?"(<b>una vía</b>)":"por sentido"} en <b>${sel.name}</b>${enT?` (${enT})`:""}, medido en el <b>eslabón más cargado</b> del corredor (📍 en el mapa) — el flujo no es parejo a lo largo del eje. Histórico laborable · por expedición. Pico <b>${Math.round(pk)}</b> b/h. Infra: ${tiposTxt}.`;
    } else {
      if(chartEl)chartEl.style.display="none";
      if(empty){ empty.style.display="";
        empty.innerHTML=`<div style="text-align:left;line-height:1.7">`
          +Object.entries(porTipo).sort((a,b)=>b[1]-a[1]).map(([t,k])=>`<div><i class="ic-dot" style="background:${ITIPO[t]||'#64748b'};margin-right:7px"></i><b>${t}</b> · ${k.toFixed(1)} km</div>`).join("")
          +`<div style="margin-top:8px;color:var(--muted)">Estado: ${estados.join(", ")} · ${items.length} tramo${items.length>1?"s":""}</div>`
          +`<div style="margin-top:10px;color:var(--muted)">Sin flujo GPS en este eje: lo sirven líneas fuera del perímetro del AVL (p. ej. intercomunales a Lota/Coronel).</div></div>`; }
      $("infra-detail-narr").innerHTML="";
    }
    _renderInfraVel(sel.name);
    _renderInfraPerfil(sel.name);
    _renderInfraExc(sel.name);
    _tagEje(sel.name);
    return;
  }
  if(!sel || sel.kind!=="cor"){ if(empty){empty.style.display="";empty.innerHTML=empty.dataset.def;} if(chartEl)chartEl.style.display="none";
    $("infra-detail-title").textContent="Detalle del eje"; $("infra-detail-sub").textContent="elegí un eje a la izquierda"; $("infra-detail-narr").innerHTML=""; return; }
  if(empty)empty.style.display="none"; if(chartEl)chartEl.style.display="";
  const c=sel.c;
  $("infra-detail-title").textContent=c.nm;
  $("infra-detail-sub").innerHTML=`${c.lines} líneas · <b style="color:${c.vel<15?'#fb7185':'#34d399'}">${c.vel} km/h</b> · infra exclusiva ${Math.round(c.cov*100)}%`;
  const th=TH(), horas=[...Array(24).keys()].filter(h=>h>=5&&h<=23), x=horas.map(h=>h+"h");
  const series=[["L","Laborable",cssv("--c6")],["S","Sábado",cssv("--infra-pistabus")],["D","Domingo",cssv("--infra-mixto")]].map(([k,nm,col])=>({
    name:nm,type:"line",smooth:true,symbol:"none",connectNulls:false,
    data:horas.map(h=>(c.flujo[k]&&c.flujo[k][h])?Math.round(c.flujo[k][h]):null),
    lineStyle:{width:k==="L"?2.6:1.8,color:col},itemStyle:{color:col},areaStyle:k==="L"?{color:col+"18"}:undefined}));
  if(!infraChart) infraChart=echarts.init($("infra-chart"));
  infraChart.setOption({textStyle:{fontFamily:th.font,color:th.tx},grid:{left:8,right:12,top:28,bottom:20,containLabel:true},
    legend:{data:["Laborable","Sábado","Domingo"],textStyle:{color:th.mut,fontSize:10},top:0},
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},formatter:p=>{let s=`${p[0].axisValue}<br>`;p.forEach(q=>{if(q.value!=null)s+=`${q.marker}${q.seriesName}: <b>${q.value}</b> b/h<br>`;});return s;}},
    xAxis:{type:"category",data:x,axisLabel:{color:th.mut,fontSize:9,interval:1},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:{type:"value",name:"buses/hora",nameTextStyle:{color:th.mut,fontSize:10},axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    series},true);
  setTimeout(()=>{ if(infraChart) infraChart.resize(); },60);
  $("infra-detail-narr").innerHTML=`Flujo horario de buses en <b>${c.nm}</b>.`+(c.cov<0.30&&c.vel<15?` <b style="color:#fb7185">Brecha crítica</b>: alto flujo, poca infraestructura y baja velocidad.`:"");
}
function renderExcesos(){
  const el = $("excesos-list"); if(!el) return;
  const exc = (DIA && DIA.excesos_lin) ? DIA.excesos_lin : {};
  const L = state.linea !== "TODAS" ? state.linea : null;
  const card = $("excesos-card");
  if(L){
    // En vista por línea, los excesos son el 10º KPI de la tira superior -> el panel se oculta.
    if(card) card.style.display = "none";
    return;
  }
  if(card) card.style.display = "";
  const C = state.comuna !== "TODAS" ? state.comuna : null;
  const comLines = C ? new Set(CLIN[C]||[]) : null;
  const sorted = Object.entries(exc).filter(e=>e[1]>0 && (!comLines || comLines.has(e[0]))).sort((a,b)=>b[1]-a[1]);
  if(!sorted.length){ el.innerHTML='<div style="text-align:center;padding:18px 0;color:var(--mut)">Sin episodios registrados hoy</div>'; return; }
  const total = sorted.reduce((s,e)=>s+e[1],0);
  // rótulo «vía rápida»: episodios en vías con límite señalizado > 80 km/h (autopistas), donde esa velocidad puede
  // estar permitida. El exceso se cuenta igual; el rótulo sólo dice dónde ocurrió.
  const excVR = (DIA && DIA.excesos_lin_vr) ? DIA.excesos_lin_vr : {};
  const totVR = sorted.reduce((s,e)=>s+(excVR[e[0]]||0),0);
  const _vrTxt = totVR ? ` · ${totVR} en vía rápida` : "";
  $("excesos-sub").textContent = C ? `≥70 km/h sostenidos · ${total} episodios${_vrTxt} · ${C}` : `≥70 km/h sostenidos · ${total} episodios hoy${_vrTxt} (velocidad física, no instantánea)`;
  const max = sorted[0][1];
  el.innerHTML = sorted.map(([ln,n])=>{
    const emp = empresaDe(ln);
    const nm = emp ? `<span class="lncode">${ln}</span> ${emp}` : `<span class="lncode">${ln}</span>`;
    const w = Math.round(n/max*100);
    const col = n>=5 ? _tok('--alert') : _tok('--warn');
    const vr = excVR[ln]||0;
    const vrTag = vr ? `<span title="Episodios en vías con límite señalizado sobre 80 km/h (autopista), donde esa velocidad puede estar permitida" style="margin-left:6px;font-size:10px;color:var(--muted)">${vr===n?"todos":vr} en vía rápida</span>` : "";
    return `<div class="kcr kcr--lin">`+
      `<div class="kcr-nm">${nm}${vrTag}<span class="kcr-vp" style="color:${col}">${n}</span></div>`+
      `<div class="kcr-row"><div class="kcr-bar"><div class="kcr-fill" style="width:${w}%;background:${col}"></div></div></div></div>`;
  }).join("");
}

function _smooth(arr, w){
  if(!w||w<2) return arr;
  const out=[];
  for(let i=0;i<arr.length;i++){
    let s=0,n=0;
    for(let j=Math.max(0,i-Math.floor(w/2));j<=Math.min(arr.length-1,i+Math.floor(w/2));j++){
      if(arr[j]!=null){s+=arr[j];n++;}
    }
    out.push(n>0?Math.round(s/n*10)/10:null);
  }
  return out;
}
let _vcMarker=null;
function _vcClearMarker(){ if(_vcMarker&&lmap){lmap.removeLayer(_vcMarker);_vcMarker=null;} }
function renderVelCiclo(){
  const card=$("velciclo-card"); if(!card) return;
  const lineView = state.vista==="normal" && state.linea!=="TODAS";
  if(!lineView||!VCICLO){card.style.display="none";_vcClearMarker();return;}
  const ld=VCICLO.lineas[state.linea];
  if(!ld){card.style.display="none";_vcClearMarker();return;}
  card.style.display="";
  if(!vcChart) vcChart=echarts.init($("ch-velciclo"));
  const ida=ld.ida, reg=ld.regreso;
  const iKm=ida?ida.km:[], rKm=reg?reg.km:[];
  const iCoords=ida?ida.coords:[], rCoords=reg?reg.coords:[];
  const iV=ida?_smooth(ida.vel[vcPer]||[],vcSm):[];
  const rV=reg?_smooth(reg.vel[vcPer]||[],vcSm):[];
  const maxKm=Math.max(iKm.length?iKm[iKm.length-1]:0,rKm.length?rKm[rKm.length-1]:0);
  vcChart.setOption({
    tooltip:{trigger:"axis",formatter:p=>{
      let s=`<b>${p[0].axisValueLabel} km</b>`;
      p.forEach(x=>{if(x.value!=null)s+=`<br>${x.marker}${x.seriesName}: ${x.value} km/h`;});
      return s;
    }},
    legend:{data:["Ida","Regreso"],textStyle:{color:TH().mut,fontSize:11},top:0,right:10},
    grid:{left:40,right:16,top:30,bottom:28},
    xAxis:{type:"category",data:iKm.length>=rKm.length?iKm:rKm,axisLabel:{interval:0,formatter:v=>v%5===0||v==0?v+"":"",color:TH().mut,fontSize:10},name:"km del ciclo",nameLocation:"center",nameGap:18,nameTextStyle:{color:TH().mut,fontSize:10}},
    yAxis:{type:"value",name:"km/h",nameTextStyle:{color:TH().mut,fontSize:10},axisLabel:{color:TH().mut,fontSize:10},splitLine:{lineStyle:{color:TH().grid}},min:0},
    series:[
      {name:"Ida",type:"line",data:iV,symbol:"none",lineStyle:{width:2,color:cssv("--live")},itemStyle:{color:cssv("--live")},connectNulls:false},
      {name:"Regreso",type:"line",data:rV,symbol:"none",lineStyle:{width:2,color:cssv("--warn")},itemStyle:{color:cssv("--warn")},connectNulls:false},
    ],
  },true);
  vcChart.off("updateaxispointer"); vcChart.off("globalout");
  vcChart.on("updateaxispointer",function(e){
    if(!lmap||!e.axesInfo||!e.axesInfo.length) return;
    const idx=e.axesInfo[0].value;
    const c = (iCoords[idx]) || (rCoords[idx]);
    if(!c){_vcClearMarker();return;}
    if(_vcMarker) _vcMarker.setLatLng([c[0],c[1]]);
    else { _vcMarker=L.circleMarker([c[0],c[1]],{radius:8,color:"#fff",fillColor:cssv("--critical"),fillOpacity:1,weight:2}).addTo(lmap); }
  });
  vcChart.on("globalout",_vcClearMarker);
  setTimeout(()=>vcChart.resize(),60);
  $("vc-sub").textContent=`km/h vs km · línea ${state.linea} · ${VCICLO.labels[vcPer]||vcPer}`;
}
function drawExcesosMap(){
  if(!coverLayer||state.mapMode!=="exc") return;
  coverLayer.clearLayers();
  const geo=(DIA&&DIA.excesos_geo)?DIA.excesos_geo:[];
  if(!geo.length){setCoverLegend("exc");return;}
  const fL=state.linea!=="TODAS"?state.linea:null;
  const fC=state.comuna!=="TODAS"?state.comuna:null;
  let filtered=geo.filter(e=>e[3]<=110);   // descartar artefactos GPS (vel imposible para bus)
  if(fL) filtered=filtered.filter(e=>e[2]===fL);
  if(fC) filtered=filtered.filter(e=>inComuna(e[0],e[1]));
  if(!filtered.length){setCoverLegend("exc");return;}
  for(const e of filtered){
    const kmh=e[3], col=kmh>=100?cssv("--critical"):kmh>=85?cssv("--critical"):cssv("--warning");
    L.circleMarker([e[0],e[1]],{radius:5,color:col,fillColor:col,fillOpacity:0.8,weight:1})
      .bindTooltip(`<b>⚠ ${kmh} km/h</b><br>Línea ${e[2]}`+(e[4]===1?`<br><span style="opacity:.8">en vía rápida (límite señalizado sobre 80 km/h)</span>`:""),{direction:"top"})
      .addTo(coverLayer);
  }
  setCoverLegend("exc");
}

function ensureMap(){
  if(lmap) return;
  lmap = L.map("lmap",{center:[CITY.lat0,CITY.lon0],zoom:11,zoomControl:true});
  // Base OSCURA (centro de mando) por defecto: CARTO Dark Matter. Sobre ella resaltan
  // el recorrido coloreado por velocidad y los paraderos (datos "neón").
  const oscuro = L.layerGroup([L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",{maxNativeZoom:16,maxZoom:20,attribution:"Tiles © Esri"}),L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",{maxNativeZoom:16,maxZoom:20})]).addTo(lmap);
  const sat = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,attribution:"Imagery © Esri"});
  const calles = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",{maxNativeZoom:19,maxZoom:20,attribution:"Tiles © Esri"});
  const etiquetas = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}",{maxZoom:19});
  L.control.layers({"Oscuro":oscuro,"Satélite":sat,"Calles":calles},{"Vías y etiquetas":etiquetas},{collapsed:true,position:"topright"}).addTo(lmap);
  comunaLayer = L.layerGroup().addTo(lmap);
  routeLayer = L.layerGroup().addTo(lmap);
  stopLayer = L.layerGroup().addTo(lmap);
  coverCanvas = L.canvas({padding:0.5});
  coverLayer = L.layerGroup().addTo(lmap);
  liveCanvas = L.canvas({padding:0.5});
  liveLayer = L.layerGroup().addTo(lmap);
  if(window.ResizeObserver) new ResizeObserver(()=>lmap.invalidateSize()).observe($("lmap"));
}
/* ---------- filtro espacial por comuna (point-in-polygon) ---------- */
const comunaGeom = name => { const f=(GEO.features||[]).find(x=>x.properties.name===name); return f&&f.geometry; };
let _cgName=null,_cgGeom=null,_cgBox=null;
function _setComuna(){
  if(_cgName===state.comuna) return;
  _cgName=state.comuna; _cgGeom=state.comuna==="TODAS"?null:comunaGeom(state.comuna); _cgBox=null;
  if(_cgGeom){ let a=180,b=90,c=-180,d=-90;
    const polys=_cgGeom.type==="Polygon"?[_cgGeom.coordinates]:_cgGeom.coordinates;
    polys.forEach(p=>p[0].forEach(k=>{a=Math.min(a,k[0]);b=Math.min(b,k[1]);c=Math.max(c,k[0]);d=Math.max(d,k[1]);}));
    _cgBox=[a,b,c,d]; }
}
function pipRing(x,y,r){ let inside=false; for(let i=0,j=r.length-1;i<r.length;j=i++){
  const xi=r[i][0],yi=r[i][1],xj=r[j][0],yj=r[j][1];
  if(((yi>y)!==(yj>y)) && (x<(xj-xi)*(y-yi)/(yj-yi)+xi)) inside=!inside; } return inside; }
function inComuna(lat,lon){
  _setComuna();
  if(!_cgGeom||!_cgBox) return true;
  if(lon<_cgBox[0]||lon>_cgBox[2]||lat<_cgBox[1]||lat>_cgBox[3]) return false;
  const polys=_cgGeom.type==="Polygon"?[_cgGeom.coordinates]:_cgGeom.coordinates;
  for(const poly of polys){ if(pipRing(lon,lat,poly[0])){ let hole=false;
    for(let h=1;h<poly.length;h++) if(pipRing(lon,lat,poly[h])){hole=true;break;}
    if(!hole) return true; } }
  return false;
}

/* buses operando AHORA (GTFS-RT vía live.json, posiciones ya snapeadas a la ruta) */
const MXc = 111320*Math.cos(CITY.lat0*Math.PI/180);
function chileHour(){ try{ if(LIVE&&LIVE.snapshot_utc){ return (new Date(LIVE.snapshot_utc).getUTCHours()+20)%24; } }catch(e){} return (new Date().getUTCHours()+20)%24; }
function nearTerminal(lat,lon,L){ const tl=TLIN[L]; if(!tl||!tl.puntos) return false;
  for(const t of tl.puntos){ if(t.tipo!=="terminal") continue; const dy=(lat-t.lat)*110540, dx=(lon-t.lon)*MXc; if(dx*dx+dy*dy<=150*150) return true; } return false; }
const semColor = r => r==null?cssv("--nodata"): r>=0.7?cssv("--good"): r>=0.4?cssv("--warning"):cssv("--critical");
function renderOpNow(){
  const card=$("opnow-card"); if(!card) return;
  card.style.display="none"; return;   // ELIMINADO: recuadro "En calle/terminal/detenidos" (no sincronizado con los gauges de arriba, redundante)
  const isLine=state.linea!=="TODAS", isCom=state.comuna!=="TODAS";
  if(state.vista!=="normal" || !LIVE || !LIVE.buses || (!isLine && !isCom)){ card.style.display="none"; return; }
  card.style.display="";
  const h=chileHour();
  let buses=LIVE.buses.filter(b=>b[2]);                       // con línea = en servicio
  if(isLine) buses=buses.filter(b=>b[2]===state.linea);
  if(isCom)  buses=buses.filter(b=>inComuna(b[0],b[1]));
  let calle=0,term=0,ruta=0; const byLine={};
  buses.forEach(b=>{ const mv=b[4];
    if(mv) calle++; else if(nearTerminal(b[0],b[1],b[2])) term++; else ruta++;
    byLine[b[2]]=(byLine[b[2]]||0)+1; });
  const operando=calle+term+ruta;
  const key = isLine ? `TODAS|${state.linea}` : `${state.comuna}|TODAS`;
  const hist=((((T.cells||{})[key]||{}).horas)||[])[h];
  const exp = hist&&hist.b ? hist.b : null;
  const ratio = exp ? operando/exp : null;
  $("opnow-title").textContent = isLine ? `Operación en tiempo real · Línea ${state.linea}` : `Operación en tiempo real · ${state.comuna}`;
  const rect=(l,v,s,col)=>`<div class="kpi"><div class="lab">${l}</div><div class="val"${col?` style="color:${col}"`:""}>${v}</div><div class="sub">${s}</div></div>`;
  let rects = rect("En calle (operando)", calle, "buses en movimiento", cssv("--live"))
    + rect("En terminal", term, "parados en cabecera", cssv("--violet"))
    + rect("Detenidos en ruta", ruta, "semáforo / taco");
  if(isCom) rects = rect("Líneas operando", Object.keys(byLine).length, `de ${(CLIN[state.comuna]||[]).length} que operan aquí`, cssv("--ref")) + rects;
  $("opnow-rects").innerHTML = rects;
  // semáforo SOLO en vista de línea (su flota está toda afuera => instante ≈ hora). En comuna el
  // histórico cuenta los buses distintos de TODA la hora (de paso) y el ratio instantáneo sesga bajo.
  const sem=$("opnow-semaforo");
  if(isLine && ratio!=null){ const c=semColor(ratio); sem.style.cssText=`margin-left:auto;background:${c}22;color:${c}`;
    sem.textContent = ratio>=0.7?`● normal (${Math.round(ratio*100)}%)`:ratio>=0.4?`▲ bajo (${Math.round(ratio*100)}%)`:`▲ muy bajo (${Math.round(ratio*100)}%)`; }
  else if(isCom){ const _ref=cssv("--ref"); sem.style.cssText=`margin-left:auto;background:${_ref}22;color:${_ref}`; sem.textContent=`${Object.keys(byLine).length} líneas activas`; }
  else { sem.style.cssText=`margin-left:auto;background:${cssv("--text-mid")}22;color:${cssv("--text-mid")}`; sem.textContent="sin referencia"; }
  // desglose por línea (vista comuna)
  if(isCom){ const rows=Object.entries(byLine).sort((a,b)=>b[1]-a[1]);
    $("opnow-lines").innerHTML = `<div class="hint" style="margin-bottom:4px">Buses operando ahora por línea</div>`+
      rows.map(([l,c])=>`<span style="display:inline-block;margin:2px 6px 2px 0;padding:2px 7px;border-radius:999px;background:var(--track);font-size:11px"><b style="font-family:var(--mono)">${l}</b> ${c}</span>`).join("");
  } else $("opnow-lines").innerHTML="";
  const ref = exp ? (isLine ? ` · típico a las ${h}h ≈ <b>${fmt1(exp)}</b> buses (laborable)` : ` · en una hora laborable circulan ≈ <b>${fmt1(exp)}</b> buses distintos por la comuna`) : "";
  $("opnow-narr").innerHTML = `<b>${operando}</b> buses con servicio ahora${ref}. "En calle" = en movimiento; "en terminal" = parados en cabecera (no es falla); "detenidos en ruta" = semáforo o taco.`;
}
function loadLive(){
  fetch(LIVE_URL+"?t="+Date.now(),{cache:"no-store"}).then(r=>r.json())
    .then(d=>{ LIVE=d; _comGPSdata=null; drawLiveBuses(); renderOpNow();
      if(state.vista==="normal"){
        renderLiveExtras();
        if(state.comuna!=="TODAS" && DIA && BASE30) renderLiveKPIs();
      }
    }).catch(()=>{});
}
// F3: extender L.Canvas para dibujar buses orientados por rumbo (chevron) en lugar de círculos.
// Mantiene UNA sola capa canvas (mismo perf que circleMarker) y conserva tooltips/eventos.
if(typeof L!=="undefined" && !L.Canvas.prototype._updateBusArrow){
  L.Canvas.include({
    _updateBusArrow(layer){
      if(!this._drawing || layer._empty()) return;
      const p = layer._point, ctx = this._ctx, r = layer._radius, o = layer.options;
      const brg = (o.brg||0) * Math.PI/180;
      ctx.save(); ctx.translate(p.x, p.y);
      if(o.mv){
        // chevron orientado: triángulo con muesca trasera, punta apunta al rumbo
        ctx.rotate(brg);
        ctx.beginPath();
        ctx.moveTo(0, -r*1.8);            // punta
        ctx.lineTo(r*1.05, r*1.2);        // ala derecha
        ctx.lineTo(0, r*0.4);             // muesca
        ctx.lineTo(-r*1.05, r*1.2);       // ala izquierda
        ctx.closePath();
      } else {
        // detenido: círculo compacto (sin rumbo)
        ctx.beginPath(); ctx.arc(0, 0, r*0.9, 0, Math.PI*2);
      }
      this._fillStroke(ctx, layer);
      ctx.restore();
    }
  });
}
const BusMarker = (typeof L!=="undefined") ? L.CircleMarker.extend({
  options: { brg:0, mv:1 },
  _updatePath(){ this._renderer._updateBusArrow(this); }
}) : null;

function drawLiveBuses(){
  if(!liveLayer) return;
  liveLayer.clearLayers();
  const badge=$("live-count");
  if(!LIVE || !LIVE.buses){ if(badge) badge.textContent="geo en línea"; return; }
  let n=0, t0=performance.now();
  LIVE.buses.forEach(b=>{
    const lat=b[0], lon=b[1], ln=b[2], spd=b[3], mv=b[4], brg=b[5]||0;
    if(!ln) return;                                      // sin línea = fuera de servicio -> no es "operando"
    if(state.linea!=="TODAS" && ln!==state.linea) return;
    if(!inComuna(lat,lon)) return;                       // en vista de comuna, solo los de la comuna
    n++;
    // F3: chevron orientado por rumbo; mv=0 → punto compacto sin rotar
    new BusMarker([lat,lon],{renderer:liveCanvas, radius: mv?3.6:2.8, weight:0,
      fillColor: mv?cssv("--c6"):cssv("--c3"), fillOpacity: mv?0.95:0.7, brg, mv})
      .bindTooltip(
        `<b>Línea ${ln||"—"}</b> · ${spd} km/h${mv?"":" · detenido"}`+
        (mv?`<br><span style="color:var(--dim);font-size:10.5px">rumbo ${Math.round(brg)}°</span>`:""),
        {direction:"top"}).addTo(liveLayer);
  });
  if(badge) badge.textContent = n>0 ? (NF.format(n)+" buses operando ahora") : "sin buses en vivo";
  // F1: pill resumen en la barra de comunas
  const hdr = $("hdr-live"); if(hdr) hdr.textContent = n>0 ? NF.format(n) : "—";
  // F2: pill grande en topbar (count-up suave)
  const big = $("hdr-live-big");
  if(big){
    const prev = parseInt(big.dataset.v || "0", 10) || 0;
    animateNumber(t => { big.textContent = t; }, prev, n, 700, v=>NF.format(Math.round(v)));
    big.dataset.v = n;
  }
}

// F5: a11y — promover spans/divs clickeables a controles navegables por teclado.
// .ctab, .litem, .rank-row, .seg b son spans/divs con onclick → ahora con role/tabindex/keydown.
const _A11Y_SEL = ".ctab,.litem,.rank-row,.seg > b";
function a11yEnhance(root){
  const apply = el => {
    if(!el || el.nodeType!==1 || el.dataset.a11y) return;
    el.dataset.a11y = "1";
    el.setAttribute("role","button");
    el.setAttribute("tabindex","0");
    el.addEventListener("keydown", ev=>{
      if(ev.key==="Enter" || ev.key===" " || ev.key==="Spacebar"){
        ev.preventDefault(); el.click();
      }
    });
  };
  if(root && root.nodeType===1){
    if(root.matches && root.matches(_A11Y_SEL)) apply(root);    // el nodo mismo (cuando addedNodes ES el .ctab)
    root.querySelectorAll && root.querySelectorAll(_A11Y_SEL).forEach(apply);
  } else {
    document.querySelectorAll(_A11Y_SEL).forEach(apply);
  }
}
// Observer global: enhancea elementos nuevos automáticamente cuando los buildXxx los pintan.
if(typeof MutationObserver!=="undefined"){
  new MutationObserver(muts=>{
    for(const m of muts) for(const n of m.addedNodes){
      if(n.nodeType===1) a11yEnhance(n);
    }
  }).observe(document.documentElement, {childList:true, subtree:true});
}

// F2: "actualizado hace Xs" calculado del snapshot del feed (live.json o dia.json)
function tickLiveAge(){
  const el = $("live-age"); if(!el) return;
  // priorizar el snapshot real del feed RT (vehicle ts → live.json.snapshot_utc), fallback al dia.snapshot
  const iso = (typeof LIVE!=="undefined" && LIVE && LIVE.snapshot_utc)
    || (typeof DIA!=="undefined" && DIA && DIA.snapshot)
    || null;
  if(!iso){ el.textContent = "—"; return; }
  const age = Math.max(0, Math.floor((Date.now() - Date.parse(iso))/1000));
  el.textContent = age<60 ? `${age}s` : age<3600 ? `${Math.floor(age/60)}m ${age%60}s` : `${Math.floor(age/3600)}h`;
}

/* ---------- KPI territorial: cobertura / acceso / espera / NSE (choropleth) ---------- */
const accColor  = m => `hsl(${120-120*Math.min(m/12,1)},72%,50%)`;        // verde 0min -> rojo 12+
const waitColor = m => m==null ? "#7f1d1d" : `hsl(${120-120*Math.min(m/6,1)},72%,50%)`;   // verde 0-3min -> amarillo 3-6min -> rojo 6+ (espera al próximo bus por manzana)
const daccColor = v => v==null ? "#475569" : `hsl(${1.2*Math.max(0,Math.min(v,100))},70%,50%)`;   // % destinos alcanzables: rojo bajo -> verde alto
const tbiColor  = v => v==null ? "#475569" : `hsl(${120-1.2*Math.max(0,Math.min(v,100))},75%,50%)`; // intensidad transbordo: verde 0 -> rojo 100
const labColor  = v => v==null ? "#475569" : `hsl(${1.2*Math.max(0,Math.min(v,100))},70%,50%)`;   // % empleo alcanzable SIN transbordo (Censo): rojo bajo -> verde alto
const cobColor  = v => v==null ? "#475569" : `hsl(${1.2*Math.max(0,Math.min(v,100))},70%,50%)`;   // Cobertura estática: % de la manzana a <=300 m de la red (rojo bajo -> verde alto)
const ofColor   = b => (b==null||b<=0) ? "#7f1d1d" : `hsl(${120*Math.min(b/30,1)},70%,50%)`;       // Cobertura oferta: buses/hora combinados (rojo 0 -> verde >=30 buses/h) [legacy]
const dinColor  = p => (p==null) ? "#475569" : `hsl(${120*Math.max(0,Math.min(p,1))},70%,50%)`;     // Cobertura DINÁMICA: P_total 0..1 (rojo 0% -> verde 100%) — modelo cápsula 2 min
const odColor   = r => (r==null) ? "#475569" : cobColor(100*r/odMax());                            // Cobertura oferta/demanda: cociente NORMALIZado al máximo (100% = mejor cubierta)
let NSE_LO=null, NSE_HI=null;
// El campo `nse` viaja en DOS escalas según la ciudad y el rótulo tiene que decir cuál:
//  · GCCP (catastro SII): avalúo fiscal del suelo en CLP/m² — medido 1.607 a 1.229.109.
//  · ciudades portadas (activo nacional): `nse_score` 0-100 — Antofagasta 5,3 a 99,4.
// Se rotulaba SIEMPRE "avalúo CLP/m²", así que en las regionales un 69,5 se leía como
// "69,5 CLP/m²". La unidad la declara el productor en `resumen.nse_unidad`; si no viene, se
// asume CLP/m² para no cambiar lo que GCCP ya mostraba.
function nseUnidad(){
  try{ return (COB && COB.resumen && COB.resumen.nse_unidad) || "clp_m2"; }catch(e){ return "clp_m2"; }
}
const nseEsScore = () => nseUnidad() === "score_0_100";
const nseValido = v => v!=null && isFinite(v) && (nseEsScore() ? v>=0 : v>0);   // índice 0-100: el 0 es un puntaje (el más bajo), no «sin dato»
const nseUnidadLbl = () => nseEsScore() ? "índice 0-100" : "avalúo CLP/m²";
const nseValorLbl = v => nseEsScore()
  ? `índice <b>${NF.format(Math.round(v*10)/10)}</b>/100`
  : `avalúo ${NF.format(v)} CLP/m²`;
const nseFuenteLbl = () => nseEsScore()
  ? "índice socioeconómico 0-100 del banco nacional de uso de suelo (por zona censal)"
  : "terciles de avalúo fiscal del suelo (CLP/m²)";
function nseColor(v){
  if(v==null) return "#475569";
  if(NSE_LO==null){ const a=COB.features.map(f=>f.properties.nse).filter(x=>x>0).sort((x,y)=>x-y);
    NSE_LO=Math.log(a[Math.floor(a.length*.05)]); NSE_HI=Math.log(a[Math.floor(a.length*.95)]); }
  const t=Math.min(Math.max((Math.log(v)-NSE_LO)/(NSE_HI-NSE_LO),0),1);
  return `hsl(${205-175*t},68%,52%)`;                                      // azul (bajo) -> ámbar (alto)
}
const accSColor = m => m==null ? "#555b6b" : `hsl(${120-120*Math.min(m/25,1)},72%,50%)`;  // 0min verde -> 25+ rojo
const congSpeedColor = v => `hsl(${Math.max(0,Math.min((v-10)/20,1))*120},75%,50%)`;   // velocidad EFECTIVA: <=10 rojo -> >=30 verde
const cvVelColor = cv => cv==null ? "#475569" : `hsl(${120-120*Math.min(Math.max((cv-0.08)/0.20,0),1)},75%,50%)`; // CV vel día-a-día: <=0.08 estable(verde) -> >=0.28 variable(rojo)
const cvColor = cv => cv==null ? "#475569" : `hsl(${120-120*Math.min(Math.max((cv-0.4)/0.6,0),1)},75%,50%)`; // CV 0.4 regular(verde) -> 1.0+ apelotonado(rojo)
function periodCellSpeeds(){            // velocidad media por celda en el período elegido
  const hrs = PERIODO_H[state.periodo] || GRID.horas;
  const n = GRID.cells.length, sp = new Array(n).fill(0);
  for(let i=0;i<n;i++){ let s=0,k=0;
    for(const h of hrs){ const v=(GRID.vel[String(h)]||[])[i]; if(v>0){s+=v;k++;} }
    sp[i] = k>0 ? s/k : 0;
  }
  return sp;
}
const PER_VC = {agg:"agregado", am:"pam", md:"mediodia", pm:"ppm", off:"fuera", noche:"noche"};
function drawCongestion(){
  if(!coverLayer) return; coverLayer.clearLayers();
  if(!GRID){ setCoverLegend("conges"); return; }
  const lbl = periodoLbl(state.periodo);
  // VISTA LÍNEA: pintar los ARCOS DE LA RUTA coloreados por velocidad del período (no toda la red,
  // y sin sobreponer la ruta). Mismo criterio que bunching. Usa vel_ciclo.json (vel por punto×período).
  if(state.linea!=="TODAS" && VCICLO && VCICLO.lineas && VCICLO.lineas[state.linea]){
    const vp = PER_VC[state.periodo] || "agregado";
    const sens = state.sentido==="0" ? ["ida"] : state.sentido==="1" ? ["regreso"] : ["ida","regreso"];
    const ld = VCICLO.lineas[state.linea];
    sens.forEach(sn=>{
      const s = ld[sn]; if(!s || !s.coords) return;
      const co = s.coords;
      // medida por arco: promedio · día crítico (p10 del propio arco) · estabilidad (CV día-a-día)
      const sub = state.congSub, arr = sub==="crit" ? (s.crit||{})[vp] : sub==="estab" ? (s.cv||{})[vp] : (s.vel||{})[vp];
      const ve = arr || [], vmean=(s.vel||{})[vp]||[];
      for(let i=0;i<co.length-1;i++){
        const a=ve[i], b=ve[i+1];
        const m = (a!=null&&b!=null)?(a+b)/2 : (a!=null?a:b);
        if(m==null||!(m>0)) continue;
        const col = sub==="estab" ? cvVelColor(m) : congSpeedColor(m);
        let tip;
        if(sub==="estab") tip=`Línea ${state.linea} · CV ${m.toFixed(2)} (${lbl}) · ${m<0.12?"estable":m>0.20?"variable":"medio"}`;
        else if(sub==="crit"){ const me=(vmean[i]!=null&&vmean[i+1]!=null)?(vmean[i]+vmean[i+1])/2:null, r=me?Math.round(100*m/me):null;
          tip=`Línea ${state.linea} · ${Math.round(m)} km/h en días críticos (${lbl})${r!=null?` · normal ${Math.round(me)} (${r}%)`:""}`; }
        else tip=`Línea ${state.linea} · ${Math.round(m)} km/h (${lbl})`;
        L.polyline([co[i],co[i+1]],{renderer:coverCanvas,color:col,weight:5,opacity:.9,lineCap:"round"})
          .bindTooltip(tip,{sticky:true}).addTo(coverLayer);
      }
    });
    setCoverLegend("conges"); return;
  }
  if(CONGRED && CONGRED.roads){       // RED CONTINUA: velocidad drapeada sobre cada calle
    // medida: promedio (GRID horario) · día crítico (vel en peores días) · estabilidad (CV día-a-día)
    const sub = state.congSub, useStats = sub!=="prom" && SGSTATS && SGSTATS.per;
    const SP = useStats ? (SGSTATS.per[state.periodo]||SGSTATS.per.agg||{}) : {};
    const cs = sub==="crit"&&useStats ? (SP.crit||[]) : sub==="estab"&&useStats ? (SP.cv||[]) : periodCellSpeeds();
    const mn = SP.mean||[];
    CONGRED.roads.forEach(rd=>{
      const P=rd.p, C=rd.c;
      for(let i=0;i<P.length-1;i++){
        const a=C[i], b=C[i+1];
        if(a<0||b<0) continue;
        const va=cs[a], vb=cs[b];
        if(!(va>0)||!(vb>0)) continue;
        if(!inComuna((P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2)) continue;
        const m=(va+vb)/2;
        const col = sub==="estab"&&useStats ? cvVelColor(m) : congSpeedColor(m);
        let tip;
        if(sub==="estab"&&useStats) tip=`${rd.n?rd.n+" · ":""}CV ${m.toFixed(2)} (${lbl}) · ${m<0.12?"estable":m>0.20?"variable":"medio"}`;
        else if(sub==="crit"&&useStats){ const me=(mn[a]+mn[b])/2, r=me>0?Math.round(100*m/me):null;
          tip=`${rd.n?rd.n+" · ":""}${Math.round(m)} km/h en días críticos (${lbl})${r!=null?` · normal ${Math.round(me)} (${r}%)`:""}`; }
        else tip=`${rd.n?rd.n+" · ":""}${Math.round(m)} km/h (${lbl})`;
        L.polyline([P[i],P[i+1]],{renderer:coverCanvas,color:col,weight:3.6,opacity:.85,lineCap:"round"})
          .bindTooltip(tip,{sticky:true}).addTo(coverLayer);
      }
    });
    setCoverLegend("conges"); return;
  }
  const hrs = PERIODO_H[state.periodo] || GRID.horas;   // fallback: celdas discretas
  GRID.cells.forEach((c,i)=>{
    if(!inComuna(c[0],c[1])) return;
    const sp = hrs.map(h=>(GRID.vel[String(h)]||[])[i]).filter(v=>v>0);
    if(sp.length<1) return;
    const mean = sp.reduce((a,b)=>a+b,0)/sp.length;
    L.circleMarker([c[0],c[1]],{renderer:coverCanvas,radius:4.2,weight:0,fillColor:congSpeedColor(mean),fillOpacity:.62})
      .bindTooltip(`velocidad ${Math.round(mean)} km/h (${lbl})`,{sticky:true}).addTo(coverLayer);
  });
  setCoverLegend("conges");
}
function congDetColor(t){ // t=0..1 (severidad) -> ámbar a rojo
  const h = 45 - 45*Math.min(1,t); return `hsl(${h},85%,52%)`;
}
function drawDetenciones(){
  if(!coverLayer) return; coverLayer.clearLayers();
  const per=state.periodo, lbl=periodoLbl(per);
  // nodos de congestión POR PERÍODO (terminales/retornos ya excluidos en el dato offline)
  let cong = (((DET2&&DET2.per)||{})[per]||[]).filter(d=>inComuna(d.la,d.lo));
  let terms = ((TERM&&TERM.terminales)||[]).filter(t=>inComuna(t.la,t.lo));
  if(state.linea!=="TODAS"){
    terms = terms.filter(t=>(t.lineas||[]).some(l=>l.linea===state.linea));
    if(GEOM && GEOM[state.linea]){
      const MX2=111320*Math.cos(CITY.lat0*Math.PI/180), MY2=110540, R=400;
      const allPts=[]; (GEOM[state.linea]||[]).forEach(r=>(r.p||[]).forEach(p=>allPts.push(p)));
      cong = cong.filter(d=>allPts.some(p=>{ const dx=(d.lo-p[1])*MX2, dy=(d.la-p[0])*MY2; return dx*dx+dy*dy < R*R; }));
    }
  }
  // "Congestión" (default) = TODOS los nodos de detención del período; "Paraderos" = solo troncal/parada
  if(state.detTipo==="par") cong = cong.filter(d=>!(d.tipo||"").includes("demora"));
  if(cong.length){
    const mx=Math.max(...cong.map(d=>d.det));
    cong.forEach(d=>{
      const r=6+22*Math.sqrt(d.det/mx);
      L.circleMarker([d.la,d.lo],{renderer:coverCanvas,radius:r,weight:1,color:"rgba(0,0,0,.35)",fillColor:congDetColor(d.det/mx),fillOpacity:.6})
        .bindTooltip(`<b>${d.calle||d.tipo}</b> · ${d.comuna||""} (${lbl})<br>${d.tipo}<br>Tiempo detenido: ${fmt(d.det)} pulsos · ${d.buses} buses`,{sticky:true}).addTo(coverLayer);
    });
  }
  // terminales FORMALES confirmados (▣ verde numerado)
  terms.forEach(t=>{
    const rows=(t.lineas||[]).map(l=>`L${l.linea}`).join(", ");
    const icon=L.divIcon({className:"term-ic",html:`<div class="term-box">▣ ${t.n||""}</div>`,iconSize:[30,18],iconAnchor:[15,9]});
    L.marker([t.la,t.lo],{icon,zIndexOffset:500}).bindTooltip(
      `<b>Terminal #${t.n||""}${t.name?" · "+t.name:""}</b> · ${t.comuna||""}<br>Líneas: ${rows}`,{sticky:true,direction:"top"}).addTo(coverLayer);
  });
  setCoverLegend("det");
}
function drawBunching(){
  if(!coverLayer) return; coverLayer.clearLayers();
  // Per-line arco view
  if(state.linea!=="TODAS" && BUNCHA && BUNCHA.lineas && BUNCHA.lineas[state.linea] && GEOM && GEOM[state.linea]){
    const lb=state.linea, sen=state.sentido==="amb"?"0":state.sentido, dos=state.sentido==="amb"&&BUNCHA.meta;
    const arcos = dos ? ["0","1"].flatMap(z=>((BUNCHA.lineas[lb]||{})[z]||[]).map(x=>({...x,sen:z}))) : ((BUNCHA.lineas[lb]||{})[sen]||[]).map(x=>({...x,sen}));
    const routes = GEOM[lb]||[];
    const mainR = routes.find(r=>r.s===+sen) || routes[0];
    if(mainR && mainR.p && arcos.length){
      const pts=mainR.p, per=state.periodo, lbl=periodoLbl(per);
      const MX=111320*Math.cos(CITY.lat0*Math.PI/180), MY=110540;
      let cum=0; const dists=[0];
      for(let i=1;i<pts.length;i++){ const dx=(pts[i][1]-pts[i-1][1])*MX, dy=(pts[i][0]-pts[i-1][0])*MY; cum+=Math.sqrt(dx*dx+dy*dy); dists.push(cum); }
      const ptAt = m=>{ for(let i=1;i<dists.length;i++){ if(dists[i]>=m){ const t=(m-dists[i-1])/(dists[i]-dists[i-1]); return [pts[i-1][0]+(pts[i][0]-pts[i-1][0])*t, pts[i-1][1]+(pts[i][1]-pts[i-1][1])*t]; } } return pts[pts.length-1]; };
      arcos.forEach(arc=>{
        const d=arc.per[per]; if(!d||d.cv==null) return;
        L.polyline(arc.p || [ptAt(arc.a),ptAt(arc.b)],{renderer:coverCanvas,color:cvColor(d.cv),weight:5,opacity:.88,lineCap:"round"})
          .bindTooltip(`${arc.sen==="1"?"Regreso":"Ida"}${arc.v?" · recorrido "+arc.v:""}<br>Km ${(arc.a/1000).toFixed(1).replace(".",",")} a ${(arc.b/1000).toFixed(1).replace(".",",")} · ${lbl}<br>Un bus cada <b>${fmt1(d.headway)} min</b> · CV ${d.cv.toFixed(2).replace(".",",")} · ${NF.format(d.n)} intervalos<br>${d.cv>0.7?"apelotonado":d.cv>0.5?"regularidad media":"regular"}`,{sticky:true}).addTo(coverLayer);
      });
    }
    setCoverLegend("bunch"); return;
  }
  const per = RFREQ && RFREQ.per && RFREQ.per[state.periodo];
  if(!CONGRED || !CONGRED.roads || !per){ setCoverLegend("bunch"); return; }
  const CV = per.cv, F = per.f, lbl = periodoLbl(state.periodo);
  CONGRED.roads.forEach(rd=>{
    const P=rd.p, C=rd.c;
    for(let i=0;i<P.length-1;i++){
      const a=C[i], b=C[i+1];
      if(a<0||b<0) continue;
      const ca=CV[a], cb=CV[b];
      if(ca==null||cb==null) continue;
      if(!inComuna((P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2)) continue;
      const cv=(ca+cb)/2, f=((F[a]||0)+(F[b]||0))/2;
      L.polyline([P[i],P[i+1]],{renderer:coverCanvas,color:cvColor(cv),weight:3.6,opacity:.85,lineCap:"round"})
        .bindTooltip(`${rd.n?rd.n+" · ":""}CV ${cv.toFixed(2)} · ${Math.round(f)} bus/h del eje (${lbl})<br>${cv>0.7?"buses apelotonados":cv>0.5?"regularidad media":"servicio regular"}`,{sticky:true}).addTo(coverLayer);
    }
  });
  setCoverLegend("bunch");
}
function drawTerminales(){
  if(!coverLayer) return; coverLayer.clearLayers();
  if(!TERMCONF){ setCoverLegend("terms"); return; }
  // PUNTOS DE RETORNO (validados por el usuario): no son terminal formal, pero el bus reposa ahí
  // (excluidos de detención, no cuentan como terminal). Marcador cyan tenue.
  (TERMCONF.retornos||[]).forEach(t=>{
    if(!inComuna(t.lat,t.lon)) return;
    L.circleMarker([t.lat,t.lon],{renderer:coverCanvas,radius:6,weight:1.5,color:cssv("--c6"),fillColor:cssv("--c6"),fillOpacity:.2})
      .bindTooltip(`<b>Punto de retorno</b>${t.name?" · "+t.name:""}<br>Líneas: ${(t.lineas||[]).join(", ")}<br>fin de ruta con espera breve — no es terminal formal (excluido de detención)`,{sticky:true}).addTo(coverLayer);
  });
  // TERMINALES formales (verdad manual): verde, numerados 1..N (campo n).
  (TERMCONF.confirmados||[]).forEach((t,i)=>{
    if(!inComuna(t.lat,t.lon)) return;
    const num=t.n||(i+1);
    L.circleMarker([t.lat,t.lon],{renderer:coverCanvas,radius:11,weight:2,color:"#064e2b",fillColor:cssv("--good"),fillOpacity:.6})
      .bindTooltip(`<b>#${num} · Terminal</b>${t.name?" · "+t.name:""}<br>Líneas: ${(t.lineas||[]).join(", ")}`,{sticky:true}).addTo(coverLayer);
    L.marker([t.lat,t.lon],{interactive:false,zIndexOffset:600,icon:L.divIcon({className:"term-num",
      html:`<div style="font:700 10px/15px var(--font-data,monospace);color:#052e16;background:#fff;border:1.5px solid #052e16;border-radius:9px;min-width:16px;height:16px;padding:0 2px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.5)">${num}</div>`,
      iconSize:[16,16],iconAnchor:[8,8]})}).addTo(coverLayer);
  });
  setCoverLegend("terms");
}
function drawCoverage(mode){
  if(mode==="conges"){ drawCongestion(); return; }
  if(mode==="bunch"){ drawBunching(); return; }
  if(mode==="det"){ drawDetenciones(); return; }
  if(mode==="terms"){ drawTerminales(); return; }
  if(mode==="exc"){ drawExcesosMap(); return; }
  if(!coverLayer) return; coverLayer.clearLayers();
  if(!COB) return;
  const lineMode = state.linea!=="TODAS";
  const dinLineMode = mode==="cover" && state.coverSub==="din" && lineMode;
  COB.features.forEach(f=>{
    const p=f.properties;
    if(!inComuna(p.cy, p.cx)) return;
    if(lineMode && !((p.cob_lineas||[]).includes(state.linea))) return;
    const pu = state.purpose||"all";
    const dG = k => (p[k] && typeof p[k]==="object") ? p[k][pu] : p[k];   // lee dacc/ddir/dtr/tbi por propósito (compat)
    let col;
    if(mode==="cover") col = state.coverSub==="din"                      // Cobertura: Estática / Dinámica / Oferta-demanda
      ? dinColor(_dinValueFor(p))                                         // P_total (sistema) o frac_linea (vista línea)
      : state.coverSub==="od"
      ? odColor(p.cob_od ? p.cob_od[state.periodo] : null)
      : lineMode ? (nseColors[nseTercil(p.nse)]||cssv("--infra-none")) : cobColor(state.coverSub==="tp" ? p.cob_tp : p.cob_est);
    else if(mode==="trans") col = labColor(p.lab ? p.lab.dir : null);    // TRANSBORDO: % de viajes-trabajo con UNA sola línea (Censo); verde=directo, rojo=exige transbordo/inalcanzable
    else if(mode==="wait") col = waitColor(p.waite ? p.waite[state.periodo] : (p.wait ? p.wait[state.periodo] : null));  // espera efectiva al próximo bus (sin destino), fallback a media simple
    else if(mode==="salud") col = accSColor(p.salud);
    else if(mode==="edu") col = accSColor(p.edu);
    else col = nseColor(p.nse);
    const rings = f.geometry.type==="MultiPolygon" ? f.geometry.coordinates.map(pl=>pl[0]) : [f.geometry.coordinates[0]];
    const tipAcc = `destinos (${purposeLbl(pu)}): <b>${dG("dacc")??"—"}%</b> alcanzable · ${dG("ddir")??"—"}% directo · ${dG("dtr")??0}% con transbordo`;
    const per = state.periodo;
    const we = p.waite ? p.waite[per] : null, wf = p.wait ? p.wait[per] : null;
    const lb = p.lab;
    const tipLab = lb
      ? `viajes-trabajo (TP, Censo 2024)${p.lab_comuna?` · ${p.lab_comuna}`:""}: <b>${lb.dir}%</b> con una línea · ${lb.tr}% con transbordo · <b>${lb.no}% inalcanzable</b>`
      : "sin dato de viajes-trabajo";
    const _mzh = `${NF.format(mzHog(p))} ${HOGL()}`;   // padrón de la manzana, ya resuelto hog→n + rótulo
    const tip = (mode==="trans")
      ? `${_mzh}<br>${tipLab}`
      : (mode==="cover" && state.coverSub==="din")
      ? (()=>{ const v=_dinValueFor(p); const nL=(p.cob_lineas||[]).length;
          if(state.linea!=="TODAS"){
            const fL = (DINL?.lineas?.[state.linea]?.frac?.[per]) ?? null;
            const fObs = (DINL?.lineas?.[state.linea]?.f_obs?.[per]) ?? null;
            const H = (fObs && fObs>0) ? (60/fObs) : null;
            return `${_mzh} · línea ${state.linea} · ${periodoLbl(per)}<br>`+
                   `frecuencia: <b>${fObs==null?"—":fObs.toFixed(1)} bus/h</b> · headway ${H==null?"—":H.toFixed(1)+" min"}<br>`+
                   `cobertura: <b>${fL==null?"—":(fL*100).toFixed(0)+"%"} del tiempo</b>`;
          }
          return `${_mzh} · ${nL} línea${nL===1?"":"s"} · ${periodoLbl(per)}<br>`+
                 `cobertura dinámica: <b>${v==null?"—":(v*100).toFixed(0)+"% del tiempo</b>"}`;
        })()
      : (mode==="cover" && state.coverSub==="od")
      ? (()=>{ const r=p.cob_od?p.cob_od[per]:null; const pct=r==null?null:Math.round(100*r/odMax()); return `${_mzh} · ${periodoLbl(per)}<br>cobertura oferta/demanda: <b>${pct==null?"sin servicio":pct+"%"}</b> del nivel mejor cubierto`; })()
      : (mode==="cover" && lineMode)
      ? `${_mzh} · línea ${state.linea}<br>NSE: <b>${nseLabel(nseTercil(p.nse))}</b>${nseValido(p.nse)?` · ${nseValorLbl(p.nse)}`:""}`
      : (mode==="cover")
      ? (state.coverSub==="tp"
        ? `${_mzh} · acceso ${p.acc} min<br>bus + tren: <b>${p.cob_tp??"—"}%</b> de la manzana cubierta<br>bus a ≤300 m: ${p.cob_est??"—"}% · tren a ≤800 m: ${p.cob_tren??"—"}%${p.est_tren?`<br>estación más cercana: ${p.est_tren} a ${(p.d_tren/1000).toFixed(1).replace(".",",")} km`:""}`
        : `${_mzh} · acceso ${p.acc} min<br>cobertura estática: <b>${p.cob_est??"—"}%</b> de la manzana a ≤300 m de la red`)
      : (mode==="wait")
      // `n` es POBLACIÓN (n_per del Censo), no viviendas: el rótulo decía "viviendas" y medía personas.
      ? `${NF.format(p.n??0)} habitantes · ${periodoLbl(per)}<br>espera al próximo bus: <b>${we==null?"sin servicio":we+" min"}</b> (efectiva, con apelotonamiento) · media teórica ${wf==null?"—":wf+" min"}`
      : `${NF.format(p.n??0)} habitantes · acceso ${p.acc} min · espera ${wf==null?"sin servicio":wf+" min"}<br>a salud ${p.salud??"—"} min · a educación ${p.edu??"—"} min`;
    const fop = .55;
    rings.forEach(r=>{
      L.polygon(r.map(c=>[c[1],c[0]]),{renderer:coverCanvas,stroke:false,fillColor:col,fillOpacity:fop})
        .bindTooltip(tip,{sticky:true})
        .addTo(coverLayer);
    });
  });
  // destinos EOD: ocultos mientras el indicador de Cobertura/Transbordo está EN REDEFINICIÓN.
  if(DEST && DEST.destinos && false){
    const pu = state.purpose||"all", fld = PURP_FIELD[pu];
    const ds = DEST.destinos.filter(d=>(d[fld]||0)>0);
    const mxv = Math.max(1, ...ds.map(d=>d[fld]||0));
    ds.forEach(d=>{
      if(!inComuna(d.lat,d.lon)) return;
      const r = 5+12*Math.sqrt((d[fld]||0)/mxv);
      const st = mode==="trans"
        ? {radius:r,weight:1.5,color:"#0b1220",fillColor:tbiColor(d.pct_trans),fillOpacity:.92}
        : {radius:r,weight:2,color:"#dbe6ff",fillColor:"#0b1220",fillOpacity:.25};   // neutro en cobertura
      const extra = mode==="trans" ? `<br>exige transbordo al <b>${d.pct_trans??0}%</b> del territorio · ${d.nlineas_dir} líneas directas` : "";
      L.circleMarker([d.lat,d.lon],{renderer:coverCanvas,...st})
        .bindTooltip(`<b>Destino · ${d.voc}</b> · ${d.comuna}<br>${NF.format(d[fld]||0)} viajes de ${purposeLbl(pu)} (EOD 2015)${extra}`,
        {sticky:true,direction:"top"}).addTo(coverLayer);
    });
  }
  // PARADEROS en el modo Espera: punto con su tiempo de espera al pasar el cursor
  if(mode==="wait" && PESP && PESP.stops){
    const _linePAR = lineMode ? (PAR[state.linea]||[]) : null;
    PESP.stops.forEach(s=>{
      if(!inComuna(s.la,s.lo)) return;
      if(_linePAR && !_linePAR.some(p=>Math.abs(p[0]-s.la)<0.001&&Math.abs(p[1]-s.lo)<0.001)) return;
      const w = s.wait ? s.wait[state.periodo] : null;
      L.circleMarker([s.la,s.lo],{renderer:coverCanvas,radius:3,weight:1,color:"#0b1220",
        fillColor:waitColor(w),fillOpacity:.95})
        .bindTooltip(`<b>Paradero</b> · ${s.nl} línea${s.nl===1?"":"s"}<br>espera ${w==null?"sin servicio":`<b>${w} min</b>`} (${periodoLbl(state.periodo)})`,
        {direction:"top"}).addTo(coverLayer);
    });
  }
  // equipamiento sensible (salud/educación) SOLO en sus propios modos
  if(COB.sensibles && (mode==="salud"||mode==="edu")){
    const _rPts = lineMode && GEOM[state.linea] ? GEOM[state.linea].flatMap(sg=>sg.p) : null;
    COB.sensibles.forEach(s=>{
      const isS=s[2]==="SALUD";
      if(mode==="salud"&&!isS) return; if(mode==="edu"&&isS) return;
      if(!inComuna(s[0],s[1])) return;
      if(_rPts && !_rPts.some(p=>Math.abs(p[0]-s[0])<0.006&&Math.abs(p[1]-s[1])<0.006)) return;
      L.circleMarker([s[0],s[1]],{renderer:coverCanvas,radius:3.4,weight:1,color:"#fff",
        fillColor:isS?cssv("--alert"):cssv("--violet"),fillOpacity:.95})
        .bindTooltip(isS?"Salud":"Educación",{direction:"top"}).addTo(coverLayer);
    });
  }
  if(mode==="cover" && state.coverSub==="tp" && !lineMode && TREN) drawEstacionesTren();
  setCoverLegend(mode);
}
// Estaciones de tren (tren.json): punto + anillo de 800 m; tooltip con la oferta PUBLICADA por EFE (sin inventar
// frecuencias: la del Biotren es NULL y se dice).
function drawEstacionesTren(){
  const _hm = h => Array.isArray(h) ? `${h[0]}–${h[1]}` : "—";
  const _of = sis => {
    const S=(TREN.sistemas||[]).find(x=>x.sistema===sis); if(!S) return "";
    const f=S.frecuencia;
    const fr = f ? `Frecuencia: laboral ${f.L&&f.L.base_min?f.L.base_min+" min":"—"}${f.L&&f.L.refuerzos&&f.L.refuerzos.length?" (con refuerzos de 6 min en punta)":""} · sábado ${f.S&&f.S.base_min?f.S.base_min+" min":"—"} · domingo ${f.D&&f.D.base_min?f.D.base_min+" min":"—"}`
                 : "Frecuencia: no publicada por EFE";
    return `${S.operador||""}<br>${fr}`;
  };
  (TREN.estaciones||[]).forEach(e=>{
    if(!inComuna(e.lat,e.lon)) return;
    L.circle([e.lat,e.lon],{radius:TREN.radio_cobertura_m||800,weight:1,color:"#e2e8f0",opacity:.35,fill:false,dashArray:"3 4",interactive:false}).addTo(coverLayer);
    L.circleMarker([e.lat,e.lon],{renderer:coverCanvas,radius:5.5,weight:2,color:"#0f172a",fillColor:"#f8fafc",fillOpacity:1})
      .bindTooltip(`<b>Estación ${e.nombre}</b> · ${e.sistema} (${(e.lineas||[]).join(", ")})<br>${_of(e.sistema)}`,{direction:"top"}).addTo(coverLayer);
  });
}
function setCoverLegend(mode){
  if(coverLegend){ lmap.removeControl(coverLegend); coverLegend=null; }
  if(!mode) return;
  const RYG = `<span class="grad" style="background:linear-gradient(90deg,hsl(120,72%,50%),hsl(60,72%,50%),hsl(0,72%,50%))"></span>`;
  const GYR = `<span class="grad" style="background:linear-gradient(90deg,hsl(0,70%,50%),hsl(60,70%,50%),hsl(120,70%,50%))"></span>`;
  const NEU = `<span class="grad" style="background:#64748b;opacity:.5"></span>`;
  const txt = (mode==="cover" && state.coverSub==="din") ? [`Cobertura dinámica · ${periodoLbl(state.periodo)}`,GYR,`<span class='lbls'><i>0%</i><i>50%</i><i>100%</i></span><span class='par'>% del tiempo cubierto por algún bus (${_dinFoto()?"círculo de 300 m, medido con GPS":"modelo cápsula 2 min + 300 m"}) · cambia con el período</span>`]
    : (mode==="cover" && state.coverSub==="od") ? [`Cobertura oferta/demanda · ${periodoLbl(state.periodo)}`,GYR,`<span class='lbls'><i>0%</i><i>50%</i><i>100%</i></span><span class='par'>capacidad ÷ viajes generados · 100% = zona residencial mejor cubierta (las mejor conectadas), no el centro · reparto por demanda</span>`]
    : (mode==="cover" && state.linea!=="TODAS") ? [`NSE ${HOGL()} cubiertos · Línea ${state.linea}`,`<span class="grad" style="background:linear-gradient(90deg,#fb923c 33%,#94a3b8 33% 66%,#2dd4bf 66%)"></span>`,"<span class='lbls'><i>bajo</i><i>medio</i><i>alto</i></span><span class='par'>${nseFuenteLbl()} — solo manzanas cubiertas a ≤300 m</span>"]
    : (mode==="cover" && state.coverSub==="tp") ? ["Cobertura bus + tren",GYR,"<span class='lbls'><i>0%</i><i>50%</i><i>100%</i></span><span class='par'>% de la manzana a ≤300 m de un recorrido de bus o ≤800 m de una estación de tren · ● estación</span>"]
    : mode==="cover" ? ["Cobertura estática (≤300 m de la red)",GYR,"<span class='lbls'><i>0%</i><i>50%</i><i>100%</i></span><span class='par'>% de la manzana dentro del área de influencia 300 m de los recorridos</span>"]
    : mode==="trans" ? ["Transbordo: viajes-trabajo con UNA línea (Censo 2024)",GYR,"<span class='lbls'><i>0%</i><i>50%</i><i>100%</i></span><span class='par'>verde = llega directo con una línea · rojo = exige transbordo o es inalcanzable</span>"]
    : mode==="wait" ? [`Espera al próximo bus · ${periodoLbl(state.periodo)} (min)`,RYG,"<span class='lbls'><i>0</i><i>3</i><i>6+</i></span><span class='par'>manzana = espera efectiva al próximo bus (con apelotonamiento) · ● paradero = espera ahí (hover)</span>"]
    : mode==="salud" ? ["Tiempo a salud en transporte (min)",RYG,"<span class='lbls'><i>0</i><i>12</i><i>25+</i></span><span class='par' style='color:#f43f5e'>● centro de salud</span>"]
    : mode==="edu" ? ["Tiempo a educación en transporte (min)",RYG,"<span class='lbls'><i>0</i><i>12</i><i>25+</i></span><span class='par' style='color:var(--violet)'>● colegio</span>"]
    : (mode==="conges" && state.congSub==="estab") ? [`Estabilidad de velocidad · ${periodoLbl(state.periodo)} (CV día a día)`,`<span class="grad" style="background:linear-gradient(90deg,hsl(120,75%,50%),hsl(60,75%,50%),hsl(0,75%,50%))"></span>`,"<span class='lbls'><i>estable</i><i></i><i>variable</i></span><span class='par'>verde = velocidad consistente día a día pese a la congestión (corredor eficiente)</span>"]
    : (mode==="conges" && state.congSub==="crit") ? [`Velocidad en días críticos · ${periodoLbl(state.periodo)} (km/h)`,`<span class="grad" style="background:linear-gradient(90deg,hsl(0,75%,50%),hsl(60,75%,50%),hsl(120,75%,50%))"></span>`,"<span class='lbls'><i>≤10</i><i>20</i><i>30+</i></span><span class='par'>velocidad en los peores ~10% de días DE CADA EJE; hover = % vs su día normal</span>"]
    : mode==="conges" ? [`Velocidad efectiva · ${periodoLbl(state.periodo)} (km/h)`,`<span class="grad" style="background:linear-gradient(90deg,hsl(0,75%,50%),hsl(60,75%,50%),hsl(120,75%,50%))"></span>`,"<span class='lbls'><i>≤10</i><i>20</i><i>30+</i></span><span class='par'>incluye el tiempo detenido en tránsito</span>"]
    : mode==="bunch" ? [`Apelotonamiento · ${periodoLbl(state.periodo)} (CV de headways)`,`<span class="grad" style="background:linear-gradient(90deg,hsl(120,75%,50%),hsl(60,75%,50%),hsl(0,75%,50%))"></span>`,"<span class='lbls'><i>regular</i><i></i><i>apelotonado</i></span><span class='par'>CV alto = buses pegados unos a otros</span>"]
    : mode==="det" ? ["Congestión: nodos de demora (sin terminales)",`<span class="grad" style="background:linear-gradient(90deg,hsl(45,85%,52%),hsl(0,85%,52%))"></span>`,"<span class='lbls'><i>menor</i><i>mayor</i></span><span class='par'><b style='color:#22d3ee'>▣</b> terminal · flota por línea al pasar</span>"]
    : mode==="terms" ? ["Terminales (validados manualmente)",`<span class="grad" style="background:linear-gradient(90deg,#22c55e,#22c55e)"></span>`,"<span class='lbls'><i style='color:#22c55e'>● terminal</i><i style='color:#22d3ee'>● punto de retorno</i></span><span class='par'>verde numerado = terminal formal · cyan = fin de ruta con espera breve (no es terminal, pero excluido de detención)</span>"]
    : mode==="exc" ? ["Excesos de velocidad (≥70 km/h sostenidos · hoy)",`<span class="grad" style="background:linear-gradient(90deg,#fbbf24,#f87171,#dc2626)"></span>`,"<span class='lbls'><i>70</i><i>85</i><i>100+</i></span><span class='par'>velocidad física sostenida en 1 km (no pico instantáneo)</span>"]
    : [`NSE (${nseUnidadLbl()})`,`<span class="grad" style="background:linear-gradient(90deg,hsl(205,68%,52%),hsl(118,68%,52%),hsl(30,68%,52%))"></span>`,"<span class='lbls'><i>bajo</i><i></i><i>alto</i></span>"];
  coverLegend = L.control({position:"bottomleft"});
  coverLegend.onAdd = ()=>{ const d=L.DomUtil.create("div","speedleg"); d.innerHTML=`<b>${txt[0]}</b>${txt[1]}${txt[2]}`; return d; };
  coverLegend.addTo(lmap);
}
function buildMapModes(){
  const box=$("map-mode"); if(!box) return;
  // mapModes() se evalúa en cada render, no una vez al cargar: la cobertura llega async y recién
  // entonces se sabe qué capas temáticas tienen dato.
  box.innerHTML = mapModes().map(([k,l])=>`<b data-m="${k}" class="${state.mapMode===k?"on":""}">${l}</b>`).join("");
  box.querySelectorAll("b").forEach(el=>el.onclick=()=>{ state.mapMode=el.dataset.m;
    box.querySelectorAll("b").forEach(b=>b.classList.toggle("on",b.dataset.m===state.mapMode)); render(); });
}
function setSpeedLegend(on){
  if(on && !speedLegend){
    speedLegend = L.control({position:"bottomleft"});
    speedLegend.onAdd = ()=>{ const d=L.DomUtil.create("div","speedleg");
      d.innerHTML = `<b>Velocidad km/h</b><span class="grad"></span>`+
        `<span class="lbls"><i>8</i><i>18</i><i>28+</i></span><span class="par">● paradero</span>`;
      return d; };
    speedLegend.addTo(lmap);
  } else if(!on && speedLegend){ lmap.removeControl(speedLegend); speedLegend=null; }
}
function renderMapa(){
  ensureMap();
  comunaLayer.clearLayers(); routeLayer.clearLayers(); stopLayer.clearLayers();
  setTimeout(()=>lmap.invalidateSize(),120);
  // límites comunales: al elegir comuna, enfocar en ella y atenuar fuerte las vecinas
  const feats = (GEO.features||[]);
  const comActiva = state.comuna!=="TODAS";
  feats.forEach(f=>{
    const sel = f.properties.name===state.comuna;
    // `es_bbox`: la comuna contiene TODA el área de estudio, así que el polígono recortado es el
    // rectángulo del bbox y NO un límite comunal — trazarlo sería dibujar una línea inventada
    // (caso Antofagasta, cuya comuna se extiende 2.560 km al interior). Se sigue usando para
    // punto-en-polígono y para encuadrar el mapa, pero no se dibuja.
    if(f.properties.es_bbox) return;
    if(comActiva && !sel){
      L.geoJSON(f,{style:{color:"rgba(148,161,186,.14)",weight:0.6,fill:false}}).addTo(comunaLayer);   // vecina atenuada
    } else {
      L.geoJSON(f,{style:{color:sel?cssv("--ref"):"rgba(148,161,186,.4)",weight:sel?2.6:1,fill:sel,fillColor:cssv("--ref"),fillOpacity:sel?0.05:0}}).addTo(comunaLayer);
    }
  });
  let bounds=[];
  const _isLive = state.mapMode==="live";
  setSpeedLegend(state.linea!=="TODAS" && !!GEOM[state.linea] && _isLive);
  if(state.linea!=="TODAS" && GEOM[state.linea]){
    GEOM[state.linea].forEach(seg=>{
      const p=seg.p;
      if(_isLive){
        const v=seg.v||[];
        for(let i=0;i<p.length-1;i++){
          const a=v[i], b=v[i+1];
          const sv = (a!=null&&b!=null)?(a+b)/2 : (a!=null?a:b);
          L.polyline([p[i],p[i+1]],{color:speedColor(sv),weight:4,opacity:0.92}).addTo(routeLayer);
        }
      } else if(!["conges","bunch"].includes(state.mapMode)){
        // en congestión/bunching NO se dibuja la ruta de referencia: los arcos ya van coloreados por el KPI
        L.polyline(p,{color:cssv("--ref"),weight:2.5,opacity:0.65}).addTo(routeLayer);
      }
      bounds.push(...p);
    });
    const ps = PAR[state.linea]||[];
    ps.forEach(s=>{
      L.circleMarker([s[0],s[1]],{radius:_isLive?3.2:2.5,color:"#0b1220",weight:_isLive?1:0.8,
        fillColor:_isLive?cssv("--text-hi"):cssv("--ref"),fillOpacity:_isLive?0.95:0.8})
        .bindTooltip(s[2],{direction:"top"}).addTo(stopLayer);
    });
    if(_isLive){
      // rótulos "▣ Terminal" + cabeceras en el mapa vivo por línea: ELIMINADOS (quedaban de una
      // edición anterior; los terminales viven ahora en el modo mapa "Terminales").
      const nrec = new Set(GEOM[state.linea].map(s=>s.rec)).size;
      $("map-title").textContent = `Línea ${state.linea} · ${nrec} recorrido${nrec>1?"s":""} · ${ps.length} paraderos · color = velocidad`;
    }
  } else if(state.comuna!=="TODAS"){
    const f = feats.find(x=>x.properties.name===state.comuna);
    if(f){ const gl=L.geoJSON(f); bounds = gl.getBounds(); }
    $("map-title").textContent = `Comuna · ${state.comuna}`;
  } else {
    const gl = L.geoJSON({type:"FeatureCollection",features:feats}); bounds = gl.getBounds();
    $("map-title").textContent = "Mapa del sistema";
  }
  const fitScope = state.linea+"|"+state.comuna;
  if(fitScope!==lastFitScope){ lastFitScope=fitScope;
    try{ if(bounds && (bounds.length||bounds.isValid&&bounds.isValid())) lmap.fitBounds(bounds,{padding:[20,20]}); }catch(e){}
  }
  const ambito = state.comuna==="TODAS" ? CITY.nombre : state.comuna;
  const seg = $("map-mode"); if(seg) seg.style.display = "";
  if(state.mapMode!=="live"){
    liveLayer.clearLayers();
    drawCoverage(state.mapMode);
    // en modos de red, redibujar recorrido sobre la capa territorial para que se vea encima.
    // EXCEPTO en congestión/bunching: ahí los arcos YA están coloreados por el KPI y la ruta los taparía.
    if(state.linea!=="TODAS" && GEOM[state.linea] && !["conges","bunch"].includes(state.mapMode)){
      GEOM[state.linea].forEach(s=>{ L.polyline(s.p,{color:cssv("--ref"),weight:3,opacity:0.85}).addTo(liveLayer); });
    }
    const b=$("live-count"), R=(COB&&COB.resumen)||{};
    const M=state.mapMode;
    const coverTit = state.coverSub==="din" ? `Cobertura dinámica · ${periodoLbl(state.periodo)}`
      : state.coverSub==="od" ? `Cobertura oferta/demanda · ${periodoLbl(state.periodo)}`
      : state.coverSub==="tp" ? "Cobertura bus + tren" : "Cobertura estática";
    const titulo = {cover:coverTit,trans:"Transbordo",wait:`Espera al próximo bus · ${periodoLbl(state.periodo)}`,
      conges:`Velocidad efectiva por arco · ${periodoLbl(state.periodo)}`, bunch:`Apelotonamiento (bunching) · ${periodoLbl(state.periodo)}`, det:"Congestión y terminales",
      salud:"Accesibilidad a salud en transporte",edu:"Accesibilidad a educación en transporte",nse:`Nivel socioeconómico (${nseUnidadLbl()})`}[M];
    if(state.linea!=="TODAS"){
      $("map-title").textContent = `Línea ${state.linea} · ${titulo||"análisis territorial"}`;
      if(b) b.textContent = (M==="conges"||M==="bunch"||M==="det")
        ? `${titulo} · recorrido de la línea ${state.linea} resaltado`
        : `${titulo} · manzanas servidas por la línea ${state.linea}`;
    } else {
      const dinp = R.cob_din && R.cob_din.por_periodo && R.cob_din.por_periodo[state.periodo];
      const odp = R.cob_od && R.cob_od.por_periodo && R.cob_od.por_periodo[state.periodo];
      // `pct_hog_ge_umbral` / `cob_est.pct_hogares_cubiertos` se llaman "hog" en el JSON pero cuentan lo
      // que la capa tenga: en una ciudad sin SII son PERSONAS (medido en Antofagasta: hog_total = 388.478
      // = Σn). El rótulo se resuelve con cobUnit(), y si el % no viene se degrada a "—".
      const _ce = cobEstPct();
      const coverBadge = state.coverSub==="din"
          ? `${dinp&&dinp.pct_hog_ge_umbral!=null?dinp.pct_hog_ge_umbral:"—"}% de los ${HOGL()} con cobertura dinámica ≥50% del tiempo en ${periodoLbl(state.periodo)} · en promedio, ${dinp&&dinp.media_p_total!=null?(dinp.media_p_total*100).toFixed(1)+"%":"—"}`
          : state.coverSub==="od"
          ? `oferta/demanda en ${periodoLbl(state.periodo)} · 100% = zona residencial mejor cubierta (no el centro atractor) · rojo = déficit relativo`
          : state.coverSub==="tp"
          ? `${R.cob_tp.pct_hogares_cubiertos??"—"}% de los ${HOGL()} a ≤300 m de un bus o ≤800 m de una estación de tren · sólo bus: ${_ce.pct??"—"}% · a ≤800 m del tren: ${(R.cob_tren&&R.cob_tren.pct_hogares_cubiertos)??"—"}%`
          : `${_ce.pct??"—"}% de los ${HOGL()} a ≤300 m de la red (buffer sobre el recorrido oficial)${_ce.derivado?" · calculado desde las manzanas":""}`;
      const badgeSys = {cover: coverBadge,
        trans:`${(R.lab&&R.lab.dir)??"—"}% de los viajes-trabajo se hacen con UNA línea · ${(R.lab&&R.lab.tr)??"—"}% exige transbordo · ${(R.lab&&R.lab.no)??"—"}% inalcanzable (Censo 2024)`,
        wait:`espera efectiva al próximo bus ${(R.waite_medio&&R.waite_medio[state.periodo])??"—"} min · frecuencia real observada + apelotonamiento · por manzana, sin destino · cambia con el período`,
        conges:(state.linea==="TODAS"&&state.congSub==="estab")?`estabilidad de la velocidad en ${periodoLbl(state.periodo)} · CV día a día · verde = eje consistente (corredor eficiente) · rojo = muy variable`
          :(state.linea==="TODAS"&&state.congSub==="crit")?`velocidad en los peores ~10% de días de cada eje en ${periodoLbl(state.periodo)} · rojo = colapsa en sus días malos · hover = % vs su día normal`
          :`velocidad efectiva (incluye detenido en tránsito) en ${periodoLbl(state.periodo)} · rojo = ejes lentos`,
        bunch:`regularidad de los buses (CV de headways) en ${periodoLbl(state.periodo)} · rojo = se apelotonan ⇒ peor espera efectiva`,
        det:`${((DET2&&DET2.per&&DET2.per[state.periodo])||[]).length} nodos de congestión en ${periodoLbl(state.periodo)} (sin terminales/retornos) · ${(TERM&&TERM.terminales||[]).length} terminales formales`,
        salud:`tiempo mediano a salud: ${R.salud_med} min`, edu:`tiempo mediano a educación: ${R.edu_med} min`,
        nse:"avalúo m² · azul bajo → ámbar alto"}[M];
      if(b) b.textContent = state.comuna==="TODAS" ? (badgeSys||"") : `${titulo} · ${state.comuna}`;
      $("map-title").textContent = (titulo||"Mapa territorial") + (state.comuna==="TODAS"?"":` · ${state.comuna}`);
    }
  } else {
    if(coverLayer) coverLayer.clearLayers(); setCoverLegend(null);
    drawLiveBuses();
  }
  renderNarrative();
}

/* ---------- relato dinámico del mapa (qué busca el KPI + lectura de datos del ámbito) ---------- */
function scopeWavg(getter){            // promedio ponderado por POBLACIÓN (p.n) sobre las manzanas del ámbito
  if(!COB||!COB.features) return null;
  let sw=0, n=0;
  for(const f of COB.features){ const p=f.properties; if(!inComuna(p.cy,p.cx)) continue;
    if(state.linea!=="TODAS" && !((p.cob_lineas||[]).includes(state.linea))) continue;
    const v=getter(p); if(v==null) continue; const w=p.n||1; sw+=v*w; n+=w; }
  return n? sw/n : null;
}
/* ---------- NSE terciles (clasificar avalúo continuo en bajo/medio/alto) ---------- */
function nseTercil(v){
  if(!nseValido(v)) return -1;
  if(!_nseTerciles&&COB&&COB.features){
    const vs=COB.features.map(f=>f.properties.nse).filter(nseValido).sort((a,b)=>a-b);
    if(vs.length>10){ _nseTerciles=[vs[Math.floor(vs.length*.333)], vs[Math.floor(vs.length*.667)]]; }
    else _nseTerciles=[50000,70000];
  }
  if(!_nseTerciles) return -1;
  return v<=_nseTerciles[0]?0:v<=_nseTerciles[1]?1:2;
}
/* ---------- KPIs contextuales bajo el mapa (por línea: cover/det/bunch) ---------- */
function renderLineaKpis(){
  const el=$("linea-kpis"); if(!el) return;
  const mode=state.mapMode;
  // DETENCIONES
  if(state.linea!=="TODAS" && state.vista==="normal" && mode==="det" && DETP&&DETP.lineas){
    const lb=state.linea, sen=state.sentido==="amb"?"amb":state.sentido;
    const d = DETP.lineas[lb] || {};
    const sd = d[sen] || d.amb || {};
    const sdL = sd.L || {};
    const det = sdL[state.periodo];
    const dAm=sdL.am, dPm=sdL.pm, dNoche=sdL.noche, dAgg=sdL.agg;
    let sis=null; const all=Object.values(DETP.lineas).map(x=>{const s=x[sen]||x.amb||{}; return (s.L||{})[state.periodo];}).filter(v=>v!=null);
    if(all.length) sis = +(all.reduce((a,b)=>a+b,0)/all.length).toFixed(1);
    const lbl = v => v==null?"":(v<5?"Bajo":v<15?"Medio":v<25?"Alto":"Muy alto");
    const bg = v => v==null?"":`background:hsla(${Math.max(0,Math.min(1,1-(v-5)/30))*120},75%,45%,.4)`;
    const card=(cls,l,v,s,st="")=>`<div class="lk ${cls}" style="${st}"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div>`;
    const senL = sen==="amb"?"Ida+Regreso":(sen==="0"?"Ida":"Regreso");
    el.style.display="grid";
    el.innerHTML = [
      card("b-tot",`${IC.stop} % tiempo detenido (${periodoLbl(state.periodo)})`, det!=null?det.toFixed(1)+"%":"—", `${lbl(det)} · ${senL} · en ruta (excl. terminal)`, bg(det)),
      card("b-eff","Vs. sistema", (det!=null&&sis!=null)?((det-sis)>=0?"+":"")+(det-sis).toFixed(1):"—", sis!=null?`sistema ${sis}% · ${det!=null&&det<sis?"mejor":"peor"}`:"—"),
      card("b-bajo","% AM punta", dAm!=null?dAm.toFixed(1)+"%":"—", lbl(dAm), bg(dAm)),
      card("b-med","% PM punta", dPm!=null?dPm.toFixed(1)+"%":"—", lbl(dPm), bg(dPm)),
      card("b-alto","% Noche", dNoche!=null?dNoche.toFixed(1)+"%":"—", lbl(dNoche), bg(dNoche)),
      card("b-cic","% Agregado día", dAgg!=null?dAgg.toFixed(1)+"%":"—", lbl(dAgg), bg(dAgg)),
    ].join("");
    return;
  }
  // BUNCHING
  if(state.linea!=="TODAS" && state.vista==="normal" && mode==="bunch" && BUNCH&&BUNCH.lineas){
    const lb=state.linea, dia="L";
    const d = BUNCH.lineas[lb] && BUNCH.lineas[lb][dia] || {};
    const per=state.periodo, dp=d[per]||{};
    const cv=dp.cv, hw=dp.headway, n=dp.n;
    const dAm=(d.am||{}).cv, dPm=(d.pm||{}).cv, dNoche=(d.noche||{}).cv;
    let sisCv=null; const all=Object.values(BUNCH.lineas).map(x=>(x[dia]||{})[per]).filter(x=>x&&x.cv!=null).map(x=>x.cv);
    if(all.length) sisCv=+(all.reduce((a,b)=>a+b,0)/all.length).toFixed(3);
    const cvLbl = v => v==null?"—":(v<0.5?"Regular":v<0.8?"Medio":"Apelotonado");
    const cvBg = v => v==null?"":`background:hsla(${Math.max(0,Math.min(1,1-(v-0.3)/0.7))*120},75%,45%,.4)`;
    const card=(cls,l,v,s,st="")=>`<div class="lk ${cls}" style="${st}"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div>`;
    el.style.display="grid";
    el.innerHTML = [
      card("b-tot",`${IC.chart} CV headways (${periodoLbl(per)})`, cv!=null?cv.toFixed(2):"—", `${cvLbl(cv)} · ${n||0} intervalos`, cvBg(cv)),
      card("b-eff",`${IC.timer} Headway medio`, hw!=null?hw.toFixed(1)+" min":"—", `intervalo entre buses (${periodoLbl(per)})`),
      card("b-bajo","Vs. sistema", sisCv!=null?(cv!=null?((cv-sisCv)>=0?"+":"")+(cv-sisCv).toFixed(2):"—"):"—",
        sisCv!=null?`sistema ${sisCv.toFixed(2)} · ${cv!=null&&cv<sisCv?"mejor":"peor"}`:"sin referencia", ""),
      card("b-med","CV AM punta", dAm!=null?dAm.toFixed(2):"—", cvLbl(dAm), cvBg(dAm)),
      card("b-alto","CV PM punta", dPm!=null?dPm.toFixed(2):"—", cvLbl(dPm), cvBg(dPm)),
      card("b-cic","CV Noche", dNoche!=null?dNoche.toFixed(2):"—", cvLbl(dNoche), cvBg(dNoche)),
    ].join("");
    return;
  }
  // COMUNA: DETENCIONES (aggregate lines in that comuna)
  // Ciudad de UNA comuna (Osorno, Castro, Valdivia, Calama…): su única pestaña es la del sistema
  // (state.comuna==='TODAS'), así que estos paneles por comuna nunca se mostraban. Ahí el sistema ES la
  // comuna. Con varias comunas no cambia nada: comSel queda nulo en la vista de sistema. (2026-09-21)
  const comSel = state.comuna!=="TODAS" ? state.comuna : ((COM_ORDER||[]).length===1 ? COM_ORDER[0] : null);
  const comView = state.linea==="TODAS" && !!comSel && state.vista==="normal";
  const comLines = comView && CLIN ? (CLIN[comSel]||[]) : [];
  if(comView && mode==="det" && DETP&&DETP.lineas && comLines.length){
    const sen=state.sentido==="amb"?"amb":state.sentido, per=state.periodo;
    const vals = comLines.map(lb=>{const d=DETP.lineas[lb]; if(!d)return null; const s=d[sen]||d.amb||{}; return (s.L||{})[per];}).filter(v=>v!=null);
    const det = vals.length ? +(vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(1) : null;
    const vAm = comLines.map(lb=>{const d=DETP.lineas[lb]; if(!d)return null; const s=d[sen]||d.amb||{}; return (s.L||{}).am;}).filter(v=>v!=null);
    const vPm = comLines.map(lb=>{const d=DETP.lineas[lb]; if(!d)return null; const s=d[sen]||d.amb||{}; return (s.L||{}).pm;}).filter(v=>v!=null);
    const vNoc = comLines.map(lb=>{const d=DETP.lineas[lb]; if(!d)return null; const s=d[sen]||d.amb||{}; return (s.L||{}).noche;}).filter(v=>v!=null);
    const avg = a => a.length ? +(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1) : null;
    const dAm=avg(vAm), dPm=avg(vPm), dNoche=avg(vNoc);
    const allSis=Object.values(DETP.lineas).map(x=>{const s=x[sen]||x.amb||{}; return (s.L||{})[per];}).filter(v=>v!=null);
    const sis = allSis.length ? +(allSis.reduce((a,b)=>a+b,0)/allSis.length).toFixed(1) : null;
    const lbl = v => v==null?"":(v<5?"Bajo":v<15?"Medio":v<25?"Alto":"Muy alto");
    const bg = v => v==null?"":`background:hsla(${Math.max(0,Math.min(1,1-(v-5)/30))*120},75%,45%,.4)`;
    const card=(cls,l,v,s,st="")=>`<div class="lk ${cls}" style="${st}"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div>`;
    el.style.display="grid";
    el.innerHTML = [
      card("b-tot",`${IC.stop} % detenido comuna (${periodoLbl(per)})`, det!=null?det+"%":"—", `promedio ${comLines.length} líneas · ${comSel}`, bg(det)),
      card("b-eff","Vs. sistema", (det!=null&&sis!=null)?((det-sis)>=0?"+":"")+(det-sis).toFixed(1):"—", sis!=null?`sistema ${sis}%`:"—"),
      card("b-bajo","% AM punta", dAm!=null?dAm+"%":"—", lbl(dAm), bg(dAm)),
      card("b-med","% PM punta", dPm!=null?dPm+"%":"—", lbl(dPm), bg(dPm)),
      card("b-alto","% Noche", dNoche!=null?dNoche+"%":"—", lbl(dNoche), bg(dNoche)),
      card("b-cic","Líneas", comLines.length+"", `que operan en ${comSel}`),
    ].join("");
    return;
  }
  // COMUNA: BUNCHING
  if(comView && mode==="bunch" && BUNCH&&BUNCH.lineas && comLines.length){
    const dia="L", per=state.periodo;
    const vals = comLines.map(lb=>(BUNCH.lineas[lb]&&(BUNCH.lineas[lb][dia]||{})[per])||null).filter(x=>x&&x.cv!=null);
    const cv = vals.length ? +(vals.reduce((a,b)=>a+b.cv,0)/vals.length).toFixed(2) : null;
    const hw = vals.length ? +(vals.reduce((a,b)=>a+b.headway,0)/vals.length).toFixed(1) : null;
    const allSis=Object.values(BUNCH.lineas).map(x=>(x[dia]||{})[per]).filter(x=>x&&x.cv!=null).map(x=>x.cv);
    const sisCv = allSis.length ? +(allSis.reduce((a,b)=>a+b,0)/allSis.length).toFixed(3) : null;
    const cvLbl = v => v==null?"—":(v<0.5?"Regular":v<0.8?"Medio":"Apelotonado");
    const cvBg = v => v==null?"":`background:hsla(${Math.max(0,Math.min(1,1-(v-0.3)/0.7))*120},75%,45%,.4)`;
    const card=(cls,l,v,s,st="")=>`<div class="lk ${cls}" style="${st}"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div>`;
    el.style.display="grid";
    el.innerHTML = [
      card("b-tot",`${IC.chart} CV comuna (${periodoLbl(per)})`, cv??"—", `${cvLbl(+cv)} · promedio ${vals.length} líneas`, cvBg(+cv)),
      card("b-eff",`${IC.timer} Headway medio`, hw!=null?hw+" min":"—", `promedio en ${comSel}`),
      card("b-bajo","Vs. sistema", sisCv!=null?(cv!=null?((cv-sisCv)>=0?"+":"")+(cv-sisCv).toFixed(2):"—"):"—",
        sisCv!=null?`sistema ${sisCv.toFixed(2)}`:"—", ""),
      card("b-med","Líneas evaluadas", vals.length+"", `de ${comLines.length} que operan`),
      card("b-alto","", "",""),
      card("b-cic","", "",""),
    ].join("");
    return;
  }
  // COBERTURA ESTÁTICA (per-line OR per-comuna)
  const showCoverLine = state.linea!=="TODAS" && state.vista==="normal" && mode==="cover" && state.coverSub==="est" && COB && COB.features;
  const showCoverCom = comView && mode==="cover" && state.coverSub==="est" && COB && COB.features;
  if(!showCoverLine && !showCoverCom){ el.style.display="none"; el.innerHTML=""; return; }
  let hog=0, hbaj=0, hmed=0, halt=0, nMz=0;
  COB.features.forEach(f=>{ const p=f.properties;
    if(showCoverLine && !(p.cob_lineas||[]).includes(state.linea)) return;
    if(showCoverCom && !inComuna(p.cy, p.cx)) return;
    nMz++; const h=mzHog(p); hog+=h;
    const t=nseTercil(p.nse);
    if(t===0) hbaj+=h; else if(t===1) hmed+=h; else if(t===2) halt+=h;
  });
  let ext=null, tc=null, flota=null, ciF=null, mainRec=null, hogkm=null;
  if(showCoverLine){
    // recorrido PRINCIPAL = variante más larga. hog/km coherente = hogares de ESA variante ÷ su km
    // (antes se dividía la unión de hogares de TODAS las variantes por el km de UNA -> distorsión).
    const vs = (CLINE.lineas||[]).filter(r=>r.linea===state.linea)
                 .sort((a,b)=>(b.ext_km||0)-(a.ext_km||0));
    const row = vs[0];
    ext = row ? row.ext_km : null; mainRec = row ? row.rec : null;
    hogkm = row ? row.hog_km : null;
    const ci = CICLO && CICLO.lineas && CICLO.lineas[state.linea];
    tc = ci ? ci.tc : null;
    flota = ci ? ci.flota_total : null; ciF = ci || null;
  }
  const pct = n => hog ? Math.round(100*n/hog) : 0;
  const t1 = _nseTerciles ? _nseTerciles[0] : null;
  const t2 = _nseTerciles ? _nseTerciles[1] : null;
  const card=(cls,l,v,s)=>`<div class="lk ${cls}"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div>`;
  el.style.display="grid";
  const scope = showCoverLine ? `buffer 300 m · línea ${state.linea}` : `manzanas en ${comSel}`;
  // Sin avalúo SII el tercil es -1 en TODAS las manzanas y hbaj/hmed/halt quedan en 0: eso es "sin dato",
  // no un cero medido (Antofagasta: 3.260/3.260 manzanas con nse = null).
  const _nseOk = cobHasNSE();
  const cardNSE = (cls,lab,v,sub) => _nseOk ? card(cls,lab,NF.format(v),sub) : card(cls,lab,"—","sin dato NSE");
  el.innerHTML = [
    card("b-tot",`${IC.home} ${HOGC()} cubiertos`, NF.format(hog), `${nMz} manzanas · ${scope}`),
    cardNSE("b-bajo","NSE bajo", hbaj, `${pct(hbaj)}% · ≤ ${t1?NF.format(t1):"—"} CLP/m²`),
    cardNSE("b-med","NSE medio", hmed, `${pct(hmed)}% · entre terciles`),
    cardNSE("b-alto","NSE alto", halt, `${pct(halt)}% · > ${t2?NF.format(t2):"—"} CLP/m²`),
    card("b-eff",`${IC.ruler} ${HOGS()==="hog"?"Hog.":"Hab."} por km`, hogkm!=null?NF.format(hogkm):"—", ext?`recorrido ${mainRec} · ${ext} km · desglose por variante abajo`:(showCoverCom?`${comLines.length} líneas en comuna`:"")),
    card("b-cic",`${IC.cycle} Viajes por bus al día`, ciF&&ciF.viajes_bus!=null?fmt1(ciF.viajes_bus):"—", ciF&&ciF.viajes_bus!=null?`en esta línea, día laboral · hasta ${ciF.simultaneos} buses en ruta a la vez; ${flota} distintos en el día`:(showCoverCom?"—":"sin dato")),
  ].join("");
}
/* ---------- Tabla de cobertura por recorrido (vista sistema + cover) ---------- */
function renderCoverTable(){
  const el=$("cover-table"); if(!el) return;
  let rows=(CLINE&&CLINE.lineas)||[];
  if(state.mapMode!=="cover" || state.coverSub!=="est" || state.vista!=="normal" || !rows.length){ el.style.display="none"; el.innerHTML=""; return; }
  if(state.linea!=="TODAS"){ rows=rows.filter(r=>r.linea===state.linea); }              // vista línea: desglose por variante
  else if(state.comuna!=="TODAS" && CLIN && CLIN[state.comuna]){ const s=new Set(CLIN[state.comuna]); rows=rows.filter(r=>s.has(r.linea)); }
  if(!rows.length){ el.style.display="none"; el.innerHTML=""; return; }
  el.style.display="";
  const mx=k=>Math.max(1,...rows.map(r=>r[k]||0));
  const mH=mx("hog"), mHK=mx("hog_km"), mE=mx("ext_km");
  const heat=(v,m,rgb)=>`style="background:rgba(${rgb},${(m?Math.min(0.6,(v/m)*0.6):0).toFixed(2)})"`;
  const seg=(v,tot,rgb)=>`style="background:rgba(${rgb},${(tot?Math.min(0.66,(v/tot)*0.66):0).toFixed(2)})"`;
  const velBg=v=>v?`style="background:hsla(${(Math.max(0,Math.min((v-12)/7,1))*120).toFixed(0)},70%,45%,.42)"`:'';
  const _u = HOGC(), _ul = HOGL(), _us = HOGS();     // rótulo según lo que la capa mide de verdad
  let html=`<div class="cap">Cobertura de ${_ul} por recorrido (manzanas Censo a ≤300 m del trazado). <b>Vel</b> = velocidad operacional (rojo lento / verde rápido). <b>${_us}/km</b> = ${_ul} ÷ extensión. NSE por avalúo: <b style="color:#fb923c">bajo</b> · <b style="color:#94a3b8">medio</b> · <b style="color:#2dd4bf">alto</b> (terciles).</div>`;
  html+=`<table><thead><tr><th class="l">Línea</th><th class="l">Rec</th><th>Ext<br>(km)</th><th>Vel<br>(km/h)</th><th>${_u}</th><th>${_us}/km</th><th>NSE<br>bajo</th><th>NSE<br>medio</th><th>NSE<br>alto</th></tr></thead><tbody>`;
  let prev=null;
  rows.forEach(r=>{
    const tot=(r.hog_baj+r.hog_med+r.hog_alt)||1;
    const nl=r.linea!==prev; const sep=nl?' class="grpsep"':'';
    html+=`<tr${sep}><td class="l grp">${nl?r.linea:''}</td><td class="l lh">${r.rec}</td>`+
      `<td ${heat(r.ext_km,mE,'148,163,184')}>${r.ext_km}</td>`+
      `<td ${velBg(r.vel)}><b>${r.vel??'—'}</b></td>`+
      `<td ${heat(r.hog,mH,'56,189,248')}>${NF.format(r.hog)}</td>`+
      `<td ${heat(r.hog_km,mHK,'52,211,153')}><b>${NF.format(r.hog_km)}</b></td>`+
      `<td ${seg(r.hog_baj,tot,'251,146,60')}>${NF.format(r.hog_baj)}</td>`+
      `<td ${seg(r.hog_med,tot,'148,163,184')}>${NF.format(r.hog_med)}</td>`+
      `<td ${seg(r.hog_alt,tot,'45,212,191')}>${NF.format(r.hog_alt)}</td></tr>`;
    prev=r.linea;
  });
  el.innerHTML=html+`</tbody></table>`;
}
/* ---------- Tabla de bunching CV por línea × período (vista sistema + bunch) ---------- */
function renderBunchTable(){
  const el=$("cover-table"); if(!el) return;
  if(state.mapMode!=="bunch" || state.vista!=="normal" || state.linea!=="TODAS" || !BUNCH||!BUNCH.lineas){ return; }
  const periodos = ["am","md","pm","off","noche","agg"];
  let lineas = Object.keys(BUNCH.lineas).sort((a,b)=>(a[0]>='0'&&a[0]<='9'?+a:1e9)-(b[0]>='0'&&b[0]<='9'?+b:1e9));
  if(state.comuna!=="TODAS" && CLIN && CLIN[state.comuna]){ const s=new Set(CLIN[state.comuna]); lineas=lineas.filter(l=>s.has(l)); }
  const cvCell = cv => { if(cv==null) return `<td style="color:var(--dim)">—</td>`;
    const hue = Math.max(0,Math.min(1, 1-(cv-0.3)/0.7))*120;
    return `<td style="background:hsla(${hue},75%,45%,.45);font-weight:600">${cv.toFixed(2)}</td>`; };
  let html=`<div class="cap"><b>Bunching</b> · CV de los headways de salida por línea × período (laboral). <b>Verde</b> regular (≤0.5) · <b>amarillo</b> medio · <b>rojo</b> apelotonado (≥0.8). Headway medio (min) entre paréntesis.</div>`;
  html+=`<table><thead><tr><th class="l">Línea</th>${periodos.map(p=>`<th>${periodoLbl(p)}</th>`).join("")}</tr></thead><tbody>`;
  lineas.forEach(lb=>{
    html+=`<tr><td class="l grp">${lb}</td>`;
    periodos.forEach(p=>{ const d=(BUNCH.lineas[lb].L||{})[p]||{};
      html += cvCell(d.cv).replace("</td>", ` <span style="color:var(--dim);font-weight:400">(${d.headway??"—"})</span></td>`); });
    html+=`</tr>`;
  });
  el.innerHTML = html+`</tbody></table>`;
  el.style.display="";
}
function renderNarrative(){
  const el=$("map-narrative"); if(!el) return;
  if(state.vista!=="normal"){ el.innerHTML=""; return; }
  if(state.linea!=="TODAS" && state.mapMode==="live"){
    const tl=TLIN[state.linea];
    if(tl && tl.puntos){
      const nt=tl.puntos.filter(p=>p.tipo==="terminal").length, d=tl.dist||{};
      const dist = (d.share_terminal>=8)
        ? ` El <b>% de tiempo detenido que muestra la página ya está corregido</b> (en ruta): <b>${d.det_corr}%</b>. Sin excluir el dwell de terminal sería <b>${d.det_raw}%</b> — es decir, el <b style="color:#fbbf24">${d.share_terminal}%</b> de su "detenido" era estar parado en cabecera, no demora en marcha.`
        : ` Su dwell de terminal es bajo (${d.share_terminal??0}% del detenido): su tiempo detenido (${d.det_corr}%) es casi todo demora en ruta.`;
      el.innerHTML = `<b>Terminales de la línea ${state.linea}</b>: ${nt} terminal${nt===1?"":"es"} de alto reposo (▣) y sus cabeceras de ruta (◇), detectados desde el GPS.${dist} La velocidad media no se afecta (ya excluye los buses parados); toda la página reporta el <b>% detenido en ruta</b>.`;
    } else el.innerHTML="";
    return;
  }
  const M=state.mapMode, amb = state.linea!=="TODAS" ? `manzanas de la línea ${state.linea}` : (state.comuna==="TODAS"?CITY.nombre:state.comuna);
  const pu=state.purpose||"all", per=state.periodo, pl=purposeLbl(pu);
  const pe = pu!=="all" ? ` de ${pl}` : "";
  let txt="";
  if(M==="cover" && state.coverSub==="din"){
    const v=scopeWavg(p=>p.cob_din&&p.cob_din[per]);
    txt=_dinFoto() ? `<b>Cobertura dinámica</b>: ¿qué parte del tiempo hay un bus en servicio cerca de mí? Cada 5 minutos se ubica cada bus con su GPS, se traza un <b>círculo de 300 m</b> a su alrededor y se marca la manzana que queda dentro. El porcentaje es la parte de esos instantes en que la manzana tuvo al menos un bus (${(R=>R.dias?R.dias.length+" días laborales, "+(R.periodo||""):"")(COB.resumen.cob_din.params)}). Es la misma medida de «Cobertura ahora». En <b>${periodoLbl(per)}</b>: verde = casi siempre hay un bus cerca; rojo = rara vez. ${v!=null?`Media en ${amb}: <b>${(v*100).toFixed(0)}%</b> del tiempo. `:""}Compara <b>Punta AM con Noche</b>.`
      : `<b>Cobertura dinámica</b>: ¿qué tan seguido pasa un bus cerca de mí? Modelo: cada bus cubre una <b>cápsula de 2 min + 300 m</b> al pasar por su trazado, así que <code>frac = min(1, f/30)</code> donde <code>f</code> es la frecuencia observada en bus/h. Por manzana combina todas las líneas que la cubren (P_total = 1 − Π(1−frac_i)). En <b>${periodoLbl(per)}</b>: verde = el bus pasa casi continuamente; rojo = pasa raramente. ${v!=null?`Media en ${amb}: <b>${(v*100).toFixed(0)}%</b> del tiempo. `:""}Compara <b>Punta AM con Noche</b>: aunque el trazado exista, de noche la frecuencia cae y la cobertura efectiva se desploma.`;
  } else if(M==="cover" && state.coverSub==="od"){
    txt=`<b>Cobertura oferta/demanda</b>: contrasta la <b>capacidad ofrecida</b> con la <b>demanda de viajes-TP</b> que genera cada manzana (${HOGL()} × tasa de generación EOD por hora). Para no doble-contar la capacidad compartida del corredor, se <b>reparte por demanda</b>. Se muestra <b>relativo a una zona residencial bien cubierta</b> (las zonas mejor conectadas = 100%), <b>no</b> al centro de la ciudad — que por ser atractor concentra todas las líneas y distorsionaría la comparación de generación. En <b>${periodoLbl(per)}</b>: verde = bien servida frente a su demanda; rojo = oferta corta. Cruza con la Noche para ver dónde la demanda persiste pero la oferta cae.`;
  } else if(M==="cover" && state.coverSub==="tp"){
    const v=scopeWavg(p=>p.cob_tp), vb=scopeWavg(p=>p.cob_est);
    const sis=(TREN&&TREN.sistemas||[]).map(x=>x.sistema).join(" y ")||"el tren";
    txt=`<b>Cobertura bus + tren</b> suma a la red de buses la de <b>${sis}</b>: una manzana está cubierta si queda a <b>300 m de un recorrido de bus</b> o a <b>800 m de una estación</b> (la gente camina más para tomar un tren). ${v!=null?`En ${amb}, en promedio el <b>${v.toFixed(0)}%</b> de cada manzana está cubierto${vb!=null?` (sólo bus: ${vb.toFixed(0)}%)`:""}. `:""}Es cobertura geográfica: no considera con qué frecuencia pasa el tren. ${(TREN&&TREN.sistemas||[]).some(x=>!x.frecuencia)?"La frecuencia del Biotren no está publicada por EFE y se pidió por Transparencia.":""}`;
  } else if(M==="cover"){
    const v=scopeWavg(p=>p.cob_est);
    txt=`<b>Cobertura estática</b> mide qué parte del territorio construido queda dentro del <b>área de influencia de 300 m</b> de los recorridos (buffer sobre el trazado oficial). Verde = la manzana está cubierta por la red; rojo = fuera del alcance peatonal de cualquier recorrido. ${v!=null?`En ${amb}, en promedio el <b>${v.toFixed(0)}%</b> de cada manzana está cubierto. `:""}Es la cobertura geográfica pura: aún no considera con qué frecuencia pasan los buses (eso es la cobertura dinámica – oferta).`;
  } else if(M==="trans"){
    const v=scopeWavg(p=>p.lab&&p.lab.dir);
    txt=`<b>Transbordo</b> mide qué proporción de los <b>viajes con propósito trabajo</b> (Censo 2024: comuna de residencia → comuna donde la persona declara trabajar) se pueden hacer en transporte público con <b>una sola línea, sin transbordar</b>. Verde = llegas directo; rojo = dependes de transbordar (hoy = pagar dos pasajes) o tu destino laboral es inalcanzable por la red registrada. ${v!=null?`En ${amb}, en promedio el <b>${v.toFixed(0)}%</b> de los viajes-trabajo es directo. `:""}Las zonas rojas son las que más ganarían con integración modal/tarifaria o nuevas conexiones.`;
  } else if(M==="wait"){
    const v=scopeWavg(p=>p.waite&&p.waite[per]);
    txt=`<b>Espera al próximo bus</b> por manzana${pe}, <b>sin vincular a ningún destino</b>: es el tiempo que espera quien llega al paradero y toma <b>el primer bus que pase</b> por su sector. Se calcula ½·intervalo·(1+CV²) con la <b>frecuencia real combinada</b> de las líneas a ≤500 m y penalizando el <b>apelotonamiento</b> (buses pegados ⇒ huecos largos ⇒ más espera). ${v!=null?`Media en ${amb} (${periodoLbl(per)}): <b>${v.toFixed(1)} min</b>. `:""}Cambia con el período — compara punta y fuera de punta.`;
  } else if(M==="conges" && state.congSub==="estab"){
    const md=SGSTATS&&SGSTATS.meta&&SGSTATS.meta.ndays?SGSTATS.meta.ndays[per]:null;
    txt=`<b>Estabilidad de la velocidad</b>: coeficiente de variación (σ/μ) de la velocidad efectiva <b>día a día</b> por arco, en <b>${periodoLbl(per)}</b>${md?` (sobre ${md} días hábiles)`:""}. <b>Verde = eje consistente</b>: la velocidad casi no cambia entre un día y otro, aunque haya congestión — la firma de un <b>corredor eficiente o vía exclusiva</b>. Rojo = muy variable: depende fuerte del día (un accidente, lluvia o un evento lo colapsan). La hipótesis: la infraestructura exclusiva de buses debería pintarse verde incluso en punta.`;
  } else if(M==="conges" && state.congSub==="crit"){
    const nd=SGSTATS&&SGSTATS.meta&&SGSTATS.meta.ndays?SGSTATS.meta.ndays[per]:null;
    txt=`<b>Día crítico</b>: velocidad de cada arco en <b>sus propios peores ~10% de días</b> (percentil 10)${nd?` sobre ${nd} días hábiles`:""} en <b>${periodoLbl(per)}</b>. Es el valor crítico <b>de cada eje por separado</b> — no los días malos de la ciudad, que enmascaraban los peaks locales (un eje puede congestionarse un día normal para el resto). Rojo = el eje colapsa en sus días malos; verde = aguanta. En el hover: <b>% respecto de su día normal</b> (resiliencia) — un corredor protegido se mantiene cerca del 100%.`;
  } else if(M==="conges"){
    const v=GRID?(function(){const cs=periodCellSpeeds().filter(x=>x>0);return cs.length?cs.reduce((a,b)=>a+b,0)/cs.length:null;})():null;
    txt=`<b>Congestión</b>: <b>velocidad efectiva</b> de los buses por arco de la red en <b>${periodoLbl(per)}</b> — incluye el <b>tiempo detenido en tránsito</b> (semáforos, tacos), no solo cuando el bus avanza, por eso revela la congestión real. Rojo = ejes lentos. ${v!=null?`Velocidad efectiva media: <b>${v.toFixed(1)} km/h</b>. `:""}Cambia con el período para ver dónde y cuándo aparece.`;
  } else if(M==="bunch"){
    txt=`<b>Bunching</b>: regularidad de los intervalos entre buses (CV de los headways) medida en puntos de la red, en <b>${periodoLbl(per)}</b>. Verde = buses parejos; rojo = <b>apelotonados</b> (vienen pegados y luego un hueco largo) → peor espera efectiva aguas abajo. Es la huella de la congestión sobre la frecuencia.`;
  } else if(M==="det"){
    txt=`<b>Detenciones</b>: nodos donde los buses pasan más tiempo detenidos, <b>excluyendo los terminales</b> (que distorsionan por la espera de cabecera). Los círculos ámbar→rojo son cuellos de demora en marcha; las cajas <b>▣</b> cyan son terminales, con su flota por línea al pasar el cursor.`;
  } else if(M==="terms"){
    const nc=TERMCONF?(TERMCONF.confirmados||[]).length:0, nr=TERMCONF?(TERMCONF.retornos||[]).length:0;
    txt=`<b>Terminales validados manualmente</b> (corregidos en Google Earth sobre la detección estático+GPS). <b style='color:#22c55e'>● Verde numerado</b> = ${nc} <b>terminales formales</b>: cuentan como "buses en terminal" y su reposo se excluye de la detención. <b style='color:#22d3ee'>● Cyan</b> = ${nr} <b>puntos de retorno</b>: fin de ruta donde el bus espera unos minutos para partir — NO es terminal formal (no suma a la flota en terminal), pero su reposo <b>igual se excluye de la detención</b> (no es congestión). Activa la <b>capa satelital</b> para corroborar.`;
  } else if(M==="salud"||M==="edu"){
    const v=scopeWavg(p=>M==="salud"?p.salud:p.edu);
    txt=`Tiempo de viaje en transporte público desde cada manzana al ${M==="salud"?"<b>centro de salud</b>":"<b>establecimiento educacional</b>"} más cercano (caminata + espera + bus). ${v!=null?`Mediana ${amb}: <b>${v.toFixed(0)} min</b>. `:""}Verde = cerca en tiempo real de viaje; rojo = lejos.`;
  } else if(M==="nse"){
    txt=`<b>Nivel socioeconómico</b> por manzana (avalúo del suelo como proxy). No es un KPI de transporte en sí: sirve para <b>cruzarlo</b> con cobertura, transbordo y espera y evaluar <b>equidad territorial</b> — ¿las zonas más vulnerables tienen peor servicio?`;
  } else if(M==="live"){
    const n=(LIVE&&LIVE.length)||0;
    txt=`<b>En vivo</b>: posición de los buses operando en este momento (GTFS-RT). Cyan = en movimiento, ámbar = detenido. ${n?`Ahora mismo: <b>${NF.format(n)}</b> buses. `:""}Es la foto operacional instantánea del sistema.`;
  }
  el.innerHTML = txt;
}

function renderRanking(){
  const box = $("rank-box"), hint = $("rank-hint"), rt = $("rank-title");
  const rw = box ? box.closest(".widget") : null;
  // VISTA LÍNEA: el ranking de líneas no aplica; la frecuencia salida-vs-exigida se muestra ahora en el
  // tercer panel (renderLineFreqHist), a ancho completo. Se oculta esta tarjeta.
  if(state.linea!=="TODAS"){ if(rw) rw.style.display="none"; return; }
  if(rw) rw.style.display="";
  if(rt) rt.textContent = "Ranking de líneas";
  // SISTEMA/COMUNA: ranking multi-categoría con selector (excesos · frecuencia · trabajo en equipo)
  const cat = RANK_CATS.find(c=>c.k===state.rankCat) || RANK_CATS[0];
  const sel=$("rank-cat-sel");
  if(sel){
    sel.innerHTML = RANK_CATS.map(c=>{ const on=c.k===cat.k;
      return `<b data-rc="${c.k}" title="${c.desc}" style="cursor:pointer;display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:7px;font-size:12px;white-space:nowrap;${on?`background:${c.good?"var(--live-tint)":"#fb718522"};color:${c.good?"var(--live)":cssv("--critical")};font-weight:700`:"color:var(--muted)"}">${c.ic} ${c.lab}</b>`;
    }).join("");
    sel.querySelectorAll("b[data-rc]").forEach(el=>el.onclick=()=>{ state.rankCat=el.dataset.rc; renderRanking(); });
  }
  hint.textContent = cat.desc + " · " + (state.comuna==="TODAS"?"sistema":state.comuna);
  let permit=null;
  if(state.comuna!=="TODAS") permit=new Set((T.lineas||[]).map(l=>l.linea).filter(ln=>(T.cells||{})[`${state.comuna}|${ln}`]));
  let rows=[];
  if(cat.src==="rank"){
    const R=(RANK&&RANK.lineas)||{};
    rows=Object.keys(R).map(L=>({id:L,nm:empresaDe(L),v:R[L][cat.metric],
      vr:(cat.metric==="exc100"&&R[L].excesos>0&&R[L].excesos_via_rapida)?Math.round(100*R[L].excesos_via_rapida/R[L].excesos):0,
      vias:R[L].vias_rapidas||[]})).filter(r=>r.v!=null);
  } else {
    const C=(typeof CUMP!=="undefined"&&CUMP&&CUMP.lineas)||{};
    rows=Object.keys(C).map(L=>({id:L,nm:empresaDe(L),v:C[L].cumpl&&C[L].cumpl.L})).filter(r=>r.v!=null);
  }
  if(permit) rows=rows.filter(r=>permit.has(r.id));
  if(cat.k==="freq_worst") rows=rows.filter(r=>r.v<=100);   // "peor frecuencia" = solo incumplidores (<=100%)
  if(!rows.length){ box.innerHTML=`<div class="empty">${cat.src==="rank"&&!RANK?"Cargando…":"Sin datos."}</div>`; const nn=$("rank-narr"); if(nn)nn.innerHTML=""; return; }
  rows.sort((a,b)=> cat.asc ? a.v-b.v : b.v-a.v);
  rows=rows.slice(0,12);
  const vals=rows.map(r=>r.v), mn=Math.min(...vals), mx=Math.max(...vals), rng=(mx-mn)||1;
  const col=cat.good?"var(--live)":cssv("--critical");
  box.innerHTML = rows.map((r,i)=>{
    const t=(r.v-mn)/rng, bw=Math.round(100*(cat.asc?(1-t):t));   // #1 = barra más llena
    return `<div class="rank-row" data-l="${r.id}">
      <span class="rk">${i+1}</span>
      <span style="min-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><b style="font-family:var(--mono)">${r.id}</b> ${r.nm}</span>
      <span class="bar"><i style="width:${bw}%;background:${col}"></i></span>
      <span class="val" style="color:${col}">${cat.fmt(r.v)}<span style="color:var(--muted);font-size:10px;margin-left:2px">${cat.unit}</span>${r.vr?`<span title="De sus excesos, el ${r.vr} % ocurre en vías con límite señalizado sobre 80 km/h${r.vias.length?": "+r.vias.join(", "):""}" style="display:block;color:var(--muted);font-size:10px;font-weight:400">${r.vr} % en vía rápida</span>`:""}</span></div>`;
  }).join("");
  box.querySelectorAll(".rank-row").forEach(el=>el.onclick=()=>{state.linea=el.dataset.l;render();});
  const el=$("rank-narr");
  if(el) el.innerHTML = `Líneas ordenadas por <b>${cat.lab.toLowerCase()}</b> (${cat.desc}) en ${state.comuna==="TODAS"?"el sistema":state.comuna}. Excesos y reparto de flota: base granular por bus (metodología <code>vel>80 &amp; vel_ok</code> · Gini de km/bus); «en vía rápida» = parte de los excesos que ocurre en vías con límite señalizado sobre 80 km/h (autopistas), donde esa velocidad puede estar permitida; frecuencia: salidas programadas (GTFS) cumplidas hora a hora. Clic en una línea para abrirla.`;
}

// categorías del ranking de líneas (excesos normalizados · frecuencia · trabajo en equipo)
const RANK_CATS = [
  {k:"prud",       ic:"🐢", lab:"Más prudentes",          desc:"menos excesos /100 km, sobre 80 km/h en un instante",       src:"rank", metric:"exc100", asc:true,  good:true,  fmt:v=>v.toFixed(2), unit:"/100km"},
  {k:"f1",         ic:"🏎️", lab:"Fórmula 1",              desc:"más excesos /100 km, sobre 80 km/h en un instante",         src:"rank", metric:"exc100", asc:false, good:false, fmt:v=>v.toFixed(2), unit:"/100km"},
  {k:"freq_best",  ic:"🎯", lab:"Mejor frecuencia",        desc:"cumplen el plan del día",     src:"cump", metric:"cumpl", asc:false, good:true,  fmt:v=>Math.round(v), unit:"%"},
  {k:"freq_worst", ic:"🐌", lab:"Peor frecuencia",         desc:"no cumplen el plan",          src:"cump", metric:"cumpl", asc:true,  good:false, fmt:v=>Math.round(v), unit:"%"},
  {k:"team_best",  ic:"🤝", lab:"Mejor trabajo en equipo", desc:"reparto parejo de la flota",  src:"rank", metric:"gini", asc:true,  good:true,  fmt:v=>Math.round((1-v)*100), unit:"% reparto"},
  {k:"team_worst", ic:"🦸", lab:"Peor trabajo en equipo",  desc:"concentrado en pocos buses",  src:"rank", metric:"gini", asc:false, good:false, fmt:v=>Math.round((1-v)*100), unit:"% reparto"},
];

const DIAS = {L:"Laborable", S:"Sábado", D:"Domingo"};
const cumpCol = c => c==null ? cssv("--infra-none") : c>=120 ? cssv("--c6") : c>=95 ? cssv("--good") : c>=80 ? cssv("--warning") : cssv("--critical");
function cumpBar(c){
  const col = cumpCol(c), w = c==null?0:Math.min(c,120)/120*100;
  return `<span class="bar" style="flex:0 0 84px;height:7px;border-radius:4px;background:var(--track);overflow:hidden;position:relative">
     <i style="display:block;height:100%;width:${w}%;background:${col}"></i>
     <i style="position:absolute;left:${100/120*100}%;top:0;width:1px;height:100%;background:var(--line2)"></i></span>`;
}
function renderCump(){
  const box = $("cump-box");
  const L = (CUMP.lineas)||{};
  if(state.linea!=="TODAS"){
    const d = L[state.linea];
    if(!d){ box.innerHTML=`<div class="empty">Sin frecuencia programada (GTFS) para esta línea.</div>`; return; }
    box.innerHTML = ["L","S","D"].map(s=>{
      const c=d.cumpl[s];
      return `<div class="cump-row"><b style="min-width:78px">${DIAS[s]}</b>
        ${cumpBar(c)}
        <span class="pct" style="color:${cumpCol(c)};min-width:46px">${c==null?"—":c+"%"}</span>
        <span class="hint" style="flex:1;text-align:right">${d.obs_dia[s]} obs / ${d.prog_dia[s]} prog</span></div>`;
    }).join("") + `<div class="hint" style="margin-top:8px">Salidas programadas (GTFS) que se cumplieron, hora por hora en el promedio del período: los buses de más en una hora no tapan los que faltan en otra. Por eso el tope es 100 %.${CUMP.periodo_obs?` Período observado: ${CUMP.periodo_obs}.`:""}</div>`;
  } else {
    // en comuna: solo las líneas que operan en ella
    const lineasAmbito = state.comuna==="TODAS" ? null
      : new Set((T.lineas||[]).map(l=>l.linea).filter(ln=>(T.cells||{})[`${state.comuna}|${ln}`]));
    const rows = Object.keys(L).filter(ln=>!lineasAmbito||lineasAmbito.has(ln))
                  .map(ln=>({ln, c:L[ln].cumpl.L, emp:empresaDe(ln)}))
                  .filter(r=>r.c!=null).sort((a,b)=>a.c-b.c).slice(0,12);
    box.innerHTML = rows.map(r=>`<div class="cump-row" data-l="${r.ln}" style="cursor:pointer">
      <b style="font-family:var(--mono);min-width:34px">${r.ln}</b>
      <span style="flex:1;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${r.emp||""}</span>
      ${cumpBar(r.c)}
      <span class="pct" style="color:${cumpCol(r.c)};min-width:46px">${r.c}%</span></div>`).join("")
      + `<div class="hint" style="margin-top:8px">Salidas programadas que se cumplieron hora a hora, día laboral; los buses de más en una hora no compensan los que faltan en otra. Menor = peor. Clic para ver la línea.</div>`;
    box.querySelectorAll(".cump-row").forEach(el=>el.onclick=()=>{state.linea=el.dataset.l;render();});
  }
  const el=$("cump-narr");
  if(el){
    if(state.linea!=="TODAS"){
      el.innerHTML=`Mide si la línea <b>despacha los buses que promete</b>: compara los despachos <b>programados</b> (GTFS) con los <b>observados</b> (GPS), por tipo de día. 100% = cumple; &lt;80% = subprestación de frecuencia (la espera real sube).`;
    } else {
      const cs=Object.keys(L).map(ln=>L[ln].cumpl&&L[ln].cumpl.L).filter(c=>c!=null);
      const bajo=cs.filter(c=>c<80).length, prom=cs.length?cs.reduce((a,b)=>a+b,0)/cs.length:null;
      el.innerHTML=`Compara los despachos <b>programados (GTFS)</b> con los <b>observados (GPS)</b> por línea: detecta dónde no se cumple la frecuencia comprometida. ${prom!=null?`Promedio del sistema <b>${prom.toFixed(0)}%</b>; <b>${bajo}</b> líneas bajo 80%.`:""}`;
    }
  }
}

function renderCumpSem(){
  const card = $("cump-sem-card");
  if(state.linea==="TODAS" || !CSEM.lineas[state.linea]){ card.style.display="none"; return; }
  card.style.display="";
  const L = CSEM.lineas[state.linea];
  // toggles
  $("cs-dia").innerHTML = CS_DIAS.map(([k,l])=>`<b data-d="${k}" class="${state.csDia===k?"on":""}">${l}</b>`).join("");
  $("cs-var").innerHTML = CS_VARS.map(v=>`<b data-v="${v.k}" class="${state.csVar===v.k?"on":""}">${v.lbl}</b>`).join("");
  $("cs-dia").querySelectorAll("b").forEach(el=>el.onclick=()=>{state.csDia=el.dataset.d;renderCumpSem();});
  $("cs-var").querySelectorAll("b").forEach(el=>el.onclick=()=>{state.csVar=el.dataset.v;renderCumpSem();});

  const vc = CS_VARS.find(v=>v.k===state.csVar);
  const serie = (L.series[state.csDia]||[]);
  const xs = serie.map(p=>p.wk.slice(5));          // MM-DD
  const ys = serie.map(p=>p[state.csVar]);
  const pr = (L.prog||{})[state.csDia]||{};
  // color por cumplimiento si es %
  const colorOf = y => !vc.pct||y==null ? cssv("--ref") : y>=120?cssv("--live"):y>=95?cssv("--good"):y>=80?cssv("--warn"):cssv("--critical");
  const pts = ys.map((y,i)=>({value:y, itemStyle:{color:colorOf(y)}}));
  if(!csChart) csChart = echarts.init($("cs-chart"));
  const th = TH();
  const markLines = vc.ref.length ? {silent:true,symbol:"none",lineStyle:{type:"dashed"},data:[
      {yAxis:80,lineStyle:{color:"rgba(251,113,133,.6)"},label:{formatter:"80% mínimo",color:cssv("--critical"),position:"insideEndTop",fontSize:10}},
      {yAxis:100,lineStyle:{color:"rgba(52,211,153,.5)"},label:{formatter:"100%",color:cssv("--good"),position:"insideEndTop",fontSize:10}}
    ]} : undefined;
  csChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:46,right:20,top:18,bottom:54,containLabel:true},
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      formatter:p=>{const i=p[0].dataIndex,d=serie[i];return `Semana ${d.wk}<br>${vc.lbl}: <b>${d[state.csVar]??"—"}${vc.suf}</b><br>`+
        `<span style="color:${th.mut}">exp/día ${d.exp} · flota ${d.flota} · ${d.dias} días</span>`;}},
    xAxis:{type:"category",data:xs,axisLabel:{color:th.mut,fontSize:9,rotate:90,interval:2},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:{type:"value",name:vc.pct?"%":vc.lbl,min:0,max:vc.pct?(Math.max(120,Math.ceil((Math.max(...ys.filter(v=>v!=null))||100)/20)*20)):null,
      axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    series:[{type:"line",data:pts,smooth:false,symbol:"circle",symbolSize:5,
      lineStyle:{width:2,color:cssv("--ref")+"80"},
      areaStyle:vc.pct?{color:cssv("--ref")+"10"}:undefined,
      markLine:markLines}]
  }, true);
  setTimeout(()=>csChart.resize(),60);
  const progTxt = pr.exp ? ` · Programado: ${pr.exp} exp/día, ${pr.horas} h de operación (${pr.span?pr.span[0]+"–"+pr.span[1]+"h":""})` : "";
  $("cs-foot").innerHTML = `<b style="color:var(--muted)">${vc.lbl}:</b> ${vc.desc}.${vc.pct?progTxt:""} Tipo de día: <b>${CS_DIAS.find(d=>d[0]===state.csDia)[1]}</b>.`;
}

/* ---------- KPI línea: equidad de uso de flota (Lorenz + Gini) ---------- */
function renderEquidad(){
  const card=$("eq-flota-card");
  const d = (EQ.lineas||{})[state.linea];
  if(state.linea==="TODAS" || !d){ card.style.display="none"; return; }
  card.style.display="";
  const g=d.gini, col = g>=0.4?cssv("--critical"):g>=0.25?cssv("--warning"):cssv("--good");
  $("eq-gini").textContent = `Gini ${g.toFixed(2)}`;
  $("eq-gini").style.cssText = `margin-left:auto;background:${col}22;color:${col}`;
  const th=TH();
  if(!eqChart) eqChart=echarts.init($("eq-chart"));
  eqChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:44,right:16,top:18,bottom:34,containLabel:true},
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      formatter:p=>`${Math.round(p[0].value[0]*100)}% de los buses<br>concentra el <b>${Math.round((p[0].value[1])*100)}%</b> del trabajo`},
    xAxis:{type:"value",min:0,max:1,name:"% buses (menos→más usados)",nameLocation:"middle",nameGap:22,
      axisLabel:{color:th.mut,formatter:v=>Math.round(v*100)+"%"},axisLine:{lineStyle:{color:th.axis}},splitLine:{show:false}},
    yAxis:{type:"value",min:0,max:1,name:"% del trabajo",axisLabel:{color:th.mut,formatter:v=>Math.round(v*100)+"%"},splitLine:{lineStyle:{color:th.grid}}},
    series:[
      {type:"line",data:[[0,0],[1,1]],symbol:"none",lineStyle:{type:"dashed",color:th.mut,width:1},silent:true},
      {type:"line",data:d.lorenz,smooth:false,symbol:"none",lineStyle:{width:2.5,color:col},
       areaStyle:{color:col+"22"}}
    ]
  }, true);
  setTimeout(()=>eqChart.resize(),60);
  const interp = g>=0.4?"muy desigual — pocos buses cargan la operación":g>=0.25?"desigualdad moderada":"uso parejo de la flota";
  $("eq-stats").innerHTML = `
    <div style="font-size:13px;line-height:1.9">
      <div><b style="font-family:var(--mono);font-size:22px;color:${col}">${g.toFixed(2)}</b> <span class="hint">Gini de uso (0 = parejo · 1 = concentrado)</span></div>
      <div style="color:${col}">${interp}</div>
      <hr style="border:none;border-top:1px solid var(--line);margin:8px 0">
      <div><b>${d.buses}</b> buses · mediana <b>${d.exp_med}</b> exp · <b>${d.dias_med}</b> días operados${d.km_med!=null?` · <b>${fmt1(d.km_med)} km/día</b> por bus`:""}</div>
      <div>El <b>20% más usado</b> hace el <b style="color:${col}">${d.top20}%</b> del trabajo; el 20% menos usado, solo <b>${d.bot20}%</b>.</div>
      <div class="hint">Rango por bus: ${d.exp_min}–${d.exp_max} expediciones${d.km_max!=null?` · hasta ${fmt1(d.km_max)} km/día`:""} en el período.</div>
    </div>`;
  const en=$("eq-narr");
  if(en) en.innerHTML=`¿Se reparte el trabajo de forma <b>pareja entre los buses</b> de la línea, o unos pocos cargan la operación? La curva de Lorenz y el <b>Gini</b> (${g.toFixed(2)}) lo cuantifican: un Gini alto sugiere flota mal balanceada o vehículos subutilizados.`;
}

/* ---------- KPI territorial: brecha de cobertura por NSE (vista sistema) ---------- */
function renderNseGap(){
  const card=$("nse-gap-card");
  // territorial: sistema o comuna (no en vista de línea)
  if(state.linea!=="TODAS" || state.vista!=="normal" || !COB){ card.style.display="none"; return; }
  // quintiles de NSE ponderados por POBLACIÓN (p.n) (filtrando a la comuna si hay una elegida)
  const cells = COB.features.filter(f=>inComuna(f.properties.cy, f.properties.cx))
    .map(f=>f.properties).filter(p=>nseValido(p.nse) && p.n>0).sort((a,b)=>a.nse-b.nse);
  if(cells.length<25){ card.style.display="none"; return; }   // muy pocas celdas para quintiles
  card.style.display="";
  const totN = cells.reduce((s,c)=>s+c.n,0);
  const Q=[[],[],[],[],[]]; let acc=0,qi=0;
  cells.forEach(c=>{ acc+=c.n; Q[Math.min(4,Math.floor(acc/totN*5-1e-9))].push(c); });
  const labels=["NSE bajo","","NSE medio","","NSE alto"];
  const desierto=[], acceso=[];
  Q.forEach(q=>{ const n=q.reduce((s,c)=>s+c.n,0)||1;
    desierto.push(Math.round(1000*q.filter(c=>c.cov===0).reduce((s,c)=>s+c.n,0)/n)/10);
    acceso.push(Math.round(10*q.reduce((s,c)=>s+c.acc*c.n,0)/n)/10);
  });
  const th=TH();
  if(!nseChart) nseChart=echarts.init($("nse-chart"));
  nseChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:42,right:46,top:30,bottom:24,containLabel:true},
    legend:{data:["% en desierto","Acceso medio"],textStyle:{color:th.mut},top:0,right:0},
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx}},
    xAxis:{type:"category",data:["Q1","Q2","Q3","Q4","Q5"],axisLabel:{color:th.mut,
      formatter:(v,i)=>["Q1 ·\nmás vulnerable","Q2","Q3","Q4","Q5 ·\nmás acomodado"][i]},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:[{type:"value",name:"% desierto",axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
           {type:"value",name:"min",position:"right",axisLabel:{color:th.mut},splitLine:{show:false}}],
    series:[
      {name:"% en desierto",type:"bar",data:desierto,barWidth:"46%",itemStyle:{color:cssv("--critical"),borderRadius:[4,4,0,0]}},
      {name:"Acceso medio",type:"line",yAxisIndex:1,data:acceso,smooth:true,symbol:"circle",symbolSize:7,lineStyle:{width:2.5,color:cssv("--ref")},itemStyle:{color:cssv("--ref")}}
    ]
  }, true);
  setTimeout(()=>nseChart.resize(),60);
  const gap = (desierto[0]-desierto[4]).toFixed(1);
  // Ponderan por `p.n`, que es POBLACIÓN (n_per del Censo): el rótulo decía "viviendas".
  $("nse-foot").innerHTML = `Quintiles de habitantes por NSE (avalúo m²). Brecha Q1–Q5 en desierto de transporte: <b style="color:${gap>0?'#fb7185':'#34d399'}">${gap>0?'+':''}${gap} pts</b> ${gap>0?'(las zonas vulnerables están peor cubiertas)':'(sin penalización a las vulnerables)'}.`;
}

/* ---------- KPI línea: operación (ciclo/headway/bunching/regularidad) ---------- */
function renderOperacion(){
  const card=$("op-card"); const o=(OP.lineas||{})[state.linea];
  if(state.linea==="TODAS" || !o){ card.style.display="none"; return; }
  card.style.display="";
  const q=calcCalidad(state.linea);
  const opcard=(l,v,s)=>`<div class="kpi"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div>`;
  const bunCol = o.bunching>=12?cssv("--critical"):o.bunching>=7?cssv("--warning"):cssv("--good");
  $("op-stats").innerHTML = [
    opcard("Tiempo de ciclo", o.ciclo_med!=null?fmt(o.ciclo_med)+" min":"—", o.ciclo_med!=null?"entre dos salidas del mismo bus, con la espera en cabecera":sinCiclo(state.linea)),
    opcard("Intervalo (headway)", (o.hw_med??"—")+" min", (((CICLO&&CICLO.lineas)||{})[state.linea]||{}).familias?"entre salidas de un mismo recorrido (la línea tiene varios), por sentido":"entre salidas de la línea, por sentido"),
    opcard("Bunching", `<span style="color:${bunCol}">${o.bunching??"—"}%</span>`, "salidas a menos de 0,4 del intervalo de su hora"),
    opcard("Regularidad", (o.reg??"—"), "0 a 100, comparando dentro de la misma hora"),
  ].join("");
  $("op-foot").innerHTML = `${o.tt_med?`Viaje de extremo a extremo: <b>${fmt(o.tt_med)} min</b>.`:""}${q?` Índice de calidad de la línea: <b style="color:${calCol(q.score)}">${q.score}/100</b>.`:""}`;
}

/* ---------- KPI línea: frecuencia por variante (perfil 5 puntos + tendencia mensual) ---------- */
let varProfChart=null, varTrendChart=null;
function renderVarFreq(){
  const card=$("var-freq-card"); if(!card) return;
  card.style.display="none"; return;   // ELIMINADO temporalmente: "Frecuencia por variante" (puntos que se salen; revisar a fondo antes de reactivar)
  if(state.linea==="TODAS" || state.vista!=="normal" || !VFREQ){ card.style.display="none"; return; }
  const recs = Object.keys(VFREQ.variantes).filter(r=>VFREQ.variantes[r].linea===state.linea).sort();
  if(!recs.length){ card.style.display="none"; return; }
  card.style.display="";
  if(!recs.includes(curVar)) curVar = recs[0];
  const sel=$("var-sel");
  sel.innerHTML = recs.map(r=>`<option value="${r}" ${r===curVar?"selected":""}>Variante ${r}</option>`).join("");
  sel.onchange=()=>{ curVar=sel.value; drawVarCharts(); };
  drawVarCharts();
}
function drawVarCharts(){
  const th=TH(), v=VFREQ.variantes[curVar]; if(!v) return;
  const xs=VFREQ.horas.map(h=>h+"h"), COLP=[cssv("--live"),cssv("--ref"),cssv("--warn"),cssv("--violet"),cssv("--alert")];
  if(varProfChart) varProfChart.dispose(); varProfChart=echarts.init($("var-prof-chart"));
  varProfChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:36,right:12,top:34,bottom:22,containLabel:true},
    legend:{type:"scroll",top:0,textStyle:{color:th.mut,fontSize:10},itemWidth:12,itemHeight:8},
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx}},
    xAxis:{type:"category",data:xs,axisLabel:{color:th.mut,fontSize:9},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:{type:"value",name:"bus/h",axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    series:v.puntos.map((pt,i)=>({name:pt.n,type:"line",data:pt.freq,smooth:true,symbol:"none",
      lineStyle:{width:2,color:COLP[i]},itemStyle:{color:COLP[i]}}))
  },true);
  setTimeout(()=>varProfChart.resize(),60);
  const vt = VTREND&&VTREND.variantes&&VTREND.variantes[curVar], lt = VTREND&&VTREND.lineas&&VTREND.lineas[state.linea];
  if(VTREND && (vt||lt)){
    const xs2=VTREND.meses.map(mesLbl3);
    if(varTrendChart) varTrendChart.dispose(); varTrendChart=echarts.init($("var-trend-chart"));
    varTrendChart.setOption({
      textStyle:{fontFamily:th.font,color:th.tx},
      grid:{left:36,right:12,top:34,bottom:22,containLabel:true},
      legend:{top:0,textStyle:{color:th.mut,fontSize:10},itemWidth:12,itemHeight:8},
      tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx}},
      xAxis:{type:"category",data:xs2,axisLabel:{color:th.mut,fontSize:9},axisLine:{lineStyle:{color:th.axis}}},
      yAxis:{type:"value",name:"desp/día",axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
      series:[ vt?{name:"Variante "+curVar,type:"line",data:vt.dd,smooth:true,symbol:"circle",symbolSize:5,connectNulls:true,lineStyle:{width:2.6,color:cssv("--live")},itemStyle:{color:cssv("--live")}}:null,
               lt?{name:"Línea "+state.linea,type:"line",data:lt.dd,smooth:true,symbol:"none",connectNulls:true,lineStyle:{width:2,color:cssv("--nodata"),type:"dashed"},itemStyle:{color:cssv("--nodata")}}:null ].filter(Boolean)
    },true);
    setTimeout(()=>varTrendChart.resize(),60);
  }
  const cb=v.puntos.find(p=>p.n==="Cuello de botella");
  $("var-foot").innerHTML = `Variante <b>${curVar}</b>${cb&&cb.vel?` · cuello de botella a <b>${cb.vel} km/h</b>`:""}. La frecuencia de pasada cambia a lo largo de la ruta (terminal → centro) y del día — sirve para evaluar consistencia y bunching.`;
}

// por qué una línea no tiene tiempo de ciclo
function sinCiclo(l){ const c=((CICLO&&CICLO.lineas)||{})[l]||{}; return c.motivo==="no_alterna" ? "sin dato: ida y regreso no se alternan en el mismo bus" : c.motivo==="trazado" ? "sin dato: el trazado repite sus calles y los viajes no se pueden separar" : c.motivo==="rota" ? "sin dato: los buses rotan entre líneas" : "sin dato"; }
/* ---------- KPI: índice sintético de calidad por línea ---------- */
const calCol = s => s>=70?cssv("--good"):s>=50?cssv("--warning"):cssv("--critical");
function calcCalidad(l){
  const c=(CUMP.lineas||{})[l], o=(OP.lineas||{})[l], tc=(T.cells||{})[`TODAS|${l}`];
  if(c&&c.aviso&&c.aviso.L) return null;      // días insuficientes: no se califica
  const freq = c&&c.cumpl&&c.cumpl.L!=null ? Math.min(c.cumpl.L,100) : null;
  const reg  = o&&o.reg!=null ? o.reg : null;
  const vel  = tc&&tc.kpi&&tc.kpi.vel!=null ? Math.min(tc.kpi.vel/24*100,100) : null;
  const ab   = o&&o.bunching!=null ? Math.max(0,100-o.bunching*5) : null;
  const parts=[[freq,.30],[reg,.30],[vel,.20],[ab,.20]].filter(p=>p[0]!=null);
  if(!parts.length) return null;
  const ws=parts.reduce((s,p)=>s+p[1],0);
  return {score:Math.round(parts.reduce((s,p)=>s+p[0]*p[1],0)/ws),
          freq:freq==null?null:Math.round(freq), reg, vel:vel==null?null:Math.round(vel), ab:ab==null?null:Math.round(ab)};
}
function renderCalidad(){
  const card=$("calidad-card");
  const sys = state.comuna==="TODAS" && state.linea==="TODAS";
  if(!sys || !T){ card.style.display="none"; return; }
  const rows=(T.lineas||[]).map(l=>{const q=calcCalidad(l.linea);return q?{ln:l.linea,emp:l.empresa,...q}:null;}).filter(Boolean);
  if(!rows.length){ card.style.display="none"; return; }
  card.style.display="";
  rows.sort((a,b)=>b.score-a.score);
  $("calidad-box").innerHTML = rows.slice(0,14).map((r,i)=>`<div class="cump-row" data-l="${r.ln}" style="cursor:pointer">
    <span class="rk" style="color:var(--dim);font-family:var(--mono);min-width:20px">${i+1}</span>
    <b style="font-family:var(--mono);min-width:30px">${r.ln}</b>
    <span style="flex:1;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${r.emp||""}</span>
    <span class="bar" style="flex:0 0 90px;height:7px;border-radius:4px;background:var(--track);overflow:hidden"><i style="display:block;height:100%;width:${r.score}%;background:${calCol(r.score)}"></i></span>
    <span class="pct" style="color:${calCol(r.score)};min-width:38px;font-family:var(--mono)">${r.score}</span></div>`).join("");
  $("calidad-box").querySelectorAll(".cump-row").forEach(el=>el.onclick=()=>{state.linea=el.dataset.l;state.comuna="TODAS";render();});
  const best=rows[0], worst=rows[rows.length-1];
  $("calidad-foot").innerHTML = `Índice 0–100 = 30% frecuencia + 30% regularidad + 20% velocidad + 20% anti-bunching. Mejor: <b style="color:#34d399">${best.ln}</b> (${best.score}) · peor: <b style="color:#fb7185">${worst.ln}</b> (${worst.score}).`;
}

/* ---------- VISTAS ESPECIALES DEL TERRITORIO: Ranking / Comparador de comunas ---------- */
const RANK_VARS = [["vel","Velocidad","km/h"],["pct_det","Tiempo detenido","%"],["flota_pico","Flota en punta","buses"],["pulsos","Registros GPS","M"],["n_lineas","Líneas","#"]];
function velPeriodo(comuna){
  const c=(T.cells||{})[`${comuna}|TODAS`]; if(!c||!c.horas) return null;
  const vs=(PERIODO_H[state.periodo]||[]).map(h=>c.horas[h]&&c.horas[h].v).filter(v=>v>0);
  return vs.length ? vs.reduce((a,b)=>a+b,0)/vs.length : null;
}
function comunaVal(comuna,vk){
  if(vk==="vel") return velPeriodo(comuna);
  const k=(T.cells||{})[`${comuna}|TODAS`]; if(!k||!k.kpi) return null;
  return vk==="pulsos" ? k.kpi.pulsos/1e6 : k.kpi[vk];
}
function renderRankingView(){
  const vk=state.rankVar||"vel", vdef=RANK_VARS.find(v=>v[0]===vk);
  const vsel=RANK_VARS.map(v=>`<b data-rv="${v[0]}" class="${vk===v[0]?"on":""}">${v[1]}</b>`).join("");
  $("special-view").innerHTML=`<section class="widget"><div class="widget-h">
     <span class="ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg></span>
     <div class="min-w-0"><h3>Ranking de comunas · ${vdef[1]}</h3><span class="sub">ordena ${CITY.nombre} por la variable elegida${vk==="vel"?` · ${periodoLbl(state.periodo)}`:""}</span></div>
     <div class="seg" id="rank-var" style="margin-left:auto;flex-wrap:wrap">${vsel}</div></div>
     <div class="widget-b"><div id="rankview-chart" style="height:440px"></div><div class="hint" id="rankview-foot" style="margin-top:6px"></div></div></section>`;
  $("rank-var").querySelectorAll("b").forEach(el=>el.onclick=()=>{state.rankVar=el.dataset.rv;render();});
  const comunas=(GEO.features||[]).map(f=>f.properties.name);
  let rows=comunas.map(c=>({c,v:comunaVal(c,vk)})).filter(r=>r.v!=null);
  rows.sort((a,b)=> vk==="pct_det" ? b.v-a.v : a.v-b.v);   // barra horizontal: mayor arriba
  const th=TH(); if(rankChart) rankChart.dispose(); rankChart=echarts.init($("rankview-chart"));
  const best = vk==="pct_det" ? rows[0] : rows[rows.length-1];
  const mx=Math.max(...rows.map(r=>r.v));
  rankChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:8,right:60,top:10,bottom:18,containLabel:true},
    tooltip:{trigger:"axis",axisPointer:{type:"shadow"},backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      formatter:p=>`${p[0].name}<br><b>${fmt1(p[0].value)}</b> ${vdef[2]}`},
    xAxis:{type:"value",axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    yAxis:{type:"category",data:rows.map(r=>r.c),axisLabel:{color:th.tx,fontSize:11.5},axisLine:{lineStyle:{color:th.axis}}},
    series:[{type:"bar",data:rows.map(r=>({value:Math.round(r.v*10)/10,itemStyle:{color:speedRankColor(r.v/mx)}})),
      barWidth:"62%",label:{show:true,position:"right",color:th.mut,fontSize:11,formatter:o=>fmt1(o.value)+" "+vdef[2]}}]
  },true);
  setTimeout(()=>rankChart.resize(),60);
  $("rankview-foot").innerHTML = `Líder: <b style="color:#34d399">${best.c}</b> (${fmt1(best.v)} ${vdef[2]}). ${vk==="pct_det"?"Menor tiempo detenido es mejor.":vk==="vel"?"Mayor velocidad es mejor.":""}`;
}
const speedRankColor = t => `hsl(${t*150+10},65%,52%)`;
function renderComparador(){
  const comunas=(GEO.features||[]).map(f=>f.properties.name);
  if(!comunas.includes(state.cmpA)) state.cmpA=comunas[0];
  if(!comunas.includes(state.cmpB)) state.cmpB=comunas[1]||comunas[0];
  const opt=sel=>comunas.map(c=>`<option ${c===sel?"selected":""}>${c}</option>`).join("");
  $("special-view").innerHTML=`<section class="widget"><div class="widget-h">
     <span class="ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-4 4 4 4M16 7l4 4-4 4M4 11h16"/></svg></span>
     <div class="min-w-0"><h3>Comparador de comunas</h3><span class="sub">dos comunas lado a lado</span></div>
     <div style="margin-left:auto;display:flex;gap:8px;align-items:center">
       <select id="cmpA" class="side-search" style="width:auto;margin:0;padding:5px 8px">${opt(state.cmpA)}</select>
       <span style="color:var(--dim)">vs</span>
       <select id="cmpB" class="side-search" style="width:auto;margin:0;padding:5px 8px">${opt(state.cmpB)}</select></div></div>
     <div class="widget-b"><div id="cmp-grid" class="grid2" style="margin-bottom:14px"></div><div id="cmp-chart" style="height:280px"></div></div></section>`;
  $("cmpA").onchange=e=>{state.cmpA=e.target.value;render();};
  $("cmpB").onchange=e=>{state.cmpB=e.target.value;render();};
  const col=[cssv("--ref"),cssv("--warn")];
  const card=(comuna,ci)=>{
    const k=(T.cells||{})[`${comuna}|TODAS`]; const kpi=k&&k.kpi||{};
    return `<div style="border:1px solid var(--line);border-radius:12px;padding:14px">
      <div style="font-weight:600;color:${col[ci]};margin-bottom:8px">${comuna}</div>
      ${[["Velocidad media",fmt1(kpi.vel)+" km/h"],["Tiempo detenido",fmt1(kpi.pct_det)+" %"],["Flota en punta",fmt(kpi.flota_pico)],["Líneas",kpi.n_lineas||"—"],["Registros",((kpi.pulsos||0)/1e6).toFixed(1)+" M"]]
        .map(r=>`<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--line);font-size:13px"><span class="hint">${r[0]}</span><b style="font-family:var(--mono)">${r[1]}</b></div>`).join("")}</div>`;
  };
  $("cmp-grid").innerHTML = card(state.cmpA,0)+card(state.cmpB,1);
  // perfil de velocidad por hora superpuesto
  const th=TH(); if(cmpChart) cmpChart.dispose(); cmpChart=echarts.init($("cmp-chart"));
  const prof=comuna=>{const k=(T.cells||{})[`${comuna}|TODAS`];return k&&k.horas?k.horas.map(h=>h?h.v:null):[];};
  cmpChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:38,right:16,top:30,bottom:24,containLabel:true},
    legend:{data:[state.cmpA,state.cmpB],textStyle:{color:th.mut},top:0},
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx}},
    xAxis:{type:"category",data:HORAS,axisLabel:{color:th.mut,fontSize:9},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:{type:"value",name:"km/h",axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    series:[{name:state.cmpA,type:"line",data:prof(state.cmpA),smooth:true,symbol:"none",lineStyle:{width:2.5,color:col[0]}},
            {name:state.cmpB,type:"line",data:prof(state.cmpB),smooth:true,symbol:"none",lineStyle:{width:2.5,color:col[1]}}]
  },true);
  setTimeout(()=>cmpChart.resize(),60);
}

/* ---------- migrado de clásico: empresas + heatmaps temporales (vista sistema) ---------- */
const MES=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const mesLab = s => { const p=String(s).split("-"); return (MES[(+p[1]||1)-1]||"")+" "+(p[0]||"").slice(2); };
const sysScope = () => state.vista==="normal" && state.comuna==="TODAS" && state.linea==="TODAS";
function renderEmpresas(){
  const card=$("empresas-card");
  if(state.linea!=="TODAS" || state.vista!=="normal" || !EMPR.length){ card.style.display="none"; return; }
  // en comuna: solo las empresas que operan ahí
  let d = state.comuna==="TODAS" ? EMPR.slice() : EMPR.filter(e=>(e.comunas||"").includes(state.comuna));
  if(!d.length){ card.style.display="none"; return; }
  card.style.display="";
  d=d.sort((a,b)=>b.buses-a.buses).slice(0,18); const th=TH();
  if(empresasChart) empresasChart.dispose(); empresasChart=echarts.init($("empresas-chart"));
  empresasChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:8,right:52,top:8,bottom:16,containLabel:true},
    tooltip:{trigger:"axis",axisPointer:{type:"shadow"},backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      formatter:p=>{const x=d[p[0].dataIndex];return `<b>${x.fantasia}</b> (L${x.linea})<br>${x.razon_social}<br>Buses: <b>${x.buses}</b> · ${(x.pulsos/1e6).toFixed(1)} M pulsos<br>Vel ${x.vel} km/h · ${x.comunas}`;}},
    xAxis:{type:"value",name:"buses",axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    yAxis:{type:"category",inverse:true,data:d.map(x=>`${x.fantasia} (L${x.linea})`),axisLabel:{fontSize:11,color:th.tx},axisLine:{lineStyle:{color:th.axis}}},
    series:[{type:"bar",data:d.map(x=>x.buses),barWidth:"66%",itemStyle:{borderRadius:[0,5,5,0],
      color:new echarts.graphic.LinearGradient(1,0,0,0,[{offset:0,color:cssv("--violet")},{offset:1,color:cssv("--violet")+"59"}])},
      label:{show:true,position:"right",color:th.mut,fontSize:10.5,formatter:o=>o.value}}]
  },true);
  setTimeout(()=>empresasChart.resize(),60);
  const en=$("emp-narr");
  if(en) en.innerHTML=`Tamaño de flota por <b>empresa operadora</b> (una por línea)${state.comuna==="TODAS"?" en el sistema":" en "+state.comuna}. Sirve para dimensionar quién mueve el servicio y comparar escala entre operadores del perímetro regulado.`;
}
function renderHeat(){
  const card=$("heat-card");
  if(!sysScope() || (!MESH.length && !DOWH.length)){ card.style.display="none"; return; }
  card.style.display="";
  // el modo por defecto era SIEMPRE "mes", pero `flota_mes_hora.json` no existe en las ciudades
  // portadas (MESH=[]) -> el heatmap se abría vacío y reventaba en addColorStop con 'undefined'
  // (Math.max() de un arreglo vacío da -Infinity). Si el modo pedido no tiene datos, se cae al que sí.
  let hm=state.heatMode||"mes";
  if(hm==="mes" && !MESH.length) hm="dow";
  if(hm==="dow" && !DOWH.length) hm="mes";
  $("heat-mode").innerHTML=[["mes","Mes × hora",MESH.length],["dow","Semana × hora",DOWH.length]]
    .filter(([,,n])=>n)   // no ofrecer un modo sin datos
    .map(([k,l])=>`<b data-h="${k}" class="${hm===k?"on":""}">${l}</b>`).join("");
  $("heat-mode").querySelectorAll("b").forEach(el=>el.onclick=()=>{state.heatMode=el.dataset.h;renderHeat();});
  const th=TH(); if(heatChart) heatChart.dispose(); heatChart=echarts.init($("heat-chart"));
  let yCats,data,maxv;
  if(hm==="mes"){
    const meses=[...new Set(MESH.map(x=>x.mes))].sort();
    yCats=meses.map(mesLab); data=MESH.map(x=>[x.hora, meses.indexOf(x.mes), Math.round(x.prom)]);
    maxv=Math.max(...MESH.map(x=>x.prom));
  } else {
    // `dow` viene en convención BigQuery: 1=DOMINGO … 7=sábado (es lo que produce el pipeline de
    // GCCP y lo que replica kpi_dow_regularidad). Las etiquetas decían ["","Lun","Mar",…] y con
    // y=dow-1 rotulaban el domingo como "Lun": TODOS los días salían corridos uno. Verificado
    // midiendo la actividad de GCCP — dow=1 suma 7.382 (el día más bajo, o sea domingo) y estaba
    // rotulado "Lun". No cambiar sin volver a medir qué día es el de menos actividad.
    const lab={1:"Dom",2:"Lun",3:"Mar",4:"Mié",5:"Jue",6:"Vie",7:"Sáb"};
    yCats=[1,2,3,4,5,6,7].map(d=>lab[d]); data=DOWH.map(x=>[x.hora, x.dow-1, Math.round(x.prom)]);
    maxv=Math.max(...DOWH.map(x=>x.prom));
  }
  heatChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:54,right:20,top:12,bottom:44,containLabel:true},
    tooltip:{position:"top",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      formatter:p=>`${yCats[p.data[1]]} · ${HORAS[p.data[0]]}<br>Flota: <b>${fmt1(p.data[2])}</b> buses`},
    xAxis:{type:"category",data:HORAS,axisLabel:{color:th.mut,fontSize:9},axisLine:{lineStyle:{color:th.axis}},splitArea:{show:false}},
    yAxis:{type:"category",data:yCats,axisLabel:{color:th.tx,fontSize:11},axisLine:{lineStyle:{color:th.axis}}},
    visualMap:{min:0,max:Math.ceil(maxv),calculable:false,orient:"horizontal",left:"center",bottom:2,itemWidth:12,itemHeight:120,
      inRange:{color:["#0b1220","#143656","#0ea5e9",cssv("--good"),cssv("--warning")]},textStyle:{color:th.mut,fontSize:10}},
    series:[{type:"heatmap",data,label:{show:false},itemStyle:{borderColor:"rgba(0,0,0,.12)",borderWidth:1},
      emphasis:{itemStyle:{shadowBlur:8,shadowColor:"rgba(0,0,0,.5)"}}}]
  },true);
  setTimeout(()=>heatChart.resize(),60);
}

/* ---------- migrado de clásico: recorridos y corredores (vista sistema) ---------- */
const REC_VIEWS=[["top","Más flota"],["lentos","Más lentos · punta"],["reg","Menos regulares"],["corr","Corredores lentos"]];
function renderRecorridos(){
  const card=$("rec-card");
  const any=(REC.top.length||REC.lentos.length||REC.reg.length||REC.corr.length);
  if(!sysScope() || !any){ card.style.display="none"; return; }
  card.style.display="";
  const rv=state.recView||"top";
  $("rec-view").innerHTML=REC_VIEWS.map(([k,l])=>`<b data-r="${k}" class="${rv===k?"on":""}">${l}</b>`).join("");
  $("rec-view").querySelectorAll("b").forEach(el=>el.onclick=()=>{state.recView=el.dataset.r;renderRecorridos();});
  let rows, unit, foot, slow=false;
  if(rv==="top"){ rows=REC.top.slice().sort((a,b)=>b.flota_pico-a.flota_pico).slice(0,15).map(x=>({n:x.recorrido,v:x.flota_pico})); unit="buses"; foot="Recorridos con más flota desplegada en punta."; }
  else if(rv==="lentos"){ rows=REC.lentos.slice().sort((a,b)=>a.vel-b.vel).slice(0,15).map(x=>({n:x.recorrido,v:x.vel})); unit="km/h"; slow=true; foot="Recorridos más lentos en hora punta (peor velocidad comercial)."; }
  else if(rv==="reg"){ rows=REC.reg.slice().sort((a,b)=>b.cv-a.cv).slice(0,15).map(x=>({n:x.recorrido,v:Math.round(x.cv*1000)/10})); unit="% CV"; slow=true; foot="Mayor variabilidad de la oferta entre días (CV) = servicio menos regular."; }
  else { rows=REC.corr.slice().sort((a,b)=>a.vel_kmh-b.vel_kmh).slice(0,15).map(x=>({n:x.corredor,v:x.vel_kmh})); unit="km/h"; slow=true; foot="Ejes viales con menor velocidad de circulación de buses."; }
  const isCV = unit==="% CV";
  const colorOf = v => !slow ? cssv("--ref") : isCV ? `hsl(${(1-Math.min(v/40,1))*120},70%,50%)` : `hsl(${Math.min(v/35,1)*120},70%,50%)`;
  const th=TH(); if(recChart) recChart.dispose(); recChart=echarts.init($("rec-chart"));
  recChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:8,right:58,top:8,bottom:16,containLabel:true},
    tooltip:{trigger:"axis",axisPointer:{type:"shadow"},backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      formatter:p=>`${p[0].name}<br><b>${fmt1(p[0].value)}</b> ${unit}`},
    xAxis:{type:"value",axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    yAxis:{type:"category",inverse:true,data:rows.map(r=>r.n),axisLabel:{color:th.tx,fontSize:11},axisLine:{lineStyle:{color:th.axis}}},
    series:[{type:"bar",barWidth:"64%",data:rows.map(r=>({value:Math.round(r.v*10)/10,itemStyle:{color:colorOf(r.v)}})),
      label:{show:true,position:"right",color:th.mut,fontSize:10.5,formatter:o=>fmt1(o.value)+" "+unit}}]
  },true);
  setTimeout(()=>recChart.resize(),60);
  $("rec-foot").textContent=foot;
}

/* ---------- evolución 12 meses por comuna (¿mejoró o empeoró?) ---------- */
const EVOL_VARS=[["vel","Velocidad","km/h",1],["det","Tiempo detenido","%",-1],["pulsos","Registros","M",1]];
const MES3=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const mesLbl3 = s => { const p=String(s).split("-"); return (MES3[(+p[1]||1)-1]||"")+"'"+(p[0]||"").slice(2); };
function renderEvolucion(){
  const card=$("evol-card");
  const ambito = state.comuna==="TODAS" ? "TODAS" : state.comuna;
  const d=(EVOL.comunas||{})[ambito];
  if(state.linea!=="TODAS" || state.vista!=="normal" || !d){ card.style.display="none"; return; }
  card.style.display="";
  const vk=state.evolVar||"vel", vdef=EVOL_VARS.find(v=>v[0]===vk);
  $("evol-title").textContent = "Evolución últimos 12 meses" + (ambito==="TODAS"?"":` · ${ambito}`);
  $("evol-var").innerHTML=EVOL_VARS.map(v=>`<b data-e="${v[0]}" class="${vk===v[0]?"on":""}">${v[1]}</b>`).join("");
  $("evol-var").querySelectorAll("b").forEach(el=>el.onclick=()=>{state.evolVar=el.dataset.e;renderEvolucion();});
  const serie=d[vk]||[], xs=EVOL.meses.map(mesLbl3);
  const valid=serie.filter(x=>x!=null);
  const first=valid[0], last=valid[valid.length-1], delta=last!=null&&first!=null?Math.round((last-first)*10)/10:null;
  const mejor = vdef[3]>0 ? (delta>0) : (delta<0);
  const col = delta==null||Math.abs(delta)<0.2 ? cssv("--nodata") : mejor ? cssv("--good") : cssv("--critical");
  const th=TH(); if(evolChart) evolChart.dispose(); evolChart=echarts.init($("evol-chart"));
  evolChart.setOption({
    textStyle:{fontFamily:th.font,color:th.tx},
    grid:{left:40,right:18,top:16,bottom:24,containLabel:true},
    tooltip:{trigger:"axis",backgroundColor:th.tip,borderColor:th.tipB,textStyle:{color:th.tx},
      formatter:p=>`${p[0].name}<br>${vdef[1]}: <b>${p[0].value==null?"—":fmt1(p[0].value)} ${vdef[2]}</b>`},
    xAxis:{type:"category",data:xs,axisLabel:{color:th.mut,fontSize:10},axisLine:{lineStyle:{color:th.axis}}},
    yAxis:{type:"value",scale:true,name:vdef[2],axisLabel:{color:th.mut},splitLine:{lineStyle:{color:th.grid}}},
    series:[{type:"line",data:serie,smooth:true,symbol:"circle",symbolSize:6,connectNulls:true,
      lineStyle:{width:2.6,color:col},itemStyle:{color:col},areaStyle:{color:col+"1f"}}]
  },true);
  setTimeout(()=>evolChart.resize(),60);
  const flecha = delta==null?"":delta>0?"▲":delta<0?"▼":"=";
  $("evol-foot").innerHTML = delta==null ? "Sin datos suficientes." :
    `${vdef[1]} pasó de <b>${fmt1(first)}</b> a <b>${fmt1(last)} ${vdef[2]}</b> en ${valid.length} meses: <b style="color:${col}">${flecha} ${delta>0?"+":""}${delta} ${vdef[2]}</b> (${mejor?"mejora":"empeora"}).`;
}

/* ---------- init ---------- */
(async function(){
  try{
    const HIST = _liveUrl("hist/territorio.json");
    const loadT = fetch(HIST+"?t="+Date.now(),{cache:"no-store"}).then(r=>{if(!r.ok)throw 0;return r.json();}).catch(()=>J("territorio.json"));
    [T, GEOM, GEO, CUMP, PAR, CSEM] = await Promise.all([
      loadT, J("lineas_geom.json"), J(CITY.comunasGeojson), J("cumplimiento.json"),
      J("paraderos.json").catch(()=>({})), J("cumplimiento_semanal.json").catch(()=>({lineas:{}}))]);
    try{ setHdrVentana(); }catch(e){}   // el período del dato, ya con territorio.json cargado
    if(T.hasta){ const pe=$("periodo-pill"); if(pe) pe.textContent = "datos hasta "+T.hasta; }
    // Declara la VENTANA COMPLETA, no solo la fecha final: "Datos hasta jun-2025" no dice si hay
    // un mes o un año detrás, y con un solo mes (Antofagasta: junio 2025, 30 días) las cifras se
    // leen como si fueran la operación actual de la ciudad. `desde/hasta/dias` los escribe
    // refresh_historico midiendo el agregado.
    const vd=$("vfoot-data");
    if(vd){
      if(T.desde && T.hasta){
        const dd = T.dias ? ` · ${T.dias} ${T.dias===1?"día":"días"} con dato` : "";
        vd.textContent = (T.desde===T.hasta) ? `Datos: ${T.hasta}${dd}`
                                             : `Datos: ${T.desde} a ${T.hasta}${dd}`;
        if(T.meses===1) vd.textContent += " · un solo mes";
      } else {
        vd.textContent = "Datos hasta: "+(T.hasta||"—");
      }
    }
    fetch("data/version.json?t="+Date.now(),{cache:"no-store"}).then(r=>r.json()).then(v=>{
      const vb=$("vfoot-build"); if(!vb) return;
      vb.textContent = "Visor actualizado: "+BUILD+" (hora Chile)";
      if(v.build && v.build!==BUILD) vb.innerHTML += ' · <span class="nueva" onclick="location.reload(true)">⚠ hay una versión más nueva — recargar</span>';
    }).catch(()=>{ const vb=$("vfoot-build"); if(vb) vb.textContent="Visor actualizado: "+BUILD; });
    applyTheme(document.documentElement.dataset.theme || "dark");   // respeta el tema ya fijado (dark/light o cliente-*), no lo normaliza
    J("comuna_lineas.json").then(d=>{ CLIN=d; buildLineaList($("linea-search")?$("linea-search").value:""); }).catch(()=>{});
    // buildMapModes() se llama OTRA VEZ acá porque los modos temáticos (NSE, Salud, Educación)
    // se gatean por el dato de las manzanas, y la cobertura llega async: el selector se dibuja al
    // arrancar, cuando COB todavía es null, y sin este re-dibujo el modo NSE nunca aparecía aunque
    // `cobTiene('nse')` diera true (medido en Antofagasta: 3.260/3.260 manzanas con NSE).
    J("cobertura.json").then(d=>{ COB=d; if(_hayTren() && state.coverSub==="est"){ state.coverSub="tp"; buildCoverSub(); }
      if(_hayTren()) J("tren.json").then(t=>{ TREN=t; if(state.mapMode==="cover") renderMapa(); }).catch(()=>{});
      buildMapModes(); renderNseGap(); if(state.mapMode!=="live") renderMapa();
      if(LIVE && state.vista==="normal" && state.linea==="TODAS" && state.comuna==="TODAS") renderLiveExtras();
    }).catch(()=>{});
    J("ranking_lineas.json").then(d=>{ RANK=d; if(state.vista==="normal"&&state.linea==="TODAS") renderRanking(); }).catch(()=>{});
    J("flota_equidad.json").then(d=>{ EQ=d; renderEquidad(); }).catch(()=>{});
    J("operacion_linea.json").then(d=>{ OP=d; renderOperacion(); renderCalidad(); }).catch(()=>{});
    J("speed_grid_hora.json").then(d=>{ GRID=d; if(state.mapMode==="conges") renderMapa(); }).catch(()=>{});
    J("congestion_red.json").then(d=>{ CONGRED=d; if(state.mapMode==="conges"||state.mapMode==="bunch") renderMapa(); }).catch(()=>{});
    J("speed_grid_stats.json").then(d=>{ SGSTATS=d; if(state.mapMode==="conges"&&state.congSub!=="prom") renderMapa(); }).catch(()=>{});
    J("terminales_confirmados.json").then(d=>{ TERMCONF=d; if(state.mapMode==="terms") renderMapa(); }).catch(()=>{});
    J("red_freq.json").then(d=>{ RFREQ=d; if(state.mapMode==="bunch") renderMapa(); }).catch(()=>{});
    J("detenciones.json").then(d=>{ DET2=d; if(state.mapMode==="det") renderMapa(); }).catch(()=>{});
    J("terminales.json").then(d=>{ TERM=d; if(state.mapMode==="det") renderMapa(); }).catch(()=>{});
    J("destinos_principales.json").then(d=>{ DEST=d; if(state.mapMode==="cover"||state.mapMode==="trans") renderMapa(); }).catch(()=>{});
    J("paraderos_espera.json").then(d=>{ PESP=d; if(state.mapMode==="wait") renderMapa(); }).catch(()=>{});
    J("empresa_stats.json").then(d=>{ EMPR=d; renderEmpresas(); }).catch(()=>{});
    J("flota_mes_hora.json").then(d=>{ MESH=d; renderHeat(); }).catch(()=>{});
    J("dow_hora.json").then(d=>{ DOWH=d; renderHeat(); }).catch(()=>{});
    Promise.all([J("top_recorridos.json").catch(()=>[]),J("lentos_punta.json").catch(()=>[]),J("regularidad.json").catch(()=>[]),J("corredores.json").catch(()=>[])])
      .then(([t,l,r,c])=>{ REC={top:t,lentos:l,reg:r,corr:c}; renderRecorridos(); });
    J("evolucion_comuna.json").then(d=>{ EVOL=d; renderEvolucion(); }).catch(()=>{});
    J("vel_ciclo.json").then(d=>{ VCICLO=d; renderVelCiclo(); }).catch(()=>{});
    document.querySelectorAll(".vc-per").forEach(el=>el.onclick=()=>{ vcPer=el.dataset.p; document.querySelectorAll(".vc-per").forEach(b=>b.classList.toggle("active",b===el)); renderVelCiclo(); });
    document.querySelectorAll(".vc-sm").forEach(el=>el.onclick=()=>{ vcSm=+el.dataset.s; document.querySelectorAll(".vc-sm").forEach(b=>b.classList.toggle("active",b===el)); renderVelCiclo(); });
    Promise.all([J("variantes_freq.json").catch(()=>null), J("freq_trend.json").catch(()=>null)])
      .then(([vf,vt])=>{ VFREQ=vf; VTREND=vt; renderVarFreq(); });
    J("terminales_linea.json").then(d=>{ TLIN=d; if(state.linea!=="TODAS") renderMapa(); }).catch(()=>{});
    J("det_periodo.json").then(d=>{ DETP=d; if(state.mapMode==="det") render(); }).catch(()=>{});
    J("cobertura_lineas.json").then(d=>{ CLINE=d; if(state.mapMode==="cover") render(); }).catch(()=>{});
    J("bunching.json").then(d=>{ BUNCH=d; if(state.mapMode==="bunch") render(); }).catch(()=>{});
    J("bunching_arco.json").then(d=>{ BUNCHA=d; if(state.linea!=="TODAS") render(); }).catch(()=>{});
    J("ciclo.json").then(d=>{ CICLO=d; }).catch(()=>{});
    initCityChrome();
    buildMapModes();
    buildPeriodo(); buildPurpose(); buildCoverSub(); buildSentido(); buildDettipo(); buildCongsub();
    buildComunaTabs();
    buildLineaList();
    $("linea-search").addEventListener("input", e=>buildLineaList(e.target.value));
    $("reset-btn").onclick = ()=>{ Object.assign(state,{comuna:"TODAS",linea:"TODAS",vista:"normal"}); $("linea-search").value=""; buildLineaList(); render(); };
    render();
    loadLive(); setInterval(loadLive, 60000);   // buses operando ahora, refresco 60 s
    // F2: "actualizado hace Xs" — tick cada segundo
    tickLiveAge(); setInterval(tickLiveAge, 1000);
    // spec declarativo de KPIs (opcional, fallback al hardcode si no carga)
    J("kpis_spec.json").then(s=>{
      if(s && Array.isArray(s.kpis)) LIVE_KPIS = s.kpis.map(o=>({...o, f:(_LIVE_FMT[o.fmt]||_LIVE_FMT.int)}));
      // el spec trae los iconos EMOJI que usa GCCP y pisa los SVG inline: hay que volver a
      // dibujar la banda, o la histórica (que se pinta una sola vez) queda con los iconos grises.
      try{ renderKPIs(cellOf()); }catch(e){}
    }).catch(()=>{});
    J("baseline_30min.json").then(d=>{ BASE30=d;
      // la banda histórica de 8 tarjetas se arma CON el baseline, y este llega async: sin este
      // re-dibujo la banda se quedaba en las 4 planas aunque el dato ya estuviera cargado
      // (mismo patrón que el selector de modos de mapa con la cobertura).
      try{ renderKPIs(cellOf()); }catch(e){}
      loadDia(); }).catch(()=>{});   // baseline + vivo del inicio
    J("baseline_var.json").then(d=>{ BVAR=d; if(state.vista==="normal"&&state.linea!=="TODAS") renderVarObserved(); }).catch(()=>{});   // baseline por variante (Bloque 3)
    J("infraestructura.json").then(d=>{ INFRAE=d; if(state.modo==="infra") renderInfra(); else if(state.modo==="demanda") renderDemMap(); }).catch(()=>{});   // observatorio de infraestructura (+ geometría de ejes para el mapa de demanda)
    if(CITY.demanda){   // 3er lente: validaciones del medio de pago (abordajes)
      // línea seleccionada en modo operación = VISTA DE LÍNEA (Etapa 2): también consume estos JSON → refrescar.
      const _demLinePage = () => state.linea!=="TODAS" && state.modo==="operacion";
      J("demanda.json").then(d=>{ DEM=d; if(state.modo==="demanda") renderDemanda(); else if(_demLinePage()) render(); }).catch(()=>{});
      J("demanda_eslabon.json").then(d=>{ DEMESL=d; if(state.modo==="demanda"||_demLinePage()) renderDemMap(); }).catch(()=>{});   // nube de puntos (geométrico, Nivel 1)
      J("demanda_eslabon_p.json").then(d=>{ DEMESLP=d; if(state.modo==="demanda"||_demLinePage()){ renderDemCtrls(); renderDemMap(); } }).catch(()=>{});   // Nivel 2 (sentido real por patente)
      J("demanda_perfil.json").then(d=>{ DEMPERF=d; if(state.modo==="demanda") renderDemanda(); else if(_demLinePage()) render(); }).catch(()=>{});   // perfil de carga por línea (km × pax)
      J("demanda_eje.json").then(d=>{ DEMEJE=d; }).catch(()=>{});   // conservado (carga por eje, no lo usa el mapa)
    }
    J("flujo_ejes.json").then(d=>{ FLUJOEJES=d; if(state.modo==="infra") renderInfra(); }).catch(()=>{});   // flujo buses/h por eje×sentido
    J("vel_eje.json").then(d=>{ VELEJE=d; if(state.modo==="infra") renderInfra(); }).catch(()=>{});   // velocidad física + excesos por eje (v_1km)
    const _dtg=$("infra-diag-toggle"); if(_dtg) _dtg.onclick=()=>{ state.ejeDiag=!state.ejeDiag; _dtg.classList.toggle("on",state.ejeDiag);
      _dtg.style.background=state.ejeDiag?"var(--live)":"transparent"; _dtg.style.color=state.ejeDiag?"#04211d":"var(--text-mid)";
      if(!EJEDIAG){ J("eje_diag.json").then(d=>{ EJEDIAG=d; if(state.modo==="infra") renderInfra(); }).catch(()=>{}); } else if(state.modo==="infra") renderInfra(); };
    if(!state.infraMapMode) state.infraMapMode="tipo";
    document.querySelectorAll("#infra-map-modes b").forEach(b=>b.onclick=()=>{
      state.infraMapMode=b.dataset.mm;
      document.querySelectorAll("#infra-map-modes b").forEach(x=>x.classList.toggle("on",x===b));
      if(state.modo==="infra") renderInfra(); });
    document.querySelectorAll("#modo-switch button").forEach(b=>b.onclick=()=>{
      state.modo=b.dataset.modo;
      document.querySelectorAll("#modo-switch button").forEach(x=>x.classList.toggle("on",x===b));
      render();
    });
    // enlace directo a un lente: ?modo=infra | ?modo=demanda (sólo si el botón está visible en esta ciudad)
    { const _qm=new URLSearchParams(location.search).get("modo"), _qb=_qm&&document.querySelector(`#modo-switch button[data-modo="${_qm}"]`);
      if(_qb && getComputedStyle(_qb).display!=="none") _qb.click(); }
    const _isr=$("infra-search"); if(_isr) _isr.oninput=()=>{ const q=_isr.value.toLowerCase().trim();
      document.querySelectorAll("#infra-list .icard").forEach(el=>{ el.style.display = (!q||el.textContent.toLowerCase().includes(q))?"":"none"; }); };
    J("cobertura_din_lineas.json").then(d=>{ DINL=d; renderCobDinLinea(); if(state.mapMode==="cover" && state.coverSub==="din") render(); }).catch(()=>{});
    setInterval(loadDia, 60000);                 // dia.json (vivo vs normal), refresco 60 s
    addEventListener("resize", ()=>{ [csChart,eqChart,nseChart,rankChart,cmpChart,empresasChart,heatChart,recChart,evolChart,freqChart,linFreqChart,lineFreqHistChart,vcChart].forEach(c=>{try{c&&c.resize();}catch(e){}}); Object.values(varObsCharts||{}).forEach(c=>{try{c&&c.resize();}catch(e){}}); try{infraChart&&infraChart.resize();}catch(e){} if(lmap) lmap.invalidateSize(); if(imap) imap.invalidateSize(); syncMapHeight(); });
  }catch(e){ console.error(e); $("kpis2").innerHTML=`<div class="empty">No se pudieron cargar los datos.</div>`; }
})();
