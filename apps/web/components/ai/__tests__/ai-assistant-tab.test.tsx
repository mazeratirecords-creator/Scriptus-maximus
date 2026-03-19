import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AIAssistantTab } from "../ai-assistant-tab";

vi.mock("@/stores/app-shell.store", () => ({
  useAppShellStore: (selector: (s: { projectId: string }) => unknown) =>
    selector({
      projectId: "project-1",
    }),
}));

vi.mock("@/hooks/use-project", () => ({
  useProject: () => ({
    data: {
      id: "project-1",
      name: "Test Project",
      description: "Logline",
      storylineSummary: { summary: "Storyline" },
      characters: [],
      relationships: [],
      locations: [],
      scenes: [],
      tones: [],
    },
  }),
}));

const mutateAsync = vi.fn();

vi.mock("@/hooks/use-project-actions", () => ({
  useAiSuggest: () => ({
    isPending: false,
    mutateAsync,
  }),
}));

describe("AIAssistantTab", () => {
  it("shows idle state before any messages", () => {
    render(<AIAssistantTab />);
    expect(
      screen.getByText(/ask a question above to get a canon-first suggestion/i),
    ).toBeInTheDocument();
  });

  it("submits help prompt and shows loading/response states via hook", async () => {
    const user = userEvent.setup();
    mutateAsync.mockResolvedValueOnce({
      status: "ok",
      outputText: "AI answer",
      responseId: "resp-1",
      model: "test-model",
    });

    render(<AIAssistantTab />);

    await user.type(
      screen.getByPlaceholderText(/ask for suggestions/i),
      "Fix this scene",
    );
    await user.click(screen.getByRole("button", { name: /get suggestion/i }));

    await waitFor(() =>
      expect(mutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({ prompt: "Fix this scene" }),
      ),
    );

    // After success, assistant message should be rendered
    await waitFor(() =>
      expect(screen.getByText("AI answer")).toBeInTheDocument(),
    );
  });

  it("shows missing-config error when OPENAI_API_KEY error bubbles up", async () => {
    const user = userEvent.setup();
    mutateAsync.mockRejectedValueOnce(
      new Error("OPENAI_API_KEY must be configured on the server."),
    );

    render(<AIAssistantTab />);

    await user.type(
      screen.getByPlaceholderText(/ask for suggestions/i),
      "Test config error",
    );
    await user.click(screen.getByRole("button", { name: /get suggestion/i }));

    await waitFor(() =>
      expect(
        screen.getByText(/ai is not configured\. add openai_api_key to the api environment\./i),
      ).toBeInTheDocument(),
    );
  });
});

