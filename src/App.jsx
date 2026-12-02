import { useMemo, useState } from "react";
import { Activity, BookOpen, Cpu, FileCode2, GitBranch, LayoutDashboard, Menu, Search, ShieldCheck, Waves, X, ChevronRight, ExternalLink } from "lucide-react";
import { instructions, modules, validationCases } from "./data/mipsData";

const nav = [
  {id:"overview",label:"Resumen",icon:LayoutDashboard},
  {id:"explorer",label:"Explorador",icon:Cpu},
  {id:"validation",label:"Validación",icon:ShieldCheck},
  {id:"evidence",label:"Evidencias",icon:Waves},
  {id:"modules",label:"Módulos",icon:GitBranch},
  {id:"conclusions",label:"Conclusiones",icon:BookOpen}
];

const evidences = [
  {
    image: "01-clonacion-repositorio.png",
    title: "Clonación del repositorio",
    description: "Descarga del repositorio del proyecto para trabajar con los archivos del equipo.",
    category: "PREPARACIÓN"
  },
  {
    image: "02-cambio-rama-develop.png",
    title: "Cambio de rama",
    description: "Selección de la rama de desarrollo para trabajar en el proyecto.",
    category: "PREPARACIÓN"
  },
  {
    image: "03-inicio-modelsim.png",
    title: "Inicio de ModelSim",
    description: "Apertura del entorno de simulación ModelSim Intel FPGA Starter Edition.",
    category: "CONFIGURACIÓN"
  },
  {
    image: "04-creacion-proyecto.png",
    title: "Creación del proyecto",
    description: "Configuración inicial del proyecto dentro de ModelSim.",
    category: "CONFIGURACIÓN"
  },
  {
    image: "05-agregar-archivos-proyecto.png",
    title: "Carga de archivos",
    description: "Incorporación de los archivos Verilog necesarios para el proyecto.",
    category: "CONFIGURACIÓN"
  },
  {
    image: "06-ejecucion-sim-do.png",
    title: "Ejecución de sim.do",
    description: "Ejecución del script de simulación para preparar el entorno de trabajo.",
    category: "SIMULACIÓN"
  },
  {
    image: "07-compilacion-sin-errores.png",
    title: "Compilación del proyecto",
    description: "El transcript de ModelSim muestra una compilación sin errores ni advertencias.",
    category: "SIMULACIÓN"
  },
  {
    image: "08-modulos-en-biblioteca-work.png",
    title: "Módulos en biblioteca Work",
    description: "Visualización de los módulos compilados en la biblioteca de trabajo.",
    category: "SIMULACIÓN"
  },
  {
    image: "09-seleccion-testbench-principal.png",
    title: "Selección del testbench",
    description: "Selección de MIPS_Monociclo_tb como banco de pruebas principal.",
    category: "VALIDACIÓN"
  },
  {
    image: "10-ventana-simulacion.png",
    title: "Entorno de simulación",
    description: "Vista de la interfaz de simulación preparada para observar las señales del sistema.",
    category: "VALIDACIÓN"
  }
];

