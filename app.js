/* =========================================================
   CLAVE — CONFIGURACIÓN EDITABLE Y LÓGICA PRINCIPAL
   1) SITE_CONFIG: WhatsApp, correo y redes sociales.
   2) PRICING_CONFIG: Precios base en USD, API Dólar Blue y planes.
   3) PORTFOLIO_ITEMS: Muestras del portfolio (imágenes/videos).
========================================================= */

/**
 * 1) CONFIGURACIÓN DE CONTACTO Y REDES (EDITAR AQUÍ)
 * whatsappNumber: formato internacional sin "+" ni espacios (ej: "5491112345678")
 */
const SITE_CONFIG = {
  whatsappNumber: "5493755623995",
  whatsappShortLink: "https://wa.me/message/JY365VZQIHJXF1",
  email: "agenciacreativaclave@gmail.com",
  socials: {
    instagram: "https://www.instagram.com/agenciaclave.creativo/?hl=es",
    tiktok: "https://tiktok.com/@clave.agency",
    youtube: "https://youtube.com/@claveagency",
    linkedin: "https://linkedin.com/company/clave-agency"
  }
};

/**
 * 2) CONFIGURACIÓN DE PRECIOS BASE EN USD Y PLANES (EDITAR AQUÍ)
 * Si el usuario elige Argentina, los valores en USD se convierten en tiempo real
 * usando el dólar blue venta de DolarApi (con fallbackRate si falla la red).
 */
const PRICING_CONFIG = {
  dolarApiUrl: "https://dolarapi.com/v1/dolares/blue",
  fallbackRate: 1200,
  projectMultiplier: 1.15, // Ajuste si el cliente elige modalidad "Por proyecto" en Planes
  unitsUSD: {
    reelsLite: 7,   // Reels Esenciales: edición ágil, cortes limpios, subtítulos base y guion incluido
    reels: 25,      // Reels Pro: motion graphics, subtítulos dinámicos y sound design
    carousels: 20,
    podcasts: 80
  },
  extrasUSD: {
    branding: 170,        // Identidad de Marca (pago único)
    metaAds: 100,         // Campaña Meta Ads (mensual, sin pauta)
    scriptsBase: 40,      // Base mensual estrategia
    scriptsPerPiece: 3,   // + USD 3 por cada pieza (solo reels + carousels + podcasts; reelsLite ya incluye guion)
    thumbnails: 10,
    priority: 30,
    management: 70
  },
  plans: {
    starter: {
      pieces: { reelsLite: 0, reels: 8, carousels: 4, podcasts: 0 },
      extras: { branding: false, metaAds: false, scripts: false, thumbnails: false, priority: false, management: false },
      discount: 0
    },
    growth: {
      pieces: { reelsLite: 0, reels: 16, carousels: 8, podcasts: 0 },
      extras: { branding: false, metaAds: true, scripts: true, thumbnails: true, priority: true, management: false },
      discount: 0.10 // 10% de descuento
    },
    scale: {
      pieces: { reelsLite: 0, reels: 24, carousels: 12, podcasts: 4 },
      extras: { branding: false, metaAds: true, scripts: true, thumbnails: true, priority: true, management: true },
      discount: 0.15 // 15% de descuento
    }
  }
};

/**
 * 3) ITEMS DEL PORTFOLIO (EDITAR AQUÍ PARA REEMPLAZAR PLACEHOLDERS)
 * Por defecto usan SVGs inline interactivos. Si agregas una ruta real en `image`
 * (ej: "assets/reel-cliente.jpg") o `video` ("assets/reel-cliente.mp4"), se mostrará automáticamente.
 */
const PORTFOLIO_ITEMS = [
  {
    id: "reel-retention-01",
    category: "reels",
    image: "",
    video: "",
    duration: "00:42",
    es: {
      categoryLabel: "REELS",
      title: "Sistema de Hooks & Motion Integrado",
      subtitle: "Edición vertical de alta retención para marca personal",
      desc: "Estructura diseñada para capturar atención en los primeros 2.5 segundos combinando motion graphics integrados, subtítulos dinámicos y sound design.",
      tags: ["9:16 Vertical", "Motion Integrado", "Sound Design"]
    },
    en: {
      categoryLabel: "REELS",
      title: "Hook System & Built-In Motion",
      subtitle: "High-retention vertical edit for personal brand",
      desc: "Structure engineered to capture attention within the first 2.5 seconds combining built-in motion graphics, dynamic captions, and sound design.",
      tags: ["9:16 Vertical", "Built-In Motion", "Sound Design"]
    }
  },
  {
    id: "carousel-editorial-02",
    category: "carousels",
    image: "",
    video: "",
    duration: "8 SLIDES",
    es: {
      categoryLabel: "CARRUSELES",
      title: "Carrusel Editorial de Autoridad",
      subtitle: "Narrativa visual slide a slide optimizada para guardados",
      desc: "Sistema modular limpio con jerarquía tipográfica marcada, micro-diagramas y cierre orientado a conversión en Instagram y LinkedIn.",
      tags: ["4:5 Editorial", "Brand System", "High Saves"]
    },
    en: {
      categoryLabel: "CAROUSELS",
      title: "Authority Editorial Carousel",
      subtitle: "Slide-by-slide visual storytelling built for saves",
      desc: "Clean modular system with crisp typographic hierarchy, micro-diagrams, and a conversion-driven closing slide for Instagram and LinkedIn.",
      tags: ["4:5 Editorial", "Brand System", "High Saves"]
    }
  },
  {
    id: "podcast-multicam-03",
    category: "podcasts",
    image: "",
    video: "",
    duration: "45 MIN",
    es: {
      categoryLabel: "PODCASTS",
      title: "Episodio Multicámara & Masterización",
      subtitle: "Edición fluida a 3 cámaras con limpieza vocal",
      desc: "Montaje multicámara profesional con tratamiento acústico, ecualización de voces y empaquetado completo para YouTube y Spotify.",
      tags: ["Multi-Cam", "Audio Mastering", "YouTube / Spotify"]
    },
    en: {
      categoryLabel: "PODCASTS",
      title: "Multi-Cam Episode & Mastering",
      subtitle: "Fluid 3-camera cut with broadcast vocal cleanup",
      desc: "Professional multi-cam editing with acoustic cleanup, voice EQ mastering, and full packaging ready for YouTube and Spotify.",
      tags: ["Multi-Cam", "Audio Mastering", "YouTube / Spotify"]
    }
  },
  {
    id: "branding-identity-04",
    category: "branding",
    image: "",
    video: "",
    duration: "BRAND KIT",
    es: {
      categoryLabel: "IDENTIDAD DE MARCA",
      title: "Sistema de Identidad Visual",
      subtitle: "Logotipo, paleta cromática, tipografías y guía base",
      desc: "Construcción de identidad geométrica y modular lista para trasladarse con coherencia a reels, carruseles, portadas y piezas de pauta.",
      tags: ["Logotipo", "Paleta & Tipografía", "Guía Visual"]
    },
    en: {
      categoryLabel: "BRAND IDENTITY",
      title: "Visual Identity System",
      subtitle: "Logo, color palette, typography & base guidelines",
      desc: "Modular geometric identity built to scale seamlessly across reels, carousels, covers, and paid media creatives.",
      tags: ["Logo", "Color & Type", "Visual Guide"]
    }
  },
  {
    id: "meta-ads-05",
    category: "metaAds",
    image: "",
    video: "",
    duration: "IG / FB ADS",
    es: {
      categoryLabel: "META ADS",
      title: "Embudo de Mensajes & Leads en Meta",
      subtitle: "Configuración, segmentación y optimización mensual",
      desc: "Arquitectura de campañas en Instagram y Facebook Ads enfocada en conversaciones calificadas, captura de leads y ventas directas.",
      tags: ["Meta Ads", "Mensajes & Leads", "Optimización"]
    },
    en: {
      categoryLabel: "META ADS",
      title: "Meta Messages & Leads Funnel",
      subtitle: "Monthly setup, targeting & optimization",
      desc: "Instagram and Facebook Ads campaign architecture focused on qualified conversations, lead capture, and direct sales.",
      tags: ["Meta Ads", "Messages & Leads", "Optimization"]
    }
  },
  {
    id: "reel-split-06",
    category: "reels",
    image: "",
    video: "",
    duration: "00:54",
    es: {
      categoryLabel: "REELS",
      title: "Split-Frame Storytelling & B-Roll",
      subtitle: "Formato educativo dinámico para creadores B2B",
      desc: "Combinación de pantalla dividida, motion graphics integrados y color grading consistente para sostener retención promedio superior al 65%.",
      tags: ["Split Screen", "B-Roll", "Color Grade"]
    },
    en: {
      categoryLabel: "REELS",
      title: "Split-Frame Storytelling & B-Roll",
      subtitle: "Dynamic educational format for B2B creators",
      desc: "Split-screen pacing with built-in motion graphics and cohesive color grading built to sustain 65%+ average retention.",
      tags: ["Split Screen", "B-Roll", "Color Grade"]
    }
  }
];

/**
 * 4) GALERÍA INTERNA POR CATEGORÍA (EDITAR AQUÍ CON TUS PIEZAS REALES)
 * Reemplaza `image` (ej: "assets/portfolio/reel-01.jpg") y opcionalmente `video`
 * (ej: "assets/portfolio/reel-01.mp4"). Si `image` está vacío, se muestra una
 * vista previa vectorial Liquid Glass adaptada al formato real de cada categoría.
 * Si dejas un array vacío `[]`, la vista muestra un estado vacío con CTA a WhatsApp.
 */
