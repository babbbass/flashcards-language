import { fireEvent, render, screen } from "@testing-library/react";
import { ReviewCard } from "@/components/review/review-card";
import type { Direction } from "@/generated/prisma/enums";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const strings = getDictionary("en").review.session;

const card = {
  id: "card-1",
  term: "Schedule",
  translation: "Emploi du temps",
  phonetic: null,
  example: "School timetable",
  exampleTranslation: "Emploi du temps scolaire",
  note: null,
};

const renderCard = (direction: Direction) =>
  render(
    <ReviewCard
      card={card}
      direction={direction}
      code="en"
      nativeLanguage="fr"
      locale="en-GB"
      now={new Date("2026-12-10T12:00:00Z")}
      intervals={[]}
      strings={strings}
      onAnswer={() => {}}
    />,
  );

const reveal = () =>
  fireEvent.click(screen.getByRole("button", { name: new RegExp(strings.reveal) }));

const studied = [card.term, card.example];
const native = [card.translation, card.exampleTranslation];

describe("ReviewCard", () => {
  it.each([
    ["FORWARD", studied, native],
    ["REVERSE", native, studied],
  ] as const)(
    "%s: asks with one language, then answers with the other",
    (direction, asked, answered) => {
      renderCard(direction);

      for (const text of asked) {
        expect(screen.getByText(text)).toBeInTheDocument();
      }
      for (const text of answered) {
        expect(screen.queryByText(text)).not.toBeInTheDocument();
      }

      reveal();

      for (const text of [...asked, ...answered]) {
        expect(screen.getByText(text)).toBeInTheDocument();
      }
    },
  );
});
