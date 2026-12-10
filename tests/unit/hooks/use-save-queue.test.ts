import { act, renderHook } from "@testing-library/react";
import { useSaveQueue } from "@/hooks/use-save-queue";
import { deferredSave } from "@/tests/helpers/deferred";

const mockRefresh = jest.fn();
jest.mock("next/navigation", () => {
  const router = { refresh: () => mockRefresh() };
  return { useRouter: () => router };
});

const renderQueue = () =>
  renderHook(({ serverData }) => useSaveQueue(serverData), {
    initialProps: { serverData: ["first"] },
  });

/** Lets the queued promises run. */
const flush = () => act(async () => {});

describe("useSaveQueue", () => {
  it("does not refresh when nothing was saved", async () => {
    const { result } = renderQueue();

    act(() => result.current.sync());
    await flush();

    expect(mockRefresh).not.toHaveBeenCalled();
  });

  it("sends saves one at a time, in order", async () => {
    const { result } = renderQueue();
    const first = deferredSave();
    const second = deferredSave();

    act(() => {
      result.current.save(first.send);
      result.current.save(second.send);
    });
    await flush();

    expect(first.send).toHaveBeenCalledTimes(1);
    expect(second.send).not.toHaveBeenCalled();

    await act(async () => first.resolve({ ok: true }));

    expect(second.send).toHaveBeenCalledTimes(1);
  });

  it("never refreshes on a save alone", async () => {
    const { result } = renderQueue();

    await act(async () => result.current.save(async () => ({ ok: true })));

    expect(mockRefresh).not.toHaveBeenCalled();
  });

  it("refreshes once, only after the pending saves are done", async () => {
    const { result } = renderQueue();
    const first = deferredSave();
    const second = deferredSave();

    act(() => {
      result.current.save(first.send);
      result.current.save(second.send);
      result.current.sync();
      result.current.sync();
    });
    await act(async () => first.resolve({ ok: true }));

    expect(mockRefresh).not.toHaveBeenCalled();
    expect(result.current.saving).toBe(true);

    await act(async () => second.resolve({ ok: true }));

    expect(mockRefresh).toHaveBeenCalledTimes(1);
    expect(result.current.saving).toBe(false);
  });

  it("leaves a save queued after a sync to the next one", async () => {
    const { result } = renderQueue();
    const first = deferredSave();
    const second = deferredSave();

    act(() => {
      result.current.save(first.send);
      result.current.sync();
      result.current.save(second.send);
    });
    await act(async () => first.resolve({ ok: true }));

    expect(mockRefresh).not.toHaveBeenCalled();

    await act(async () => second.resolve({ ok: true }));
    await act(async () => result.current.sync());

    expect(mockRefresh).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["is refused", async () => ({ ok: false })],
    [
      "throws",
      async () => {
        throw new Error("network down");
      },
    ],
  ])("reports a save that %s and carries on", async (_outcome, failingSave) => {
    const { result } = renderQueue();
    const next = jest.fn(async () => ({ ok: true }));

    await act(async () => {
      result.current.save(failingSave);
      result.current.save(next);
    });

    expect(result.current.failed).toBe(true);
    expect(next).toHaveBeenCalled();
  });

  it("treats the server data as outdated until new data arrives", async () => {
    const { result, rerender } = renderQueue();
    expect(result.current.upToDate).toBe(true);

    await act(async () => result.current.save(async () => ({ ok: true })));
    expect(result.current.upToDate).toBe(false);

    rerender({ serverData: ["refreshed"] });
    expect(result.current.upToDate).toBe(true);
  });
});