const CATEGORY_GALLERY_ITEMS = {
 reels: [
    {
      id: "gal-reel-01",
      client: "Finanzas · EE.UU.",
      duration: "00:52",
      image: "",
      video: "https://pub-6f17024eecc947bb9f0e43f52c748e43.r2.dev/reels/01.mp4",
      es: {
        title: "3 Errores de Crédito en EE.UU.",
        subtitle: "Reel educativo con gancho fuerte y CTA de comentarios",
        desc: "Pieza vertical enfocada en retención: abre con un hook de alto impacto sobre errores comunes (prestar el SSN, tarjetas de tienda y no monitorear el puntaje) y cierra derivando comentarios con la palabra clave 'crédito'.",
        tags: ["9:16 Vertical", "Hook & Retención", "Finanzas"]
      },
      en: {
        title: "3 Credit Mistakes in the US",
        subtitle: "Educational reel with strong hook and comment CTA",
        desc: "Retention-focused vertical edit opening with a high-impact hook on common credit mistakes (lending an SSN, store cards, ignoring your score) and closing with a keyword CTA ('crédito').",
        tags: ["9:16 Vertical", "Hook & Retention", "Finance"]
      }
    },
    {
      id: "gal-reel-02",
      client: "Fitness & Calistenia",
      duration: "00:40",
      image: "",
      video: "https://pub-6f17024eecc947bb9f0e43f52c748e43.r2.dev/reels/02.mp4",
      es: {
        title: "Handstand Push-Up · Pesas + Calistenia",
        subtitle: "Edición dinámica para contenido de coaching en inglés",
        desc: "Reel demostrativo que combina explicación técnica de biomecánica con entrenamiento híbrido (pesas y calistenia), diseñado para generar DMs con la palabra clave 'level'.",
        tags: ["9:16 Vertical", "Fitness", "DM Funnel"]
      },
      en: {
        title: "Handstand Push-Up · Weights + Calisthenics",
        subtitle: "Dynamic edit for coaching content",
        desc: "Demonstrative reel pairing technical breakdown with hybrid training (weights and calisthenics), engineered to drive DMs with the keyword 'level'.",
        tags: ["9:16 Vertical", "Fitness", "DM Funnel"]
      }
    },
    {
      id: "gal-reel-03",
      client: "dilogum.app",
      duration: "00:41",
      image: "",
      video: "https://pub-6f17024eecc947bb9f0e43f52c748e43.r2.dev/reels/03.mp4",
      es: {
        title: "Directorio Comunitario · Storytelling",
        subtitle: "Sketch cotidiano de problema y solución para app",
        desc: "Pieza de narrativa comercial que dramatiza la pérdida de contactos de negocios recomendados y presenta dilogum.app como punto de encuentro para servicios locales.",
        tags: ["9:16 Vertical", "Storytelling", "App Promo"]
      },
      en: {
        title: "Community Directory · Storytelling",
        subtitle: "Relatable problem-solution sketch for app launch",
        desc: "Commercial storytelling reel dramatizing lost local business contacts and introducing dilogum.app as the hub for community services.",
        tags: ["9:16 Vertical", "Storytelling", "App Promo"]
      }
    },
    {
      id: "gal-reel-04",
      client: "Fitness & Performance",
      duration: "00:54",
      image: "",
      video: "https://pub-6f17024eecc947bb9f0e43f52c748e43.r2.dev/reels/04.mp4",
      es: {
        title: "Fuerza Funcional vs. Culturismo",
        subtitle: "Opinión de alto engagement para marca personal",
        desc: "Reel de debate y autoridad en inglés sobre entrenamiento híbrido (pesas y calistenia) para rendimiento real, editado con ritmo firme para sostener la atención hasta la pregunta final.",
        tags: ["9:16 Vertical", "High Engagement", "Coaching"]
      },
      en: {
        title: "Functional Strength vs. Bodybuilding",
        subtitle: "High-engagement opinion reel for personal brand",
        desc: "Authority and debate reel contrasting bodybuilding with functional hybrid training (weights and calisthenics), paced to keep viewers engaged through the closing question.",
        tags: ["9:16 Vertical", "High Engagement", "Coaching"]
      }
    },
    {
      id: "gal-reel-05",
      client: "dilogum.app",
      duration: "00:39",
      image: "",
      video: "https://pub-6f17024eecc947bb9f0e43f52c748e43.r2.dev/reels/05.mp4",
      es: {
        title: "Visibilidad de Negocios Locales",
        subtitle: "Spot vertical con enfoque B2B y comunitario",
        desc: "Comercial corto que muestra la fricción real de un cliente buscando un comercio en redes ('con guion bajo') y posiciona la plataforma como solución simple para centralizar la información.",
        tags: ["9:16 Vertical", "Comercial", "Storytelling"]
      },
      en: {
        title: "Local Business Visibility",
        subtitle: "Vertical spot with B2B & community focus",
        desc: "Short commercial highlighting the everyday friction of finding a local business on social media and positioning the platform as a clean, centralized hub.",
        tags: ["9:16 Vertical", "Commercial", "Storytelling"]
      }
    },
    {
      id: "gal-reel-06",
      client: "Leadership & Keynote",
      duration: "02:38",
      image: "",
      video: "https://pub-6f17024eecc947bb9f0e43f52c748e43.r2.dev/reels/06.mp4",
      es: {
        title: "Highlight de Conferencia · Liderazgo & Insights",
        subtitle: "Montaje narrativo de ponencia ejecutiva (+1.500 CEOs)",
        desc: "Pieza de formato extendido en inglés que condensa una charla sobre psicología de personalidad (energías Sunshine Yellow y Fiery Red, Carl Jung) y comunicación efectiva para equipos.",
        tags: ["9:16 Vertical", "Keynote Highlight", "Ejecutivo"]
      },
      en: {
        title: "Keynote Highlight · Leadership & Insights",
        subtitle: "Narrative edit of executive talk (1,500+ CEOs)",
        desc: "Extended-format vertical highlight condensing a keynote on personality psychology (Sunshine Yellow & Fiery Red energies, Carl Jung) and effective team communication.",
        tags: ["9:16 Vertical", "Keynote Highlight", "Executive"]
      }
    }
  ],
  carousels: [
    {
      id: "gal-carousel-01",
      client: "Aura Capital",
      duration: "8 SLIDES",
      image: "", // ej: "assets/portfolio/carousels/aura-playbook.jpg"
      video: "",
      es: {
        title: "Playbook Visual de Retención",
        subtitle: "Estructura editorial 4:5 optimizada para guardados",
        desc: "Carrusel de 8 láminas con portada de alto contraste, diagramas limpios slide a slide y cierre orientado a generar guardados y mensajes directos.",
        tags: ["4:5 Editorial", "8 Slides", "High Saves"]
      },
      en: {
        title: "Visual Retention Playbook",
        subtitle: "4:5 editorial layout engineered for saves",
        desc: "8-slide carousel pairing a high-contrast hook cover, clean modular diagrams, and a conversion-driven closing slide for DM inquiries.",
        tags: ["4:5 Editorial", "8 Slides", "High Saves"]
      }
    },
    {
      id: "gal-carousel-02",
      client: "Studio Pulso",
      duration: "7 SLIDES",
      image: "", // ej: "assets/portfolio/carousels/pulso-framework.jpg"
      video: "",
      es: {
        title: "Framework de Posicionamiento",
        subtitle: "Tipografía marcada y sistema de tarjetas glass",
        desc: "Diseño de sistema modular replicable para publicar semanalmente en Instagram y LinkedIn manteniendo coherencia absoluta de marca.",
        tags: ["LinkedIn / IG", "Sistema Modular", "Autoridad"]
      },
      en: {
        title: "Positioning Framework Deck",
        subtitle: "Crisp typography and glass-card visual system",
        desc: "Reusable modular carousel system built for consistent weekly publishing across Instagram and LinkedIn without losing visual cohesion.",
        tags: ["LinkedIn / IG", "Modular System", "Authority"]
      }
    },
    {
      id: "gal-carousel-03",
      client: "Forma Digital",
      duration: "10 SLIDES",
      image: "", // ej: "assets/portfolio/carousels/forma-case.jpg"
      video: "",
      es: {
        title: "Desglose de Caso de Estudio",
        subtitle: "Antes vs. después con métricas y narrativa visual",
        desc: "Pieza de 10 slides diseñada para transformar resultados complejos en una historia digerible, escaneable y fácil de compartir.",
        tags: ["Case Study", "Infografía", "10 Slides"]
      },
      en: {
        title: "Case Study Breakdown",
        subtitle: "Before vs. after metrics in scannable slides",
        desc: "10-slide narrative turning complex campaign insights into a crisp, scannable, and highly shareable visual story.",
        tags: ["Case Study", "Infographic", "10 Slides"]
      }
    }
  ],
  podcasts: [
    {
      id: "gal-podcast-01",
      client: "Frecuencia Fundadores",
      duration: "48 MIN",
      image: "", // ej: "assets/portfolio/podcasts/frecuencia-ep12.jpg"
      video: "", // ej: "assets/portfolio/podcasts/frecuencia-ep12.mp4"
      es: {
        title: "Episodio #12 · Edición Multicámara 3 Angles",
        subtitle: "Montaje dinámico a 3 cámaras + masterización vocal",
        desc: "Episodio completo en 16:9 con cambio fluido de plano según ritmo conversacional, lower thirds integrados, reducción de ruido y nivelado LUFS para YouTube y Spotify.",
        tags: ["16:9 Multi-Cam", "Audio Mastering", "YouTube / Spotify"]
      },
      en: {
        title: "Episode #12 · 3-Angle Multi-Cam Cut",
        subtitle: "Dynamic 3-camera switching + broadcast audio mastering",
        desc: "Full 16:9 episode with conversational multi-cam pacing, integrated lower thirds, noise cleanup, and LUFS loudness mastering for YouTube & Spotify.",
        tags: ["16:9 Multi-Cam", "Audio Mastering", "YouTube / Spotify"]
      }
    },
    {
      id: "gal-podcast-02",
      client: "Mesa Creativa",
      duration: "36 MIN",
      image: "", // ej: "assets/portfolio/podcasts/mesa-ep04.jpg"
      video: "",
      es: {
        title: "Episodio #04 · Set Dual & Intro Animada",
        subtitle: "Color grading cinematográfico y empaquetado completo",
        desc: "Producción horizontal con intro motion de marca, inserciones de pantalla dividida para invitados remotos y ecualización cálida de estudio.",
        tags: ["Color Grade", "Intro Motion", "Set Dual"]
      },
      en: {
        title: "Episode #04 · Dual Set & Animated Intro",
        subtitle: "Cinematic color grading and full show packaging",
        desc: "Widescreen production featuring a custom motion intro, split-screen remote guest framing, and warm studio vocal EQ.",
        tags: ["Color Grade", "Motion Intro", "Dual Set"]
      }
    }
  ],
  branding: [
    {
      id: "gal-brand-01",
      client: "Kinetix AI",
      duration: "BRAND BOARD",
      image: "", // ej: "assets/portfolio/branding/kinetix-board.jpg"
      video: "",
      es: {
        title: "Sistema Visual & Logotipo Modular",
        subtitle: "Identidad geométrica, paleta dark y guía tipográfica",
        desc: "Brand board completo desarrollado para funcionar con máxima nitidez en avatares, intros de reels, portadas de carruseles y piezas de pauta.",
        tags: ["Logotipo", "Paleta & Tipo", "Brand Board"]
      },
      en: {
        title: "Visual System & Modular Logo",
        subtitle: "Geometric identity, dark palette & type guidelines",
        desc: "Complete brand board engineered to stay razor-sharp across profile avatars, reel intros, carousel covers, and paid media creatives.",
        tags: ["Logo", "Color & Type", "Brand Board"]
      }
    },
    {
      id: "gal-brand-02",
      client: "Solvencia Tech",
      duration: "IDENTITY KIT",
      image: "", // ej: "assets/portfolio/branding/solvencia-kit.jpg"
      video: "",
      es: {
        title: "Rebrand Digital & Kit de Redes",
        subtitle: "Construcción de isotipo, sistema cromático y templates",
        desc: "Rediseño integral de identidad visual con sistema de grillas, tokens de color y lineamientos listos para escalar producción mensual de contenido.",
        tags: ["Rebranding", "Sistema Gráfico", "Guía Visual"]
      },
      en: {
        title: "Digital Rebrand & Social Kit",
        subtitle: "Logomark construction, color tokens & layout system",
        desc: "End-to-end visual identity refresh with grid rules, color tokens, and reusable brand guidelines built for monthly content scale.",
        tags: ["Rebranding", "Graphic System", "Visual Guide"]
      }
    }
  ]
};

