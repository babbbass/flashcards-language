import { useSyncExternalStore } from "react";

const deviceTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

// The device's zone does not change while the page is open: nothing to subscribe to
const subscribe = () => () => {};

/** Time zone of this device ("Europe/Madrid"), or null during the server render. */
export const useDeviceTimeZone = () =>
  useSyncExternalStore<string | null>(subscribe, deviceTimeZone, () => null);
