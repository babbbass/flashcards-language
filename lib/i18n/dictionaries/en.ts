import { pluralize } from "@/lib/i18n/plural";

const plural = pluralize("en");

// Names of the buttons that read a card aloud
const listen = { term: "Listen to the word", example: "Listen to the example" };

/**
 * UI strings of the English universe (`/en`). Source of the `Dictionary` type:
 * every other language must provide exactly the same keys (checked by the compiler).
 */
export const en = {
  error: {
    title: "Something went wrong",
    text: "This page could not be loaded. Check your connection and try again.",
    retry: "Try again",
  },
  nav: {
    label: "Main",
    comingSoon: "coming soon",
    items: (count: number) => plural(count, { one: "item", other: "items" }),
    tabs: {
      home: "Home",
      inbox: "Inbox",
      review: "Review",
      decks: "Decks",
      profile: "Profile",
    },
  },
  language: {
    change: (name: string) => `${name}: change language`,
  },
  // Plain data (no functions): sent to the install pop-up in the browser
  install: {
    title: "Install the app",
    text: "Open your cards from the home screen, full screen.",
    confirm: "Install",
    later: "Later",
    iosSteps: {
      share: "Tap the Share button of your browser.",
      add: "Choose “Add to Home Screen”.",
    },
  },
  home: {
    title: (name: string) => `${name} home`,
    streak: {
      days: (count: number) => plural(count, { one: "day", other: "days" }),
      label: "streak",
      today: "today",
      reviewed: "reviewed",
      upcoming: "upcoming",
      missed: "no review",
    },
    hero: {
      review: {
        eyebrow: "Review",
        title: (count: number) =>
          `${count} ${plural(count, { one: "card", other: "cards" })} to review today`,
        cta: "Start reviewing",
      },
      inbox: {
        eyebrow: "Inbox",
        title: (count: number) =>
          `${count} new ${plural(count, { one: "card", other: "cards" })} waiting`,
        cta: "Pick cards to learn",
      },
      soon: "soon",
      caughtUp: {
        title: "All caught up",
        text: "No review due and no new card. Come back tomorrow!",
      },
    },
    known: {
      title: (count: number) => plural(count, { one: "card known", other: "cards known" }),
      studied: (count: number) =>
        `out of ${count} ${plural(count, { one: "card", other: "cards" })} studied`,
      empty: "Your cards show up here after their first review.",
      // One category per answer button of the review (last answer given to the card)
      levels: { AGAIN: "To relearn", HARD: "Hard", GOOD: "Well known", EASY: "Easy" },
    },
    seeAll: "See all decks",
  },
  decks: {
    title: "Decks",
    empty: "No deck in this language yet.",
    emptyDeck: "No card in this deck yet.",
    personal: "My cards",
    cards: (count: number) => `${count} ${plural(count, { one: "card", other: "cards" })}`,
    listen,
    // Status of a single card (the progress legend below counts several)
    cardStatus: {
      learning: "Learning",
      new: "New",
      skipped: "Skipped",
    },
    progress: {
      label: "Your progress",
      learning: "Learning",
      new: "New",
      skipped: "Skipped",
    },
    sortNew: (count: number) =>
      `Sort ${count} new ${plural(count, { one: "card", other: "cards" })}`,
  },
  addCard: {
    title: "New card",
    open: "Add a card",
    intro: "Your own cards go into “My cards”, then wait in the Inbox like the others.",
    // Plain data (no functions): sent to the form in the browser
    form: {
      fields: {
        term: "Word or expression",
        translation: "Translation",
        example: "Example sentence",
        exampleTranslation: "Translation of the example",
        phonetic: "Pronunciation",
        partOfSpeech: "Part of speech",
        note: "Note",
      },
      optional: "optional",
      phoneticHint: "IPA, e.g. /ðə bɪl/",
      partsOfSpeech: {
        none: "Not specified",
        NOUN: "Noun",
        VERB: "Verb",
        ADJECTIVE: "Adjective",
        ADVERB: "Adverb",
        PHRASAL_VERB: "Phrasal verb",
        EXPRESSION: "Expression",
        OTHER: "Other",
      },
      errors: {
        required: "This field is required.",
        tooLong: "This text is too long.",
        invalid: "This value is not valid.",
      },
      submit: "Add the card",
      pending: "Adding…",
      added: "Added to your Inbox:",
      inbox: "Go to the Inbox",
      failed: "The card could not be saved. Please try again.",
    },
  },
  profile: {
    title: "Profile",
    settings: "Settings",
    // Plain data (no functions): sent to the settings form in the browser
    form: {
      uiLanguage: {
        label: "Interface language",
        hint: "Menus, buttons and messages. Your cards stay as they are.",
      },
      direction: {
        legend: "Card direction",
        hint: "Switch anytime: your cards keep their progress.",
      },
      timeZone: {
        label: "Time zone",
        hint: "Decides when your day starts, for the streak.",
        useDevice: "Use this device's time zone",
      },
      submit: "Save",
      pending: "Saving…",
      saved: "Settings saved.",
      invalid: "These settings are not valid. Please check them.",
      failed: "The settings could not be saved. Please try again.",
    },
    directions: {
      FORWARD: (target: string, native: string) =>
        `See the ${target} word, answer with its meaning in ${native}.`,
      REVERSE: (target: string, native: string) =>
        `See the meaning in ${native}, answer with the ${target} word.`,
    },
    account: { title: "Account", signOut: "Sign out" },
  },
  pagination: {
    label: "Pages",
    previous: "Previous",
    next: "Next",
    page: (page: number, pageCount: number) => `Page ${page} of ${pageCount}`,
  },
  inbox: {
    title: "Inbox",
    views: {
      label: "Lists",
      new: "New",
      skipped: "Skipped",
    },
    intro: {
      new: "Tick the cards you want to learn now. The others stay here for another day.",
      skipped:
        "Skipped cards never come back on their own. Learn them after all, or put them back.",
    },
    decks: {
      label: "Filter by deck",
      all: "All decks",
    },
    empty: {
      new: "No new card: everything has been sorted.",
      skipped: "No skipped card.",
    },
    list: {
      label: "Cards",
      selectAll: "Select all",
      selected: "selected",
      decisions: {
        learn: "Learn the list",
        skip: "Skip",
        restore: "Back to inbox",
      },
      // Shown after a decision, after the number of cards (forms picked on the client)
      done: {
        learn: {
          one: "card added to your learning list",
          other: "cards added to your learning list",
        },
        skip: { one: "card skipped", other: "cards skipped" },
        restore: { one: "card back in the inbox", other: "cards back in the inbox" },
      },
      error: "Something went wrong. Please try again.",
    },
  },
  review: {
    title: "Review",
    empty: {
      title: "Nothing to review",
      text: "No card is due right now. Pick new cards in the Inbox, or come back later.",
      inbox: "Go to the Inbox",
    },
    // Plain data (no functions): sent to the review session in the browser
    session: {
      progress: "Progress",
      discover: { eyebrow: "New card", cta: "Got it" },
      reveal: "Show answer",
      rate: "How well did you remember it?",
      grades: { AGAIN: "Again", HARD: "Hard", GOOD: "Good", EASY: "Easy" },
      note: "Note",
      listen,
      spaceKey: "Space",
      saveError: "An answer could not be saved. Reload the page to continue.",
      done: {
        title: "Session complete",
        studied: { one: "card studied", other: "cards studied" },
        more: "Keep going",
        home: "Back home",
      },
    },
  },
};

export type Dictionary = typeof en;