/* =========================================================
   ESTADO GLOBAL DE LA APLICACIÓN
========================================================= */
const savedCountry = localStorage.getItem("clave_country");

const state = {
  lang: localStorage.getItem("clave_lang") || "es",
  country: savedCountry || null,
  currency: savedCountry === "AR" ? "ARS" : "USD",
  arsRate: PRICING_CONFIG.fallbackRate,
  billingMode: "monthly", // "monthly" | "project"
  activeFilter: "all",
  activeCategoryView: null, // "reels" | "carousels" | "podcasts" | "branding" | null
  activePlan: null, // "starter" | "growth" | "scale" | null
  quote: {
    pieces: {
      reelsLite: 0,
      reels: 8,
      carousels: 4,
      podcasts: 0
    },
    extras: {
      branding: false,
      metaAds: false,
      scripts: false,
      thumbnails: false,
      priority: false,
      management: false
    }
  },
  displayedTotal: 0,
  totalAnimFrame: null
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

/* =========================================================
   HELPERS DE TRADUCCIÓN, DIVISA Y CONVERSIÓN
========================================================= */
function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

function t(key) {
  const dict = window.CLAVE_I18N?.[state.lang] || window.CLAVE_I18N?.es;
  return getNestedValue(dict, key) || key;
}

function toActiveCurrency(usdAmount) {
  if (state.currency === "ARS") {
    return Math.round(usdAmount * state.arsRate);
  }
  return Math.round(usdAmount);
}

function formatMoney(amount, currency = state.currency) {
  const rounded = Math.round(amount);
  if (currency === "ARS") {
    return "$" + rounded.toLocaleString("es-AR");
  }
  return "US$" + rounded.toLocaleString("en-US");
}

// Excluye explícitamente reelsLite porque ya incluye su propio guion
function getContentPieceCount(pieces = state.quote.pieces) {
  return (pieces.reels || 0) + (pieces.carousels || 0) + (pieces.podcasts || 0);
}

function getScriptsCostUSD(pieces = state.quote.pieces) {
  const count = getContentPieceCount(pieces);
  return PRICING_CONFIG.extrasUSD.scriptsBase + PRICING_CONFIG.extrasUSD.scriptsPerPiece * count;
}

function getExtraCostUSD(extraKey, pieces = state.quote.pieces) {
  if (extraKey === "scripts") {
    return getScriptsCostUSD(pieces);
  }
  return PRICING_CONFIG.extrasUSD[extraKey] || 0;
}

/* =========================================================
   API DÓLAR BLUE (DOLARAPI)
========================================================= */
async function fetchDolarBlueRate() {
  try {
    const response = await fetch(PRICING_CONFIG.dolarApiUrl, { cache: "no-store" });
    if (!response.ok) throw new Error("DolarApi HTTP " + response.status);
    const data = await response.json();
    const venta = Number(data?.venta);
    if (Number.isFinite(venta) && venta > 0) {
      state.arsRate = venta;
    }
  } catch {
    state.arsRate = PRICING_CONFIG.fallbackRate;
  }

  if (state.currency === "ARS") {
    updatePricingCards();
    updateQuoteUI(false);
  }
}

/* =========================================================
   COUNTRY GATE (VENTANA DE BIENVENIDA)
========================================================= */
function initCountryGate() {
  const gate = document.getElementById("country-gate");
  const select = document.getElementById("country-select");
  const enterBtn = document.getElementById("country-gate-enter");
  const changeCountryBtn = document.getElementById("change-country-btn");
  if (!gate || !select || !enterBtn) return;

  const openGate = () => {
    if (state.country) select.value = state.country;
    gate.classList.add("is-open");
    gate.setAttribute("aria-hidden", "false");
    document.body.classList.add("gate-open");
  };

  if (!state.country) {
    openGate();
  }

  enterBtn.addEventListener("click", () => {
    const selected = select.value || "OTHER";
    state.country = selected;
    localStorage.setItem("clave_country", selected);

    const nextCurrency = selected === "AR" ? "ARS" : "USD";
    setCurrency(nextCurrency);

    gate.classList.remove("is-open");
    gate.setAttribute("aria-hidden", "true");
    document.body.classList.remove("gate-open");
  });

  if (changeCountryBtn) {
    changeCountryBtn.addEventListener("click", () => {
      localStorage.removeItem("clave_country");
      openGate();
    });
  }
}

function initHeroTitleHoverGlow() {
  if (!hasFinePointer || prefersReducedMotion) return;
  const titleEl = document.querySelector(".hero-title");
  if (!titleEl) return;

  let rect = null;
  let rafId = null;
  let latestX = 0;
  let latestY = 0;

  titleEl.addEventListener("pointerenter", () => {
    rect = titleEl.getBoundingClientRect();
  });

  titleEl.addEventListener("pointermove", (e) => {
    if (!rect) rect = titleEl.getBoundingClientRect();
    latestX = e.clientX - rect.left;
    latestY = e.clientY - rect.top;

    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      titleEl.style.setProperty("--hx", `${latestX.toFixed(1)}px`);
      titleEl.style.setProperty("--hy", `${latestY.toFixed(1)}px`);
      titleEl.style.setProperty("--hero-glow", "1");
    });
  });

  titleEl.addEventListener("pointerleave", () => {
    rect = null;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    titleEl.style.setProperty("--hero-glow", "0");
  });
}