function App() {
  const [active,setActive] = useState("overview");
  const [selected,setSelected] = useState("add");
  const [filter,setFilter] = useState("Todos");
  const [query,setQuery] = useState("");
  const [sidebarOpen,setSidebarOpen] = useState(false);
  const [selectedEvidence, setSelectedEvidence] = useState(null);
  const current = instructions.find(item=>item.name===selected) || instructions[0];
  const filtered = useMemo(()=>instructions.filter(item=>(filter==="Todos"||item.format===filter)&&item.name.includes(query.toLowerCase())),[filter,query]);

  const go = (id) => { setActive(id); setSidebarOpen(false); document.getElementById(id)?.scrollIntoView({behavior:"smooth",block:"start"}); };
  const formatBits = current.fields.map(([key,value])=><div className="bit-field" key={key}><span>{key}</span><strong>{value}</strong></div>);

  return <div className="app-shell">
    <aside className={`sidebar ${sidebarOpen?"sidebar-open":""}`}>
      <div className="brand"><div className="brand-mark"><Cpu size={20}/></div><div><b>MIPS<span>LAB</span></b><small>REPORTE TÉCNICO</small></div><button className="icon-button close-menu" onClick={()=>setSidebarOpen(false)} aria-label="Cerrar menú"><X/></button></div>
      <div className="side-label">NAVEGACIÓN</div>
      <nav>{nav.map(({id,label,icon:Icon})=><button key={id} className={active===id?"nav-item active":"nav-item"} onClick={()=>go(id)}><Icon size={17}/><span>{label}</span>{active===id&&<ChevronRight size={15}/>}</button>)}</nav>
      <div className="course-card"><span>MATERIA</span><b>Arquitectura de Computadoras</b><small>Proyecto académico · 32 bits</small></div>
      <div className="sidebar-foot"><span className="status-dot"/> EN DESARROLLO <small>Versión inicial · 2026</small></div>
    </aside>
    {sidebarOpen&&<button className="scrim" onClick={()=>setSidebarOpen(false)} aria-label="Cerrar navegación"/>}
    <main className="main">
      <header className="topbar"><button className="icon-button menu-button" onClick={()=>setSidebarOpen(true)} aria-label="Abrir menú"><Menu/></button><div><small>REPORTE / PROCESADOR MIPS</small><h2>Datapath monociclo</h2></div><div className="top-status"><span className="status-dot"/> BORRADOR</div></header>
      <section id="overview" className="section hero-section">
        <div className="eyebrow"><span/> PROYECTO ACADÉMICO <i/> ARQUITECTURA DE COMPUTADORAS</div>
        <h1>Datapath Monociclo<br/><em>MIPS de 32 bits</em></h1>
        <p className="hero-copy">Simulación y análisis del recorrido de datos, las señales de control y la ejecución de instrucciones en un procesador monociclo.</p>
        <div className="hero-tags"><span>32-BIT ARCHITECTURE</span><span>SINGLE-CYCLE CPU</span><span>REPORTE INTERACTIVO</span></div>
        <div className="hero-glow"/><div className="chip-graphic"><Cpu size={90} strokeWidth={0.8}/><span>32</span></div>
      </section>
      <section className="stats-grid">
        <article className="stat-card"><span>INSTRUCCIONES</span><b>13</b><small>Conjunto implementado</small></article>
        <article className="stat-card"><span>FORMATOS</span><b>R · I · J</b><small>Codificación de 32 bits</small></article>
        <article className="stat-card"><span>MÓDULOS</span><b>10</b><small>Bloques funcionales</small></article>
        <article className="stat-card"><span>ANCHO DE DATOS</span><b>32 bits</b><small>Arquitectura MIPS</small></article>
      </section>
      <section className="section" id="explorer">
        <div className="section-heading"><div><div className="eyebrow">INTERACCIÓN / 01</div><h2>Explorador de instrucciones</h2><p>Selecciona una instrucción para consultar su codificación y señales de control.</p></div><span className="section-count">13 INSTRUCCIONES</span></div>
        <div className="panel explorer-panel">
          <div className="toolbar"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar instrucción..."/></div><div className="filter-pills">{["Todos","R","I","J"].map(f=><button key={f} className={filter===f?"selected":""} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
          <div className="instruction-list">{filtered.map(item=><button key={item.name} onClick={()=>setSelected(item.name)} className={selected===item.name?"instruction-chip chosen":"instruction-chip"}>{item.name}<small>{item.format}</small></button>)}</div>
          {filtered.length===0?<p className="empty-state">No hay instrucciones que coincidan con la búsqueda.</p>:<div className="instruction-detail">
            <div className="detail-heading"><div><span className="format-badge">{current.format} FORMAT</span><h3>{current.name}<small>{current.assembly}</small></h3></div><span className="opcode">OPCODE <b>{current.opcode}</b>{current.funct!=="—"&&<> · FUNCT <b>{current.funct}</b></>}</span></div>
            <p className="detail-description">{current.description}</p>
            <div className="subheading">CODIFICACIÓN DE INSTRUCCIÓN <span>32 BITS</span></div><div className="bit-fields">{formatBits}</div>
            <div className="subheading control-title">SEÑALES DE CONTROL <span>VALORES LÓGICOS</span></div><div className="signals-grid">{Object.entries(current.signals).map(([key,value])=><div className="signal" key={key}><span>{key}</span><b className={value===1?"on":value===0?"off":"unknown"}>{value===1?"ON":value===0?"OFF":"X"}</b></div>)}</div>
          </div>}
        </div>
      </section>
      <section className="section" id="validation">
        <div className="section-heading"><div><div className="eyebrow">PRUEBAS / 02</div><h2>Matriz de validación</h2><p>Casos propuestos para comprobar el comportamiento del datapath.</p></div><span className="draft-badge">DATOS DE EJEMPLO</span></div>
        <div className="panel table-wrap"><table><thead><tr><th>INSTRUCCIÓN</th><th>ESCENARIO</th><th>RESULTADO ESPERADO</th><th>OBSERVADO</th></tr></thead><tbody>{validationCases.map((row,i)=><tr key={i}><td><code>{row[0]}</code></td><td>{row[1]}</td><td>{row[2]}</td><td><span className="pending">{row[3]}</span></td></tr>)}</tbody></table><div className="table-note">Los estados observados se actualizarán con los resultados reales de las pruebas.</div></div>
      </section>
      <section className="section" id="evidence">
  <div className="section-heading">
    <div>
      <div className="eyebrow">IMPLEMENTACIÓN / 03</div>
      <h2>Evidencias del proyecto</h2>
      <p>
        Registro visual del proceso de configuración, compilación
        y preparación del entorno de simulación.
      </p>
    </div>
    <span className="draft-badge">10 EVIDENCIAS</span>
  </div>

  <div className="evidence-grid">
    {evidences.map((item, i) => (
      <article className="evidence-card" key={item.image}>
        <button
          className="evidence-image-button"
          onClick={() => setSelectedEvidence(item)}
          aria-label={`Ampliar ${item.title}`}
        >
          <img
            src={`/evidencias/${item.image}`}
            alt={item.title}
            className="evidence-image"
          />
          <span className="evidence-zoom">AMPLIAR ↗</span>
        </button>

        <div className="evidence-info">
          <span className="evidence-category">{item.category}</span>
          <b>{String(i + 1).padStart(2, "0")} · {item.title}</b>
          <small>{item.description}</small>
        </div>
      </article>
    ))}
  </div>

  {selectedEvidence && (
    <div
      className="evidence-modal"
      onClick={() => setSelectedEvidence(null)}
    >
      <button
        className="evidence-modal-close"
        onClick={() => setSelectedEvidence(null)}
        aria-label="Cerrar imagen"
      >
        <X size={24} />
      </button>

      <div
        className="evidence-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={`/evidencias/${selectedEvidence.image}`}
          alt={selectedEvidence.title}
        />
        <div>
          <span className="evidence-category">
            {selectedEvidence.category}
          </span>
          <h3>{selectedEvidence.title}</h3>
          <p>{selectedEvidence.description}</p>
        </div>
      </div>
    </div>
  )}
</section>
      <section className="section" id="modules">
        <div className="section-heading"><div><div className="eyebrow">ARQUITECTURA / 04</div><h2>Módulos del datapath</h2><p>Responsabilidad de los diez bloques funcionales considerados.</p></div></div>
        <div className="modules-grid">{modules.map(([name,description],i)=><article className="module-card" key={name}><span>{String(i+1).padStart(2,"0")}</span><div><b>{name}</b><p>{description}</p></div></article>)}</div>
      </section>
      <section className="section" id="conclusions">
        <div className="section-heading"><div><div className="eyebrow">CIERRE / 05</div><h2>Conclusiones</h2><p>Este apartado se completará después de analizar los resultados finales.</p></div></div>
        <div className="panel conclusion-panel"><FileCode2 size={24}/><div><b>Conclusiones por integrar</b><p>Documenta aquí los hallazgos de la práctica, el cumplimiento de los objetivos, las dificultades y las mejoras posibles una vez terminada la simulación.</p></div></div>
      </section>
      <footer className="footer"><span>DATAPATH MONOCICLO MIPS · 32 BITS</span><a href="https://github.com/Backyardigans-CUCEI/Pagina" target="_blank" rel="noreferrer">CÓDIGO FUENTE <ExternalLink size={13}/></a></footer>
    </main>
  </div>;
}

export default App;