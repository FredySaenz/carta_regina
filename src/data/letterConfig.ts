export interface CouplePhoto {
  id: string;
  /** Guarda tus fotos reales en /public/media/ */
  src: string;
  dateOrPlace: string;
  caption: string;
}

export interface CoupleVideo {
  src: string;
  label: string;
  caption: string;
}

export interface ConcretePromise {
  id: string;
  title: string;
  detail: string;
}

export const letterConfig = {
  /** Personaliza aquí los nombres y la fecha */
  herName: "Regina",
  myName: "Jose",
  subtitleDate: "Escrito para ti, sin prisas",

  /** Texto que asoma cuando se abre el sobre */
  opening: {
    previewLine:
      "Quise escribirte todo lo que me guardé y no supe decir bien...",
  },

  /** Parte 1: La disculpa y lo que siente */
  apology: {
    greeting: "Hola,",
    paragraphs: [
      "Sé que tal vez te sorprenda recibir esto, y lo primero que quiero decirte es que no tienes que contestarme hoy ni sentir ninguna obligación al leerlo.",
      "He pensado muchísimo en el día que decidí terminar lo nuestro. Y siendo completamente honesto contigo, la regué. No quiero inventar excusas ni echarle la culpa al momento: dejé que mis dudas o mi miedo pesaran más que lo mucho que te quiero, y sé que te lastimé.",
      "Me duele haber roto esa tranquilidad con la que confiabas en mí. No te merecías sentir que lo nuestro se podía soltar así de fácil.",
      "Hoy no te escribo esperando que todo vuelva a ser igual de un día para otro. Te escribo porque extraño quién soy contigo, porque sigo pensando en nosotros y porque me di cuenta de lo valioso que eras y sigues siendo en mi vida.",
    ],
    highlightQuote:
      "No quiero que olvides lo que dolió; solo quisiera la oportunidad de demostrarte con hechos que aprendí a cuidarte mejor.",
  },

  /**
   * Parte 2: Fotos reales y video de momentos vividos juntos.
   */
  coupleGallery: {
    title: "Todo lo que vivimos sigue conmigo",
    intro:
      "No pongo estas fotos para atarte al pasado ni hacerte sentir mal, sino porque ver lo felices que fuimos me recuerda que lo nuestro sí valió la pena.",
    photos: [
      {
        id: "picnic-1",
        src: "/media/recuerdo-2026-08-24.jpg",
        dateOrPlace: "24 de agosto · Picnic",
        caption: "Esa tarde contigo, entre pétalos, comida rica y risa tranquila.",
      },
      {
        id: "picnic-brindis",
        src: "/media/recuerdo-a.jpg",
        dateOrPlace: "Nuestro brindis",
        caption: "Por lo bonito que siempre se sentía celebrar la vida juntos.",
      },
      {
        id: "lectura",
        src: "/media/recuerdo-2026-09-26.jpg",
        dateOrPlace: "26 de septiembre · Leyendo juntos",
        caption: "Hasta quedarnos leyendo en silencio contigo se sentía hogar.",
      },
      {
        id: "beso-noche",
        src: "/media/recuerdo-b.jpg",
        dateOrPlace: "Aquella noche",
        caption: "Este beso sigue siendo de mis recuerdos favoritos contigo.",
      },
      {
        id: "cine",
        src: "/media/recuerdo-2026-11-16.jpg",
        dateOrPlace: "16 de noviembre · Cine",
        caption: "Verte sonreír así siempre ha sido lo que más me llena.",
      },
      {
        id: "rosas",
        src: "/media/recuerdo-2026-11-21.jpg",
        dateOrPlace: "21 de noviembre · Flores",
        caption: "Amando cada detalle tuyo, hasta cuando armabas tus rosas.",
      },
    ] satisfies CouplePhoto[],
    video: {
      src: "/media/video-recuerdo.mp4",
      label: "Nuestros momentos",
      caption: "Tantos instantes que sigo guardando en el corazón.",
    } satisfies CoupleVideo,
  },

  /** Parte 3: Qué está dispuesto a cambiar de verdad */
  promises: {
    title: "Si me dejaras empezar de cero contigo...",
    intro:
      "Sé que las palabras bonitas no alcanzan para recuperar la confianza. Si algún día me das otra oportunidad, no quiero prometerte ser perfecto, pero sí cambiar en serio en esto:",
    items: [
      {
        id: "hablar",
        title: "Hablar contigo en lugar de cerrarme o huir",
        detail:
          "Cuando algo me pese o tengamos un problema, sentarme a platicarlo contigo de frente, con calma y sin volver a soltarte.",
      },
      {
        id: "confianza",
        title: "Ganarme tu tranquilidad paso a paso",
        detail:
          "Entiendo que volver a confiar toma tiempo. No pienso exigirte que sanes rápido; quiero demostrártelo con paciencia y constancia.",
      },
      {
        id: "cuidarte",
        title: "Estar presente en serio, en lo bueno y en lo difícil",
        detail:
          "Cuidar tus sentimientos como se merecen, valorar cada detalle tuyo y no dar por hecho que siempre vas a estar ahí.",
      },
    ] satisfies ConcretePromise[],
  },

  /** Parte 4: "Gone, Gone, Gone" + Spider-Man */
  musicSection: {
    title: "Y siempre termino pensando en ti con esta canción",
    songTitle: "Gone, Gone, Gone — Phillip Phillips",
    movieNote: "The Amazing Spider-Man 2",
    spidermanNote:
      "Ya sabes cuánto me gusta Spider-Man, y cada vez que escucho esta canción de la película no puedo evitar pensar en ti. Me gusta porque habla justo de eso: de estar ahí para la persona que amas incluso cuando todo alrededor pesa.",
    lyricExcerpt: [
      "“When life leaves you high and dry,",
      "I’ll be at your door tonight if you need help, if you need help…”",
    ],
    /** Video de YouTube elegido por ti */
    youtubeVideoId: "uZO-P4ukFxE",
    /** Opcional: pon un MP3 en /public/audio/gone-gone-gone.mp3 y escribe '/audio/gone-gone-gone.mp3' */
    localAudioSrc: "",
  },

  /** Parte 5: Cierre pensado para dársela el día que se ven, sin presión */
  closing: {
    title: "Gracias por salir a un café o simplemente a platicar un poco",
    body: [
      "Gracias por aceptar vernos hoy para salir a un café o simplemente a platicar un poco. Valoro muchísimo que todavía nos des este espacio tranquilos.",
      "Sé que sientes que las cosas ya no son lo mismo, y lo entiendo. No quiero tapar eso ni convencerte a la fuerza: lo que más quiero es escucharte de verdad y hablar con honestidad sobre si podemos cambiar lo que falló y cómo haríamos las cosas distinto si decidimos intentarlo otra vez.",
      "No tienes que darme una respuesta hoy ni sentir presión por elegir. Con haber podido mirarte, platicar en paz y que sepas cuánto te quiero y lo dispuesto que estoy a mejorar, me quedo tranquilo.",
    ],
    postscript:
      "P.D. No hace falta que me contestes esto hoy. Guárdalo para leerlo con calma cuando estés tranquila en tu casa.",
    signOff: "Con todo mi cariño,",
  },
};