/* =========================================================
   MOTOR I18N (ES / EN)
========================================================= */
function applyLanguage(lang, animate = false) {
  if (!window.CLAVE_I18N?.[lang]) return;
  state.lang = lang;
  localStorage.setItem("clave_lang", lang);
  document.documentElement.lang = lang;

  const updateDOM = () => {
    document.title = t("meta.title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (key === "hero.title") {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    const langSwitch = document.querySelector(".lang-switch");
    if (langSwitch) {
      langSwitch.setAttribute("data-active", lang);
    }
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    bindSiteConfig();
    renderPortfolio();
    if (state.activeCategoryView) {
      renderCategoryView(state.activeCategoryView);
      positionCategoryTabsIndicator();
    }
    updatePricingCards();
    updateQuoteUI(false);
    positionFilterIndicator();
  };

  updateDOM();

  if (animate && !prefersReducedMotion) {
    document.body.classList.add("i18n-switching");
    setTimeout(() => {
      document.body.classList.remove("i18n-switching");
    }, 150);
  }
}

/* =========================================================
   CONTACT & SOCIALS BINDING
========================================================= */
function bindSiteConfig() {
  const emailLink = document.getElementById("footer-email-link");
  if (emailLink) {
    emailLink.textContent = SITE_CONFIG.email;
    emailLink.href = `mailto:${SITE_CONFIG.email}`;
  }

  const footerWa = document.getElementById("footer-whatsapp-link");
  if (footerWa) {
    footerWa.href = SITE_CONFIG.whatsappShortLink;
  }

  document.querySelectorAll("[data-social]").forEach((link) => {
    const net = link.getAttribute("data-social");
    if (SITE_CONFIG.socials[net]) {
      link.href = SITE_CONFIG.socials[net];
    }
  });
}

/* =========================================================
   PORTFOLIO & MODAL (SVGs INLINE + FALLBACK IMAGEN/VIDEO)
========================================================= */
function renderPortfolioGraphic(id, scope = "card") {
  const uid = `${id}-${scope}`;
  switch (id) {
    case "reel-retention-01":
      return `
        <svg class="pt-svg pt-svg--reel1" viewBox="0 0 800 520" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bg-${uid}" x1="0" y1="0" x2="800" y2="520" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#151026"/>
              <stop offset="55%" stop-color="#221242"/>
              <stop offset="100%" stop-color="#0b0912"/>
            </linearGradient>
            <radialGradient id="orb-${uid}" cx="0.72" cy="0.32" r="0.45">
              <stop offset="0%" stop-color="#9d4eff" stop-opacity="0.48"/>
              <stop offset="100%" stop-color="#9d4eff" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="800" height="520" fill="url(#bg-${uid})"/>
          <rect width="800" height="520" fill="url(#orb-${uid})"/>
          <rect x="290" y="70" width="220" height="380" rx="28" fill="#12101c" fill-opacity="0.78" stroke="#9d4eff" stroke-opacity="0.45" stroke-width="2" class="pt-r1-frame"/>
          <rect x="314" y="102" width="76" height="10" rx="5" fill="#facc15" fill-opacity="0.85" class="pt-r1-bar"/>
          <rect x="314" y="376" width="142" height="10" rx="5" fill="#f7f6fa" fill-opacity="0.22" class="pt-r1-cap pt-r1-cap--1"/>
          <rect x="314" y="398" width="96" height="10" rx="5" fill="#f7f6fa" fill-opacity="0.14" class="pt-r1-cap pt-r1-cap--2"/>
          <circle cx="400" cy="245" r="38" stroke="#9d4eff" stroke-opacity="0.5" stroke-width="2" class="pt-r1-pulse"/>
          <g class="pt-r1-play-group">
            <circle cx="400" cy="245" r="38" fill="#9d4eff" fill-opacity="0.2" stroke="#9d4eff" stroke-width="2" class="pt-r1-play-ring"/>
            <path d="M391 229L419 245L391 261V229Z" fill="#f7f6fa"/>
          </g>
        </svg>`;

    case "carousel-editorial-02":
      return `
        <svg class="pt-svg pt-svg--carousel2" viewBox="0 0 800 520" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bg-${uid}" x1="0" y1="520" x2="800" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0b0912"/>
              <stop offset="60%" stop-color="#1a1230"/>
              <stop offset="100%" stop-color="#2c1654"/>
            </linearGradient>
            <radialGradient id="orb-${uid}" cx="0.28" cy="0.35" r="0.45">
              <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.5"/>
              <stop offset="100%" stop-color="#7c3aed" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="800" height="520" fill="url(#bg-${uid})"/>
          <rect width="800" height="520" fill="url(#orb-${uid})"/>
          <rect x="170" y="128" width="210" height="264" rx="22" fill="#12101c" fill-opacity="0.6" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.5" class="pt-c2-left"/>
          <rect x="420" y="128" width="210" height="264" rx="22" fill="#12101c" fill-opacity="0.6" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.5" class="pt-c2-right"/>
          <g class="pt-c2-center">
            <rect x="295" y="108" width="210" height="284" rx="24" fill="#161224" fill-opacity="0.92" stroke="#9d4eff" stroke-opacity="0.55" stroke-width="2" class="pt-c2-center-bg"/>
            <circle cx="335" cy="152" r="14" fill="#facc15" fill-opacity="0.9"/>
            <rect x="321" y="190" width="152" height="16" rx="8" fill="#f7f6fa" fill-opacity="0.85"/>
            <rect x="321" y="218" width="118" height="12" rx="6" fill="#f7f6fa" fill-opacity="0.3"/>
            <rect x="321" y="256" width="158" height="92" rx="14" fill="#9d4eff" fill-opacity="0.18" stroke="#9d4eff" stroke-opacity="0.35"/>
          </g>
        </svg>`;

    case "podcast-multicam-03":
      return `
        <svg class="pt-svg pt-svg--podcast3" viewBox="0 0 800 520" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bg-${uid}" x1="800" y1="0" x2="0" y2="520" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1c1133"/>
              <stop offset="55%" stop-color="#12101c"/>
              <stop offset="100%" stop-color="#0b0912"/>
            </linearGradient>
          </defs>
          <rect width="800" height="520" fill="url(#bg-${uid})"/>
          <rect x="170" y="130" width="460" height="260" rx="28" fill="#12101c" fill-opacity="0.8" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1.5"/>
          <rect x="218" y="242" width="14" height="36" rx="7" fill="#7c3aed" class="pt-p3-bar" style="--d:0s"/>
          <rect x="250" y="210" width="14" height="100" rx="7" fill="#9d4eff" class="pt-p3-bar" style="--d:0.12s"/>
          <rect x="282" y="182" width="14" height="156" rx="7" fill="#9d4eff" class="pt-p3-bar" style="--d:0.24s"/>
          <rect x="314" y="220" width="14" height="80" rx="7" fill="#c084fc" class="pt-p3-bar" style="--d:0.36s"/>
          <rect x="346" y="168" width="14" height="184" rx="7" fill="#facc15" class="pt-p3-bar pt-p3-yellow" style="--d:0.48s"/>
          <rect x="378" y="196" width="14" height="128" rx="7" fill="#9d4eff" class="pt-p3-bar" style="--d:0.6s"/>
          <rect x="410" y="176" width="14" height="168" rx="7" fill="#9d4eff" class="pt-p3-bar" style="--d:0.72s"/>
          <rect x="442" y="224" width="14" height="72" rx="7" fill="#7c3aed" class="pt-p3-bar" style="--d:0.84s"/>
          <rect x="474" y="192" width="14" height="136" rx="7" fill="#c084fc" class="pt-p3-bar" style="--d:0.96s"/>
          <rect x="506" y="214" width="14" height="92" rx="7" fill="#9d4eff" class="pt-p3-bar" style="--d:1.08s"/>
          <rect x="538" y="236" width="14" height="48" rx="7" fill="#7c3aed" class="pt-p3-bar" style="--d:1.2s"/>
          <rect x="570" y="246" width="14" height="28" rx="7" fill="#7c3aed" fill-opacity="0.6" class="pt-p3-bar" style="--d:1.32s"/>
        </svg>`;

    case "branding-identity-04":
      return `
        <svg class="pt-svg pt-svg--brand4" viewBox="0 0 800 520" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bg-${uid}" x1="800" y1="520" x2="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0b0912"/>
              <stop offset="60%" stop-color="#221340"/>
              <stop offset="100%" stop-color="#140f24"/>
            </linearGradient>
          </defs>
          <rect width="800" height="520" fill="url(#bg-${uid})"/>
          <g class="pt-b4-block pt-b4-block--1">
            <rect x="160" y="106" width="220" height="140" rx="20" fill="#12101c" fill-opacity="0.88" stroke="#9d4eff" stroke-opacity="0.5" stroke-width="2"/>
            <circle cx="204" cy="150" r="14" fill="#facc15" class="pt-b4-dot"/>
            <rect x="190" y="184" width="144" height="12" rx="6" fill="#f7f6fa" fill-opacity="0.7" class="pt-b4-line"/>
          </g>
          <g class="pt-b4-block pt-b4-block--2">
            <rect x="404" y="106" width="236" height="140" rx="20" fill="#12101c" fill-opacity="0.72" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.5"/>
            <rect x="434" y="156" width="160" height="12" rx="6" fill="#9d4eff" fill-opacity="0.7" class="pt-b4-line"/>
            <rect x="434" y="182" width="110" height="10" rx="5" fill="#f7f6fa" fill-opacity="0.24" class="pt-b4-line"/>
          </g>
          <g class="pt-b4-block pt-b4-block--3">
            <rect x="160" y="270" width="300" height="144" rx="20" fill="#12101c" fill-opacity="0.72" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.5"/>
            <rect x="190" y="324" width="210" height="14" rx="7" fill="#f7f6fa" fill-opacity="0.45" class="pt-b4-line"/>
            <rect x="190" y="352" width="145" height="10" rx="5" fill="#9d4eff" fill-opacity="0.4" class="pt-b4-line"/>
          </g>
          <g class="pt-b4-block pt-b4-block--4">
            <rect x="484" y="270" width="156" height="144" rx="20" fill="#9d4eff" fill-opacity="0.22" stroke="#facc15" stroke-opacity="0.6" stroke-width="1.5"/>
          </g>
        </svg>`;

    case "meta-ads-05":
      return `
        <svg class="pt-svg pt-svg--ads5" viewBox="0 0 800 520" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bg-${uid}" x1="0" y1="0" x2="800" y2="520" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0e0b18"/>
              <stop offset="50%" stop-color="#1f143b"/>
              <stop offset="100%" stop-color="#120d1d"/>
            </linearGradient>
            <linearGradient id="ring-${uid}" x1="250" y1="110" x2="550" y2="410" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#9d4eff"/>
              <stop offset="100%" stop-color="#facc15"/>
            </linearGradient>
          </defs>
          <rect width="800" height="520" fill="url(#bg-${uid})"/>
          <g class="pt-m5-orbit">
            <circle cx="400" cy="260" r="145" stroke="url(#ring-${uid})" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="10 10"/>
            <circle cx="496" cy="176" r="16" fill="#facc15" class="pt-m5-dot-y"/>
            <circle cx="298" cy="342" r="10" fill="#9d4eff" class="pt-m5-dot-p"/>
          </g>
          <circle cx="400" cy="260" r="96" fill="#9d4eff" fill-opacity="0.14" stroke="#9d4eff" stroke-width="2.5" class="pt-m5-core"/>
          <g class="pt-m5-card">
            <rect x="330" y="205" width="140" height="110" rx="20" fill="#12101c" fill-opacity="0.88" stroke="#ffffff" stroke-opacity="0.24" stroke-width="1.5"/>
            <rect x="352" y="238" width="66" height="10" rx="5" fill="#facc15" fill-opacity="0.85"/>
            <rect x="352" y="260" width="96" height="10" rx="5" fill="#f7f6fa" fill-opacity="0.45"/>
            <rect x="352" y="278" width="72" height="8" rx="4" fill="#9d4eff" fill-opacity="0.6"/>
          </g>
        </svg>`;

    case "reel-split-06":
    default:
      return `
        <svg class="pt-svg pt-svg--split6" viewBox="0 0 800 520" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bg-${uid}" x1="0" y1="0" x2="800" y2="520" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#110e1d"/>
              <stop offset="50%" stop-color="#27144b"/>
              <stop offset="100%" stop-color="#0b0912"/>
            </linearGradient>
          </defs>
          <rect width="800" height="520" fill="url(#bg-${uid})"/>
          <g class="pt-s6-left">
            <rect x="200" y="90" width="184" height="340" rx="24" fill="#12101c" fill-opacity="0.85" stroke="#9d4eff" stroke-opacity="0.45" stroke-width="2"/>
            <rect x="224" y="130" width="136" height="140" rx="16" fill="#9d4eff" fill-opacity="0.24"/>
            <rect x="224" y="294" width="110" height="12" rx="6" fill="#facc15" class="pt-s6-bar"/>
            <rect x="224" y="320" width="136" height="10" rx="5" fill="#f7f6fa" fill-opacity="0.25"/>
          </g>
          <g class="pt-s6-right">
            <rect x="416" y="90" width="184" height="340" rx="24" fill="#12101c" fill-opacity="0.65" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.5"/>
            <rect x="440" y="130" width="136" height="200" rx="16" fill="#7c3aed" fill-opacity="0.2"/>
            <circle cx="508" cy="230" r="24" fill="#facc15" fill-opacity="0.88" class="pt-s6-dot"/>
          </g>
        </svg>`;
  }
}

function renderPortfolio() {
  const grid = document.getElementById("portfolio-grid");
  if (!grid) return;

  const items = PORTFOLIO_ITEMS.filter(
    (item) => state.activeFilter === "all" || item.category === state.activeFilter
  );

  grid.innerHTML = items
    .map((item) => {
      const copy = item[state.lang] || item.es;
      const isComingSoon = item.category === "metaAds";
      const mediaMarkup =
        item.image && item.image.trim() !== ""
          ? `<img src="${item.image}" alt="${copy.title}" loading="lazy" />`
          : renderPortfolioGraphic(item.id, "card");

      if (isComingSoon) {
        const comingLabel = t("portfolio.comingSoonBadge");
        const comingHint = t("portfolio.comingSoonHint");
        return `
          <article class="portfolio-card portfolio-card--coming-soon glass-card spotlight-card" data-id="${item.id}" aria-label="${copy.title} — ${comingLabel}" title="${comingHint}">
            <div class="portfolio-thumb">
              ${mediaMarkup}
              <span class="portfolio-badge mono">${copy.categoryLabel} · ${item.duration}</span>
            </div>
            <div class="portfolio-meta">
              <div>
                <h3 class="portfolio-title">${copy.title}</h3>
                <p class="portfolio-subtitle">${copy.subtitle}</p>
              </div>
              <span class="portfolio-coming-pill mono">${comingLabel}</span>
            </div>
          </article>
        `;
      }

      return `
        <button type="button" class="portfolio-card glass-card spotlight-card" data-id="${item.id}" data-category="${item.category}">
          <div class="portfolio-thumb">
            ${mediaMarkup}
            <span class="portfolio-badge mono">${copy.categoryLabel} · ${item.duration}</span>
          </div>
          <div class="portfolio-meta">
            <div>
              <h3 class="portfolio-title">${copy.title}</h3>
              <p class="portfolio-subtitle">${copy.subtitle}</p>
            </div>
            <span class="portfolio-arrow" aria-hidden="true">↗</span>
          </div>
        </button>
      `;
    })
    .join("");

  grid.querySelectorAll(".portfolio-card").forEach((card) => {
    bindSpotlightToElement(card);
    if (!card.classList.contains("portfolio-card--coming-soon")) {
      card.addEventListener("click", () => {
        const category = card.dataset.category;
        if (category && GALLERY_CATEGORIES.includes(category)) {
          navigateToCategory(category);
        }
      });
    }
  });
}

/* =========================================================
   SPA INTERNA DE GALERÍA POR CATEGORÍA (#trabajo/<cat>)
========================================================= */
const GALLERY_CATEGORIES = ["reels", "carousels", "podcasts", "branding"];
let viewTransitionTimer = null;
let scrollAnimationsInitialized = false;

function parseCategoryFromHash(hash = window.location.hash) {
  const match = String(hash || "").match(/^#trabajo\/(reels|carousels|podcasts|branding)\/?$/i);
  return match ? match[1].toLowerCase() : null;
}

function getGalleryItemCopy(item) {
  const localized = item[state.lang] || item.es || {};
  return {
    title: localized.title || item.title || "",
    subtitle: localized.subtitle || item.subtitle || "",
    desc: localized.desc || item.desc || localized.subtitle || item.subtitle || "",
    tags: Array.isArray(localized.tags) ? localized.tags : Array.isArray(item.tags) ? item.tags : []
  };
}

function renderGalleryGraphic(category, item, index = 0, scope = "card") {
  const uid = `${item.id || category}-${scope}-${index}`;
  const accentVariant = index % 2 === 0;

  switch (category) {
    case "reels":
      return `
        <svg class="gv-svg" viewBox="0 0 360 640" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="gbg-${uid}" x1="0" y1="0" x2="360" y2="640" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="${accentVariant ? "#17102a" : "#110e1f"}"/>
              <stop offset="55%" stop-color="${accentVariant ? "#27134b" : "#1d133a"}"/>
              <stop offset="100%" stop-color="#0b0912"/>
            </linearGradient>
            <radialGradient id="gorb-${uid}" cx="${accentVariant ? "0.7" : "0.3"}" cy="0.3" r="0.5">
              <stop offset="0%" stop-color="#9d4eff" stop-opacity="0.48"/>
              <stop offset="100%" stop-color="#9d4eff" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="360" height="640" fill="url(#gbg-${uid})"/>
          <rect width="360" height="640" fill="url(#gorb-${uid})"/>
          <rect x="34" y="42" width="292" height="556" rx="30" fill="#12101c" fill-opacity="0.55" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
          <rect x="60" y="82" width="96" height="10" rx="5" fill="#facc15" fill-opacity="0.88"/>
          <rect x="60" y="106" width="144" height="8" rx="4" fill="#f7f6fa" fill-opacity="0.22"/>
          ${
            index % 3 === 1
              ? `<rect x="60" y="156" width="240" height="168" rx="18" fill="#9d4eff" fill-opacity="0.18" stroke="#9d4eff" stroke-opacity="0.4"/>
                 <rect x="60" y="340" width="240" height="148" rx="18" fill="#7c3aed" fill-opacity="0.14" stroke="rgba(255,255,255,0.14)"/>`
              : `<rect x="60" y="160" width="240" height="288" rx="22" fill="#9d4eff" fill-opacity="0.12" stroke="#9d4eff" stroke-opacity="0.36"/>`
          }
          <circle cx="180" cy="306" r="36" fill="#9d4eff" fill-opacity="0.24" stroke="#9d4eff" stroke-width="2"/>
          <path d="M171 290L199 306L171 322V290Z" fill="#f7f6fa"/>
          <rect x="60" y="514" width="210" height="12" rx="6" fill="#f7f6fa" fill-opacity="0.68"/>
          <rect x="60" y="538" width="150" height="10" rx="5" fill="#f7f6fa" fill-opacity="0.24"/>
        </svg>`;

    case "carousels":
      return `
        <svg class="gv-svg" viewBox="0 0 400 500" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="gbg-${uid}" x1="0" y1="500" x2="400" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0b0912"/>
              <stop offset="55%" stop-color="${accentVariant ? "#1d1238" : "#151226"}"/>
              <stop offset="100%" stop-color="#2c1654"/>
            </linearGradient>
          </defs>
          <rect width="400" height="500" fill="url(#gbg-${uid})"/>
          <rect x="34" y="34" width="332" height="432" rx="26" fill="#12101c" fill-opacity="0.72" stroke="#9d4eff" stroke-opacity="0.4" stroke-width="1.8"/>
          <circle cx="76" cy="78" r="14" fill="#facc15" fill-opacity="0.9"/>
          <rect x="104" y="72" width="110" height="11" rx="5.5" fill="#f7f6fa" fill-opacity="0.35"/>
          <rect x="62" y="122" width="246" height="18" rx="9" fill="#f7f6fa" fill-opacity="0.88"/>
          <rect x="62" y="152" width="188" height="13" rx="6.5" fill="#f7f6fa" fill-opacity="0.3"/>
          <rect x="62" y="196" width="276" height="182" rx="18" fill="#9d4eff" fill-opacity="0.16" stroke="#9d4eff" stroke-opacity="0.35"/>
          <path d="M92 332L148 282L198 312L254 246L308 272" stroke="${accentVariant ? "#facc15" : "#c084fc"}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="254" cy="246" r="6" fill="#facc15"/>
          <rect x="62" y="408" width="44" height="6" rx="3" fill="#facc15"/>
          <rect x="114" y="408" width="18" height="6" rx="3" fill="#f7f6fa" fill-opacity="0.22"/>
          <rect x="140" y="408" width="18" height="6" rx="3" fill="#f7f6fa" fill-opacity="0.22"/>
          <rect x="166" y="408" width="18" height="6" rx="3" fill="#f7f6fa" fill-opacity="0.22"/>
        </svg>`;

    case "podcasts":
      return `
        <svg class="gv-svg" viewBox="0 0 640 360" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="gbg-${uid}" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#19102e"/>
              <stop offset="60%" stop-color="#12101c"/>
              <stop offset="100%" stop-color="#0b0912"/>
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#gbg-${uid})"/>
          <rect x="34" y="34" width="276" height="292" rx="22" fill="#161224" stroke="#9d4eff" stroke-opacity="0.4" stroke-width="1.6"/>
          <rect x="330" y="34" width="276" height="292" rx="22" fill="#161224" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
          <circle cx="172" cy="144" r="44" fill="#9d4eff" fill-opacity="0.22" stroke="#9d4eff" stroke-opacity="0.45"/>
          <circle cx="468" cy="144" r="44" fill="#7c3aed" fill-opacity="0.2" stroke="rgba(255,255,255,0.2)"/>
          <rect x="92" y="232" width="160" height="10" rx="5" fill="#f7f6fa" fill-opacity="0.55"/>
          <rect x="388" y="232" width="160" height="10" rx="5" fill="#f7f6fa" fill-opacity="0.35"/>
          <rect x="148" y="264" width="344" height="34" rx="17" fill="#0b0912" fill-opacity="0.82" stroke="rgba(255,255,255,0.14)"/>
          <rect x="180" y="275" width="10" height="12" rx="5" fill="#9d4eff"/>
          <rect x="200" y="271" width="10" height="20" rx="5" fill="#c084fc"/>
          <rect x="220" y="269" width="10" height="24" rx="5" fill="#facc15"/>
          <rect x="240" y="273" width="10" height="16" rx="5" fill="#9d4eff"/>
          <rect x="260" y="270" width="10" height="22" rx="5" fill="#9d4eff"/>
          <rect x="280" y="274" width="10" height="14" rx="5" fill="#7c3aed"/>
          <rect x="312" y="276" width="144" height="10" rx="5" fill="#f7f6fa" fill-opacity="0.65"/>
        </svg>`;

    case "branding":
    default:
      return `
        <svg class="gv-svg" viewBox="0 0 640 400" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="gbg-${uid}" x1="640" y1="400" x2="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0b0912"/>
              <stop offset="55%" stop-color="#20123d"/>
              <stop offset="100%" stop-color="#130f22"/>
            </linearGradient>
          </defs>
          <rect width="640" height="400" fill="url(#gbg-${uid})"/>
          <rect x="40" y="40" width="268" height="192" rx="20" fill="#12101c" fill-opacity="0.88" stroke="#9d4eff" stroke-opacity="0.5" stroke-width="1.8"/>
          <circle cx="102" cy="102" r="24" fill="${accentVariant ? "#facc15" : "#9d4eff"}"/>
          <rect x="78" y="152" width="176" height="14" rx="7" fill="#f7f6fa" fill-opacity="0.85"/>
          <rect x="78" y="180" width="124" height="10" rx="5" fill="#f7f6fa" fill-opacity="0.28"/>
          <rect x="328" y="40" width="272" height="192" rx="20" fill="#12101c" fill-opacity="0.72" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
          <rect x="356" y="76" width="60" height="120" rx="14" fill="#9d4eff"/>
          <rect x="434" y="76" width="60" height="120" rx="14" fill="#7c3aed"/>
          <rect x="512" y="76" width="60" height="120" rx="14" fill="#facc15"/>
          <rect x="40" y="252" width="560" height="108" rx="20" fill="#12101c" fill-opacity="0.72" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
          <rect x="72" y="286" width="260" height="16" rx="8" fill="#f7f6fa" fill-opacity="0.75"/>
          <rect x="72" y="316" width="380" height="10" rx="5" fill="#9d4eff" fill-opacity="0.5"/>
        </svg>`;
  }
}

function positionCategoryTabsIndicator() {
  const activeTab = document.querySelector(".category-tab.is-active");
  const indicator = document.querySelector(".category-tabs-indicator");
  if (!activeTab || !indicator) return;

  indicator.style.width = `${activeTab.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeTab.offsetLeft - 4}px)`;
}

function renderCategoryView(category) {
  if (!GALLERY_CATEGORIES.includes(category)) return;

  const gallery = document.getElementById("category-gallery");
  const tagEl = document.getElementById("category-view-tag");
  const countEl = document.getElementById("category-view-count");
  const titleEl = document.getElementById("category-view-title");
  const subtitleEl = document.getElementById("category-view-subtitle");
  if (!gallery) return;

  const items = Array.isArray(CATEGORY_GALLERY_ITEMS[category]) ? CATEGORY_GALLERY_ITEMS[category] : [];
  const catTabText = t(`portfolio.view.categories.${category}.tab`);

  // Tabs activos
  document.querySelectorAll(".category-tab").forEach((tab) => {
    const active = tab.dataset.categoryTab === category;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  if (tagEl) {
    tagEl.textContent = `${t("portfolio.view.tagPrefix")} · ${catTabText.toUpperCase()}`;
  }
  if (countEl) {
    const unit = items.length === 1 ? t("portfolio.view.itemCountSingular") : t("portfolio.view.itemCountPlural");
    countEl.textContent = `${items.length} ${unit}`;
  }
  if (titleEl) {
    titleEl.textContent = t(`portfolio.view.categories.${category}.title`);
  }
  if (subtitleEl) {
    subtitleEl.textContent = t(`portfolio.view.categories.${category}.subtitle`);
  }

  gallery.setAttribute("data-category", category);

  if (!items.length) {
    const waUrl = SITE_CONFIG.whatsappShortLink;

    gallery.innerHTML = `
      <div class="gallery-empty glass-card spotlight-card">
        <div class="gallery-empty__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          </svg>
        </div>
        <h2 class="gallery-empty__title">${t("portfolio.view.emptyTitle")}</h2>
        <p class="gallery-empty__desc">${t("portfolio.view.emptyDesc")}</p>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary magnetic">
          ${t("portfolio.view.emptyCta")}
        </a>
      </div>
    `;
    gallery.querySelectorAll(".spotlight-card").forEach(bindSpotlightToElement);
    return;
  }

  gallery.innerHTML = items
    .map((item, idx) => {
      const copy = getGalleryItemCopy(item);
      const hasImage = Boolean(item.image && item.image.trim() !== "");
      const hasVideo = Boolean(item.video && item.video.trim() !== "");
      let mediaMarkup = "";

      if (hasImage) {
        mediaMarkup = `<img src="${item.image}" alt="${copy.title}" loading="lazy" />`;
      } else if (hasVideo) {
        mediaMarkup = `<video src="${item.video}#t=0.1" muted playsinline preload="metadata"></video>`;
      } else {
        mediaMarkup = renderGalleryGraphic(category, item, idx, "card");
      }

      const tagsHtml = copy.tags.slice(0, 3).map((tag) => `<span class="gallery-tag">${tag}</span>`).join("");
      const playChipHtml =
        hasVideo || category === "reels" || category === "podcasts"
          ? `<span class="gallery-play-chip mono"><span aria-hidden="true">▶</span> ${t("portfolio.view.playPreview")}</span>`
          : "";

      return `
        <button type="button" class="gallery-card glass-card spotlight-card" data-category="${category}" data-gallery-id="${item.id}">
          <div class="gallery-thumb">
            ${mediaMarkup}
            <div class="gallery-thumb__overlay" aria-hidden="true"></div>
            ${item.duration ? `<span class="gallery-badge mono">${item.duration}</span>` : ""}
            ${playChipHtml}
          </div>
          <div class="gallery-meta">
            <div class="gallery-meta__top">
              <div>
                ${item.client ? `<span class="gallery-client mono">${item.client}</span>` : ""}
                <h2 class="gallery-title">${copy.title}</h2>
              </div>
              <span class="portfolio-arrow" aria-hidden="true">↗</span>
            </div>
            <p class="gallery-subtitle">${copy.subtitle}</p>
            ${tagsHtml ? `<div class="gallery-tags">${tagsHtml}</div>` : ""}
          </div>
        </button>
      `;
    })
    .join("");

  gallery.querySelectorAll(".gallery-card").forEach((card) => {
    bindSpotlightToElement(card);
    card.addEventListener("click", () => {
      openGalleryModal(card.dataset.category, card.dataset.galleryId);
    });
  });

  requestAnimationFrame(positionCategoryTabsIndicator);
}

function showCategoryView(category, immediate = false) {
  if (!GALLERY_CATEGORIES.includes(category)) return;
  const landingMain = document.getElementById("landing-main");
  const categoryView = document.getElementById("category-view");
  if (!landingMain || !categoryView) return;

  if (viewTransitionTimer) {
    clearTimeout(viewTransitionTimer);
    viewTransitionTimer = null;
  }

  closePortfolioModal();

  const wasAlreadyInView = Boolean(state.activeCategoryView);
  state.activeCategoryView = category;
  renderCategoryView(category);

  const revealView = () => {
    landingMain.hidden = true;
    landingMain.classList.remove("is-leaving");
    categoryView.hidden = false;
    categoryView.setAttribute("aria-hidden", "false");
    void categoryView.offsetWidth;
    categoryView.classList.add("is-visible");
    window.scrollTo({ top: 0, behavior: "auto" });
    requestAnimationFrame(positionCategoryTabsIndicator);
  };

  if (immediate || prefersReducedMotion || wasAlreadyInView) {
    revealView();
    return;
  }

  landingMain.classList.add("is-leaving");
  viewTransitionTimer = setTimeout(() => {
    viewTransitionTimer = null;
    revealView();
  }, 200);
}

function hideCategoryView(scrollTargetSelector = "#trabajo", immediate = false) {
  const landingMain = document.getElementById("landing-main");
  const categoryView = document.getElementById("category-view");
  if (!landingMain || !categoryView) return;

  if (viewTransitionTimer) {
    clearTimeout(viewTransitionTimer);
    viewTransitionTimer = null;
  }

  closePortfolioModal();
  state.activeCategoryView = null;

  const restoreLanding = () => {
    categoryView.classList.remove("is-visible");
    categoryView.hidden = true;
    categoryView.setAttribute("aria-hidden", "true");
    landingMain.hidden = false;
    landingMain.classList.remove("is-leaving");

    if (!scrollAnimationsInitialized) {
      initScrollAnimations();
    }

    positionFilterIndicator();
    document.querySelectorAll(".segmented-control").forEach(updateSegmentedIndicator);

    if (scrollTargetSelector) {
      const targetEl = document.querySelector(scrollTargetSelector);
      if (targetEl) {
        requestAnimationFrame(() => {
          targetEl.scrollIntoView({ behavior: prefersReducedMotion || immediate ? "auto" : "smooth" });
        });
      }
    }
  };

  if (immediate || prefersReducedMotion || categoryView.hidden) {
    restoreLanding();
    return;
  }

  categoryView.classList.remove("is-visible");
  viewTransitionTimer = setTimeout(() => {
    viewTransitionTimer = null;
    restoreLanding();
  }, 200);
}

function navigateToCategory(category) {
  if (!GALLERY_CATEGORIES.includes(category)) return;
  const targetHash = `#trabajo/${category}`;
  if (window.location.hash === targetHash) {
    showCategoryView(category);
  } else {
    window.location.hash = targetHash;
  }
}

function handleHashChange() {
  const hash = window.location.hash;
  const category = parseCategoryFromHash(hash);

  if (category) {
    showCategoryView(category);
    return;
  }

  if (state.activeCategoryView) {
    const validAnchor = /^#[a-zA-Z0-9_-]+$/.test(hash) && document.querySelector(hash) ? hash : "#trabajo";
    hideCategoryView(validAnchor);
  }
}

function initCategoryViewNavigation() {
  const backBtn = document.getElementById("category-back-btn");
  const quoteBtn = document.getElementById("category-quote-btn");

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      if (window.location.hash === "#trabajo") {
        hideCategoryView("#trabajo");
      } else {
        window.location.hash = "#trabajo";
      }
    });
  }

  if (quoteBtn) {
    quoteBtn.addEventListener("click", () => {
      if (window.location.hash === "#presupuesto") {
        hideCategoryView("#presupuesto");
      } else {
        window.location.hash = "#presupuesto";
      }
    });
  }

  document.querySelectorAll(".category-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const cat = tab.dataset.categoryTab;
      if (cat && cat !== state.activeCategoryView) {
        navigateToCategory(cat);
      }
    });
  });

  // Si el usuario hace clic en enlaces de la landing (#servicios, #trabajo, #precios, etc.)
  // mientras está en una vista de categoría y el hash ya coincidiera, aseguramos el retorno.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const href = link.getAttribute("href");
      if (!href || parseCategoryFromHash(href)) return;
      if (state.activeCategoryView && window.location.hash === href) {
        hideCategoryView(href);
      }
    });
  });

  window.addEventListener("hashchange", handleHashChange);
  window.addEventListener("resize", positionCategoryTabsIndicator);
}

