import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AboutModal } from "../about-modal";

describe("AboutModal", () => {
  it("renders Scriptus Maximus branding and descriptor", () => {
    const onClose = vi.fn();
    render(<AboutModal onClose={onClose} />);

    expect(screen.getByText("Scriptus Maximus")).toBeInTheDocument();
    // version information is rendered in multiple places; assert substring
    expect(screen.getAllByText(/7\.01631/).length).toBeGreaterThan(0);
    expect(
      screen.getByText(
        "AI-powered script development, canon control, storyboard planning, and screenplay workflow platform.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Developed by Hughes Technologies Inc."),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Copyright © 2026 Hughes Technologies Inc. All rights reserved.",
      ),
    ).toBeInTheDocument();
  });

  it("closes when Close button is clicked", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<AboutModal onClose={onClose} />);

    await user.click(screen.getByRole("button", { name: /close about/i }));
    expect(onClose).toHaveBeenCalled();
  });
});

