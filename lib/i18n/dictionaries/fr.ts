import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { pluralize } from "@/lib/i18n/plural";

const plural = pluralize("fr");

/** UI strings in French, available whatever the language studied. */
// Names of the buttons that read a card aloud
const listen = { term: "Écouter le mot", example: "Écouter l’exemple" };

export const fr: Dictionary = {
  error: {
    title: "Un problème est survenu",
    text: "Impossible de charger cette page. Vérifie ta connexion et réessaie.",
    retry: "Réessayer",
  },
  nav: {
    label: "Principale",
    comingSoon: "bientôt disponible",
    items: (count) => plural(count, { one: "élément", other: "éléments" }),
    tabs: {
      home: "Accueil",
      inbox: "À trier",
      review: "Réviser",
      decks: "Paquets",
      profile: "Profil",
    },
  },
  language: {
    change: (name) => `${name} : changer de langue`,
  },
  // Plain data (no functions): sent to the install pop-up in the browser
  install: {
    title: "Installe l’application",
    text: "Ouvre tes cartes depuis l’écran d’accueil, en plein écran.",
    confirm: "Installer",
    later: "Plus tard",
    iosSteps: {
      share: "Touche le bouton Partager du navigateur.",
      add: "Choisis « Sur l’écran d’accueil ».",
    },
  },
  home: {
    title: (name) => `${name} : accueil`,
    streak: {
      days: (count) => plural(count, { one: "jour", other: "jours" }),
      label: "d’affilée",
      today: "aujourd’hui",
      reviewed: "révisé",
      upcoming: "à venir",
      missed: "pas de révision",
    },
    hero: {
      review: {
        eyebrow: "Révision",
        title: (count) =>
          `${count} ${plural(count, { one: "carte", other: "cartes" })} à réviser aujourd’hui`,
        cta: "Commencer à réviser",
      },
      inbox: {
        eyebrow: "À trier",
        title: (count) =>
          `${count} ${plural(count, { one: "nouvelle carte", other: "nouvelles cartes" })} en attente`,
        cta: "Choisir des cartes",
      },
      soon: "bientôt",
      caughtUp: {
        title: "Tout est à jour",
        text: "Aucune révision prévue et aucune nouvelle carte. Reviens demain !",
      },
    },
    known: {
      title: (count) => plural(count, { one: "carte connue", other: "cartes connues" }),
      studied: (count) =>
        `sur ${count} ${plural(count, { one: "carte étudiée", other: "cartes étudiées" })}`,
      empty: "Tes cartes apparaîtront ici après leur première révision.",
      // One category per answer button of the review (last answer given to the card)
      levels: { AGAIN: "À revoir", HARD: "Difficiles", GOOD: "Bien connues", EASY: "Faciles" },
    },
    seeAll: "Voir tous les paquets",
  },
  decks: {
    title: "Paquets",
    empty: "Aucun paquet dans cette langue pour l’instant.",
    emptyDeck: "Aucune carte dans ce paquet pour l’instant.",
    personal: "Mes cartes",
    cards: (count) => `${count} ${plural(count, { one: "carte", other: "cartes" })}`,
    listen,
    // Status of a single card (the progress legend below counts several)
    cardStatus: {
      learning: "En cours",
      new: "Nouvelle",
      skipped: "Écartée",
    },
    progress: {
      label: "Ta progression",
      learning: "En cours",
      new: "Nouvelles",
      skipped: "Écartées",
    },
    sortNew: (count) =>
      `Trier ${count} ${plural(count, { one: "nouvelle carte", other: "nouvelles cartes" })}`,
  },
  addCard: {
    title: "Nouvelle carte",
    open: "Ajouter une carte",
    intro: "Tes cartes vont dans « Mes cartes », puis attendent d’être triées comme les autres.",
    form: {
      fields: {
        term: "Mot ou expression",
        translation: "Traduction",
        example: "Phrase d’exemple",
        exampleTranslation: "Traduction de l’exemple",
        phonetic: "Prononciation",
        partOfSpeech: "Nature du mot",
        note: "Note",
      },
      optional: "facultatif",
      phoneticHint: "API, p. ex. /ðə bɪl/",
      partsOfSpeech: {
        none: "Non précisée",
        NOUN: "Nom",
        VERB: "Verbe",
        ADJECTIVE: "Adjectif",
        ADVERB: "Adverbe",
        PHRASAL_VERB: "Verbe à particule",
        EXPRESSION: "Expression",
        OTHER: "Autre",
      },
      errors: {
        required: "Ce champ est obligatoire.",
        tooLong: "Ce texte est trop long.",
        invalid: "Cette valeur n’est pas valide.",
      },
      submit: "Ajouter la carte",
      pending: "Ajout…",
      added: "Ajoutée aux cartes à trier :",
      inbox: "Aller trier les cartes",
      failed: "Impossible d’enregistrer la carte. Réessaie.",
    },
  },
  profile: {
    title: "Profil",
    settings: "Réglages",
    form: {
      uiLanguage: {
        label: "Langue de l’interface",
        hint: "Menus, boutons et messages. Tes cartes ne changent pas.",
      },
      direction: {
        legend: "Sens des cartes",
        hint: "Change quand tu veux : tes cartes gardent leur progression.",
      },
      timeZone: {
        label: "Fuseau horaire",
        hint: "Détermine le début de ta journée, pour la série.",
        useDevice: "Utiliser le fuseau de cet appareil",
      },
      submit: "Enregistrer",
      pending: "Enregistrement…",
      saved: "Réglages enregistrés.",
      invalid: "Ces réglages ne sont pas valides. Vérifie-les.",
      failed: "Impossible d’enregistrer les réglages. Réessaie.",
    },
    directions: {
      FORWARD: (target, native) =>
        `Tu vois le mot en ${target} et tu réponds avec son sens en ${native}.`,
      REVERSE: (target, native) =>
        `Tu vois le sens en ${native} et tu réponds avec le mot en ${target}.`,
    },
    account: { title: "Compte", signOut: "Se déconnecter" },
  },
  pagination: {
    label: "Pages",
    previous: "Précédent",
    next: "Suivant",
    page: (page, pageCount) => `Page ${page} sur ${pageCount}`,
  },
  inbox: {
    title: "À trier",
    views: {
      label: "Listes",
      new: "Nouvelles",
      skipped: "Écartées",
    },
    intro: {
      new: "Coche les cartes que tu veux apprendre maintenant. Les autres restent ici pour plus tard.",
      skipped:
        "Les cartes écartées ne reviennent pas toutes seules. Apprends-les finalement, ou remets-les à trier.",
    },
    decks: {
      label: "Filtrer par paquet",
      all: "Tous les paquets",
    },
    empty: {
      new: "Aucune nouvelle carte : tout est trié.",
      skipped: "Aucune carte écartée.",
    },
    list: {
      label: "Cartes",
      selectAll: "Tout sélectionner",
      selected: "dans la sélection",
      decisions: {
        learn: "Apprendre la liste",
        skip: "Écarter",
        restore: "Remettre à trier",
      },
      done: {
        learn: {
          one: "carte ajoutée à ton apprentissage",
          other: "cartes ajoutées à ton apprentissage",
        },
        skip: { one: "carte écartée", other: "cartes écartées" },
        restore: { one: "carte remise à trier", other: "cartes remises à trier" },
      },
      error: "Un problème est survenu. Réessaie.",
    },
  },
  review: {
    title: "Réviser",
    empty: {
      title: "Rien à réviser",
      text: "Aucune carte à réviser pour l’instant. Choisis de nouvelles cartes à trier, ou reviens plus tard.",
      inbox: "Aller trier les cartes",
    },
    session: {
      progress: "Progression",
      discover: { eyebrow: "Nouvelle carte", cta: "Compris" },
      reveal: "Voir la réponse",
      rate: "Tu t’en souvenais bien ?",
      grades: { AGAIN: "À revoir", HARD: "Difficile", GOOD: "Bien", EASY: "Facile" },
      note: "Note",
      listen,
      spaceKey: "Espace",
      saveError: "Une réponse n’a pas pu être enregistrée. Recharge la page pour continuer.",
      done: {
        title: "Session terminée",
        studied: { one: "carte étudiée", other: "cartes étudiées" },
        more: "Continuer",
        home: "Retour à l’accueil",
      },
    },
  },
};