function positionFilterIndicator() {
  const activeTab = document.querySelector(".filter-tab.is-active");
  const indicator = document.querySelector(".filter-indicator");
  if (!activeTab || !indicator) return;

  indicator.style.width = `${activeTab.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeTab.offsetLeft - 5}px)`;
}

function initPortfolioFilters() {
  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((tEl) => {
        tEl.classList.remove("is-active");
        tEl.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      state.activeFilter = tab.dataset.filter;
      positionFilterIndicator();
      renderPortfolio();
    });
  });

  window.addEventListener("resize", positionFilterIndicator);
  positionFilterIndicator();
}

function openGalleryModal(category, itemId) {
  const items = CATEGORY_GALLERY_ITEMS[category] || [];
  const idx = items.findIndex((entry) => entry.id === itemId);
  if (idx === -1) return;

  const item = items[idx];
  const copy = getGalleryItemCopy(item);
  const modal = document.getElementById("portfolio-modal");
  const panel = document.getElementById("modal-panel");
  const mediaWrap = document.getElementById("modal-media");
  const clientEl = document.getElementById("modal-client");
  if (!modal || !panel || !mediaWrap) return;

  panel.setAttribute("data-aspect", category);

  const hasVideo = Boolean(item.video && item.video.trim() !== "");
  const hasImage = Boolean(item.image && item.image.trim() !== "");

  if (hasVideo) {
    const posterAttr = hasImage ? ` poster="${item.image}"` : "";
    mediaWrap.innerHTML = `<video src="${item.video}" controls playsinline preload="metadata"${posterAttr}></video>`;
  } else if (hasImage) {
    mediaWrap.innerHTML = `<img src="${item.image}" alt="${copy.title}" loading="lazy" />`;
  } else {
    mediaWrap.innerHTML = renderGalleryGraphic(category, item, idx, "modal");
  }

  document.getElementById("modal-category").textContent = t(`portfolio.view.categories.${category}.tab`).toUpperCase();
  document.getElementById("modal-duration").textContent = item.duration || "";

  if (clientEl) {
    if (item.client) {
      clientEl.textContent = `${t("portfolio.modalClientLabel")}: ${item.client}`;
      clientEl.hidden = false;
    } else {
      clientEl.textContent = "";
      clientEl.hidden = true;
    }
  }

  document.getElementById("modal-title").textContent = copy.title;
  document.getElementById("modal-desc").textContent = copy.desc;
  document.getElementById("modal-tags").innerHTML = copy.tags
    .map((tag) => `<span class="modal-tag">${tag}</span>`)
    .join("");

  const quoteBtn = document.getElementById("modal-quote-btn");
  quoteBtn.onclick = () => {
    closePortfolioModal();
    if (state.quote.pieces[category] !== undefined) {
      state.activePlan = null;
      state.quote.pieces[category] = Math.max(1, state.quote.pieces[category]);
      syncControlsFromState();
      updateQuoteUI(true);
    } else if (state.quote.extras[category] !== undefined) {
      state.activePlan = null;
      state.quote.extras[category] = true;
      syncControlsFromState();
      updateQuoteUI(true);
    }

    if (state.activeCategoryView) {
      window.location.hash = "#presupuesto";
    } else {
      document.getElementById("presupuesto")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closePortfolioModal() {
  const modal = document.getElementById("portfolio-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  const mediaWrap = document.getElementById("modal-media");
  if (mediaWrap) {
    mediaWrap.querySelectorAll("video").forEach((vid) => {
      vid.pause();
      vid.removeAttribute("src");
      vid.load();
    });
    mediaWrap.innerHTML = "";
  }
}

function initModal() {
  const modal = document.getElementById("portfolio-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", closePortfolioModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePortfolioModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closePortfolioModal();
    }
  });
}

/* =========================================================
   PRECIOS Y ARMADOR DE PRESUPUESTO
========================================================= */
function calculatePlanTotal(planKey, billing = state.billingMode) {
  const plan = PRICING_CONFIG.plans[planKey];
  if (!plan) return 0;

  let subtotalUSD = 0;
  Object.entries(plan.pieces).forEach(([piece, qty]) => {
    subtotalUSD += (PRICING_CONFIG.unitsUSD[piece] || 0) * qty;
  });
  Object.entries(plan.extras).forEach(([extra, enabled]) => {
    if (enabled) {
      subtotalUSD += getExtraCostUSD(extra, plan.pieces);
    }
  });

  if (plan.discount) {
    subtotalUSD *= 1 - plan.discount;
  }
  if (billing === "project") {
    subtotalUSD *= PRICING_CONFIG.projectMultiplier;
  }

  return toActiveCurrency(subtotalUSD);
}

function updateSegmentedIndicator(groupEl) {
  if (!groupEl) return;
  const indicator = groupEl.querySelector(".segmented-indicator");
  const active = groupEl.querySelector(".segmented-btn.is-active");
  if (!indicator || !active) return;

  indicator.style.width = `${active.offsetWidth}px`;
  indicator.style.transform = `translateX(${active.offsetLeft - 4}px)`;
}

function updatePricingCards() {
  const periodText =
    state.billingMode === "monthly" ? t("pricing.periodMonthly") : t("pricing.periodProject");

  ["starter", "growth", "scale"].forEach((planKey) => {
    const priceEl = document.querySelector(`[data-plan-price="${planKey}"]`);
    if (priceEl) {
      priceEl.textContent = formatMoney(calculatePlanTotal(planKey));
    }
  });

  document.querySelectorAll("[data-plan-period]").forEach((el) => {
    el.textContent = periodText;
  });

  document.querySelectorAll(".segmented-control").forEach(updateSegmentedIndicator);
}

function calculateQuoteTotal() {
  let subtotalUSD = 0;
  const lines = [];

  Object.entries(state.quote.pieces).forEach(([piece, qty]) => {
    if (qty > 0) {
      const lineUSD = qty * PRICING_CONFIG.unitsUSD[piece];
      subtotalUSD += lineUSD;
      lines.push({
        type: "piece",
        label: `${qty} × ${t(`quote.items.${piece}.name`)}`,
        amount: toActiveCurrency(lineUSD)
      });
    }
  });

  Object.entries(state.quote.extras).forEach(([extra, active]) => {
    if (active) {
      const extraUSD = getExtraCostUSD(extra);
      subtotalUSD += extraUSD;
      let label = `+ ${t(`quote.extras.${extra}.name`)}`;
      if (extra === "scripts") {
        const count = getContentPieceCount();
        const baseStr = formatMoney(toActiveCurrency(PRICING_CONFIG.extrasUSD.scriptsBase));
        const unitStr = formatMoney(toActiveCurrency(PRICING_CONFIG.extrasUSD.scriptsPerPiece));
        label += ` (${baseStr} + ${count}×${unitStr})`;
      }
      lines.push({
        type: "extra",
        label,
        amount: toActiveCurrency(extraUSD)
      });
    }
  });

  let discountPercent = 0;
  let discountAmount = 0;
  if (state.activePlan && PRICING_CONFIG.plans[state.activePlan]?.discount) {
    discountPercent = PRICING_CONFIG.plans[state.activePlan].discount;
    const discountedUSD = subtotalUSD * (1 - discountPercent);
    discountAmount = toActiveCurrency(subtotalUSD) - toActiveCurrency(discountedUSD);
    subtotalUSD = discountedUSD;
  }

  return {
    total: toActiveCurrency(subtotalUSD),
    lines,
    discountPercent,
    discountAmount
  };
}

function animateQuoteTotal(targetTotal) {
  const totalEl = document.getElementById("quote-total");
  if (!totalEl) return;

  if (prefersReducedMotion) {
    state.displayedTotal = targetTotal;
    totalEl.textContent = formatMoney(targetTotal);
    return;
  }

  if (state.totalAnimFrame) cancelAnimationFrame(state.totalAnimFrame);

  const startValue = state.displayedTotal;
  const diff = targetTotal - startValue;
  const duration = 360;
  const startTime = performance.now();

  function tick(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = startValue + diff * eased;

    totalEl.textContent = formatMoney(current);
    if (progress < 1) {
      state.totalAnimFrame = requestAnimationFrame(tick);
    } else {
      state.displayedTotal = targetTotal;
      totalEl.textContent = formatMoney(targetTotal);
    }
  }

  state.totalAnimFrame = requestAnimationFrame(tick);
}

function buildSummaryText(total, lines, discountPercent, discountAmount) {
  const piecesLines = [];
  const extraLines = [];

  Object.entries(state.quote.pieces).forEach(([piece, qty]) => {
    if (qty > 0) {
      const cost = toActiveCurrency(qty * PRICING_CONFIG.unitsUSD[piece]);
      piecesLines.push(`• ${qty} × ${t(`quote.items.${piece}.name`)} (${formatMoney(cost)})`);
    }
  });

  Object.entries(state.quote.extras).forEach(([extra, active]) => {
    if (active) {
      const cost = toActiveCurrency(getExtraCostUSD(extra));
      if (extra === "scripts") {
        const count = getContentPieceCount();
        const baseStr = formatMoney(toActiveCurrency(PRICING_CONFIG.extrasUSD.scriptsBase));
        const unitStr = formatMoney(toActiveCurrency(PRICING_CONFIG.extrasUSD.scriptsPerPiece));
        extraLines.push(
          `• ${t("quote.extras.scripts.name")} [${baseStr} + ${count}×${unitStr}] (${formatMoney(cost)})`
        );
      } else {
        extraLines.push(`• ${t(`quote.extras.${extra}.name`)} (${formatMoney(cost)})`);
      }
    }
  });

  const parts = [t("quote.message.intro"), ""];
  if (piecesLines.length) {
    parts.push(t("quote.message.piecesHeader"), ...piecesLines, "");
  }
  if (extraLines.length) {
    parts.push(t("quote.message.extrasHeader"), ...extraLines, "");
  }
  if (discountPercent > 0) {
    parts.push(
      `${t("quote.message.discountHeader")} -${Math.round(discountPercent * 100)}% (-${formatMoney(discountAmount)})`,
      ""
    );
  }
  if (!lines.length) {
    parts.push(t("quote.summary.empty"), "");
  }
  parts.push(
    `${t("quote.message.currencyLine")} ${state.currency}`,
    `${t("quote.message.totalLine")} ${formatMoney(total)}`,
    "",
    t("quote.message.outro")
  );
  return parts.join("\n");
}

function updateQuoteUI(animateNumber = true) {
  const unitSuffix = t("quote.unitSuffix");

  // Precios unitarios por pieza convertidos a la divisa activa
  Object.keys(state.quote.pieces).forEach((piece) => {
    const unitEl = document.querySelector(`[data-unit-price="${piece}"]`);
    if (unitEl) {
      const amount = toActiveCurrency(PRICING_CONFIG.unitsUSD[piece]);
      unitEl.textContent = `${formatMoney(amount)} ${unitSuffix}`;
    }
  });

  // Servicios adicionales y extras (Guiones y estrategia excluye reelsLite)
  Object.keys(state.quote.extras).forEach((extra) => {
    const extraEl = document.querySelector(`[data-extra-price="${extra}"]`);
    if (!extraEl) return;

    if (extra === "scripts") {
      const count = getContentPieceCount();
      const baseAmt = formatMoney(toActiveCurrency(PRICING_CONFIG.extrasUSD.scriptsBase));
      const perAmt = formatMoney(toActiveCurrency(PRICING_CONFIG.extrasUSD.scriptsPerPiece));
      const totalScripts = formatMoney(toActiveCurrency(getScriptsCostUSD()));
      extraEl.textContent = `+ ${totalScripts} (${baseAmt} + ${perAmt} × ${count})`;
    } else if (extra === "branding" || extra === "metaAds") {
      const amount = toActiveCurrency(PRICING_CONFIG.extrasUSD[extra]);
      const note = t(`quote.extras.${extra}.note`);
      extraEl.textContent = `+ ${formatMoney(amount)} · ${note}`;
    } else {
      const amount = toActiveCurrency(PRICING_CONFIG.extrasUSD[extra]);
      extraEl.textContent = `+ ${formatMoney(amount)}`;
    }
  });

  const currencyTag = document.getElementById("summary-currency-tag");
  if (currencyTag) currencyTag.textContent = state.currency;

  const builderCurrencyBadge = document.getElementById("builder-currency-badge");
  if (builderCurrencyBadge) builderCurrencyBadge.textContent = state.currency;

  const { total, lines, discountPercent, discountAmount } = calculateQuoteTotal();
  const breakdownEl = document.getElementById("quote-breakdown");

  if (breakdownEl) {
    if (!lines.length) {
      breakdownEl.innerHTML = `<p class="breakdown-empty">${t("quote.summary.empty")}</p>`;
    } else {
      const linesHtml = lines
        .map(
          (line) => `
          <div class="breakdown-line">
            <span class="breakdown-line__name">${line.label}</span>
            <span class="breakdown-line__price">${formatMoney(line.amount)}</span>
          </div>`
        )
        .join("");

      const discountHtml =
        discountPercent > 0
          ? `<div class="breakdown-line">
               <span class="breakdown-line__name" style="color: var(--yellow);">${t("quote.summary.discountLine")} (-${Math.round(discountPercent * 100)}%)</span>
               <span class="breakdown-line__price" style="color: var(--yellow);">-${formatMoney(discountAmount)}</span>
             </div>`
          : "";

      breakdownEl.innerHTML = linesHtml + discountHtml;
    }
  }

  if (animateNumber) {
    animateQuoteTotal(total);
  } else {
    state.displayedTotal = total;
    const totalEl = document.getElementById("quote-total");
    if (totalEl) totalEl.textContent = formatMoney(total);
  }

  const waBtn = document.getElementById("whatsapp-quote-btn");
  if (waBtn) {
    const text = encodeURIComponent(buildSummaryText(total, lines, discountPercent, discountAmount));
    waBtn.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
  }
}

function updateSliderTrack(slider) {
  if (!slider) return;
  const min = Number(slider.min) || 0;
  const max = Number(slider.max) || 100;
  const val = Number(slider.value) || 0;
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  slider.style.setProperty("--slider-progress", `${pct}%`);
}

function syncControlsFromState() {
  Object.entries(state.quote.pieces).forEach(([piece, qty]) => {
    const valEl = document.getElementById(`val-${piece}`);
    const slider = document.querySelector(`.piece-slider[data-piece="${piece}"]`);
    if (valEl) valEl.textContent = qty;
    if (slider) {
      slider.value = qty;
      updateSliderTrack(slider);
    }
  });

  Object.entries(state.quote.extras).forEach(([extra, active]) => {
    const checkbox = document.querySelector(`input[data-extra="${extra}"]`);
    if (checkbox) checkbox.checked = active;
  });
}

function setCurrency(nextCurrency) {
  if (nextCurrency !== "ARS" && nextCurrency !== "USD") return;
  state.currency = nextCurrency;

  updatePricingCards();
  updateQuoteUI(true);
}

function initPricingAndQuote() {
  // Toggle Mensual / Por proyecto
  document.querySelectorAll("[data-billing]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-billing]").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      state.billingMode = btn.dataset.billing;
      updatePricingCards();
    });
  });

  // Cargar plan seleccionado en el Armador de Presupuesto
  document.querySelectorAll(".select-plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const planKey = btn.dataset.plan;
      const plan = PRICING_CONFIG.plans[planKey];
      if (!plan) return;
      state.activePlan = planKey;
      state.quote.pieces = { ...plan.pieces };
      state.quote.extras = { ...plan.extras };
      syncControlsFromState();
      updateQuoteUI(true);
      document.getElementById("presupuesto")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Sliders de piezas
  document.querySelectorAll(".piece-slider").forEach((slider) => {
    slider.addEventListener("input", () => {
      const piece = slider.dataset.piece;
      const val = parseInt(slider.value, 10) || 0;
      state.activePlan = null;
      state.quote.pieces[piece] = val;
      updateSliderTrack(slider);
      const valEl = document.getElementById(`val-${piece}`);
      if (valEl) valEl.textContent = val;
      updateQuoteUI(true);
    });
  });

  // Botones - / +
  document.querySelectorAll(".stepper-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const piece = btn.dataset.piece;
      const action = btn.dataset.action;
      const slider = document.querySelector(`.piece-slider[data-piece="${piece}"]`);
      const max = slider ? parseInt(slider.max, 10) : 50;
      const current = state.quote.pieces[piece] || 0;
      const next = action === "inc" ? Math.min(max, current + 1) : Math.max(0, current - 1);

      state.activePlan = null;
      state.quote.pieces[piece] = next;
      syncControlsFromState();
      updateQuoteUI(true);
    });
  });

  // Extras toggles
  document.querySelectorAll('input[data-extra]').forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      state.activePlan = null;
      state.quote.extras[checkbox.dataset.extra] = checkbox.checked;
      updateQuoteUI(true);
    });
  });

  // Reiniciar estimador
  const resetBtn = document.getElementById("reset-quote-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.activePlan = null;
      state.quote.pieces = { reelsLite: 0, reels: 0, carousels: 0, podcasts: 0 };
      state.quote.extras = { branding: false, metaAds: false, scripts: false, thumbnails: false, priority: false, management: false };
      syncControlsFromState();
      updateQuoteUI(true);
    });
  }

  // Copiar resumen al portapapeles
  const copyBtn = document.getElementById("copy-quote-btn");
  const copyLabel = document.getElementById("copy-quote-label");
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener("click", async () => {
      const { total, lines, discountPercent, discountAmount } = calculateQuoteTotal();
      const summary = buildSummaryText(total, lines, discountPercent, discountAmount);
      try {
        await navigator.clipboard.writeText(summary);
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = summary;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }

      copyBtn.classList.add("is-copied");
      copyLabel.textContent = t("quote.summary.copied");
      setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        copyLabel.textContent = t("quote.summary.copy");
      }, 2200);
    });
  }

  window.addEventListener("resize", () => {
    document.querySelectorAll(".segmented-control").forEach(updateSegmentedIndicator);
  });

  syncControlsFromState();
  updatePricingCards();
  updateQuoteUI(false);
}

