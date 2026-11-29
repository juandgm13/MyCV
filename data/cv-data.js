/*
 * ─────────────────────────────────────────────────────────────
 *  CV DATA — edita aquí todo el contenido de la web.
 *  Cada texto traducible es un objeto { es: "...", en: "..." }.
 *  (Se usa un .js en vez de .json para que la web funcione
 *   también abriendo index.html directamente, sin servidor.)
 * ─────────────────────────────────────────────────────────────
 */
window.CV = {
  profile: {
    name: "Juan", // TODO: nombre completo
    handle: "juandgm13",
    role: {
      es: "Ingeniero de software · Constructor de agentes de IA",
      en: "Software engineer · AI agent builder",
    },
    tagline: {
      es: "Diseño sistemas donde los LLM no solo responden: planifican, usan herramientas y actúan.",
      en: "I build systems where LLMs don't just answer: they plan, use tools and act.",
    },
    location: { es: "España", en: "Spain" },
    links: {
      github: "https://github.com/juandgm13",
      linkedin: "", // TODO: https://www.linkedin.com/in/...
      email: "", // TODO: tu@email.com
    },
    about: {
      es: [
        "Eres un ingeniero de software obsesionado con los agentes de IA.",
        "Tu misión: convertir modelos de lenguaje en sistemas autónomos y útiles — tu propio framework multi-agente, agentes que ven y corrigen su trabajo, proxies que arreglan lo que el modelo rompe. Preferencia: modelos locales, sin depender de la nube.",
        "Fuera del trabajo construyes videojuegos VR en Godot, apps para el móvil y el reloj, y herramientas para automatizar tu propio día a día.",
        "Restricciones: curiosidad infinita, cero tolerancia a tareas repetitivas.",
      ],
      en: [
        "You are a software engineer obsessed with AI agents.",
        "Your mission: turn language models into autonomous, useful systems — your own multi-agent framework, agents that see and fix their own work, proxies that repair what the model breaks. Preference: local models, no cloud lock-in.",
        "Off the clock you build VR games in Godot, phone and smartwatch apps, and tools that automate your own day-to-day.",
        "Constraints: infinite curiosity, zero tolerance for repetitive tasks.",
      ],
    },
    skills: [
      { group: { es: "Agentes & LLM", en: "Agents & LLMs" }, items: ["Multi-agent orchestration", "ReAct / task-list planners", "Tool calling", "Vision LLMs", "Local LLMs (Ollama)", "MCP", "LLM observability", "Coding agents (Claude Code, OpenCode)"] },
      { group: { es: "Lenguajes", en: "Languages" }, items: ["Python", "Kotlin", "TypeScript", "GDScript", "C#", "C++", "PowerShell"] },
      { group: { es: "3D, XR & visión", en: "3D, XR & vision" }, items: ["Godot 4", "Meta Quest", "Unreal Engine (sim data)", "Blender (Python API)", "Three.js", "ONNX Runtime"] },
      { group: { es: "Herramientas", en: "Tooling" }, items: ["FastAPI", "Streamlit", "Playwright", "Jetpack Compose", "Wear OS", "SQLite", "pytest"] },
    ],
    // TODO: rellenar con la experiencia real. Orden: más reciente primero.
    experience: [
      {
        company: "Empresa actual",
        role: { es: "Puesto", en: "Role" },
        period: { es: "20XX — actualidad", en: "20XX — present" },
        status: "running",
        summary: { es: "Descripción breve de lo que haces y el impacto.", en: "Short description of what you do and its impact." },
        tags: ["tag", "tag"],
      },
      {
        company: "Empresa anterior",
        role: { es: "Puesto", en: "Role" },
        period: { es: "20XX — 20XX", en: "20XX — 20XX" },
        status: "done",
        summary: { es: "Descripción breve de lo que hiciste y el impacto.", en: "Short description of what you did and its impact." },
        tags: ["tag"],
      },
    ],
  },

  categories: {
    ai: { es: "Agentes IA", en: "AI agents" },
    games: { es: "Juegos / VR", en: "Games / VR" },
    apps: { es: "Apps", en: "Apps" },
    tools: { es: "Utilidades", en: "Utilities" },
  },

  projects: [
    {
      name: "Agent-Framework", category: "ai", featured: true, lang: "Python",
      signature: "AgentBuilder().planner(\"react\").build() -> Agent",
      desc: {
        es: "Mi framework multi-agente async-first, agnóstico del proveedor y configurable por YAML. Incluye planners intercambiables (ToolCall, ReAct, TaskList), un router de modelos por rol, memoria a corto plazo y vectorial, un bus de eventos, tracing y métricas, y workers distribuidos. Un WatchAgent revisa cada ciclo del planner, le inyecta correcciones y genera un informe de calidad. Es la base del resto de mis agentes.",
        en: "My async-first, provider-agnostic multi-agent framework, configured through YAML. It has swappable planners (ToolCall, ReAct, TaskList), a per-role model router, short-term and vector memory, an event bus, tracing and metrics, and distributed workers. A WatchAgent reviews every planner cycle, injects corrections and writes a quality report. It powers the rest of my agents.",
      },
      tags: ["multi-agent", "ReAct", "Ollama", "FastAPI", "observability"],
    },
    {
      name: "RiggingAgent", category: "ai", featured: true, lang: "Python",
      signature: "RiggingAgent(mesh) -> armature + weights",
      desc: {
        es: "Agente que crea esqueletos 3D en Blender como lo haría una persona: mira la malla en vistas ortográficas con una rejilla de coordenadas, mide las articulaciones (estimación de pose en humanoides), escribe un plan de huesos, construye el armature y ajusta los pesos probando poses. Usa un LLM con visión local vía Ollama y un add-on de Blender por WebSocket, con una UI web que muestra el razonamiento en directo.",
        en: "An agent that rigs 3D meshes in Blender the way a person would: it looks at the mesh in orthographic views with a coordinate grid, measures joints (pose estimation for humanoids), writes a bone plan, builds the armature and tunes skin weights by testing poses. It runs a local vision LLM through Ollama and talks to a Blender add-on over WebSocket, with a web UI that streams its reasoning live.",
      },
      tags: ["vision LLM", "Blender", "WebSocket", "Agent-Framework"],
    },
    {
      name: "Trading-AI-Agent", category: "ai", featured: true, lang: "Python",
      signature: "TradingAgent(symbol) -> WATCHING → OPPORTUNITY → POSITION",
      desc: {
        es: "Agente de trading autónomo basado en una máquina de estados multi-agente: un agente técnico, otros de contexto de mercado y de análisis de empresa, y un orquestador que decide. Analiza precios y noticias con LLM locales (qwen2.5 en Ollama), ejecuta operaciones en papel con Alpaca, avisa por email y tiene un dashboard en Streamlit.",
        en: "An autonomous trading agent built on a multi-agent state machine: a technical-analysis agent, market-context and company-analysis agents, and an orchestrator that decides. It analyzes prices and news with local LLMs (qwen2.5 on Ollama), paper-trades through Alpaca, sends email alerts and has a Streamlit dashboard.",
      },
      tags: ["state machine", "Ollama", "Alpaca", "Streamlit"],
    },
    {
      name: "PromptInterceptor", category: "ai", featured: true, lang: "Python",
      signature: "PromptInterceptor(client ⇄ ollama) -> fixed traffic",
      desc: {
        es: "Proxy que se coloca entre un cliente de IA (por ejemplo OpenCode) y Ollama y reescribe en tiempo real peticiones y respuestas: repara tool_calls mal formados, inyecta bloques de razonamiento, cambia de modelo o de temperatura mediante reglas JSONPath. Incluye un dashboard en vivo, un modo de intercepción para editar el JSON a mano y soporte de streaming.",
        en: "A proxy that sits between an AI client (e.g. OpenCode) and Ollama and rewrites requests and responses in real time: it repairs malformed tool_calls, injects thinking blocks, and switches model or temperature through JSONPath rules. It includes a live dashboard, an intercept mode to hand-edit the JSON, and streaming support.",
      },
      tags: ["LLM proxy", "tool calling", "FastAPI", "Ollama"],
    },
    {
      name: "MyOpenCodeConf", category: "ai", featured: false, lang: "TypeScript",
      signature: "opencode --agent reddit-scout | game-composer",
      desc: {
        es: "Agentes para OpenCode con sus propias herramientas y comandos. reddit-scout busca hilos de Reddit con el MCP de Playwright y genera informes con respuestas sugeridas. game-composer compone música original para videojuegos con un MCP de Strudel y la exporta a WAV/MIDI.",
        en: "Agents for OpenCode with their own tools and commands. reddit-scout finds Reddit threads with the Playwright MCP and writes reports with suggested replies. game-composer composes original game music with a Strudel MCP and exports it to WAV/MIDI.",
      },
      tags: ["OpenCode", "MCP", "Playwright", "generative music"],
    },
    {
      name: "PadelCoach", category: "ai", featured: false, lang: "Kotlin · TypeScript",
      signature: "PadelCoach(watch, video360) -> insights",
      desc: {
        es: "Plataforma para mejorar en pádel. Una app de Wear OS registra cada punto con un toque, una app Android muestra estadísticas y consejos, y VideoCoach (web) sincroniza los puntos con el vídeo 360 y detecta pista, jugadores, esqueletos y pelota con visión por computador en el navegador (ONNX Runtime + Three.js).",
        en: "A platform to get better at padel. A Wear OS app logs each point with one tap, an Android app shows stats and coaching tips, and VideoCoach (web) syncs points with 360° video and detects the court, players, skeletons and ball with in-browser computer vision (ONNX Runtime + Three.js).",
      },
      tags: ["computer vision", "Wear OS", "Jetpack Compose", "ONNX", "Three.js"],
    },
    {
      name: "QuiniAgent", category: "ai", featured: false, lang: "Python",
      signature: "QuiniAgent(jornada) -> 1X2[15]",
      desc: {
        es: "Agente que pronostica la Quiniela de fútbol. Por ahora tiene hecho el pipeline de datos: scrapers con Playwright de la jornada y de las cuotas de apuestas, normalización y caché. La capa de agente, sobre Agent-Framework con un planner ReAct y memoria vectorial de predicciones, está en desarrollo.",
        en: "An agent that predicts the Spanish football pools (Quiniela). The data pipeline is built so far: Playwright scrapers for fixtures and betting odds, normalization and caching. The agent layer, on Agent-Framework with a ReAct planner and vector memory of past predictions, is in progress.",
      },
      tags: ["Playwright", "scraping", "Agent-Framework", "WIP"],
    },
    {
      name: "AI-Game-Tester", category: "ai", featured: false, lang: "Python",
      signature: "GameTester(godot_build) -> bug_report",
      desc: {
        es: "Diseño de un tester de videojuegos autónomo y local: captura la partida en tiempo real, construye un estado abstracto, razona con un LLM con visión (Qwen2.5-VL) a 1–3 Hz y juega simulando el input, con memoria entre sesiones y pensado para ~8 GB de VRAM. Incluye un juego demo en Godot y el puente de captura y control.",
        en: "Design of an autonomous, local game tester: it captures gameplay in real time, builds an abstract state, reasons with a vision LLM (Qwen2.5-VL) at 1–3 Hz and plays by simulating input, with memory across sessions and a target of ~8 GB of VRAM. Includes a Godot demo game and the capture/input bridge.",
      },
      tags: ["vision LLM", "Godot", "QA", "WIP"],
    },
    {
      name: "Stellar_Veil", display: "Stellar Veil", category: "games", featured: false, lang: "GDScript",
      signature: "StellarVeil(galaxy) -> empire",
      desc: {
        es: "Juego de estrategia en tiempo real en VR para Meta Quest 3, hecho en Godot 4. Exploras galaxias, colonizas planetas, extraes recursos y comandas flotas con control espacial en primera persona y menús 3D.",
        en: "A VR real-time strategy game for Meta Quest 3, made in Godot 4. You explore galaxies, colonize planets, extract resources and command fleets with first-person spatial control and 3D menus.",
      },
      tags: ["VR", "Meta Quest 3", "Godot 4", "RTS"],
    },
    {
      name: "SmashBots-VR", display: "SmashBots VR", category: "games", featured: false, lang: "GDScript",
      signature: "SmashBots(core + armor[]) -> winner",
      desc: {
        es: "Combates arcade de robots en VR para Meta Quest. Montas tu robot a partir de un núcleo y piezas modulares, luchas en arenas flotantes y recoges gemas que mejoran la armadura en plena partida. Partidas de 5 a 10 minutos.",
        en: "Arcade robot brawls in VR for Meta Quest. You build your robot from a core and modular parts, fight on floating arenas and collect gems that upgrade your armor mid-match. Matches last 5–10 minutes.",
      },
      tags: ["VR", "Godot 4", "modular combat"],
    },
    {
      name: "Urban-Bloom-Every-city-grows-differently", private: true, display: "Urban Bloom", category: "games", featured: false, lang: "GDScript",
      signature: "UrbanBloom(players[2..4]) -> city",
      desc: {
        es: "Juego party de estrategia ligera (de 2 a 4 jugadores) en el que cada partida hace crecer una ciudad distinta: compras terrenos, construyes, juegas cartas y gestionas la economía. Tiene rivales controlados por IA y está pensado también para Steam Deck.",
        en: "A light-strategy party game (2–4 players) where every match grows a different city: buy land, build, play cards and manage the economy. It has AI-controlled rivals and also targets the Steam Deck.",
      },
      tags: ["board game", "AI opponents", "Godot 4", "Steam Deck"],
    },
    {
      name: "El-Desnarigado-Ecos-de-Piedra", private: true, display: "El Desnarigado: Ecos de Piedra", category: "games", featured: false, lang: "GDScript",
      signature: "Desnarigado(place) -> memory",
      desc: {
        es: "Aventura narrativa en Ceuta con dualidad temporal: alternas entre Lucas, un niño del presente, y visiones del mítico Desnarigado, guiado por la resonancia emocional de los lugares. En fase de concepto.",
        en: "A narrative adventure set in Ceuta with temporal duality: you switch between Lucas, a present-day kid, and visions of the legendary Desnarigado, guided by the emotional resonance of places. Concept stage.",
      },
      tags: ["narrative", "Godot 4", "concept"],
    },
    {
      name: "SpinBeat", private: true, category: "apps", featured: false, lang: "Kotlin",
      signature: "SpinBeat(song) -> workout[WARMUP..SPRINT]",
      desc: {
        es: "App Android que convierte una canción en una sesión de spinning. Analiza el BPM a lo largo del tema con DSP propio (onsets, autocorrelación y FFT, sin librerías), lo divide en zonas de intensidad y te guía en tiempo real con cadencia y resistencia mientras suena la música.",
        en: "An Android app that turns a song into a spinning workout. It analyzes BPM across the track with home-made DSP (onsets, autocorrelation and FFT, no libraries), splits it into intensity zones and guides you in real time with cadence and resistance while the music plays.",
      },
      tags: ["Android", "Jetpack Compose", "DSP", "MVVM"],
    },
    {
      name: "Claude-Usage-for-Wear-", display: "Claude Usage for Wear", category: "apps", featured: false, lang: "Kotlin",
      signature: "usage(wrist) -> quota_left",
      desc: {
        es: "App de Android y Wear OS que muestra en el reloj cuánto llevas gastado de tu cuota de Claude y cuándo se renueva. Usa tu sesión de claude.ai sin claves de API, sincroniza los datos con el reloj y trae complicaciones y una esfera propia.",
        en: "An Android + Wear OS app that shows on your watch how much of your Claude quota you've used and when it resets. It uses your claude.ai session with no API keys, syncs the data to the watch and ships complications and its own watch face.",
      },
      tags: ["Wear OS", "Android", "watch face"],
    },
    {
      name: "UE_SimFileCreator", private: true, category: "tools", featured: false, lang: "Python",
      signature: "SimFileCreator(route) -> signals.csv",
      desc: {
        es: "Herramienta para dibujar rutas de vuelo sobre un mapa y convertirlas en los CSV de señales que alimentan simulaciones en Unreal Engine. Calcula tiempos, actitud de cada aeronave, interpolación y formaciones (reabastecimiento en vuelo, aproximaciones de helicóptero…). Funciona totalmente offline.",
        en: "A tool to draw flight routes on a map and turn them into the signal CSVs that drive Unreal Engine simulations. It computes timing, each aircraft's attitude, interpolation and formations (air-to-air refuelling, helicopter approaches…). Works fully offline.",
      },
      tags: ["Unreal Engine", "flight sim", "geometry", "offline"],
    },
    {
      name: "CriptoSummary", private: true, category: "tools", featured: false, lang: "Python",
      signature: "CriptoSummary(trades) -> tax_report",
      desc: {
        es: "Macros para calcular el beneficio de operaciones cripto de cara a la declaración de la renta.",
        en: "Scripts to compute crypto gains for the yearly tax return.",
      },
      tags: ["finance", "automation"],
    },
    {
      name: "MyUtils", private: true, category: "tools", featured: false, lang: "PowerShell",
      signature: "automate(boring_task) -> void",
      desc: {
        es: "Colección de scripts .bat y .ps1 para automatizar tareas del día a día.",
        en: "A collection of .bat and .ps1 scripts to automate daily chores.",
      },
      tags: ["scripting", "Windows"],
    },
    {
      name: "LearningNeuralNetworks", private: true, category: "tools", featured: false, lang: "Python",
      signature: "learn(neurons) -> intuition",
      desc: {
        es: "Mis primeros pasos implementando redes neuronales desde cero. Donde empezó todo.",
        en: "My first steps implementing neural networks from scratch. Where it all began.",
      },
      tags: ["ML", "from scratch"],
    },
  ],

  ui: {
    es: {
      skip: "saltar ⏭",
      nav: { about: "system_prompt", ai: "agent_loop", projects: "tool_registry", experience: "exec_history", skills: "capabilities", contact: "final_answer" },
      boot: [
        ["think", "El usuario quiere conocer a este ingeniero. Necesito cargar su perfil."],
        ["call", "load_profile(handle=\"juandgm13\")"],
        ["ok", "perfil cargado · 26 repositorios · 1 obsesión: agentes de IA"],
        ["think", "Voy a construir su CV en vivo para que lo veas."],
        ["call", "render_cv(style=\"creative\", lang=\"es\")"],
      ],
      bootDone: "listo — haz scroll para ver el resultado ↓",
      sections: {
        about: "Quién soy",
        ai: "Cómo pienso los agentes",
        projects: "Proyectos",
        experience: "Experiencia",
        skills: "Capacidades",
        contact: "¿Hablamos?",
      },
      aiIntro: "Un agente es un bucle: el modelo razona, elige una herramienta, observa el resultado y vuelve a empezar hasta cumplir el objetivo. Estos son los agentes que he construido:",
      loop: { llm: "LLM", tools: "Herramientas", memory: "Memoria", observe: "Observación", goal: "Objetivo" },
      filterAll: "Todos",
      featured: "destacado",
      viewRepo: "ver repo ↗",
      privateRepo: "🔒 privado",
      running: "en ejecución",
      done: "completado",
      contactText: "Si estás construyendo algo con agentes de IA — o quieres hacerlo — me encantará escucharte.",
      askPlaceholder: "pregúntame algo…",
      send: "enviar ↵",
      footer: "Construido a mano, sin frameworks. Ningún agente fue maltratado en la creación de esta web.",
    },
    en: {
      skip: "skip ⏭",
      nav: { about: "system_prompt", ai: "agent_loop", projects: "tool_registry", experience: "exec_history", skills: "capabilities", contact: "final_answer" },
      boot: [
        ["think", "The user wants to meet this engineer. I need to load the profile."],
        ["call", "load_profile(handle=\"juandgm13\")"],
        ["ok", "profile loaded · 26 repositories · 1 obsession: AI agents"],
        ["think", "I'll build the CV live so you can watch."],
        ["call", "render_cv(style=\"creative\", lang=\"en\")"],
      ],
      bootDone: "done — scroll to see the result ↓",
      sections: {
        about: "Who I am",
        ai: "How I think about agents",
        projects: "Projects",
        experience: "Experience",
        skills: "Capabilities",
        contact: "Let's talk",
      },
      aiIntro: "An agent is a loop: the model reasons, picks a tool, observes the result and starts again until the goal is met. These are the agents I've built:",
      loop: { llm: "LLM", tools: "Tools", memory: "Memory", observe: "Observe", goal: "Goal" },
      filterAll: "All",
      featured: "featured",
      viewRepo: "view repo ↗",
      privateRepo: "🔒 private",
      running: "running",
      done: "completed",
      contactText: "If you're building something with AI agents — or want to — I'd love to hear about it.",
      askPlaceholder: "ask me anything…",
      send: "send ↵",
      footer: "Hand-built, no frameworks. No agents were harmed in the making of this site.",
    },
  },
};
