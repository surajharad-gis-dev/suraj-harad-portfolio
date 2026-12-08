export const PROFILE = {
  name: "Suraj Harad",
  first: "SURAJ",
  last: "HARAD",
  brand: "Suraj Harad",
  role: "GIS Developer",
  roles: ["GIS Developer", "GeoAI Engineer"],
  location: "Thane, Maharashtra, India",
  headline: [
    "GeoAI, remote sensing",
    "& cloud systems built",
    "for real-world impact",
  ],
  statMetric: "M.Tech",
  statLabel: "Geoinformatics · GIS Developer",
  aboutBig:
    "Geospatial Developer and Agricultural Engineer with an M.Tech in Geoinformatics from SIG Pune, former Research Assistant at IIT Bombay, and currently GIS Developer at SoftTech Engineers Ltd.",
  tldr: "Skilled in ArcGIS Enterprise, ArcGIS Server, ArcGIS Portal, ArcGIS Online, StoryMaps, GeoServer, spatial data publishing, Google Earth Engine, PostGIS, Python automation, React, JavaScript, .NET, and cloud integration — combining field-grounded agricultural engineering with geospatial AI and scalable software.",
  avatarUrl: "/assets/profile.jpg",
  email: "surajharad03@gmail.com",
  phone: "+91 8007246406",
  whatsapp: "918007246406",
  linkedin_url: "https://www.linkedin.com/in/suraj-harad-6884ab249",
  github_url: "",
  resume_url: "",
};

// Exact chronological progression:
// 1. DBSKKV Dapoli -> 2. IIT Bombay -> 3. SIG Pune -> 4. SoftTech Engineers -> 5. SDC AI Crop Advisory
export const JOURNEY = [
  {
    id: "dbskkv-dapoli",
    step: "01",
    period: "Foundation · B.Tech",
    location: "Dapoli, Ratnagiri · Maharashtra",
    role: "Agricultural Engineer",
    org: "Dr. Balasaheb Sawant Konkan Krishi Vidyapeeth (DBSKKV)",
    summary:
      "Graduated as an Agricultural Engineer from DBSKKV, Dapoli — building first-hand field knowledge in crop agronomy, soil-water relationships, and irrigation engineering.",
    desc: "Built core agricultural engineering fundamentals across soil mechanics, crop water requirements, irrigation methods, and field-level farming constraints in Maharashtra.",
    points: [
      "Studied crop water balance, soil-plant-water dynamics, and farm-scale irrigation systems.",
      "Gained practical field understanding of regional cropping patterns, monsoon variability, and smallholder constraints.",
    ],
    stack: ["Agricultural Engineering", "Soil & Water", "Irrigation Science", "Agronomy"],
  },
  {
    id: "iit-bombay",
    step: "02",
    period: "Research",
    location: "Mumbai, Maharashtra",
    role: "Research Assistant",
    org: "IIT Bombay",
    summary:
      "Worked as a Research Assistant at IIT Bombay, gaining research experience in geospatial data analysis, remote sensing, and scientific workflows.",
    desc: "Contributed to academic research projects as a Research Assistant, working on spatial datasets, remote sensing workflows, and technical analysis.",
    points: [
      "Supported geospatial data processing, satellite imagery workflows, and technical research analysis.",
      "Built rigorous scientific documentation and reproducible spatial analysis routines.",
    ],
    stack: ["Remote Sensing", "GIS", "Python", "Spatial Analysis"],
  },
  {
    id: "sig-pune",
    step: "03",
    period: "Postgraduate · M.Tech",
    location: "Pune, Maharashtra",
    role: "M.Tech in Geoinformatics",
    org: "Symbiosis Institute of Geoinformatics (SIG Pune)",
    summary:
      "Completed M.Tech in Geoinformatics — specializing in Remote Sensing, Spatial Databases, WebGIS, Google Earth Engine, and Geospatial AI.",
    desc: "Combined an Agricultural Engineering background with advanced Geoinformatics, satellite image processing, spatial database engineering, and WebGIS development.",
    points: [
      "Trained across ArcGIS Enterprise, ArcGIS Online, StoryMaps, GeoServer, Google Earth Engine, PostGIS, Python automation, and multi-spectral satellite analytics.",
      "Applied geospatial software development and remote sensing modeling to real-world agricultural and environmental monitoring challenges.",
    ],
    stack: [
      "GeoServer",
      "ArcGIS Online",
      "StoryMaps",
      "Python Automation",
      "Google Earth Engine",
      "PostGIS",
      "Remote Sensing",
    ],
  },
  {
    id: "softtech-engineers",
    step: "04",
    period: "Current Role",
    location: "Pune, Maharashtra",
    role: "GIS Developer",
    org: "SoftTech Engineers Ltd.",
    summary:
      "Working as a GIS Developer in Pune — managing ArcGIS Enterprise, ArcGIS Server, Portal map/feature service publishing, spatial databases, and WebGIS applications.",
    desc: "Developing scalable enterprise GIS solutions integrating ArcGIS Enterprise, ArcGIS Server, Portal for ArcGIS data publishing, spatial databases, and full-stack WebGIS services.",
    points: [
      "Publish, configure, and manage geospatial datasets and map/feature services on ArcGIS Enterprise, ArcGIS Server, and ArcGIS Portal.",
      "Develop interactive WebGIS modules and spatial workflows using ArcGIS, React, and JavaScript.",
      "Build backend services, spatial queries, and system integrations across .NET, Python, PostGIS, and cloud infrastructure.",
    ],
    stack: [
      "ArcGIS Enterprise",
      "ArcGIS Server",
      "ArcGIS Portal",
      "Data Publishing",
      "PostGIS",
      ".NET",
      "Python",
      "React",
      "JavaScript",
    ],
  },
  {
    id: "sdc-ai-advisory",
    step: "05",
    period: "Independent Flagship Build",
    location: "Built Independently",
    role: "SDC AI Crop Advisory",
    org: "Personal GeoAI & Precision Agriculture Platform",
    summary:
      "Built by me with the help of AI — combining field experience, M.Tech Geoinformatics expertise, and GIS Developer skills to fuse Spatial Data Cubes with vernacular AI.",
    desc: "A standalone Spatial Data Cube (SDC) decision-support platform for Beed district combining 4 satellite sensors, deterministic FAO-56 agronomy, verified ICAR/MPKV pesticide calculations, and Marathi/Hindi/English AI advisory.",
    points: [
      "Built the Azure Zarr Spatial Data Cube query engine (Sentinel-1 SAR, Sentinel-2, Landsat-8 LST, MODIS) using FastAPI, xarray, rioxarray, PyProj, and Shapely.",
      "Implemented deterministic FAO-56 crop water math, Vertisol black-soil LSWI calibration, and 5-day Open-Meteo soil water balance alerts before AI phrasing.",
      "Developed the Kisan AI conversational advisor (Mistral + Gemini fallback) with jargon translation, 1-tap clickable pills, leaf photo diagnosis, voice mic, APMC mandi rates, and MPKV Rahuri pesticide dosing.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "xarray",
      "rioxarray",
      "ArcGIS",
      "Sentinel-1 SAR",
      "Sentinel-2",
      "Landsat-8 LST",
      "Mistral AI",
      "Gemini API",
      "SQLite",
      "React",
    ],
  },
];