/* =========================================================
   ACORDEÓN DE FAQ Y MENÚ MÓVIL
========================================================= */
function initFAQ() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      items.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;

  const toggle = (open) => {
    btn.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("drawer-open", open);
  };

  btn.addEventListener("click", () => toggle(!drawer.classList.contains("is-open")));

  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) toggle(false);
  });

  drawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => toggle(false));
  });
}

function initNavbarScroll() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* =========================================================
   INTERACCIONES DE CURSOR (DESKTOP) Y ORBES DEL HERO
========================================================= */
function bindSpotlightToElement(card) {
  if (!hasFinePointer || prefersReducedMotion) return;

  let rect = null;
  let rafId = null;
  let latestX = 0;
  let latestY = 0;

  card.addEventListener("pointerenter", () => {
    rect = card.getBoundingClientRect();
  });

  card.addEventListener("pointermove", (e) => {
    if (!rect) rect = card.getBoundingClientRect();
    latestX = e.clientX - rect.left;
    latestY = e.clientY - rect.top;

    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      card.style.setProperty("--mouse-x", `${latestX.toFixed(1)}px`);
      card.style.setProperty("--mouse-y", `${latestY.toFixed(1)}px`);
      card.style.setProperty("--spotlight-opacity", "1");
    });
  });

  card.addEventListener("pointerleave", () => {
    rect = null;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    card.style.setProperty("--spotlight-opacity", "0");
  });
}

