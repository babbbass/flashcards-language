import { act, fireEvent, render, screen } from "@testing-library/react";
import { Suspense } from "react";
import { ReviewSession } from "@/components/review/review-session";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { dueItem } from "@/tests/helpers/session-items";

jest.mock("next/navigation", () => {
  const router = { refresh: () => {} };
  return { useRouter: () => router };
});
jest.mock("@/lib/review/actions", () => ({
  answerCard: jest.fn(async () => ({ ok: true })),
  discoverCard: jest.fn(async () => ({ ok: true })),
}));

const reviewStrings = getDictionary("en").review;
const strings = { ...reviewStrings.session, empty: reviewStrings.empty };

const sessionWith = (items: ReturnType<typeof dueItem>[]) => (
  <Suspense fallback={null}>
    <ReviewSession
      code="en"
      locale="en-GB"
      nativeLanguage="fr"
      direction="FORWARD"
      items={items}
      inboxHref="/en/inbox"
      strings={strings}
    />
  </Suspense>
);

const keepGoing = () => screen.queryByRole("button", { name: new RegExp(strings.done.more) });

describe("ReviewSession", () => {
  it("offers to keep going only once the refreshed queue arrived", async () => {
    const { rerender } = await act(async () => render(sessionWith([dueItem("a")])));

    fireEvent.click(screen.getByRole("button", { name: new RegExp(strings.reveal) }));
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: new RegExp(strings.grades.EASY) }));
    });

    expect(screen.getByText(strings.done.title)).toBeInTheDocument();
    // The old queue still holds the card just answered: it must not be offered again
    expect(keepGoing()).not.toBeInTheDocument();

    await act(async () => rerender(sessionWith([dueItem("b")])));

    expect(keepGoing()).toBeInTheDocument();
  });
});
