import { act, render } from "@testing-library/react";
import { ReviewTabBadge } from "@/components/navigation/review-tab-badge";
import { finishedCards } from "@/lib/review/finished-cards";

const badge = (serverWaitingCount: number, serverCountedAt: number) => (
  <ReviewTabBadge
    uiLocale="en"
    code="en"
    serverWaitingCount={serverWaitingCount}
    serverCountedAt={serverCountedAt}
  />
);

describe("ReviewTabBadge", () => {
  it("goes down each time a card is finished", () => {
    const { container } = render(badge(4, 1));

    act(() => finishedCards.add("en"));
    expect(container).toHaveTextContent("3 items");

    act(() => finishedCards.add("en"));
    expect(container).toHaveTextContent("2 items");
  });

  it("takes the server's number again when it counts anew, without subtracting twice", () => {
    const { container, rerender } = render(badge(4, 1));
    act(() => finishedCards.add("en"));

    rerender(badge(3, 2));
    expect(container).toHaveTextContent("3 items");

    act(() => finishedCards.add("en"));
    expect(container).toHaveTextContent("2 items");
  });

  it("ignores the cards finished in another language", () => {
    const { container } = render(badge(4, 1));

    act(() => finishedCards.add("es"));

    expect(container).toHaveTextContent("4 items");
  });

  it("disappears at zero", () => {
    const { container } = render(badge(1, 1));

    act(() => finishedCards.add("en"));

    expect(container).toBeEmptyDOMElement();
  });
});
