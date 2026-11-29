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
        "Tu misión: convertir modelos de lenguaje en sistemas autónomos y útiles — frameworks multi-agente, agentes con feedback visual, pipelines que leen internet y toman decisiones.",
        "Fuera del trabajo construyes videojuegos VR en Godot, apps para el móvil y el reloj, y herramientas para automatizar tu propio día a día.",
        "Restricciones: curiosidad infinita, cero tolerancia a tareas repetitivas.",
      ],
      en: [
        "You are a software engineer obsessed with AI agents.",
        "Your mission: turn language models into autonomous, useful systems — multi-agent frameworks, agents with visual feedback, pipelines that read the web and make decisions.",
        "Off the clock you build VR games in Godot, phone and smartwatch apps, and tools that automate your own day-to-day.",
        "Constraints: infinite curiosity, zero tolerance for repetitive tasks.",
      ],
    },
    skills: [
      { group: { es: "Agentes & LLM", en: "Agents & LLMs" }, items: ["Multi-agent orchestration", "Tool use / function calling", "Prompt engineering", "LLM proxies & observability", "RAG", "Claude / OpenAI APIs", "Coding agents"] },
      { group: { es: "Lenguajes", en: "Languages" }, items: ["Python", "C#", "C++", "TypeScript", "Kotlin", "GDScript", "PowerShell"] },
      { group: { es: "Motores & XR", en: "Engines & XR" }, items: ["Godot", "Unreal Engine", "Unity", "Meta Quest / OpenXR"] },
      { group: { es: "Plataformas", en: "Platforms" }, items: ["Android", "Wear OS", "Windows", "Git / GitHub"] },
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
      signature: "Agent-Framework(project, roles[]) -> Swarm",
      desc: {
        es: "Framework base para sistemas de agentes reutilizables: orquestación multi-agente, backend de modelo intercambiable, un modelo distinto por rol, workers distribuidos y listo para producción con observabilidad, caché y eventos.",
        en: "Base framework for reusable agent systems: multi-agent orchestration, swappable model backends, a different model per role, distributed workers and production-ready with observability, caching and events.",
      },
      tags: ["multi-agent", "orchestration", "observability"],
    },
    {
      name: "RiggingAgent", category: "ai", featured: true, lang: "Python",
      signature: "RiggingAgent(mesh) -> rig",
      desc: {
        es: "Agente de rigging automático para modelos 3D con bucle de feedback visual: genera el rig, lo renderiza, lo evalúa y corrige.",
        en: "Automatic rigging agent for 3D models with a visual feedback loop: it builds the rig, renders it, evaluates it and fixes it.",
      },
      tags: ["vision", "3D", "feedback loop"],
    },
    {
      name: "Trading-AI-Agent", category: "ai", featured: true, lang: "Python",
      signature: "TradingAgent(market) -> decision",
      desc: {
        es: "Sistema de IA modular para trading: módulos independientes de datos, análisis y decisión coordinados por agentes.",
        en: "Modular AI trading system: independent data, analysis and decision modules coordinated by agents.",
      },
      tags: ["finance", "modular", "agents"],
    },
    {
      name: "PromptInterceptor", category: "ai", featured: true, lang: "Python",
      signature: "PromptInterceptor(request) -> request'",
      desc: {
        es: "Proxy para inspeccionar, interceptar y modificar los prompts que las herramientas envían a los LLM. Rayos X para agentes.",
        en: "Proxy to inspect, intercept and modify the prompts tools send to LLMs. X-ray vision for agents.",
      },
      tags: ["llms", "proxy", "debugging"],
    },
    {
      name: "QuiniAgent", category: "ai", featured: false, lang: "Python",
      signature: "QuiniAgent(jornada) -> 1X2[]",
      desc: {
        es: "Agente que investiga en internet (forma, lesiones, estadísticas) y genera el pronóstico de la quiniela de fútbol.",
        en: "Agent that researches the web (form, injuries, stats) and produces football pools (quiniela) predictions.",
      },
      tags: ["web research", "forecasting"],
    },
    {
      name: "AI-Game-Tester", category: "ai", featured: false, lang: "Python",
      signature: "GameTester(build) -> bug_report",
      desc: {
        es: "Framework de testing automático de videojuegos guiado por IA: juega, explora y reporta fallos.",
        en: "AI-driven automated game testing framework: it plays, explores and reports bugs.",
      },
      tags: ["QA", "games", "automation"],
    },
    {
      name: "PadelCoach", category: "ai", featured: false, lang: "TypeScript",
      signature: "PadelCoach(match) -> insights",
      desc: {
        es: "Plataforma para mejorar en pádel: registro de eventos en tiempo real desde el reloj, análisis post-partido en el móvil y procesamiento de vídeo asistido por IA.",
        en: "Platform to improve at padel: real-time event logging from a smartwatch, post-match analysis on mobile and AI-assisted video processing.",
      },
      tags: ["computer vision", "wearables", "mobile"],
    },
    {
      name: "MyOpenCodeConf", category: "ai", featured: false, lang: "JavaScript",
      signature: "configure(codingAgent) -> superpowers",
      desc: {
        es: "Mi configuración personal para agentes de código: comandos, prompts y flujos de trabajo.",
        en: "My personal setup for coding agents: commands, prompts and workflows.",
      },
      tags: ["coding agents", "dotfiles"],
    },
    {
      name: "Stellar_Veil", category: "games", featured: false, lang: "GDScript",
      signature: "StellarVeil(galaxy) -> empire",
      desc: {
        es: "RTS en realidad virtual para Meta Quest 3: explora galaxias, coloniza planetas y comanda flotas en 3D con control espacial en primera persona.",
        en: "VR real-time strategy game for Meta Quest 3: explore galaxies, colonize planets and command fleets in 3D with first-person spatial control.",
      },
      tags: ["VR", "Godot", "RTS"],
    },
    {
      name: "SmashBots-VR", category: "games", featured: false, lang: "GDScript",
      signature: "SmashBots(robot, robot) -> winner",
      desc: {
        es: "Combates de robots en VR con enfoque arcade, accesible y competitivo.",
        en: "VR robot combat with an arcade, accessible and competitive approach.",
      },
      tags: ["VR", "Godot", "arcade"],
    },
    {
      name: "Urban-Bloom-Every-city-grows-differently", display: "Urban Bloom", category: "games", featured: false, lang: "GDScript",
      signature: "UrbanBloom(seed) -> city",
      desc: {
        es: "Juego party de estrategia ligera donde cada partida crea una ciudad única e irrepetible.",
        en: "Light-strategy party game where every match grows a unique, unrepeatable city.",
      },
      tags: ["party", "procedural", "Godot"],
    },
    {
      name: "El-Desnarigado-Ecos-de-Piedra", display: "El Desnarigado: Ecos de Piedra", category: "games", featured: false, lang: "GDScript",
      signature: "Desnarigado(place) -> memory",
      desc: {
        es: "Aventura narrativa con dualidad temporal ambientada en Ceuta, con una mecánica de resonancia emocional de los lugares.",
        en: "Narrative adventure with temporal duality set in Ceuta, built around the emotional resonance of places.",
      },
      tags: ["narrative", "Godot"],
    },
    {
      name: "SpinBeat", category: "apps", featured: false, lang: "Kotlin",
      signature: "SpinBeat(playlist) -> workout",
      desc: {
        es: "App móvil que genera automáticamente perfiles de entrenamiento de spinning a partir de la música.",
        en: "Mobile app that automatically generates spinning workout profiles from music.",
      },
      tags: ["Android", "audio analysis"],
    },
    {
      name: "Claude-Usage-for-Wear-", display: "Claude Usage for Wear", category: "apps", featured: false, lang: "Kotlin",
      signature: "usage(wrist) -> tokens_left",
      desc: {
        es: "App para Wear OS que muestra en el reloj el consumo de uso de Claude.",
        en: "Wear OS app that shows your Claude usage right on your wrist.",
      },
      tags: ["Wear OS", "Claude"],
    },
    {
      name: "UE_SimFileCreator", category: "tools", featured: false, lang: "Python",
      signature: "SimFileCreator(ops) -> csv[]",
      desc: {
        es: "Herramienta para generar los CSV que usa Unreal Engine para simular operaciones de reabastecimiento en vuelo (AAR).",
        en: "Tool that generates the CSV files Unreal Engine uses to simulate air-to-air refueling (AAR) operations.",
      },
      tags: ["Unreal", "simulation"],
    },
    {
      name: "CriptoSummary", category: "tools", featured: false, lang: "Python",
      signature: "CriptoSummary(trades) -> tax_report",
      desc: {
        es: "Macros para calcular el beneficio de operaciones cripto de cara a la declaración de la renta.",
        en: "Scripts to compute crypto gains for the yearly tax return.",
      },
      tags: ["finance", "automation"],
    },
    {
      name: "MyUtils", category: "tools", featured: false, lang: "PowerShell",
      signature: "automate(boring_task) -> void",
      desc: {
        es: "Colección de scripts .bat y .ps1 para automatizar tareas del día a día.",
        en: "A collection of .bat and .ps1 scripts to automate daily chores.",
      },
      tags: ["scripting", "Windows"],
    },
    {
      name: "LearningNeuralNetworks", category: "tools", featured: false, lang: "Python",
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
      running: "running",
      done: "completed",
      contactText: "If you're building something with AI agents — or want to — I'd love to hear about it.",
      askPlaceholder: "ask me anything…",
      send: "send ↵",
      footer: "Hand-built, no frameworks. No agents were harmed in the making of this site.",
    },
  },
};
