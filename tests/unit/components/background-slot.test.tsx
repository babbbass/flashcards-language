import { render, screen } from "@testing-library/react";
import { BackgroundSlot } from "@/components/background-slot";

const Broken = (): never => {
  throw new Error("database unreachable");
};

describe("BackgroundSlot", () => {
  it("renders its content", () => {
    render(
      <BackgroundSlot>
        <span>12</span>
      </BackgroundSlot>,
    );

    expect(screen.getByText("12")).toBeInTheDocument();
  });

  it("stays empty when its content fails, without taking the page down", () => {
    // React logs caught errors: expected here
    jest.spyOn(console, "error").mockImplementation(() => {});

    render(
      <main>
        <p>page content</p>
        <BackgroundSlot>
          <Broken />
        </BackgroundSlot>
      </main>,
    );

    expect(screen.getByRole("main")).toHaveTextContent(/^page content$/);
    jest.restoreAllMocks();
  });
});
