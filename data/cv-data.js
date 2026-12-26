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
    name: "Juan David García Martín",
    handle: "juandgm13",
    role: {
      es: "Computer Vision Software Engineer @ Airbus Defence and Space · Constructor de agentes de IA",
      en: "Computer Vision Software Engineer @ Airbus Defence and Space · AI agent builder",
    },
    tagline: {
      es: "Enseño a los aviones a ver y a los LLM a actuar.",
      en: "I teach aircraft to see and LLMs to act.",
    },
    location: { es: "Madrid, España", en: "Madrid, Spain" },
    links: {
      github: "https://github.com/juandgm13",
      linkedin: "https://www.linkedin.com/in/juan-david-garcia-martin-243b39a3",
      email: "juandgm13@hotmail.com",
    },
    about: {
      es: [
        "Eres un ingeniero aeronáutico con un máster en automática y robótica que acabó escribiendo software de visión artificial para sistemas críticos.",
        "Llevas más de 7 años en A3R, el reabastecimiento en vuelo automático de Airbus: algoritmos de visión que corren en tiempo real sobre VxWorks, en tierra y en vuelo. El sistema ya está certificado.",
        "Tu obsesión actual: los agentes de IA. Construyes tu propio framework multi-agente, agentes que ven y corrigen su trabajo y proxies que arreglan lo que el modelo rompe, siempre con modelos locales. También lo aplicas en el trabajo, donde la seguridad no es negociable.",
        "Fuera del trabajo haces videojuegos VR en Godot, apps para el móvil y el reloj, y herramientas para automatizar tu propio día a día.",
        "Restricciones: curiosidad infinita, cero tolerancia a tareas repetitivas. Idiomas: español nativo, inglés profesional.",
      ],
      en: [
        "You are an aeronautical engineer with a master's in automation and robotics who ended up writing computer vision software for safety-critical systems.",
        "You've spent 7+ years on A3R, Airbus' automatic air-to-air refuelling: vision algorithms running in real time on VxWorks, on the ground and in flight. The system is now certified.",
        "Your current obsession: AI agents. You build your own multi-agent framework, agents that see and fix their own work, and proxies that repair what the model breaks, always on local models. You apply it at work too, where security is non-negotiable.",
        "Off the clock you build VR games in Godot, phone and smartwatch apps, and tools that automate your own day-to-day.",
        "Constraints: infinite curiosity, zero tolerance for repetitive tasks. Languages: native Spanish, professional English.",
      ],
    },
    skills: [
      { group: { es: "Agentes & LLM", en: "Agents & LLMs" }, items: ["Multi-agent orchestration", "ReAct / task-list planners", "Tool calling", "Vision LLMs", "Local LLMs (Ollama)", "MCP", "LLM observability", "Coding agents (Claude Code, OpenCode)"] },
      { group: { es: "Visión & sistemas críticos", en: "Vision & critical systems" }, items: ["Computer vision", "Image processing", "Real-time / safety-critical", "VxWorks", "GPU", "OpenGL SC 2.0", "Vulkan"] },
      { group: { es: "Lenguajes", en: "Languages" }, items: ["C", "C++", "Python", "C#", "Kotlin", "TypeScript", "GDScript"] },
      { group: { es: "3D, XR & simulación", en: "3D, XR & simulation" }, items: ["Unreal Engine", "Godot 4", "Meta Quest", "Blender (Python API)", "Three.js", "CesiumJS", "ONNX Runtime"] },
      { group: { es: "Herramientas", en: "Tooling" }, items: ["Visual Studio", "FastAPI", "Streamlit", "Playwright", "Jetpack Compose", "Wear OS", "Firebase", "ComfyUI", "Manim", "pytest"] },
      { group: { es: "Idiomas", en: "Spoken languages" }, items: ["Español — nativo", "English — professional"] },
    ],
    // Orden: más reciente primero. start/end en formato "AAAA-MM" (end: null = actualidad).
    experience: [
      {
        company: "Airbus Defence and Space",
        role: { es: "Computer Vision Software Engineer", en: "Computer Vision Software Engineer" },
        start: "2019-04", end: null,
        place: "Getafe, Madrid",
        status: "running",
        summary: {
          es: "Proyecto A3R (Automatic Air-to-Air Refuelling). Algoritmos de procesamiento de imagen en C sobre VxWorks, herramientas de test de algoritmos en C++, prototipos de nuevas soluciones en Python y aplicaciones en C# para ensayos en tierra y en vuelo.",
          en: "A3R project (Automatic Air-to-Air Refuelling). Image processing algorithms in C on VxWorks, algorithm testing tools in C++, prototypes of new solutions in Python, and C# applications for ground and flight testing.",
        },
        threads: [
          { name: "a3r", status: "done", text: { es: "A3R certificado — ahora, mejoras para futuras versiones", en: "A3R certified — now working on future improvements" } },
          { name: "vision_landing", status: "running", text: { es: "I+D en algoritmos de aterrizaje por visión", en: "R&D on vision-based landing algorithms" } },
          { name: "agent_automation", status: "running", text: { es: "Automatización de documentación y código con agentes de IA, 100 % en local por seguridad", en: "Automating documentation and code with AI agents, 100% local for security" } },
          { name: "unreal_sims", status: "running", text: { es: "Simulaciones en Unreal Engine para entrenamiento", en: "Unreal Engine simulations for training" } },
        ],
        tags: ["C", "C++", "Python", "C#", "VxWorks", "computer vision", "Unreal Engine", "local LLMs"],
      },
      {
        company: "Orbital Critical Systems",
        role: { es: "Critical Software Developer", en: "Critical Software Developer" },
        start: "2017-06", end: "2019-04",
        place: "Madrid",
        status: "done",
        summary: {
          es: "Proyecto A3R. Desarrollo de software en C y C++ sobre VxWorks y reimplementación de algoritmos de visión para ejecutarlos en GPU con OpenGL SC 2.0 y Vulkan.",
          en: "A3R project. C and C++ software on VxWorks, and re-implementation of vision algorithms to run on the GPU with OpenGL SC 2.0 and Vulkan.",
        },
        tags: ["C", "C++", "VxWorks", "GPU", "OpenGL SC 2.0", "Vulkan"],
      },
      {
        company: "ISDEFE",
        role: { es: "Ingeniero — proyecto USOAP para AESA", en: "Engineer — USOAP project for AESA" },
        start: "2016-01", end: "2017-06",
        place: "Madrid",
        status: "done",
        summary: {
          es: "Asistencia técnica a AESA en el programa de supervisión continua de la seguridad operacional de OACI (USOAP-CMA), trabajando con normativa nacional, europea e internacional. Además, aplicaciones en Visual Basic para automatizar procesos.",
          en: "Technical assistance to AESA (Spain's aviation safety agency) in ICAO's continuous safety oversight programme (USOAP-CMA), working with national, European and international regulations. Also built Visual Basic apps to automate processes.",
        },
        tags: ["aviation safety", "ICAO", "regulations", "Visual Basic"],
      },
      {
        company: "Accenture",
        role: { es: "Logistic Engineer", en: "Logistic Engineer" },
        start: "2015-02", end: "2016-01",
        place: "Madrid",
        status: "done",
        summary: {
          es: "Para un cliente aeronáutico internacional: actualización y mantenimiento de la lista de materiales consumibles (CML) de las tareas de mantenimiento de varios aviones, con SAP, Excel y macros VBA.",
          en: "For an international aeronautics customer: updating and maintaining the Consumable Materials List (CML) for the maintenance tasks of several aircraft, using SAP, Excel and VBA macros.",
        },
        tags: ["SAP", "VBA", "aircraft maintenance"],
      },
      {
        company: "Tecnatom",
        role: { es: "Prácticas — departamento de integración", en: "Intern — integration department" },
        start: "2012-07", end: "2013-11",
        place: "Madrid",
        status: "done",
        summary: {
          es: "Sistemas de inspección por ultrasonidos de piezas de avión montados en robots KUKA: planos eléctricos, compras, montaje y documentos de verificación funcional.",
          en: "Ultrasonic inspection systems for aircraft parts mounted on KUKA robots: electrical drawings, purchasing, assembly and functional verification documents.",
        },
        tags: ["KUKA robots", "NDT / ultrasonics", "integration"],
      },
    ],
    education: [
      {
        id: "upm/automatica-robotica", years: "2013 — 2015",
        title: { es: "Máster en Automática y Robótica", en: "Master's in Automation and Robotics" },
        school: "Universidad Politécnica de Madrid",
        tags: ["robotics", "control", "mechatronics"],
      },
      {
        id: "unileon/ingenieria-aeroespacial", years: "2013 — 2014",
        title: { es: "Grado en Ingeniería Aeroespacial", en: "BSc in Aerospace Engineering" },
        school: "Universidad de León",
        tags: ["aerospace"],
      },
      {
        id: "upm/ingenieria-tecnica-aeronautica", years: "2008 — 2012",
        title: { es: "Ingeniería Técnica Aeronáutica", en: "Aeronautical Engineering (technical degree)" },
        school: "Universidad Politécnica de Madrid",
        tags: ["aeronautics"],
      },
    ],
  },

  categories: {
    ai: { es: "Agentes IA", en: "AI agents" },
    vision: { es: "Visión", en: "Vision" },
    media: { es: "Contenido generativo", en: "Generative media" },
    games: { es: "Juegos / VR", en: "Games / VR" },
    apps: { es: "Apps", en: "Apps" },
  },

  projects: [
    {
      name: "Agent-Framework", private: true, category: "ai", featured: true, lang: "Python",
      signature: "AgentBuilder().planner(\"react\").build() -> Agent",
      desc: {
        es: "Mi framework multi-agente async-first, agnóstico del proveedor y configurable por YAML. Incluye planners intercambiables (ToolCall, ReAct, TaskList), un router de modelos por rol, memoria a corto plazo y vectorial, un bus de eventos, tracing y métricas, y workers distribuidos. Un WatchAgent revisa cada ciclo del planner, le inyecta correcciones y genera un informe de calidad. Es la base del resto de mis agentes.",
        en: "My async-first, provider-agnostic multi-agent framework, configured through YAML. It has swappable planners (ToolCall, ReAct, TaskList), a per-role model router, short-term and vector memory, an event bus, tracing and metrics, and distributed workers. A WatchAgent reviews every planner cycle, injects corrections and writes a quality report. It powers the rest of my agents.",
      },
      tags: ["multi-agent", "ReAct", "Ollama", "FastAPI", "observability"],
    },
    {
      name: "RiggingAgent", private: true, category: "ai", featured: true, lang: "Python",
      signature: "RiggingAgent(mesh) -> armature + weights + animations",
      status: { text: { es: "fase 6 · animación, primera versión", en: "phase 6 · animation, first version" } },
      desc: {
        es: "Agente que crea esqueletos 3D en Blender como lo haría una persona: mira la malla, mide las articulaciones (estimación de pose en humanoides), escribe un plan de huesos, construye el armature y ajusta los pesos probando poses. Después revisas los pesos con él, hueso a hueso. Un segundo agente anima el resultado a partir de una frase: propone un ciclo (caminar, correr, saltar…), te enseña un GIF, aplica tus correcciones y lo exporta a GLB. Las animaciones se reutilizan en otras mallas con el mismo esqueleto. Funciona con LLM locales en Ollama y un add-on de Blender por WebSocket, con una UI web que muestra el razonamiento en directo.",
        en: "An agent that rigs 3D meshes in Blender the way a person would: it looks at the mesh, measures joints (pose estimation for humanoids), writes a bone plan, builds the armature and tunes skin weights by testing poses. You then review the weights with it, bone by bone. A second agent animates the result from a single sentence: it proposes a cycle (walk, run, jump…), shows you a GIF, applies your corrections and exports it to GLB. Animations can be reused on other meshes with the same skeleton. It runs on local LLMs through Ollama and a Blender add-on over WebSocket, with a web UI that streams its reasoning live.",
      },
      tags: ["vision LLM", "Blender", "pose estimation", "animation", "WebSocket", "Agent-Framework"],
    },
    {
      name: "Trading-AI-Agent", category: "ai", featured: true, lang: "Python",
      branch: "Trading-Agent_Claude", demo: "https://juandgm13.github.io/Trading-AI-Agent/",
      signature: "daily_report(news, prices, portfolio) -> recommendations",
      status: { running: true, text: { es: "tarea programada · L–V 7:45", en: "scheduled task · Mon–Fri 7:45" } },
      desc: {
        es: "Hoy es una tarea programada de Claude Code: cada día laborable, antes de que abra la bolsa, recoge noticias, precios, tipos de interés y cripto de fuentes públicas. Python calcula los indicadores técnicos y Claude los analiza, compara con el informe anterior y redacta uno nuevo en español, didáctico y con recomendaciones directas, que se publica solo en GitHub Pages. Nació como un agente local multi-agente con máquina de estados, LLM en Ollama y operaciones en papel con Alpaca.",
        en: "Today it is a Claude Code scheduled task: every weekday, before the stock market opens, it gathers news, prices, interest rates and crypto data from public sources. Python computes the technical indicators, and Claude analyzes them, checks the previous report and writes a new one in Spanish, made for learning and with direct recommendations, which is published automatically to GitHub Pages. It started as a local multi-agent state machine with LLMs on Ollama and paper trading through Alpaca.",
      },
      tags: ["Claude Code", "scheduled task", "GitHub Pages", "technical analysis", "Ollama", "Alpaca"],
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
      name: "MyOpenCodeConf", private: true, category: "ai", featured: false, lang: "TypeScript",
      signature: "opencode --agent reddit-scout | game-composer",
      desc: {
        es: "Agentes para OpenCode con sus propias herramientas y comandos. reddit-scout busca hilos de Reddit con el MCP de Playwright y genera informes con respuestas sugeridas. game-composer compone música original para videojuegos con un MCP de Strudel y la exporta a WAV/MIDI.",
        en: "Agents for OpenCode with their own tools and commands. reddit-scout finds Reddit threads with the Playwright MCP and writes reports with suggested replies. game-composer composes original game music with a Strudel MCP and exports it to WAV/MIDI.",
      },
      tags: ["OpenCode", "MCP", "Playwright", "generative music"],
    },
    {
      name: "PadelCoach", private: true, category: "ai", featured: false, lang: "Kotlin · TypeScript",
      signature: "PadelCoach(watch, video360) -> insights",
      desc: {
        es: "Plataforma para mejorar en pádel. Una app de Wear OS registra cada punto con un toque, una app Android muestra estadísticas y consejos, y VideoCoach (web) sincroniza los puntos con el vídeo 360 y detecta pista, jugadores, esqueletos y pelota con visión por computador en el navegador (ONNX Runtime + Three.js).",
        en: "A platform to get better at padel. A Wear OS app logs each point with one tap, an Android app shows stats and coaching tips, and VideoCoach (web) syncs points with 360° video and detects the court, players, skeletons and ball with in-browser computer vision (ONNX Runtime + Three.js).",
      },
      tags: ["computer vision", "Wear OS", "Jetpack Compose", "ONNX", "Three.js"],
    },
    {
      name: "AI-Game-Tester", private: true, stage: "concept", category: "ai", featured: false, lang: "Python",
      signature: "GameTester(godot_build) -> bug_report",
      desc: {
        es: "Concepto de un tester de videojuegos autónomo y local: captura la partida en tiempo real, construye un estado abstracto, razona con un LLM con visión (Qwen2.5-VL) a 1–3 Hz y juega simulando el input, con memoria entre sesiones y pensado para ~8 GB de VRAM. Incluye un juego demo en Godot y el puente de captura y control.",
        en: "Concept for an autonomous, local game tester: it captures gameplay in real time, builds an abstract state, reasons with a vision LLM (Qwen2.5-VL) at 1–3 Hz and plays by simulating input, with memory across sessions and a target of ~8 GB of VRAM. Includes a Godot demo game and the capture/input bridge.",
      },
      tags: ["vision LLM", "Godot", "QA"],
    },
    {
      name: "landing-video-generator", display: "Landing Video Generator", category: "vision", featured: false, lang: "Python",
      signature: "approach(runway, trajectory) -> video + ground_truth",
      desc: {
        es: "Genera vídeos sintéticos de aproximación y aterrizaje para algoritmos de visión, con ground truth en cada fotograma: pose de la cámara, esquinas de la pista en píxeles y polígono visible. Renderiza con CesiumJS sobre Google Photorealistic 3D Tiles. Su interfaz web, Approach Studio, permite editar la trayectoria en vivo y elegir la hora, del día a la noche con las luces del aeropuerto.",
        en: "Generates synthetic approach and landing videos for vision algorithms, with ground truth on every frame: camera pose, runway corners in pixels and visible runway polygon. It renders with CesiumJS on top of Google Photorealistic 3D Tiles. Its web UI, Approach Studio, lets you edit the trajectory live and pick the time, from daylight to night with airport lights.",
      },
      tags: ["synthetic data", "ground truth", "CesiumJS", "3D Tiles", "OpenCV"],
    },
    {
      name: "computer-vision-papers", private: true, display: "Computer Vision Papers", category: "vision", featured: false, lang: "Python",
      signature: "explain(paper) -> summary + video[es, en]",
      desc: {
        es: "Papers de visión por computador explicados para cualquiera. Los 10 primeros tratan el aterrizaje por visión, desde la transformada de Hough hasta YOLO. Cada uno tiene una ficha y un vídeo animado en español e inglés, generado por código con Manim, voz sintética local (Piper) y subtítulos.",
        en: "Computer vision papers explained for anyone. The first 10 cover vision-based landing, from the Hough transform to YOLO. Each one has a summary and an animated video in Spanish and English, generated from code with Manim, local synthetic speech (Piper) and subtitles.",
      },
      tags: ["runway detection", "Manim", "Piper TTS", "ffmpeg"],
    },
    {
      name: "VideoPipeline", private: true, category: "media", featured: false, lang: "Python",
      signature: "vp.run(theme) -> video[30..60 min]",
      desc: {
        es: "Pipeline que genera en local vídeos de 30 a 60 minutos de vuelos de dron sobre paisajes con música chill. Encadena en ComfyUI imágenes (Flux), vídeo (Wan 2.2), interpolación (RIFE) y música (ACE-Step), y monta el resultado con ffmpeg, con miniatura y textos para YouTube. Se puede parar y reanudar, y se maneja por consola o desde una web para revisar y regenerar planos.",
        en: "A pipeline that generates 30 to 60 minute videos of drone flights over landscapes with chill music, all locally. It chains images (Flux), video (Wan 2.2), interpolation (RIFE) and music (ACE-Step) in ComfyUI, then edits everything with ffmpeg, including thumbnail and YouTube texts. It can be stopped and resumed, and runs from the command line or a web UI to review and regenerate shots.",
      },
      tags: ["ComfyUI", "Flux", "Wan 2.2", "ACE-Step", "ffmpeg", "Ollama"],
    },
    {
      name: "game-assets-generator", private: true, display: "Game Assets Generator", category: "media", featured: false, lang: "Python",
      signature: "gag.run(style, assets[]) -> glb + ogg + wav",
      desc: {
        es: "Genera los assets de un juego en local a partir de un YAML con el estilo y la lista: imágenes, mallas 3D, música y efectos con ComfyUI. En una interfaz web eliges, retocas y apruebas antes de exportar al juego, y solo se rehace lo que cambia. Incluye el ejemplo completo de Urban Bloom, con 153 assets.",
        en: "Generates a game's assets locally from a YAML file with the style and the asset list: images, 3D meshes, music and sound effects with ComfyUI. In a web UI you pick, retouch and approve before exporting to the game, and only what changed is rebuilt. Includes the full Urban Bloom example, with 153 assets.",
      },
      tags: ["ComfyUI", "text-to-3D", "FLUX.2", "game audio", "Ollama"],
    },
    {
      name: "Stellar_Veil", private: true, display: "Stellar Veil", category: "games", featured: false, lang: "GDScript",
      signature: "StellarVeil(galaxy) -> empire",
      desc: {
        es: "Juego de estrategia en tiempo real en VR para Meta Quest 3, hecho en Godot 4. Exploras galaxias, colonizas planetas, extraes recursos y comandas flotas con control espacial en primera persona y menús 3D.",
        en: "A VR real-time strategy game for Meta Quest 3, made in Godot 4. You explore galaxies, colonize planets, extract resources and command fleets with first-person spatial control and 3D menus.",
      },
      tags: ["VR", "Meta Quest 3", "Godot 4", "RTS"],
    },
    {
      name: "SmashBots-VR", private: true, display: "SmashBots VR", category: "games", featured: false, lang: "GDScript",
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
      name: "El-Desnarigado-Ecos-de-Piedra", private: true, stage: "concept", display: "El Desnarigado: Ecos de Piedra", category: "games", featured: false, lang: "GDScript",
      signature: "Desnarigado(place) -> memory",
      desc: {
        es: "Aventura narrativa en Ceuta con dualidad temporal: alternas entre Lucas, un niño del presente, y visiones del mítico Desnarigado, guiado por la resonancia emocional de los lugares.",
        en: "A narrative adventure set in Ceuta with temporal duality: you switch between Lucas, a present-day kid, and visions of the legendary Desnarigado, guided by the emotional resonance of places.",
      },
      tags: ["narrative", "Godot 4"],
    },
    {
      name: "MyHomeApp", private: true, display: "MyHome", category: "apps", featured: false, lang: "Kotlin",
      signature: "MyHome(weekly_menu) -> shopping_list",
      desc: {
        es: "App Android para llevar la casa en pareja: un hogar compartido con recetas, menú semanal y una lista de la compra que se genera sola desde el menú, sumando ingredientes según las raciones. Se sincroniza entre móviles y también funciona sin conexión.",
        en: "An Android app for couples to run their home: a shared household with recipes, a weekly menu and a shopping list generated from that menu, adding up ingredients by servings. It syncs across phones and also works offline.",
      },
      tags: ["Android", "Jetpack Compose", "Firebase", "offline-first"],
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
      name: "UE_SimFileCreator", private: true, category: "apps", featured: false, lang: "Python",
      signature: "SimFileCreator(route) -> signals.csv",
      desc: {
        es: "Herramienta para dibujar rutas de vuelo sobre un mapa y convertirlas en los CSV de señales que alimentan simulaciones en Unreal Engine. Calcula tiempos, actitud de cada aeronave, interpolación y formaciones (reabastecimiento en vuelo, aproximaciones de helicóptero…). Funciona totalmente offline.",
        en: "A tool to draw flight routes on a map and turn them into the signal CSVs that drive Unreal Engine simulations. It computes timing, each aircraft's attitude, interpolation and formations (air-to-air refuelling, helicopter approaches…). Works fully offline.",
      },
      tags: ["Unreal Engine", "flight sim", "geometry", "offline"],
    },
  ],

  ui: {
    es: {
      skip: "saltar ⏭",
      nav: { about: "system_prompt", ai: "agent_loop", projects: "tool_registry", experience: "exec_history", education: "training_data", skills: "capabilities", contact: "final_answer" },
      boot: [
        ["think", "El usuario quiere conocer a este ingeniero. Necesito cargar su perfil."],
        ["call", "load_profile(handle=\"juandgm13\")"],
        ["ok", "perfil cargado · 10+ años en aeronáutica · 19 proyectos · 1 obsesión: agentes de IA"],
        ["think", "Voy a construir su CV en vivo para que lo veas."],
        ["call", "render_cv(style=\"creative\", lang=\"es\")"],
      ],
      bootDone: "listo — haz scroll para ver el resultado ↓",
      sections: {
        about: "Quién soy",
        ai: "Cómo pienso los agentes",
        projects: "Proyectos",
        experience: "Experiencia",
        education: "Formación",
        skills: "Capacidades",
        contact: "¿Hablamos?",
      },
      aiIntro: "Un agente es un bucle: el modelo razona, elige una herramienta, observa el resultado y vuelve a empezar hasta cumplir el objetivo. Estos son los agentes que he construido:",
      loop: { llm: "LLM", tools: "Herramientas", memory: "Memoria", observe: "Observación", goal: "Objetivo" },
      filterAll: "Todos",
      featured: "destacado",
      viewRepo: "ver repo ↗",
      viewDemo: "ver web ↗",
      privateRepo: "🔒 privado",
      concept: "fase de concepto",
      running: "en ejecución",
      done: "completado",
      present: "actualidad",
      yr: ["año", "años"], mo: ["mes", "meses"],
      contactText: "Si estás construyendo algo con agentes de IA — o quieres hacerlo — me encantará escucharte.",
      askPlaceholder: "pregúntame algo…",
      send: "enviar ↵",
      footer: "Construido a mano, sin frameworks. Ningún agente fue maltratado en la creación de esta web.",
    },
    en: {
      skip: "skip ⏭",
      nav: { about: "system_prompt", ai: "agent_loop", projects: "tool_registry", experience: "exec_history", education: "training_data", skills: "capabilities", contact: "final_answer" },
      boot: [
        ["think", "The user wants to meet this engineer. I need to load the profile."],
        ["call", "load_profile(handle=\"juandgm13\")"],
        ["ok", "profile loaded · 10+ years in aerospace · 19 projects · 1 obsession: AI agents"],
        ["think", "I'll build the CV live so you can watch."],
        ["call", "render_cv(style=\"creative\", lang=\"en\")"],
      ],
      bootDone: "done — scroll to see the result ↓",
      sections: {
        about: "Who I am",
        ai: "How I think about agents",
        projects: "Projects",
        experience: "Experience",
        education: "Education",
        skills: "Capabilities",
        contact: "Let's talk",
      },
      aiIntro: "An agent is a loop: the model reasons, picks a tool, observes the result and starts again until the goal is met. These are the agents I've built:",
      loop: { llm: "LLM", tools: "Tools", memory: "Memory", observe: "Observe", goal: "Goal" },
      filterAll: "All",
      featured: "featured",
      viewRepo: "view repo ↗",
      viewDemo: "view site ↗",
      privateRepo: "🔒 private",
      concept: "concept stage",
      running: "running",
      done: "completed",
      present: "present",
      yr: ["yr", "yrs"], mo: ["mo", "mos"],
      contactText: "If you're building something with AI agents — or want to — I'd love to hear about it.",
      askPlaceholder: "ask me anything…",
      send: "send ↵",
      footer: "Hand-built, no frameworks. No agents were harmed in the making of this site.",
    },
  },
};