export const MODULES = [
  {
    id: "spatial-data-cube",
    title: "Spatial Data Cube Engine",
    subtitle: "Multi-sensor xarray & Azure Zarr slicing for Beed district",
    summary:
      "Fuses Sentinel-2 Optical (NDVI/EVI/LSWI), Sentinel-1 C-Band SAR Radar (DpRVI/VH/VV), Landsat-8 Thermal (LST), and MODIS into cloud-native Zarr cubes with sub-second point and polygon queries.",
    image_url: "/assets/module-cube.jpg",
    theme: "dark",
    year: "SDC Core",
    tag: "GIS · Earth Observation",
    status: "Verified Architecture",
    problem:
      "Opening individual GeoTIFF satellite scenes is slow (~800 MB per district slice) and optical sensors like Sentinel-2 are blinded by monsoon cloud cover during Kharif season.",
    built:
      "A chunked Azure Blob Zarr spatial data cube backend powered by FastAPI, xarray, rioxarray, PyProj, and Shapely—pairing optical indices with all-weather Sentinel-1 SAR radar.",
    long_desc:
      "Point and polygon requests reproject coordinates from WGS-84 (`EPSG:4326`) to UTM Zone 43N (`EPSG:32643`) for accurate metric area calculation. Point queries slice time-series via `.sel(method='nearest')`, while polygon queries subset the bounding box and execute `rio.clip()` to compute per-date spatial mean, standard deviation, and valid pixel counts.\n\n- **4 Sensor Streams:** Sentinel-2 Optical, Sentinel-1 SAR Radar, Landsat-8 Thermal LST, and MODIS 10-day composites.\n- **Monsoon Continuity:** Promotes Sentinel-1 DpRVI/VH/VV radar canopy metrics when optical passes are cloud-obscured.\n- **GIS Exports:** AOI-scoped GeoTIFF and PNG raster exports via `/export` and `/map_overlay`.",
    stack: [
      "Python",
      "FastAPI",
      "xarray",
      "rioxarray",
      "Azure Zarr",
      "Sentinel-1 SAR",
      "Sentinel-2",
      "Landsat-8 LST",
      "PyProj",
      "Shapely",
    ],
    handled: [
      "Azure Blob Zarr cube ingestion & caching",
      "EPSG:4326 to UTM Zone 43N coordinate transforms",
      "Polygon clipping & spatial statistics aggregation",
      "Sentinel-1 SAR continuity during cloud cover",
      "AOI-scoped GeoTIFF & PNG exports",
    ],
    outcome:
      "Fast multi-year satellite telemetry extraction per farm boundary across clear Rabi winters and cloudy Kharif monsoons.",
  },
  {
    id: "agronomic-rules-engine",
    title: "FAO-56 & Vertisol Rules Engine",
    subtitle: "Deterministic agronomic calculation before AI phrasing",
    summary:
      "Converts spectral indices into actionable farming metrics using soil-calibrated LSWI dry thresholds, sowing-aligned FAO-56 Kc water demand, and daily soil water balance forecasts.",
    image_url: "/assets/module-rules.jpg",
    theme: "light",
    year: "Agronomy v2",
    tag: "Agronomy · Rules",
    status: "Deterministic Math",
    problem:
      "Generic satellite apps apply one-size-fits-all LSWI/NDVI alarms and fixed calendar comparisons, ignoring clay water retention in black Vertisol soils and staggered sowing dates.",
    built:
      "A deterministic calculation layer (`rules.py`, `alerts.py`, `tools.py`) calibrating water stress by soil texture, aligning multi-season NDVI curves by Days After Sowing (DAS), and computing irrigation timing.",
    long_desc:
      "Every conclusion is calculated before calling an LLM:\n\n- **Soil-Adjusted LSWI Thresholds:** Heavy Black Vertisol (`-0.10`), Medium Black (`0.00`), and Light/Sandy Murum (`+0.07`) prevent false irrigation alarms.\n- **Dynamic FAO-56 Kc:** Modulates tabulated `Kc_ini / Kc_mid / Kc_end` values by observed NDVI relative to healthy district peaks, adjusted for Flood (55%), Sprinkler (75%), and Drip (90%) efficiencies.\n- **Daily Soil Water Balance (`alerts.py`):** Combines `ETc` and 5-day Open-Meteo rainfall forecasts against soil Water Holding Capacity (`WHC`) and Management Allowable Depletion (`MAD`).",
    stack: ["Python", "FAO-56 Model", "Vertisol Calibration", "Open-Meteo", "NumPy", "Pandas"],
    handled: [
      "Soil-texture LSWI dry thresholds",
      "Sowing-month-aware phenological calendar",
      "3-season Days-After-Sowing (DAS) alignment",
      "Daily soil water balance & irrigation countdown",
      "Rainfed vs. irrigated farm constraints",
    ],
    outcome:
      "Every irrigation schedule, moisture-stress flag, and yield comparison is mathematically grounded before natural-language generation.",
  },
  {
    id: "kisan-ai-advisor",
    title: "Kisan AI: Dual-LLM Vernacular Agent",
    subtitle: "Marathi, Hindi & English advisory with 1-tap clickable pills",
    summary:
      "Pairs Mistral AI and Google Gemini with strict jargon filtering, multimodal leaf photo diagnosis, Web Speech voice input, and inline interactive diagnostic pill buttons.",
    image_url: "",
    visualType: "kisan-ai",
    theme: "dark",
    year: "AI Layer",
    tag: "GeoAI · Conversational",
    status: "Dual-LLM Router",
    problem:
      "Farmers cannot interpret raw satellite abbreviations like 'NDVI' or 'LSWI', and generic chatbots hallucinate crop guidance when disconnected from real plot telemetry.",
    built:
      "A 25-rule RAG conversational agent (`agent.py`) backed by a Dual-LLM client (`advisory.py`) and interactive pill parser (`App.jsx`).",
    long_desc:
      "Each turn injects a grounded `PLOT DATA CONTEXT` block containing satellite readings, phenology stage, verified pesticides, and weather forecasts. Raw indices translate cleanly (*NDVI -> crop greenness*, *LSWI -> soil moisture*, *LST -> temperature*) in English, Marathi, or Hindi.\n\n- **Dual-LLM Resilience:** Runs Mistral (`open-mistral-nemo`) with exponential retry and seamless fallback to Google Gemini (`gemini-3.5-flash-lite`).\n- **1-Tap Clickable Pills:** Bracketed choices render directly as interactive tap buttons inside chat bubbles.\n- **Multimodal & Voice:** Supports smartphone leaf photo diagnosis paired with satellite moisture context plus browser voice input.",
    stack: [
      "Mistral AI",
      "Gemini API",
      "Python",
      "RAG Context",
      "Multimodal Vision",
      "Web Speech API",
      "React",
      "JavaScript",
    ],
    handled: [
      "Dual-LLM router with retry & fallback",
      "25-rule agronomic guardrail prompts",
      "Historical target-date query parsing",
      "Clickable pill parser in React chat UI",
      "Leaf photo diagnosis + satellite correlation",
    ],
    outcome:
      "Fast, jargon-free field guidance in Marathi, Hindi, and English with zero mid-sentence truncation and 1-tap follow-up navigation.",
  },
  {
    id: "mpkv-pesticide-mandi",
    title: "ICAR Pesticide DB & APMC Mandi Suite",
    subtitle: "Verified plant protection dosages & Beed APMC market calculator",
    summary:
      "Prevents dosage hallucinations with a normalized SQLite CIB&RC / MPKV Rahuri pesticide database alongside Beed APMC commodity rates and GOI-MRP NPK fertilizer math.",
    image_url: "/assets/module-mandi.jpg",
    theme: "light",
    year: "Agri-Data",
    tag: "SQLite · Advisory",
    status: "Verified Inputs",
    problem:
      "LLMs frequently fabricate pesticide dosages, unsafe chemical mixes on intercrops, or inaccurate dilution ratios.",
    built:
      "A normalized SQLite pesticide verification database (`pesticides.py`) paired with Beed APMC price feeds and an ICAR NPK fertilizer bag calculator (`mandi.py`).",
    long_desc:
      "Maps crop and target pests to verified active ingredients, formulations, and exact dilutions:\n\n- **Pump & Acre Scaling:** Separates dose per liter, dose per 15L knapsack pump, product per acre, total farm requirement, and pre-harvest interval (PHI).\n- **Crop Safety Guardrails:** Blocks unsafe Urea top-dressing on nitrogen-fixing legumes and verifies intercrop compatibility.\n- **Mandi & NPK Calculator:** Computes Urea, DAP, and MOP bag counts and subsidized GOI MRP costs alongside Beed APMC modal rates.",
    stack: ["SQLite", "Python", "ICAR / MPKV Data", "AGMARKNET", "FastAPI", "React"],
    handled: [
      "Normalized active-ingredient & formulation schema",
      "15L pump, per-acre & total farm dosing math",
      "Chemical & brand price comparison",
      "Beed APMC rates & chat price intercept",
      "Subsidized NPK bag & cost calculator",
    ],
    outcome:
      "Zero unverified chemical recommendations and instant knapsack-pump & fertilizer calculations in one place.",
  },
  {
    id: "webgis-capacitor-pwa",
    title: "WebGIS & Android Capacitor PWA",
    subtitle: "ArcGIS field boundary sketching & mobile-first PWA",
    summary:
      "Interactive ArcGIS Maps SDK point/polygon boundary tools, OTP farmer auth with SQLite cloud sync, farm expense ledger, and Capacitor Android packaging.",
    image_url: "/assets/module-webgis.jpg",
    theme: "dark",
    year: "Frontend & Mobile",
    tag: "WebGIS · PWA",
    status: "Cross-Platform",
    problem:
      "Desktop GIS tools are inaccessible to farmers, while lightweight mobile apps lack true satellite polygon sketching and multi-season comparison plots.",
    built:
      "A Vite + React frontend with ArcGIS Maps SDK (`SketchViewModel`), Vite PWA offline precaching, SQLite auth sync, and Capacitor Android support.",
    long_desc:
      "Supports both interactive field mapping and 5-tab mobile navigation (`Map`, `Farm`, `Market`, `Kisan AI`, `Profile`):\n\n- **Interactive Field Drawing:** Drop GPS pins or sketch custom field polygons directly over satellite imagery.\n- **OTP Auth & Cloud Sync:** Syncs saved fields, sowing profiles, and farm expenses with `beed_crop.db`.\n- **Mobile Packaging:** Configured with `vite-plugin-pwa` workbox caching and `@capacitor/android`.",
    stack: ["ArcGIS", "React", "JavaScript", "Vite PWA", "Capacitor Android", "SQLite"],
    handled: [
      "ArcGIS SketchViewModel point & polygon workflows",
      "3-season Days-After-Sowing SVG charts",
      "OTP auth & multi-field SQLite sync",
      "Expense tracker & crop stage calendar",
      "PWA caching & Android Capacitor setup",
    ],
    outcome:
      "Bridges enterprise WebGIS spatial precision with a responsive, installable mobile experience.",
  },
];

