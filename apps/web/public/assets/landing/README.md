# Landing / Marketing Assets

Images for the Scriptus Maximus landing page and marketing materials.

## Files

- **scriptus-maximus-dashboard-marble.png** — Roman marble–styled dashboard UI mockup. Matches the actual app layout (header, sidebar, main tabs, Summary card).

## Usage in code

Reference from Next.js pages or components:

```tsx
<Image
  src="/assets/landing/scriptus-maximus-dashboard-marble.png"
  alt="Scriptus Maximus dashboard"
  width={1200}
  height={750}
/>
```

Or as a background:

```tsx
<div
  style={{
    backgroundImage: "url(/assets/landing/scriptus-maximus-dashboard-marble.png)",
    backgroundSize: "cover",
  }}
/>
```

## Is this UI achievable?

Yes. The mockup reflects the real app structure:

- **Header**: `GlobalHeader` — logo, New project, Create from prompt, App tools, status pills
- **Sidebar**: `Sidebar` — Projects, artwork, Characters/Relationships/Locations/Scenes/Script/Tones, Add/Duplicate
- **Main**: `MainTabs` — Summary, Workspace, Storyboard, Screenplay, Storyline, AI Assistant, Resources
- **Summary tab**: `SummaryTab` — Project summary card with name, logline, storyline

The Roman marble look can be approximated with CSS (gradients, borders, shadows) and optional texture overlays.
