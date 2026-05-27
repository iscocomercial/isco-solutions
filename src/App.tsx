import React, { useState } from "react";

type Lang = "es" | "en";

type Partner = {
  id: string;
  name: string;
  url: string;
  image: string;
  gallery: string[];
  category: Record<Lang, string>;
  intro: Record<Lang, string>;
  sells: Record<Lang, string[]>;
  features: Record<Lang, string[]>;
  applications: Record<Lang, string[]>;
  value: Record<Lang, string[]>;
};

const EMAIL = "isco.comercial@gmail.com";
const PHONE = "+57 318 372 7678";

const text = {
  es: {
    navSolutions: "Soluciones",
    navPartners: "Partners",
    navIndustries: "Industrias",
    navContact: "Contacto",
    ctaCall: "Agendar llamada",
    badge: "Tecnologías industriales globales · Representación comercial en las Américas",
    heroTitle: "Soluciones industriales globales para proyectos críticos en las Américas.",
    heroText:
      "ISCO Solutions conecta fabricantes internacionales especializados con clientes industriales que necesitan soluciones confiables para vías, acceso pesado, integridad de activos, ductos, contención secundaria y suministro de acero.",
    explore: "Explorar portafolio",
    contact: "Contactar ISCO",
    portfolioKicker: "Portafolio ISCO",
    portfolioTitle: "Partners especializados para problemas reales de campo.",
    portfolioText:
      "Una red de soluciones industriales enfocada en infraestructura, energía, oil & gas, minería, construcción, utilities y operaciones críticas.",
    view: "Ver solución",
    what: "Qué venden",
    features: "Características",
    applications: "Aplicaciones",
    value: "Valor comercial",
    official: "Sitio oficial",
    close: "Cerrar",
    whyKicker: "Por qué ISCO",
    whyTitle: "Un puente comercial serio entre proveedores globales y compradores industriales.",
    whyText:
      "ISCO no es una vitrina pasiva. Identificamos oportunidades, entendemos el problema técnico, conectamos al fabricante correcto y acompañamos la conversación comercial hasta construir una ruta clara de decisión.",
    whyItems: [
      "Representación comercial con criterio técnico.",
      "Desarrollo de negocios para infraestructura, energía, minería, oil & gas e industria.",
      "Prospección, mapeo de clientes, discovery técnico y seguimiento comercial.",
      "Enfoque en soluciones de alto valor, no en ventas transaccionales básicas."
    ],
    contactTitle: "Hablemos de tu proyecto u oportunidad comercial.",
    contactText:
      "ISCO Solutions atiende clientes industriales que buscan tecnologías probadas y fabricantes internacionales que quieren abrir mercado en Colombia, Latinoamérica y las Américas.",
    name: "Nombre",
    company: "Empresa",
    country: "País",
    message: "Cuéntanos brevemente tu necesidad",
    send: "Enviar consulta",
    note: "Las imágenes provienen de recursos públicos de los sitios oficiales de cada partner o sus páginas corporativas. Si alguna imagen no carga por bloqueo del servidor, reemplázala por un archivo autorizado en la carpeta public del proyecto.",
    footer: "Representación comercial independiente y desarrollo de negocios para tecnologías industriales."
  },
  en: {
    navSolutions: "Solutions",
    navPartners: "Partners",
    navIndustries: "Industries",
    navContact: "Contact",
    ctaCall: "Book a call",
    badge: "Global industrial technologies · Commercial representation across the Americas",
    heroTitle: "Global industrial solutions for critical projects across the Americas.",
    heroText:
      "ISCO Solutions connects specialized international manufacturers with industrial clients that need reliable solutions for roads, heavy access, asset integrity, pipelines, secondary containment and steel supply.",
    explore: "Explore portfolio",
    contact: "Contact ISCO",
    portfolioKicker: "ISCO Portfolio",
    portfolioTitle: "Specialized partners for real field problems.",
    portfolioText:
      "An industrial solutions network focused on infrastructure, energy, oil & gas, mining, construction, utilities and critical operations.",
    view: "View solution",
    what: "What they sell",
    features: "Features",
    applications: "Applications",
    value: "Commercial value",
    official: "Official site",
    close: "Close",
    whyKicker: "Why ISCO",
    whyTitle: "A serious commercial bridge between global suppliers and industrial buyers.",
    whyText:
      "ISCO is not a passive storefront. We identify opportunities, understand the technical problem, connect the right manufacturer and support the commercial conversation until there is a clear decision path.",
    whyItems: [
      "Commercial representation with technical judgment.",
      "Business development for infrastructure, energy, mining, oil & gas and industrial markets.",
      "Prospecting, client mapping, technical discovery and commercial follow-up.",
      "Focus on high-value solutions, not basic transactional sales."
    ],
    contactTitle: "Let’s discuss your project or market opportunity.",
    contactText:
      "ISCO Solutions supports industrial clients looking for proven technologies and international manufacturers seeking market development in Colombia, Latin America and the Americas.",
    name: "Name",
    company: "Company",
    country: "Country",
    message: "Briefly describe your need",
    send: "Send inquiry",
    note: "Images are loaded from public resources on each partner’s official or corporate pages. If a server blocks an image, replace it with an authorized asset in the project public folder.",
    footer: "Independent commercial representation and business development for industrial technologies."
  }
};

