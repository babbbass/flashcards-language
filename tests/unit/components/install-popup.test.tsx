import { act, fireEvent, render, screen } from "@testing-library/react";
import InstallPopup from "@/components/pwa/install-popup";
import { INSTALL_OFFER_DELAY_IN_MILLISECONDS } from "@/hooks/use-install-offer";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { installPromptStore } from "@/lib/pwa/install-prompt-store";

let mockSegments: string[] = [];
jest.mock("next/navigation", () => ({ useSelectedLayoutSegments: () => mockSegments }));

const strings = getDictionary("en").install;
let isStandalone = false;

const prompt = jest.fn(async () => {});

/** What Chrome does when the app can be installed. */
const offerInstall = () => {
  act(() => {
    window.dispatchEvent(Object.assign(new Event("beforeinstallprompt"), { prompt }));
  });
};

const waitForTheOffer = () => {
  act(() => {
    jest.advanceTimersByTime(INSTALL_OFFER_DELAY_IN_MILLISECONDS);
  });
};

const popup = () => screen.queryByRole("dialog", { name: strings.title });

beforeEach(() => {
  jest.useFakeTimers();
  window.localStorage.clear();
  mockSegments = [];
  isStandalone = false;
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: () => ({ matches: isStandalone }),
  });
});

afterEach(() => {
  act(() => installPromptStore.clear());
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe("InstallPopup", () => {
  it("offers to install after a moment, and installs on a click", async () => {
    render(<InstallPopup strings={strings} />);
    offerInstall();
    expect(popup()).not.toBeInTheDocument();

    waitForTheOffer();
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: strings.confirm }));
    });

    expect(prompt).toHaveBeenCalled();
    expect(popup()).not.toBeInTheDocument();
  });

  it("stays away for a while once the user says later", () => {
    const { unmount } = render(<InstallPopup strings={strings} />);
    offerInstall();
    waitForTheOffer();
    fireEvent.click(screen.getByRole("button", { name: strings.later }));
    expect(popup()).not.toBeInTheDocument();
    unmount();

    render(<InstallPopup strings={strings} />);
    offerInstall();
    waitForTheOffer();

    expect(popup()).not.toBeInTheDocument();
  });

  it("asks again 15 days later", () => {
    const { unmount } = render(<InstallPopup strings={strings} />);
    offerInstall();
    waitForTheOffer();
    fireEvent.click(screen.getByRole("button", { name: strings.later }));
    unmount();
    jest.setSystemTime(Date.now() + 15 * 24 * 60 * 60 * 1000);

    render(<InstallPopup strings={strings} />);
    offerInstall();
    waitForTheOffer();

    expect(popup()).toBeInTheDocument();
  });

  it("says nothing in the installed app", () => {
    isStandalone = true;
    render(<InstallPopup strings={strings} />);
    offerInstall();
    waitForTheOffer();

    expect(popup()).not.toBeInTheDocument();
  });

  it.each([[["review"]], [["inbox"]], [["decks", "new"]]])(
    "stays out of the way on the segments %j",
    (segments) => {
      mockSegments = segments;
      render(<InstallPopup strings={strings} />);
      offerInstall();
      waitForTheOffer();

      expect(popup()).not.toBeInTheDocument();
    },
  );

  it("explains how to install on iOS", () => {
    jest.spyOn(navigator, "userAgent", "get").mockReturnValue("iPhone");
    render(<InstallPopup strings={strings} />);
    waitForTheOffer();

    expect(screen.getByText(strings.iosSteps.add)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: strings.confirm })).not.toBeInTheDocument();
  });
});