function initCardSpotlight() {
  if (!hasFinePointer || prefersReducedMotion) return;
  document.querySelectorAll(".spotlight-card").forEach(bindSpotlightToElement);
}

function initMagneticButtons() {
  if (!hasFinePointer || prefersReducedMotion) return;

  document.querySelectorAll(".magnetic").forEach((el) => {
    const strength = 0.24;
    let rect = null;
    let rafId = null;
    let latestDx = 0;
    let latestDy = 0;

    el.addEventListener("pointerenter", () => {
      rect = el.getBoundingClientRect();
      el.style.willChange = "transform";
    });

    el.addEventListener("pointermove", (e) => {
      if (!rect) rect = el.getBoundingClientRect();
      latestDx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      latestDy = (e.clientY - (rect.top + rect.height / 2)) * strength;

      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        el.style.transform = `translate3d(${latestDx.toFixed(2)}px, ${latestDy.toFixed(2)}px, 0)`;
      });
    });

    el.addEventListener("pointerleave", () => {
      rect = null;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      el.style.transform = "translate3d(0, 0, 0)";
      el.style.willChange = "auto";
    });
  });
}

function initHeroLiquidCanvas() {
  const container = document.getElementById("hero-canvas");
  const heroEl = document.getElementById("hero");
  if (!container || !heroEl) return;

  const orbEls = Array.from(container.querySelectorAll(".hero-orb"));
  if (!orbEls.length) return;

  const factors = [0.1, 0.1, 0.16];
  const mouse = { x: 0.5, y: 0.45, targetX: 0.5, targetY: 0.45 };
  let heroRect = heroEl.getBoundingClientRect();
  let rafId = null;
  let isHeroVisible = true;

  function setOrbWillChange(value) {
    for (let i = 0; i < orbEls.length; i++) {
      orbEls[i].style.willChange = value;
    }
  }

  function applyOrbTransforms() {
    const offsetX = mouse.x - 0.5;
    const offsetY = mouse.y - 0.45;
    for (let i = 0; i < orbEls.length; i++) {
      const f = factors[i] || 0.1;
      const tx = offsetX * f * heroRect.width;
      const ty = offsetY * f * heroRect.height;
      orbEls[i].style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    }
  }

  function step() {
    const dx = mouse.targetX - mouse.x;
    const dy = mouse.targetY - mouse.y;

    if (!isHeroVisible || (Math.abs(dx) < 0.0004 && Math.abs(dy) < 0.0004)) {
      mouse.x = mouse.targetX;
      mouse.y = mouse.targetY;
      applyOrbTransforms();
      setOrbWillChange("auto");
      rafId = null;
      return;
    }

    mouse.x += dx * 0.06;
    mouse.y += dy * 0.06;
    applyOrbTransforms();
    rafId = requestAnimationFrame(step);
  }

  function startLoop() {
    if (rafId === null && isHeroVisible && !prefersReducedMotion) {
      setOrbWillChange("transform");
      rafId = requestAnimationFrame(step);
    }
  }

  window.addEventListener(
    "resize",
    () => {
      heroRect = heroEl.getBoundingClientRect();
      applyOrbTransforms();
    },
    { passive: true }
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true;
        if (!isHeroVisible && rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
          setOrbWillChange("auto");
        }
      },
      { threshold: 0 }
    );
    observer.observe(heroEl);
  }

  if (hasFinePointer && !prefersReducedMotion) {
    heroEl.addEventListener(
      "pointerenter",
      () => {
        heroRect = heroEl.getBoundingClientRect();
      },
      { passive: true }
    );

    heroEl.addEventListener(
      "pointermove",
      (e) => {
        if (!heroRect.width || !heroRect.height) {
          heroRect = heroEl.getBoundingClientRect();
        }
        mouse.targetX = (e.clientX - heroRect.left) / heroRect.width;
        mouse.targetY = (e.clientY - heroRect.top) / heroRect.height;
        startLoop();
      },
      { passive: true }
    );
  }
}

