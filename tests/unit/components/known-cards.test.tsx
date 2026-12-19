import { render, screen } from "@testing-library/react";
import { KnownCards } from "@/components/home/known-cards";

describe("KnownCards", () => {
  it("shows the total and one count per category", () => {
    render(<KnownCards uiLocale="fr" levels={{ AGAIN: 2, HARD: 1, GOOD: 5, EASY: 3 }} />);

    expect(screen.getByRole("heading", { name: "9 cartes connues" })).toBeInTheDocument();
    expect(screen.getByText("sur 11 cartes étudiées")).toBeInTheDocument();
    expect(screen.getAllByRole("term").map(({ textContent }) => textContent)).toEqual([
      "À revoir",
      "Difficiles",
      "Bien connues",
      "Faciles",
    ]);
    expect(screen.getAllByRole("definition").map(({ textContent }) => textContent)).toEqual([
      "2",
      "1",
      "5",
      "3",
    ]);
  });

  it("explains itself before the first review", () => {
    render(<KnownCards uiLocale="en" levels={{ AGAIN: 0, HARD: 0, GOOD: 0, EASY: 0 }} />);

    expect(screen.getByText(/after their first review/)).toBeInTheDocument();
    expect(screen.queryByRole("term")).not.toBeInTheDocument();
  });
});