const partners: Partner[] = [
  {
    id: "lithtec",
    name: "LithTec™ / Lithified Technologies",
    url: "https://lithtec.com/",
    image: "https://lithtec.com/wp-content/uploads/2023/08/img-1-lithtec.jpg",
    gallery: [
      "https://lithtec.com/wp-content/uploads/2023/08/img-1-lithtec.jpg",
      "https://lithtec.com/wp-content/uploads/2023/11/image-of-LithTec-Designs-vs-Traditional-Designs.jpg",
      "https://lithtec.com/wp-content/uploads/2023/11/image-of-Revolutionize-Your-Roadways-Cost-Effective.jpg"
    ],
    category: { es: "Tecnología para bases viales y estabilización", en: "Road base and soil stabilization technology" },
    intro: {
      es: "LithTec™ High Performance Pavement está orientado a crear bases viales resilientes, reducir espesores de pavimento y mejorar el costo total de construcción de vías.",
      en: "LithTec™ High Performance Pavement is focused on resilient road bases, reduced pavement thickness and improved total road construction cost."
    },
    sells: {
      es: ["Tecnología LithTec™ para bases y subbases", "Ingeniería de valor para estructuras viales", "Muestreo geotécnico, personalización, pruebas y diseño"],
      en: ["LithTec™ technology for bases and subbases", "Value engineering for pavement structures", "Geotechnical sampling, customization, testing and design"]
    },
    features: {
      es: ["Base vial resistente y resiliente", "Diseño con datos geotécnicos", "Pruebas ASTM/AASHTO como CBR, UCS, PI y módulo resiliente", "Potencial reducción de asfalto, concreto y material importado"],
      en: ["Strong and resilient road base", "Design based on geotechnical data", "ASTM/AASHTO testing such as CBR, UCS, PI and resilient modulus", "Potential reduction of asphalt, concrete and imported material"]
    },
    applications: {
      es: ["Vías industriales", "Caminos mineros", "Vías rurales", "Patios logísticos", "Accesos remotos"],
      en: ["Industrial roads", "Mining roads", "Rural roads", "Logistics yards", "Remote access"]
    },
    value: {
      es: ["Menor costo total de vía", "Mayor durabilidad", "Uso eficiente de materiales locales", "Interesante para proyectos con tráfico pesado"],
      en: ["Lower total road cost", "Longer durability", "Efficient use of local materials", "Strong fit for heavy-traffic projects"]
    }
  },
  {
    id: "emtek",
    name: "Anthony Composites / emtek®",
    url: "https://www.anthonycomposites.com/",
    image: "https://www.anthonycomposites.com/wp-content/uploads/2023/08/compliant-foam-distribution-layer.jpg",
    gallery: [
      "https://www.anthonycomposites.com/wp-content/uploads/2023/08/compliant-foam-distribution-layer.jpg",
      "https://www.anthonycomposites.com/wp-content/uploads/2023/08/low-water-crossing-render.jpg",
      "https://www.anthonycomposites.com/wp-content/uploads/2023/08/ongoing-monitoring.jpg"
    ],
    category: { es: "Mats compuestos para acceso pesado", en: "Engineered composite mats for heavy access" },
    intro: {
      es: "emtek® significa engineered matting technology. Es un panel laminado de madera compuesta para accesos off-highway y terrenos no mejorados.",
      en: "emtek® stands for engineered matting technology. It is a laminated hardwood composite panel for off-highway and unimproved site access."
    },
    sells: {
      es: ["Mats laminados de madera compuesta", "Sistemas de acceso temporal", "Plataformas para equipos pesados", "Soluciones para energía, ambiente, cruces y vías rurales"],
      en: ["Laminated hardwood composite mats", "Temporary access systems", "Heavy equipment platforms", "Solutions for energy, environmental, crossings and rural roads"]
    },
    features: {
      es: ["Tecnología patentada", "Valores de material publicados", "Pruebas diarias de carga", "Desempeño predecible respaldado por ingeniería profesional"],
      en: ["Patented technology", "Published material values", "Daily load testing", "Predictable performance backed by professional engineering"]
    },
    applications: {
      es: ["Accesos temporales", "Energía", "Medio ambiente", "Cruces migratorios", "Vías rurales", "Floating access"],
      en: ["Temporary access", "Energy", "Environmental", "Migratory crossing", "Rural roads", "Floating access"]
    },
    value: {
      es: ["Acceso más seguro para maquinaria", "Menor riesgo en terrenos difíciles", "Solución reutilizable", "Mejor planeación de accesos temporales"],
      en: ["Safer equipment access", "Lower risk in difficult terrain", "Reusable solution", "Better temporary access planning"]
    }
  },
  {
    id: "lifetech",
    name: "LifeTech Engineering / RBLX Software",
    url: "https://lteng.co.uk/",
    image: "https://lteng.co.uk/wp-content/uploads/2020/05/Lifetech-RBLX-scaled.jpg",
    gallery: [
      "https://lteng.co.uk/wp-content/uploads/2020/05/Lifetech-RBLX-scaled.jpg",
      "https://lteng.co.uk/wp-content/uploads/2020/05/Area-Financial-Risk-Forecast-Graph.png",
      "https://lteng.co.uk/wp-content/uploads/2020/04/Oil-Gas-industry-services.jpg"
    ],
    category: { es: "Integridad de activos, software y capacitación", en: "Asset integrity, software and training" },
    intro: {
      es: "LifeTech Engineering ofrece servicios de Asset Integrity Management, RBI, FFS, corrosión, extensión de vida, software especializado y entrenamiento técnico.",
      en: "LifeTech Engineering provides Asset Integrity Management, RBI, FFS, corrosion, life extension, specialist software and technical training."
    },
    sells: {
      es: ["Asset Integrity Management", "Risk-Based Inspection (RBI)", "Fitness for Service (FFS)", "Corrosion Management", "RBLX, FITest y FUSION Software", "Capacitación API y cursos técnicos"],
      en: ["Asset Integrity Management", "Risk-Based Inspection (RBI)", "Fitness for Service (FFS)", "Corrosion Management", "RBLX, FITest and FUSION Software", "API training and technical courses"]
    },
    features: {
      es: ["Gestión de riesgo e integridad", "Herramientas digitales para decisiones técnicas", "Soporte para activos durante su ciclo de vida", "Experiencia en oil & gas y equipos críticos"],
      en: ["Risk and integrity management", "Digital tools for technical decisions", "Asset lifecycle support", "Experience in oil & gas and critical equipment"]
    },
    applications: {
      es: ["Refinerías", "Petroquímica", "Oil & gas", "Tanques", "Tuberías", "Recipientes a presión"],
      en: ["Refineries", "Petrochemicals", "Oil & gas", "Tanks", "Piping", "Pressure vessels"]
    },
    value: {
      es: ["Mejor planificación de inspecciones", "Reducción de riesgo operativo", "Soporte normativo", "Priorización técnica basada en riesgo"],
      en: ["Better inspection planning", "Reduced operational risk", "Compliance support", "Risk-based technical prioritization"]
    }
  },
  {
    id: "pipesak",
    name: "PipeSak® Pipeline Protection",
    url: "https://pipesak.com/",
    image: "https://pipesak.com/wp-content/uploads/2020/02/pipepillo-article-fig3.png",
    gallery: [
      "https://pipesak.com/wp-content/uploads/2020/02/pipepillo-article-fig3.png",
      "https://pipesak.com/wp-content/uploads/2020/02/pipepillo-article-fig4.png",
      "https://pipesak.com/wp-content/uploads/2020/02/pipepillo-article-fig5.png"
    ],
    category: { es: "Protección, soporte y estabilidad de ductos", en: "Pipeline protection, support and stability" },
    intro: {
      es: "PipeSak® desarrolla soluciones diseñadas para proteger ductos: pesos, soportes, rockshield, lagging y protección extrema para integridad de tuberías.",
      en: "PipeSak® develops engineered pipeline protection solutions: weights, supports, rockshield, lagging and extreme protection for pipeline integrity."
    },
    sells: {
      es: ["PipeSak® Pipeline Weights", "PipePillo® Supports", "RockStop® Rockshield", "PipeDefender® Extreme Protection", "Servicios de llenado y entrenamiento"],
      en: ["PipeSak® Pipeline Weights", "PipePillo® Supports", "RockStop® Rockshield", "PipeDefender® Extreme Protection", "Filling and training services"]
    },
    features: {
      es: ["Control de flotabilidad", "Soporte dentro y fuera de zanja", "Protección contra roca e impacto", "Diseñado para integridad a largo plazo"],
      en: ["Buoyancy control", "In-trench and out-of-trench support", "Rock and impact protection", "Designed for long-term integrity"]
    },
    applications: {
      es: ["Oleoductos", "Gasoductos", "Cruces de ríos", "Zonas rocosas", "Ductos enterrados"],
      en: ["Oil pipelines", "Gas pipelines", "River crossings", "Rocky areas", "Buried pipelines"]
    },
    value: {
      es: ["Protección del recubrimiento", "Reducción de riesgos de flotación", "Instalación más segura", "Mejor desempeño en terrenos complejos"],
      en: ["Coating protection", "Reduced buoyancy risks", "Safer installation", "Better performance in complex terrain"]
    }
  },
  {
    id: "sioux",
    name: "Sioux Secondary Containment",
    url: "https://siouxsecondarycontainment.com/",
    image: "https://siouxsecondarycontainment.com/assets/uploads/general/157web.jpg",
    gallery: [
      "https://siouxsecondarycontainment.com/assets/uploads/general/157web.jpg",
      "https://siouxsecondarycontainment.com/assets/uploads/general/DuraLife-14GaugeSystem.jpg",
      "https://siouxsecondarycontainment.com/assets/uploads/general/duke-rbts-ranch0009.jpg"
    ],
    category: { es: "Sistemas de contención secundaria en acero", en: "Steel secondary containment systems" },
    intro: {
      es: "Sioux ofrece sistemas Dura Life® de contención secundaria en acero galvanizado tratado químicamente para almacenamiento industrial y protección ambiental.",
      en: "Sioux offers Dura Life® secondary containment systems made from chemically treated galvanized steel for industrial storage and environmental protection."
    },
    sells: {
      es: ["Dura Life® containment systems", "Sistemas corrugados", "Flat panel systems", "Ground Guard Systems", "Accesorios de contención"],
      en: ["Dura Life® containment systems", "Corrugated systems", "Flat panel systems", "Ground Guard Systems", "Containment accessories"]
    },
    features: {
      es: ["Acero galvanizado tratado", "Construcción heavy-duty", "Sistemas desmontables y reubicables", "Alternativa a diques de concreto o tierra"],
      en: ["Treated galvanized steel", "Heavy-duty construction", "Disassemblable and relocatable systems", "Alternative to concrete or earth dikes"]
    },
    applications: {
      es: ["Tanques de combustible", "Químicos", "Oil & gas", "Agricultura", "Petroquímica", "Protección ambiental"],
      en: ["Fuel tanks", "Chemicals", "Oil & gas", "Agriculture", "Petrochemicals", "Environmental protection"]
    },
    value: {
      es: ["Mayor control ambiental", "Montaje práctico", "Flexibilidad para relocalización", "Durabilidad en campo"],
      en: ["Improved environmental control", "Practical installation", "Relocation flexibility", "Field durability"]
    }
  },
  {
    id: "octal",
    name: "Octal Steel",
    url: "https://www.octalsteel.com/",
    image: "https://www.octalsteel.com/wp-content/uploads/2017/09/API-5L-LSAW-Production-line-Octalsteel-scaled.jpg",
    gallery: [
      "https://www.octalsteel.com/wp-content/uploads/2017/09/API-5L-LSAW-Production-line-Octalsteel-scaled.jpg",
      "https://www.octalsteel.com/wp-content/uploads/2020/03/api-5l-grade-b-vs-a106-grade-b-vs-a53-grade-b.jpg",
      "https://www.octalsteel.com/wp-content/uploads/2017/06/OCTAL-Certifications-300x120.png"
    ],
    category: { es: "Tubería de acero, OCTG y accesorios", en: "Steel pipe, OCTG and fittings" },
    intro: {
      es: "Octal Steel suministra tubería de acero, OCTG, casing, tubing, fittings, flanges, válvulas y productos relacionados para proyectos industriales y oil & gas.",
      en: "Octal Steel supplies steel pipe, OCTG, casing, tubing, fittings, flanges, valves and related products for industrial and oil & gas projects."
    },
    sells: {
      es: ["API 5L line pipe", "ERW, LSAW, SSAW y seamless pipe", "API 5CT casing y tubing", "Fittings, flanges y válvulas", "Placas y productos de acero"],
      en: ["API 5L line pipe", "ERW, LSAW, SSAW and seamless pipe", "API 5CT casing and tubing", "Fittings, flanges and valves", "Steel plates and related products"]
    },
    features: {
      es: ["Trazabilidad y certificación", "Grados API 5L como Gr B, X42, X52, X60, X65 y X70", "Soporte para compras industriales", "Amplio portafolio oil & gas"],
      en: ["Traceability and certification", "API 5L grades such as Gr B, X42, X52, X60, X65 and X70", "Industrial procurement support", "Broad oil & gas portfolio"]
    },
    applications: {
      es: ["Oil & gas", "Pipelines", "Agua", "Minería", "Plantas industriales", "EPC"],
      en: ["Oil & gas", "Pipelines", "Water", "Mining", "Industrial plants", "EPC"]
    },
    value: {
      es: ["Suministro internacional", "Amplio rango de estándares", "Soporte documental", "Útil para compras técnicas y EPC"],
      en: ["International supply", "Wide range of standards", "Documentation support", "Useful for technical procurement and EPC"]
    }
  }
];

