import { act, fireEvent, render, screen } from "@testing-library/react";
import InstallSection from "@/components/profile/install-section";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { installPromptStore } from "@/lib/pwa/install-prompt-store";

const strings = getDictionary("en").install;
let isStandalone = false;

const prompt = jest.fn(async () => {});

const offerInstall = () => {
  act(() => {
    window.dispatchEvent(Object.assign(new Event("beforeinstallprompt"), { prompt }));
  });
};

const button = () => screen.queryByRole("button", { name: strings.confirm });

beforeEach(() => {
  isStandalone = false;
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: () => ({ matches: isStandalone }),
  });
});

afterEach(() => {
  act(() => installPromptStore.clear());
});

describe("InstallSection", () => {
  it("installs on a click when the browser offers it", async () => {
    render(<InstallSection strings={strings} />);
    expect(button()).not.toBeInTheDocument();

    offerInstall();
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: strings.confirm }));
    });

    expect(prompt).toHaveBeenCalled();
    expect(button()).not.toBeInTheDocument();
  });

  it("is absent in the installed app", () => {
    isStandalone = true;
    render(<InstallSection strings={strings} />);
    offerInstall();

    expect(screen.queryByRole("heading", { name: strings.title })).not.toBeInTheDocument();
  });
});
