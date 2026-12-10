/** Whether the page runs as the installed app rather than in a browser tab. */
export const isInstalledApp = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  // Safari on iOS
  ("standalone" in navigator && navigator.standalone === true);

/** iOS has no install event: the user adds the app from the Share menu. */
export const isIos = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  // iPadOS introduces itself as a Mac, but a Mac has no touch screen
  (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
