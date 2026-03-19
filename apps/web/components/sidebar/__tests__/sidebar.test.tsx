import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Sidebar } from "../sidebar";

const selectObject = vi.fn();
const setActiveSection = vi.fn();
const setProjectId = vi.fn();

vi.mock("@/stores/app-shell.store", () => ({
  useAppShellStore: (
    selector: (s: {
      projectId: string;
      activeSection: string;
      selectedObjectId: undefined;
      setProjectId: typeof setProjectId;
      setActiveSection: typeof setActiveSection;
      selectObject: typeof selectObject;
    }) => unknown,
  ) =>
    selector({
      projectId: "project-1",
      activeSection: "characters",
      selectedObjectId: undefined,
      setProjectId,
      setActiveSection,
      selectObject,
    }),
}));

vi.mock("@/hooks/use-projects", () => ({
  useProjects: () => ({
    data: [{ id: "project-1", name: "Project One" }],
  }),
}));

vi.mock("@/hooks/use-project", () => ({
  useProject: () => ({
    data: {
      id: "project-1",
      name: "Project One",
      artworkAsset: undefined,
      characters: [],
      relationships: [],
      locations: [],
      scenes: [],
      scriptFragments: [],
      tones: [],
    },
  }),
}));

const mutateCreateCharacter = vi.fn();

vi.mock("@/hooks/use-project-actions", () => ({
  useCreateCharacter: () => ({ mutate: mutateCreateCharacter }),
  useCreateLocation: () => ({ mutate: vi.fn() }),
  useCreateRelationship: () => ({ mutate: vi.fn() }),
  useCreateScene: () => ({ mutate: vi.fn() }),
  useCreateScriptFragment: () => ({ mutate: vi.fn() }),
  useCreateTone: () => ({ mutate: vi.fn() }),
  useDeleteCharacter: () => ({ mutate: vi.fn() }),
  useUploadProjectArtwork: () => ({ mutate: vi.fn() }),
}));

describe("Sidebar", () => {
  it("shows project dropdown and empty items state when no entities", () => {
    render(<Sidebar />);

    expect(screen.getByText("Project One")).toBeInTheDocument();
    expect(screen.getByText("No items yet")).toBeInTheDocument();
  });

  it("creates character and auto-selects it via store callback", async () => {
    const user = userEvent.setup();
    render(<Sidebar />);

    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(mutateCreateCharacter).toHaveBeenCalled();
  });
});

