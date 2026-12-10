import { render, screen } from "@testing-library/react";
import { StatsTabBadge } from "@/components/navigation/stats-tab-badge";
import { getLanguageStats } from "@/lib/stats/language-stats";

jest.mock("@/lib/stats/language-stats", () => ({ getLanguageStats: jest.fn() }));

const givenCounts = (inbox: number, toReview: number) =>
  jest
    .mocked(getLanguageStats)
    .mockResolvedValue({ countedAt: 1, inbox, toReview, streak: 0, week: [] });

// An async Server Component is a function returning a promise: await it, then render
describe("StatsTabBadge", () => {
  it("shows the counter it was asked for, with its screen-reader wording", async () => {
    givenCounts(4, 7);

    const { container } = render(
      await StatsTabBadge({ code: "en", uiLocale: "en", stat: "toReview" }),
    );

    expect(container).toHaveTextContent("7 items");
    expect(screen.queryByText("4")).not.toBeInTheDocument();
  });

  it("shows nothing at zero", async () => {
    givenCounts(0, 7);

    const { container } = render(
      await StatsTabBadge({ code: "en", uiLocale: "en", stat: "inbox" }),
    );

    expect(container).toBeEmptyDOMElement();
  });
});