/* =========================================================
   GSAP + INTERSECTION OBSERVER (SIN BUCLE rAF EN REPOSO)
========================================================= */
function initScrollAnimations() {
  if (scrollAnimationsInitialized) return;
  scrollAnimationsInitialized = true;

  if (prefersReducedMotion || typeof window.gsap === "undefined") return;

  const { gsap } = window;

  gsap.from(".reveal-hero", {
    y: 26,
    opacity: 0,
    duration: 0.9,
    stagger: 0.1,
    ease: "power3.out",
    clearProps: "transform,opacity"
  });

  const revealEls = Array.from(document.querySelectorAll(".gs-reveal"));
  if (!revealEls.length || !("IntersectionObserver" in window)) return;

  // Ocultamos inicialmente los elementos fuera de pantalla antes de revelarlos
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        observer.unobserve(el);
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity"
          }
        );
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.01 }
  );

  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return;
    el.style.opacity = "0";
    observer.observe(el);
  });
}

/* =========================================================
   INICIALIZACIÓN
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang !== state.lang) {
        applyLanguage(btn.dataset.lang, true);
      }
    });
  });

  initCountryGate();
  initHeroTitleHoverGlow();
  bindSiteConfig();
  initPortfolioFilters();
  initCategoryViewNavigation();
  initModal();
  initPricingAndQuote();
  initFAQ();
  initMobileMenu();
  initNavbarScroll();
  initCardSpotlight();
  initMagneticButtons();
  initHeroLiquidCanvas();

  applyLanguage(state.lang, false);
  fetchDolarBlueRate();

  const initialCategory = parseCategoryFromHash(window.location.hash);
  if (initialCategory) {
    showCategoryView(initialCategory, true);
  } else {
    initScrollAnimations();
  }
});