function Logo() {
  return (
    <div className="logoWrap">
      <div className="mark">
        <span className="m1" />
        <span className="m2" />
        <span className="m3" />
        <span className="m4" />
      </div>
      <div className="wordmark">
        <div className="isco">ISCO</div>
        <div className="solutions">SOLUTIONS</div>
      </div>
    </div>
  );
}

function BulletBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bulletBlock">
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>("es");
  const [selected, setSelected] = useState<Partner | null>(null);
  const t = text[lang];

  const mailSubject = encodeURIComponent("ISCO Solutions - Commercial Inquiry");
  const mailBody = encodeURIComponent(`Hola ISCO,

Quiero conversar sobre una oportunidad o proyecto.

Empresa:
País:
Necesidad:
Teléfono:
`);
  const mailTo = `mailto:${EMAIL}?subject=${mailSubject}&body=${mailBody}`;

  return (
    <main>
      <style>{`
        *{box-sizing:border-box} html{scroll-behavior:smooth} body{margin:0;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Arial,sans-serif;background:#06111f;color:white} a{text-decoration:none;color:inherit}
        main{min-height:100vh;background:radial-gradient(circle at 14% 14%,rgba(0,209,255,.22),transparent 28%),radial-gradient(circle at 88% 3%,rgba(70,47,255,.25),transparent 30%),linear-gradient(180deg,#06111f 0%,#081827 52%,#050b12 100%)}
        .nav{position:sticky;top:0;z-index:40;background:rgba(6,17,31,.82);backdrop-filter:blur(18px);border-bottom:1px solid rgba(255,255,255,.08)}
        .navin{max-width:1220px;margin:auto;padding:15px 22px;display:flex;align-items:center;justify-content:space-between;gap:18px}.logoWrap{display:flex;align-items:center;gap:14px}.mark{width:52px;height:52px;position:relative;flex:none}.mark span{position:absolute;background:linear-gradient(135deg,#21f2db 0%,#0b79ff 62%,#1600b8 100%);box-shadow:0 16px 34px rgba(0,153,255,.25)}.m1{left:0;top:13px;width:23px;height:35px;border-radius:18px 5px 5px 18px}.m2{left:22px;top:0;width:35px;height:23px;border-radius:18px 18px 5px 5px}.m3{left:29px;top:26px;width:23px;height:35px;border-radius:5px 18px 18px 5px}.m4{left:5px;top:35px;width:35px;height:23px;border-radius:5px 5px 18px 18px}.wordmark{display:flex;flex-direction:column;justify-content:center}.isco{font-size:28px;font-weight:950;letter-spacing:.4px;line-height:.82}.solutions{font-size:10px;letter-spacing:6.2px;color:#a9b9ca;font-weight:850;margin-top:8px}
        .navlinks{display:flex;gap:24px;font-size:14px;color:#b9c7d8}.navlinks a:hover{color:#fff}.rightNav{display:flex;align-items:center;gap:12px}.lang{display:flex;border:1px solid rgba(255,255,255,.13);border-radius:999px;padding:4px;background:rgba(255,255,255,.05)}.lang button{border:0;background:transparent;color:#b9c7d8;padding:9px 12px;border-radius:999px;font-weight:850;cursor:pointer}.lang .active{background:#2ee7ff;color:#04101d}.btn{border:0;border-radius:999px;padding:14px 22px;font-weight:900;background:#2ee7ff;color:#04101d;cursor:pointer;box-shadow:0 15px 40px rgba(46,231,255,.2);transition:.2s}.btn:hover{transform:translateY(-2px)}.ghost{background:rgba(255,255,255,.06);color:white;border:1px solid rgba(255,255,255,.14);box-shadow:none}.darkBtn{background:#071322;color:white}
        .hero{max-width:1220px;margin:auto;padding:86px 22px 72px;display:grid;grid-template-columns:1.02fr .98fr;gap:48px;align-items:center}.eyebrow{display:inline-flex;border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.055);color:#c1cee0;border-radius:999px;padding:10px 16px;font-weight:800;font-size:13px;margin-bottom:24px}h1{font-size:64px;line-height:.95;margin:0;letter-spacing:-3px}.blue{background:linear-gradient(90deg,#2ee7ff,#fff);-webkit-background-clip:text;color:transparent}.lead{font-size:20px;line-height:1.64;color:#c7d3e1;max-width:680px;margin:28px 0}.actions{display:flex;gap:14px;flex-wrap:wrap}.visual{border:1px solid rgba(255,255,255,.1);background:linear-gradient(145deg,rgba(255,255,255,.11),rgba(255,255,255,.035));border-radius:38px;padding:18px;box-shadow:0 40px 120px rgba(0,0,0,.38)}.heroImg{height:445px;border-radius:30px;background:linear-gradient(rgba(3,12,24,.08),rgba(3,12,24,.84)),url('https://www.anthonycomposites.com/wp-content/uploads/2023/08/compliant-foam-distribution-layer.jpg') center/cover;display:flex;align-items:end;padding:28px}.heroImg b{font-size:30px;letter-spacing:-.8px}.heroImg p{color:#d6e1ee;max-width:430px;line-height:1.5}.stats{border-top:1px solid rgba(255,255,255,.08);border-bottom:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03)}.statsin{max-width:1220px;margin:auto;padding:34px 22px;display:grid;grid-template-columns:repeat(4,1fr);gap:20px;text-align:center}.stat strong{font-size:34px;color:#2ee7ff}.stat span{display:block;color:#aab9c9;margin-top:6px}
        section{max-width:1220px;margin:auto;padding:86px 22px}.sectionHead{max-width:820px;margin-bottom:38px}.kicker{color:#2ee7ff;font-weight:950;letter-spacing:4px;font-size:12px;text-transform:uppercase}h2{font-size:48px;line-height:1.02;margin:14px 0 18px;letter-spacing:-2px}.muted{color:#bac8d9;font-size:18px;line-height:1.65}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.card{overflow:hidden;background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.10);border-radius:32px;transition:.25s}.card:hover{transform:translateY(-7px);background:rgba(255,255,255,.085);border-color:rgba(46,231,255,.24)}.cardImg{height:202px;background-size:cover;background-position:center}.cardBody{padding:26px}.card h3{font-size:23px;margin:0 0 8px;letter-spacing:-.6px}.card h4{font-size:14px;color:#2ee7ff;margin:0 0 16px;line-height:1.35}.card p{color:#c5d1df;line-height:1.62}.chips{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0}.chip{font-size:12px;color:#dbeafe;background:rgba(46,231,255,.1);border:1px solid rgba(46,231,255,.18);border-radius:999px;padding:8px 10px}.more{width:100%;margin-top:8px}.why{display:grid;grid-template-columns:1fr 1fr;gap:26px}.panel{border-radius:34px;background:linear-gradient(135deg,rgba(46,231,255,.16),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.10);padding:38px}.list{display:grid;gap:16px}.item{display:flex;gap:12px;color:#d6e1ee;font-size:18px;line-height:1.45}.check{color:#2ee7ff;font-weight:950}.industriesGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:26px}.industry{border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.055);padding:18px;border-radius:20px;font-weight:850;color:#dce8f7}.contact{background:white;color:#071322;border-radius:36px;padding:42px;display:grid;grid-template-columns:1fr 1fr;gap:30px}.contact .muted{color:#526173}.contactbox{background:#eef4f8;border-radius:28px;padding:28px;color:#071322}.contactbox p{margin:14px 0;font-weight:800}.field{width:100%;border:1px solid #ccd6e0;border-radius:16px;padding:14px 16px;margin:8px 0;background:white;font:inherit}.textarea{min-height:112px;resize:vertical}footer{text-align:center;color:#7f8fa3;padding:36px 22px;border-top:1px solid rgba(255,255,255,.08)}footer .logoWrap{justify-content:center;margin-bottom:18px}
        .modal{position:fixed;inset:0;background:rgba(1,7,15,.80);backdrop-filter:blur(12px);z-index:80;display:flex;align-items:center;justify-content:center;padding:22px}.modalBox{max-width:1120px;width:100%;max-height:90vh;overflow:auto;background:#071322;border:1px solid rgba(255,255,255,.12);border-radius:36px;box-shadow:0 40px 120px rgba(0,0,0,.60)}.modalHero{height:355px;background-size:cover;background-position:center;position:relative}.modalHero:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#071322 3%,rgba(7,19,34,.25) 80%)}.modalContent{padding:36px}.modalTop{display:flex;justify-content:space-between;gap:22px;align-items:flex-start}.modalTop h2{margin-top:8px}.x{background:rgba(255,255,255,.08);color:white;border:1px solid rgba(255,255,255,.15);border-radius:999px;padding:10px 14px;cursor:pointer;flex:none}.gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:24px 0 30px}.gallery div{height:165px;border-radius:20px;background-size:cover;background-position:center;border:1px solid rgba(255,255,255,.10)}.infoGrid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}.bulletBlock{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);border-radius:22px;padding:22px}.bulletBlock h4{font-size:18px;margin:0 0 12px;color:#2ee7ff}.bulletBlock ul{margin:0;padding-left:20px;color:#d3deeb;line-height:1.75}.modalActions{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}.note{margin-top:16px;font-size:12px;color:#90a1b6;line-height:1.55}
        @media(max-width:980px){.hero,.why,.contact{grid-template-columns:1fr}.cards,.statsin{grid-template-columns:1fr 1fr}.infoGrid{grid-template-columns:1fr}.industriesGrid{grid-template-columns:1fr 1fr}h1{font-size:48px}h2{font-size:36px}.navlinks{display:none}.heroImg{height:335px}}
        @media(max-width:620px){.cards,.statsin,.gallery,.industriesGrid{grid-template-columns:1fr}.navin{flex-wrap:wrap}.rightNav{width:100%;justify-content:space-between}.isco{font-size:23px}.solutions{letter-spacing:5px}.btn{padding:12px 16px}.modalContent{padding:24px}.modalHero{height:250px}}
      `}</style>

      <nav className="nav">
        <div className="navin">
          <Logo />
          <div className="navlinks">
            <a href="#solutions">{t.navSolutions}</a>
            <a href="#partners">{t.navPartners}</a>
            <a href="#industries">{t.navIndustries}</a>
            <a href="#contact">{t.navContact}</a>
          </div>
          <div className="rightNav">
            <div className="lang">
              <button className={lang === "es" ? "active" : ""} onClick={() => setLang("es")}>ES</button>
              <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
            </div>
            <a href={mailTo}><button className="btn">{t.ctaCall}</button></a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div>
          <div className="eyebrow">{t.badge}</div>
          <h1>{t.heroTitle.replace("en las Américas.", "").replace("across the Americas.", "")}<span className="blue">{lang === "es" ? "en las Américas." : "across the Americas."}</span></h1>
          <p className="lead">{t.heroText}</p>
          <div className="actions">
            <a href="#solutions"><button className="btn">{t.explore}</button></a>
            <a href={mailTo}><button className="btn ghost">{t.contact}</button></a>
          </div>
        </div>
        <div className="visual">
          <div className="heroImg">
            <div>
              <b>Infrastructure · Energy · Mining · Oil & Gas</b>
              <p>{lang === "es" ? "Tecnologías industriales para proyectos donde la confiabilidad, la seguridad y la ejecución técnica son críticas." : "Industrial technologies for projects where reliability, safety and technical execution are critical."}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="stats">
        <div className="statsin">
          <div className="stat"><strong>6+</strong><span>Global partners</span></div>
          <div className="stat"><strong>B2B</strong><span>Industrial markets</span></div>
          <div className="stat"><strong>LATAM</strong><span>Commercial development</span></div>
          <div className="stat"><strong>ISCO</strong><span>Technical sales bridge</span></div>
        </div>
      </div>

      <section id="solutions">
        <div className="sectionHead">
          <div className="kicker">{t.portfolioKicker}</div>
          <h2>{t.portfolioTitle}</h2>
          <p className="muted">{t.portfolioText}</p>
        </div>
        <div className="cards" id="partners">
          {partners.map((partner) => (
            <article className="card" key={partner.id}>
              <div className="cardImg" style={{ backgroundImage: `url(${partner.image})` }} />
              <div className="cardBody">
                <h3>{partner.name}</h3>
                <h4>{partner.category[lang]}</h4>
                <p>{partner.intro[lang]}</p>
                <div className="chips">
                  {partner.applications[lang].slice(0, 4).map((item) => (
                    <span className="chip" key={item}>{item}</span>
                  ))}
                </div>
                <button className="btn ghost more" onClick={() => setSelected(partner)}>{t.view}</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="industries">
        <div className="why">
          <div className="panel">
            <div className="kicker">{t.whyKicker}</div>
            <h2>{t.whyTitle}</h2>
            <p className="muted">{t.whyText}</p>
          </div>
          <div className="panel list">
            {t.whyItems.map((item) => (
              <div className="item" key={item}><span className="check">✓</span>{item}</div>
            ))}
          </div>
        </div>
        <div className="industriesGrid">
          {["Oil & Gas", "Mining", "Infrastructure", "Roads", "Utilities", "Energy", "Petrochemical", "Construction"].map((item) => (
            <div className="industry" key={item}>{item}</div>
          ))}
        </div>
      </section>

      <section id="contact">
        <div className="contact">
          <div>
            <div className="kicker">{t.navContact}</div>
            <h2>{t.contactTitle}</h2>
            <p className="muted">{t.contactText}</p>
          </div>
          <div className="contactbox">
            <p>ISCO Solutions</p>
            <p>{EMAIL}</p>
            <p>{PHONE}</p>
            <p>Serving the Americas</p>
            <input className="field" placeholder={t.name} />
            <input className="field" placeholder={t.company} />
            <input className="field" placeholder={t.country} />
            <textarea className="field textarea" placeholder={t.message}></textarea>
            <a href={mailTo}><button className="btn darkBtn">{t.send}</button></a>
          </div>
        </div>
      </section>

      <footer>
        <Logo />
        <p>© 2026 ISCO Solutions. {t.footer}</p>
      </footer>

      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div className="modalBox" onClick={(e) => e.stopPropagation()}>
            <div className="modalHero" style={{ backgroundImage: `url(${selected.image})` }} />
            <div className="modalContent">
              <div className="modalTop">
                <div>
                  <div className="kicker">{selected.name}</div>
                  <h2>{selected.category[lang]}</h2>
                  <p className="muted">{selected.intro[lang]}</p>
                </div>
                <button className="x" onClick={() => setSelected(null)}>{t.close}</button>
              </div>
              <div className="gallery">
                {selected.gallery.map((img) => (
                  <div key={img} style={{ backgroundImage: `url(${img})` }} />
                ))}
              </div>
              <div className="infoGrid">
                <BulletBlock title={t.what} items={selected.sells[lang]} />
                <BulletBlock title={t.features} items={selected.features[lang]} />
                <BulletBlock title={t.applications} items={selected.applications[lang]} />
                <BulletBlock title={t.value} items={selected.value[lang]} />
              </div>
              <div className="modalActions">
                <a href={selected.url} target="_blank" rel="noreferrer"><button className="btn">{t.official}</button></a>
                <a href={mailTo}><button className="btn ghost">{t.contact}</button></a>
              </div>
              <p className="note">{t.note}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
