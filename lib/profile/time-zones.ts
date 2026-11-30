/**
 * IANA time zones ("Europe/Paris"), the ones `Intl` knows. The streak counts days in the
 * user's zone (`@/lib/dates`), so only a zone `Intl` can format with may be saved.
 */
export const isTimeZone = (value: string) => {
  try {
    new Intl.DateTimeFormat("en", { timeZone: value });
    return true;
  } catch {
    // RangeError is how Intl says "unknown time zone": the answer, not a failure to hide
    return false;
  }
};

/**
 * Zones offered by the settings form, sorted. The saved one is always included: older
 * engines leave aliases such as "UTC" out of `supportedValuesOf`.
 */
export const timeZoneOptions = (savedTimeZone: string) => {
  const zones = new Set(Intl.supportedValuesOf("timeZone"));
  zones.add(savedTimeZone);
  return [...zones].toSorted();
};

/** "America/Argentina/Buenos_Aires" → "America/Argentina/Buenos Aires". */
export const timeZoneLabel = (timeZone: string) => timeZone.replaceAll("_", " ");
