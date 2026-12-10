import { act, renderHook } from "@testing-library/react";
import { type ReactNode, Suspense } from "react";
import { useReviewSession } from "@/hooks/use-review-session";
import { answerCard } from "@/lib/review/actions";
import { finishedCards } from "@/lib/review/finished-cards";
import { dueItem } from "@/tests/helpers/session-items";

const mockRefresh = jest.fn();
jest.mock("next/navigation", () => {
  const router = { refresh: () => mockRefresh() };
  return { useRouter: () => router };
});
jest.mock("@/lib/review/actions", () => ({
  answerCard: jest.fn(async () => ({ ok: true })),
  discoverCard: jest.fn(async () => ({ ok: true })),
}));

type Props = {
  children: ReactNode;
};

const SuspenseWrapper = ({ children }: Props) => <Suspense fallback={null}>{children}</Suspense>;

/** The hook suspends while the scheduler loads, hence the async `act`. */
const renderSession = async () => {
  const initialItems = [dueItem("a"), dueItem("b")];
  return act(async () =>
    renderHook(({ items }) => useReviewSession("en", items), {
      initialProps: { items: initialItems },
      wrapper: SuspenseWrapper,
    }),
  );
};

describe("useReviewSession", () => {
  it("saves each answer without refreshing during the session", async () => {
    const { result } = await renderSession();

    await act(async () => result.current.answer("EASY"));

    expect(answerCard).toHaveBeenCalledWith({
      code: "en",
      userCardId: "a",
      grade: "EASY",
      reps: 3,
    });
    expect(result.current.current?.userCardId).toBe("b");
    expect(mockRefresh).not.toHaveBeenCalled();
  });

  it("counts a card as finished only when it leaves the session", async () => {
    const { result } = await renderSession();
    const before = finishedCards.total();

    // "Again": back in a minute, so it stays in the queue
    await act(async () => result.current.answer("AGAIN"));
    expect(finishedCards.total()).toBe(before);

    await act(async () => result.current.answer("EASY"));
    expect(finishedCards.total()).toBe(before + 1);
  });

  it("refreshes once when the session ends", async () => {
    const { result } = await renderSession();

    await act(async () => result.current.answer("EASY"));
    await act(async () => result.current.answer("EASY"));

    expect(result.current.current).toBeUndefined();
    expect(answerCard).toHaveBeenCalledTimes(2);
    expect(mockRefresh).toHaveBeenCalledTimes(1);
  });

  it("refreshes when the user leaves mid-session", async () => {
    const { result, unmount } = await renderSession();
    await act(async () => result.current.answer("EASY"));

    await act(async () => unmount());

    expect(mockRefresh).toHaveBeenCalledTimes(1);
  });

  it("does not refresh when the user leaves without answering", async () => {
    const { unmount } = await renderSession();

    await act(async () => unmount());

    expect(mockRefresh).not.toHaveBeenCalled();
  });

  it("is up to date again once the server sends a new queue", async () => {
    const { result, rerender } = await renderSession();
    await act(async () => result.current.answer("EASY"));
    expect(result.current.upToDate).toBe(false);

    await act(async () => rerender({ items: [dueItem("c")] }));

    expect(result.current.upToDate).toBe(true);
  });
});