export const STACK_GROUPS = [
  {
    label: "GIS & Remote Sensing",
    icon: "Globe",
    items: [
      { name: "ArcGIS Enterprise", match: ["ArcGIS"] },
      { name: "ArcGIS Server", match: ["ArcGIS"] },
      { name: "ArcGIS Portal", match: ["ArcGIS"] },
      { name: "ArcGIS Online", match: ["ArcGIS"] },
      { name: "StoryMaps", match: ["ArcGIS"] },
      { name: "GeoServer", match: ["ArcGIS", "Sentinel-2"] },
      { name: "Spatial Data Publishing", match: ["ArcGIS"] },
      { name: "Google Earth Engine", match: ["Sentinel-2", "Landsat-8 LST"] },
      { name: "Sentinel-1 SAR", match: ["Sentinel-1 SAR"] },
      { name: "Sentinel-2", match: ["Sentinel-2"] },
      { name: "Landsat-8 LST", match: ["Landsat-8 LST"] },
    ],
  },
  {
    label: "Spatial Data & DBs",
    icon: "Database",
    items: [
      { name: "PostGIS", match: ["PyProj", "Shapely"] },
      { name: "xarray", match: ["xarray"] },
      { name: "rioxarray", match: ["rioxarray"] },
      { name: "PyProj", match: ["PyProj"] },
      { name: "Shapely", match: ["Shapely"] },
      { name: "SQLite", match: ["SQLite"] },
    ],
  },
  {
    label: "Backend & Cloud",
    icon: "Server",
    items: [
      { name: "Python", match: ["Python"] },
      { name: "Python Automation", match: ["Python"] },
      { name: "FastAPI", match: ["FastAPI"] },
      { name: ".NET", match: ["FastAPI"] },
      { name: "Azure Zarr", match: ["Azure Zarr"] },
      { name: "Cloud Technologies", match: ["Azure Zarr"] },
      { name: "Open-Meteo", match: ["Open-Meteo"] },
    ],
  },
  {
    label: "GeoAI & LLMs",
    icon: "Brain",
    items: [
      { name: "Mistral AI", match: ["Mistral AI"] },
      { name: "Gemini API", match: ["Gemini API"] },
      { name: "RAG Context", match: ["RAG Context"] },
      { name: "Multimodal Vision", match: ["Multimodal Vision"] },
      { name: "Web Speech API", match: ["Web Speech API"] },
    ],
  },
  {
    label: "Frontend & Mobile",
    icon: "Code",
    items: [
      { name: "React", match: ["React"] },
      { name: "JavaScript", match: ["JavaScript"] },
      { name: "Vite PWA", match: ["Vite PWA"] },
      { name: "Capacitor Android", match: ["Capacitor Android"] },
    ],
  },
  {
    label: "Agri-Engineering",
    icon: "Sprout",
    items: [
      { name: "FAO-56 Model", match: ["FAO-56 Model"] },
      { name: "Vertisol Calibration", match: ["Vertisol Calibration"] },
      { name: "ICAR / MPKV Data", match: ["ICAR / MPKV Data"] },
      { name: "AGMARKNET", match: ["AGMARKNET"] },
    ],
  },
];

export const FOCUS_AREAS = [
  {
    title: "GeoAI & Remote Sensing",
    desc: "Multi-sensor satellite analytics, SAR + optical fusion, and spatial data cubes.",
  },
  {
    title: "WebGIS & ArcGIS Enterprise",
    desc: "ArcGIS Enterprise, Server, Portal data publishing, and PostGIS web mapping.",
  },
  {
    title: "AI Agri Advisory",
    desc: "Deterministic agronomic engineering paired with multilingual conversational AI.",
  },
  {
    title: "Full-Stack & Cloud GIS",
    desc: "Spatial backends in Python, FastAPI, and .NET with React & cloud integration.",
  },
];

export function matchModulesForSkill(skillItem) {
  const needles = (skillItem.match || [skillItem.name]).map((s) => s.toLowerCase());
  return MODULES.filter((mod) => {
    const haystack = [...(mod.stack || []), mod.tag, mod.title].join(" | ").toLowerCase();
    return needles.some((n) => haystack.includes(n));
  });
}
