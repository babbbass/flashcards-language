import { act, fireEvent, render, screen } from "@testing-library/react";
import { InboxList } from "@/components/inbox/inbox-list";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { sortInboxCards } from "@/lib/inbox/actions";

jest.mock("@/lib/inbox/actions", () => ({ sortInboxCards: jest.fn() }));

const strings = getDictionary("en").inbox.list;

const renderList = () =>
  render(
    <InboxList
      code="en"
      uiLocale="en"
      view="new"
      cards={[
        {
          id: "card_1",
          term: "hello",
          translation: "bonjour",
          phonetic: null,
          deck: { name: "Greetings", lang: "en" },
        },
      ]}
      showDeck={false}
      nativeLanguage="fr"
      strings={strings}
    />,
  );

const learnButton = () => screen.queryByRole("button", { name: `${strings.decisions.learn} (1)` });

// jsdom has no PointerEvent, which Base UI's checkbox dispatches
beforeAll(() => {
  Object.defineProperty(window, "PointerEvent", { configurable: true, value: MouseEvent });
});

describe("InboxList", () => {
  it("offers the decisions only once a card is ticked", () => {
    renderList();
    expect(screen.queryByRole("button", { name: /\(\d+\)/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("checkbox", { name: "hello" }));

    expect(learnButton()).toBeInTheDocument();
  });

  it("still says what happened once the cards are sorted", async () => {
    jest.mocked(sortInboxCards).mockResolvedValue({ ok: true, count: 1 });
    renderList();
    fireEvent.click(screen.getByRole("checkbox", { name: "hello" }));

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: `${strings.decisions.learn} (1)` }));
    });

    expect(screen.getByRole("status")).toHaveTextContent(`1 ${strings.done.learn.one}`);
    expect(learnButton()).not.toBeInTheDocument();
  });
});
