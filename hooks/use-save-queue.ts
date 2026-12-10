import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";

/**
 * Saves sent one after the other in the background. The actions behind them do not re-render
 * the server (that would cost a full page of queries per save): `sync` does it once, after the
 * last pending save, when the caller needs fresh data.
 *
 * `serverData` is the data currently rendered by the server: it counts as outdated from the
 * first save until a new one arrives.
 */
export const useSaveQueue = <ServerData>(serverData: ServerData) => {
  const router = useRouter();
  const [pending, setPending] = useState(0);
  const [failed, setFailed] = useState(false);
  const [outdatedData, setOutdatedData] = useState<{ value: ServerData } | null>(null);
  const queue = useRef(Promise.resolve());
  const unsynced = useRef(false);
  const unsent = useRef(0);

  const save = (send: () => Promise<{ ok: boolean }>) => {
    unsynced.current = true;
    unsent.current += 1;
    setOutdatedData({ value: serverData });
    setPending((count) => count + 1);
    queue.current = queue.current.then(async () => {
      try {
        const { ok } = await send();
        if (!ok) {
          setFailed(true);
        }
      } catch {
        // Network or server failure: the caller shows the error, nothing is silently lost
        setFailed(true);
      } finally {
        unsent.current -= 1;
        setPending((count) => count - 1);
      }
    });
  };

  /**
   * Refreshes the page (badges included) if something was saved since the last time. A save
   * queued after this call is left to the next one: refreshing now would miss it.
   */
  const sync = useCallback(() => {
    queue.current = queue.current.then(() => {
      if (unsynced.current && unsent.current === 0) {
        unsynced.current = false;
        router.refresh();
      }
    });
  }, [router]);

  return {
    save,
    sync,
    saving: pending > 0,
    failed,
    upToDate: outdatedData?.value !== serverData,
  };
};
