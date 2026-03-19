import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GlobalHeader } from "../global-header";

// `vi.mock` factories are hoisted; initialize inside the mock factory.
// eslint-disable-next-line no-var
var mockOpenModal: ReturnType<typeof vi.fn> | undefined;

vi.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // simple stub for Next/Image in tests
    return <img alt={props.alt ?? ""} {...props} />;
  },
}));

vi.mock("@/stores/app-shell.store", () => {
  if (!mockOpenModal) mockOpenModal = vi.fn();
  const state = {
    projectId: undefined as string | undefined,
    setProjectId: vi.fn(),
    openModal: mockOpenModal,
    setActiveTab: vi.fn(),
  };
  return {
    useAppShellStore: (selector: (s: typeof state) => unknown) => selector(state),
  };
});

vi.mock("@/hooks/use-projects", () => ({
  useProjects: () => ({ data: [] }),
}));

describe("GlobalHeader", () => {
  it("opens About modal when logo is clicked", async () => {
    const user = userEvent.setup();

    render(<GlobalHeader />);

    await user.click(screen.getByRole("button", { name: /about scriptus maximus/i }));
    expect(mockOpenModal).toHaveBeenCalledWith("about");
  });
});

