import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { pluralize } from "@/lib/i18n/plural";

const plural = pluralize("es");

/** UI strings of the Spanish universe (`/es`): immersion, the interface speaks the language studied. */
// Names of the buttons that read a card aloud
const listen = { term: "Escuchar la palabra", example: "Escuchar el ejemplo" };

export const es: Dictionary = {
  error: {
    title: "Algo ha salido mal",
    text: "No se ha podido cargar esta página. Comprueba tu conexión e inténtalo de nuevo.",
    retry: "Reintentar",
  },
  nav: {
    label: "Principal",
    comingSoon: "próximamente",
    items: (count) => plural(count, { one: "elemento", other: "elementos" }),
    tabs: {
      home: "Inicio",
      inbox: "Bandeja",
      review: "Repasar",
      decks: "Mazos",
      profile: "Perfil",
    },
  },
  language: {
    change: (name) => `${name}: cambiar de idioma`,
  },
  // Plain data (no functions): sent to the install pop-up in the browser
  install: {
    title: "Instala la aplicación",
    text: "Abre tus tarjetas desde la pantalla de inicio, a pantalla completa.",
    confirm: "Instalar",
    later: "Más tarde",
    iosSteps: {
      share: "Toca el botón Compartir del navegador.",
      add: "Elige «Añadir a pantalla de inicio».",
    },
  },
  home: {
    title: (name) => `${name}: inicio`,
    streak: {
      days: (count) => plural(count, { one: "día", other: "días" }),
      label: "de racha",
      today: "hoy",
      reviewed: "repasado",
      upcoming: "próximo",
      missed: "sin repaso",
    },
    hero: {
      review: {
        eyebrow: "Repaso",
        title: (count) =>
          `${count} ${plural(count, { one: "tarjeta", other: "tarjetas" })} para repasar hoy`,
        cta: "Empezar a repasar",
      },
      inbox: {
        eyebrow: "Bandeja",
        title: (count) =>
          `${count} ${plural(count, { one: "tarjeta nueva", other: "tarjetas nuevas" })} ${plural(count, { one: "espera", other: "esperan" })}`,
        cta: "Elegir tarjetas",
      },
      soon: "pronto",
      caughtUp: {
        title: "¡Todo al día!",
        text: "No hay repasos pendientes ni tarjetas nuevas. ¡Vuelve mañana!",
      },
    },
    known: {
      title: (count) => plural(count, { one: "tarjeta aprendida", other: "tarjetas aprendidas" }),
      studied: (count) =>
        `de ${count} ${plural(count, { one: "tarjeta estudiada", other: "tarjetas estudiadas" })}`,
      empty: "Tus tarjetas aparecerán aquí después de su primer repaso.",
      // One category per answer button of the review (last answer given to the card)
      levels: { AGAIN: "Por repasar", HARD: "Difíciles", GOOD: "Bien sabidas", EASY: "Fáciles" },
    },
    seeAll: "Ver todos los mazos",
  },
  decks: {
    title: "Mazos",
    empty: "Todavía no hay mazos en este idioma.",
    emptyDeck: "Todavía no hay tarjetas en este mazo.",
    personal: "Mis tarjetas",
    cards: (count) => `${count} ${plural(count, { one: "tarjeta", other: "tarjetas" })}`,
    listen,
    // Status of a single card (the progress legend below counts several)
    cardStatus: {
      learning: "Aprendiendo",
      new: "Nueva",
      skipped: "Descartada",
    },
    progress: {
      label: "Tu progreso",
      learning: "Aprendiendo",
      new: "Nuevas",
      skipped: "Descartadas",
    },
    sortNew: (count) =>
      `Ordenar ${count} ${plural(count, { one: "tarjeta nueva", other: "tarjetas nuevas" })}`,
  },
  addCard: {
    title: "Nueva tarjeta",
    open: "Añadir una tarjeta",
    intro: "Tus propias tarjetas van a “Mis tarjetas” y esperan en la Bandeja como las demás.",
    form: {
      fields: {
        term: "Palabra o expresión",
        translation: "Traducción",
        example: "Frase de ejemplo",
        exampleTranslation: "Traducción del ejemplo",
        phonetic: "Pronunciación",
        partOfSpeech: "Categoría gramatical",
        note: "Nota",
      },
      optional: "opcional",
      phoneticHint: "AFI, p. ej. /ˈkasa/",
      partsOfSpeech: {
        none: "Sin especificar",
        NOUN: "Sustantivo",
        VERB: "Verbo",
        ADJECTIVE: "Adjetivo",
        ADVERB: "Adverbio",
        PHRASAL_VERB: "Verbo frasal",
        EXPRESSION: "Expresión",
        OTHER: "Otra",
      },
      errors: {
        required: "Este campo es obligatorio.",
        tooLong: "Este texto es demasiado largo.",
        invalid: "Este valor no es válido.",
      },
      submit: "Añadir la tarjeta",
      pending: "Añadiendo…",
      added: "Añadida a tu Bandeja:",
      inbox: "Ir a la Bandeja",
      failed: "No se pudo guardar la tarjeta. Inténtalo de nuevo.",
    },
  },
  profile: {
    title: "Perfil",
    settings: "Ajustes",
    form: {
      uiLanguage: {
        label: "Idioma de la interfaz",
        hint: "Menús, botones y mensajes. Tus tarjetas no cambian.",
      },
      direction: {
        legend: "Sentido de las tarjetas",
        hint: "Cámbialo cuando quieras: tus tarjetas conservan su progreso.",
      },
      timeZone: {
        label: "Zona horaria",
        hint: "Decide cuándo empieza tu día, para la racha.",
        useDevice: "Usar la zona horaria de este dispositivo",
      },
      submit: "Guardar",
      pending: "Guardando…",
      saved: "Ajustes guardados.",
      invalid: "Estos ajustes no son válidos. Revísalos.",
      failed: "No se pudieron guardar los ajustes. Inténtalo de nuevo.",
    },
    directions: {
      FORWARD: (target: string, native: string) =>
        `Ves la palabra en ${target} y respondes con su significado en ${native}.`,
      REVERSE: (target: string, native: string) =>
        `Ves el significado en ${native} y respondes con la palabra en ${target}.`,
    },
    account: { title: "Cuenta", signOut: "Cerrar sesión" },
  },
  pagination: {
    label: "Páginas",
    previous: "Anterior",
    next: "Siguiente",
    page: (page, pageCount) => `Página ${page} de ${pageCount}`,
  },
  inbox: {
    title: "Bandeja",
    views: {
      label: "Listas",
      new: "Nuevas",
      skipped: "Descartadas",
    },
    intro: {
      new: "Marca las tarjetas que quieres aprender ahora. Las demás se quedan aquí para otro día.",
      skipped:
        "Las tarjetas descartadas no vuelven solas. Apréndelas al final o devuélvelas a la bandeja.",
    },
    decks: {
      label: "Filtrar por mazo",
      all: "Todos los mazos",
    },
    empty: {
      new: "No hay tarjetas nuevas: todo está ordenado.",
      skipped: "Ninguna tarjeta descartada.",
    },
    list: {
      label: "Tarjetas",
      selectAll: "Seleccionar todo",
      selected: "seleccionadas",
      decisions: {
        learn: "Aprender la lista",
        skip: "Descartar",
        restore: "Devolver a la bandeja",
      },
      done: {
        learn: {
          one: "tarjeta añadida a tu aprendizaje",
          other: "tarjetas añadidas a tu aprendizaje",
        },
        skip: { one: "tarjeta descartada", other: "tarjetas descartadas" },
        restore: { one: "tarjeta devuelta a la bandeja", other: "tarjetas devueltas a la bandeja" },
      },
      error: "Algo ha fallado. Inténtalo de nuevo.",
    },
  },
  review: {
    title: "Repasar",
    empty: {
      title: "Nada que repasar",
      text: "Ninguna tarjeta pendiente ahora. Elige tarjetas nuevas en la bandeja o vuelve más tarde.",
      inbox: "Ir a la bandeja",
    },
    session: {
      progress: "Progreso",
      discover: { eyebrow: "Tarjeta nueva", cta: "Entendido" },
      reveal: "Mostrar respuesta",
      rate: "¿La recordabas bien?",
      grades: { AGAIN: "Otra vez", HARD: "Difícil", GOOD: "Bien", EASY: "Fácil" },
      note: "Nota",
      listen,
      spaceKey: "Espacio",
      saveError: "No se ha podido guardar una respuesta. Recarga la página para continuar.",
      done: {
        title: "¡Sesión terminada!",
        studied: { one: "tarjeta estudiada", other: "tarjetas estudiadas" },
        more: "Seguir",
        home: "Volver al inicio",
      },
    },
  },
};
