const STORAGE_KEY = "install-dismissed-at";
const SNOOZE_IN_MILLISECONDS = 15 * 24 * 60 * 60 * 1000;

/** Whether the user closed the install pop-up recently, on this device. */
export const isInstallSnoozed = () => {
  const dismissedAt = Number(window.localStorage.getItem(STORAGE_KEY));
  return dismissedAt > 0 && Date.now() - dismissedAt < SNOOZE_IN_MILLISECONDS;
};

export const snoozeInstall = () => {
  window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
};
