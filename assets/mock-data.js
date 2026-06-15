/* TarimaH — datos estáticos de la maqueta. Sin peticiones: todo vive aquí. */
window.MOCK = {
  user: {
    name: 'Ana Robles',
    initials: 'AR',
    email: 'ana@parteaguas.mx',
    show: 'Parteaguas',
    plan: 'Profesional',
    tone: 'Conversacional',
    voice: 'Valentina — cálida y cercana',
    colors: { primary: '#0056d3', secondary: '#c1db83' }
  },

  suggestions: [
    {
      category: 'Política', relevance: 'Alta relevancia',
      title: 'La reforma judicial y el silencio de los medios regionales',
      summary: 'Tres semanas de silencio informativo fuera de la capital.'
    },
    {
      category: 'Economía', relevance: 'Alta relevancia',
      title: 'El dólar como refugio: lo que nadie explica del tipo de cambio',
      summary: 'La dolarización informal avanza en sectores medios.'
    },
    {
      category: 'Tecnología', relevance: 'Media relevancia',
      title: 'Inteligencia artificial en las redacciones: ¿aliada o amenaza?',
      summary: 'Los medios latinoamericanos ante la automatización editorial.'
    }
  ],

  columns: [
    {
      slug: 'reforma-judicial-silencio-medios',
      title: 'La reforma judicial y el silencio de los medios regionales',
      synopsis: 'Mientras la capital debate cada coma de la reforma, en los estados el tema apenas roza las portadas. Una mirada a ese vacío informativo y a quién le conviene.',
      date: '11 jun 2026', status: 'investigado', published: null
    },
    {
      slug: 'dolar-refugio-tipo-cambio',
      title: 'El dólar como refugio: lo que nadie explica del tipo de cambio',
      synopsis: 'La dolarización informal ya no es cosa de grandes fortunas: avanza en sectores medios que desconfían del peso. Qué dice eso de nuestra economía.',
      date: '9 jun 2026', status: 'multimedia', published: null, mediaError: null
    },
    {
      slug: 'nearshoring-promesa-no-aterriza',
      title: 'Nearshoring: la promesa que aún no aterriza',
      synopsis: 'Parques industriales llenos de anuncios y vacíos de obreros. El nearshoring existe, pero no donde lo cuentan los discursos oficiales.',
      date: '6 jun 2026', status: 'multimedia', published: null, mediaError: 'video'
    },
    {
      slug: 'elecciones-intermedias-mapa',
      title: 'Elecciones intermedias: el mapa que nadie está leyendo',
      synopsis: 'Los resultados municipales dibujan un país distinto al de los titulares nacionales. Cinco claves para leer el mapa sin anteojeras partidistas.',
      date: '2 jun 2026', status: 'distribuido', published: 'publicada'
    },
    {
      slug: 'ia-redacciones-aliada-amenaza',
      title: 'Inteligencia artificial en las redacciones: ¿aliada o amenaza?',
      synopsis: 'La automatización editorial llegó para quedarse. La pregunta no es si usarla, sino quién firma lo que publica.',
      date: '28 may 2026', status: 'completado', published: 'publicada'
    },
    {
      slug: 'streaming-devoro-television',
      title: 'El streaming devoró a la televisión abierta (y casi nadie lo lloró)',
      synopsis: 'El apagón cultural de la TV abierta ocurrió sin funeral. Qué perdimos —y qué ganamos— cuando la pantalla grande de la sala se quedó muda.',
      date: '21 may 2026', status: 'completado', published: 'archivada'
    },
    {
      slug: 'sequia-norte-cronica-crisis',
      title: 'Sequía en el norte: crónica de una crisis anunciada',
      synopsis: 'Diez años de advertencias técnicas ignoradas y una región que hoy raciona el agua. Los documentos existían; faltó quién los leyera.',
      date: '17 may 2026', status: 'investigado', published: null
    }
  ],

  logs: [
    {
      ts: '11 jun 2026 · 09:42', step: 'video', column: 'Nearshoring: la promesa que aún no aterriza',
      slug: 'nearshoring-promesa-no-aterriza',
      msg: 'La generación del video reel superó el tiempo máximo de espera.',
      detail: 'RENDER_TIMEOUT: el proveedor de video no respondió en 120 s. Reintento disponible desde el detalle de la columna.'
    },
    {
      ts: '9 jun 2026 · 18:07', step: 'instagram', column: 'Elecciones intermedias: el mapa que nadie está leyendo',
      slug: 'elecciones-intermedias-mapa',
      msg: 'No se pudo publicar el carrusel: la sesión de Meta expiró.',
      detail: 'AUTH_EXPIRED: el token de Instagram caducó. Reconecta el canal desde Configuración → Canales.'
    },
    {
      ts: '6 jun 2026 · 11:23', step: 'audio', column: 'El dólar como refugio: lo que nadie explica del tipo de cambio',
      slug: 'dolar-refugio-tipo-cambio',
      msg: 'El podcast se generó con una voz de respaldo.',
      detail: 'VOICE_FALLBACK: la voz seleccionada no estaba disponible; se usó la voz de catálogo más cercana. Puedes regenerar el audio.'
    },
    {
      ts: '28 may 2026 · 08:51', step: 'image', column: 'Inteligencia artificial en las redacciones: ¿aliada o amenaza?',
      slug: 'ia-redacciones-aliada-amenaza',
      msg: 'Una de las tres imágenes no cumplió el filtro de calidad.',
      detail: 'QUALITY_REJECT: la imagen 2 de 3 se descartó y se regeneró automáticamente. Sin acción necesaria.'
    },
    {
      ts: '21 may 2026 · 16:12', step: 'pdf', column: 'El streaming devoró a la televisión abierta (y casi nadie lo lloró)',
      slug: 'streaming-devoro-television',
      msg: 'El PDF se maquetó sin el logo de la marca.',
      detail: 'ASSET_MISSING: el logo no estaba disponible al momento de maquetar. Se regeneró correctamente a las 16:20.'
    }
  ],

  stepLabels: {
    column: 'Generación de columna',
    image: 'Generación de imágenes',
    audio: 'Generación de audio',
    video: 'Generación de video',
    pdf: 'Generación de PDF',
    instagram: 'Publicación Instagram'
  },

  voices: [
    { id: 'valentina', name: 'Valentina', desc: 'Cálida y cercana' },
    { id: 'emilio', name: 'Emilio', desc: 'Grave y pausado' },
    { id: 'camila', name: 'Camila', desc: 'Enérgica y juvenil' },
    { id: 'sebastian', name: 'Sebastián', desc: 'Neutro informativo' },
    { id: 'lucia', name: 'Lucía', desc: 'Elegante y editorial' },
    { id: 'dario', name: 'Darío', desc: 'Narrador documental' }
  ],

  article: {
    title: 'La reforma judicial y el silencio de los medios regionales',
    paragraphs: [
      'Hay silencios que informan más que cualquier portada. Mientras en la capital la reforma judicial ocupa mesas de análisis, columnas y noticieros estelares, en buena parte de los estados el tema apenas existe: tres semanas de discusión legislativa han pasado por las redacciones regionales casi de puntillas.',
      'No es pereza periodística, o no solamente. Es la consecuencia de una década de adelgazamiento: redacciones que perdieron a sus reporteros de tribunales, convenios publicitarios que volvieron incómodo el escrutinio local y audiencias acostumbradas a que lo importante siempre ocurra "allá", en el centro.',
      'El problema es que esta reforma se aplicará, precisamente, en los juzgados de "acá". Será el juez de distrito de Culiacán, la magistrada de Mérida, el tribunal colegiado de Torreón. La distancia entre donde se discute la norma y donde se vivirán sus efectos nunca fue tan grande.',
      'Quizá la pregunta incómoda no es por qué los medios regionales callan, sino a quién le sirve ese silencio. Porque un poder judicial que se transforma sin testigos locales no es una reforma: es una mudanza a oscuras. Y en las mudanzas a oscuras siempre se pierde algo — casi nunca lo pierde el que carga las cajas.'
    ]
  }
};
