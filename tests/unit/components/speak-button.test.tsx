import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import SpeakButton from "@/components/cards/speak-button";

const speak = jest.fn();
const cancel = jest.fn();
const play = jest.fn<Promise<void>, []>();
const createAudio = jest.fn((_source: string) => ({ play, pause: jest.fn() }));

class FakeUtterance {
  lang = "";
  text: string;

  constructor(text: string) {
    this.text = text;
  }
}

const tapListen = () => {
  render(<SpeakButton cardId="card-1" part="term" text="Hola" code="es" label="Listen" />);
  fireEvent.click(screen.getByRole("button", { name: "Listen" }));
};

describe("SpeakButton", () => {
  beforeEach(() => {
    Object.assign(window, {
      Audio: createAudio,
      speechSynthesis: { speak, cancel, getVoices: () => [] },
      SpeechSynthesisUtterance: FakeUtterance,
    });
  });
  afterEach(() => jest.clearAllMocks());

  it("plays the generated audio of the card", async () => {
    play.mockResolvedValue(undefined);

    tapListen();

    expect(createAudio).toHaveBeenCalledWith("/api/speech?card=card-1&part=term");
    await waitFor(() => expect(play).toHaveBeenCalled());
    expect(speak).not.toHaveBeenCalledWith(expect.objectContaining({ text: "Hola" }));
  });

  it("unlocks the browser's voice silently during the tap, for iOS", () => {
    play.mockResolvedValue(undefined);

    tapListen();

    expect(speak).toHaveBeenCalledWith(expect.objectContaining({ text: " ", volume: 0 }));
  });

  it("falls back to the browser's voice when there is no audio", async () => {
    play.mockRejectedValue(new Error("503"));

    tapListen();

    await waitFor(() =>
      expect(speak).toHaveBeenCalledWith(expect.objectContaining({ text: "Hola", lang: "es-ES" })),
    );
  });
});
