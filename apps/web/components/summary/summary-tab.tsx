"use client";

import { Card } from "@canon-lock/ui/lib/card";

export function SummaryTab() {
  return (
    <div className="space-y-4">
      <Card className="max-h-[calc(100vh-160px)] overflow-y-auto p-6">
        <div className="space-y-4 text-sm leading-relaxed text-neutral-200">
          <div>
            <h2 className="text-xl font-semibold">
              Scriptus Maximus AI v7.0 — Application Summary
            </h2>
          </div>

          <p>
            <strong>Scriptus Maximus AI v7.0</strong> is a full-scale script
            development and canon-control platform built for writers,
            directors, producers, and story architects who need more than a
            text editor. It is designed to help users create, organize,
            protect, revise, and expand screenplay projects without losing
            structural integrity. The platform combines screenplay writing
            tools, canon management, prompt-based AI generation, drift
            detection, story organization, character development, storyboard
            support, and visual asset generation into one controlled system.
          </p>

          <p>
            At its core, Scriptus Maximus AI v7.0 is built to solve one of the
            biggest problems in AI-assisted script writing: <strong>drift</strong>.
            Drift is any unintended change that happens when revising or
            expanding a project. That includes altered character relationships,
            weakened continuity, shortened descriptions, tone inconsistency,
            scene contradictions, missing details, broken callbacks, flattened
            dialogue, and loss of previously established canon. Instead of
            treating writing as one long unstable document, the platform treats
            a script as a structured story system made up of connected objects:
            characters, relationships, locations, scenes, tones, script
            fragments, storylines, and rules. This allows revisions to be
            controlled, compared, approved, and tracked before they become part
            of the master project.
          </p>

          <p>
            The user should expect <strong>a more disciplined and protected
            writing environment</strong> than ordinary screenplay software.
            Scriptus Maximus AI v7.0 is not built to casually rewrite
            everything at once. It is built to let the user work in layers. A
            writer can create a project from scratch, generate a project
            framework from an AI prompt, build a storyline summary, create
            character profiles, define relationships, establish locations,
            write scenes, assemble screenplay fragments, run drift scans, and
            export drafts—all while keeping the project structurally stable.
          </p>

          <h3 className="pt-2 text-lg font-semibold">Core Platform Purpose</h3>
          <p>The platform’s purpose is to help the user:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>develop scripts with stronger continuity</li>
            <li>organize screenplay projects at a deeper structural level</li>
            <li>use AI without surrendering control of canon</li>
            <li>generate project and character structures quickly from prompts</li>
            <li>
              protect story logic, emotional tone, and character identity during
              revision
            </li>
            <li>assemble scripts from controlled story components</li>
            <li>support storyboard and visual planning</li>
            <li>create exportable writing assets for outside production use</li>
          </ul>

          <h3 className="pt-2 text-lg font-semibold">
            What the User Should Expect
          </h3>
          <p>A user working inside Scriptus Maximus AI v7.0 should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>a project-based writing environment</li>
            <li>modular story control instead of one unstable text block</li>
            <li>
              AI assistance that generates proposals instead of uncontrolled
              overwrites
            </li>
            <li>strong tools for character and relationship development</li>
            <li>scene planning and storyboard support</li>
            <li>script assembly and Fountain export</li>
            <li>prompt-based generation for projects, characters, and scenes</li>
            <li>visual/image generation tied to story objects</li>
            <li>revision comparison and drift reports</li>
            <li>
              an architecture that supports both creativity and discipline
            </li>
          </ul>

          <p>
            The platform is especially useful for users who have experienced the
            common AI writing problem where one correction causes a new mistake
            somewhere else. Scriptus Maximus AI v7.0 is designed to reduce that
            problem by making every important revision pass through comparison,
            dependency checking, and drift analysis.
          </p>

          <h3 className="pt-2 text-lg font-semibold">
            Main Application Functions
          </h3>

          <h4 className="font-semibold">1. Project Creation and Management</h4>
          <p>
            The application allows users to create, load, duplicate, archive,
            import, and export projects. Each project serves as a full story
            container with its own summary, canon, characters, scenes, tones,
            and script materials. Users can begin with a blank project or
            generate a structured project from a pasted AI prompt.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>easy setup of new screenplay projects</li>
            <li>project switching without losing structure</li>
            <li>support for multiple scripts in one environment</li>
            <li>sample-project loading for testing and learning</li>
            <li>import/export options for backup and transfer</li>
          </ul>

          <h4 className="pt-2 font-semibold">
            2. Canon and Story Constitution Management
          </h4>
          <p>
            The platform includes a canon management layer where the user can
            define the non-negotiable truths of the story: what the project is,
            what the world is, what the emotional thesis is, what the visual
            rules are, and what cannot drift. This acts as the governing
            constitution of the project.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>a central place to define story law</li>
            <li>stronger continuity through locked rules</li>
            <li>protection against accidental story mutation</li>
            <li>the ability to formalize what must remain true</li>
          </ul>

          <h4 className="pt-2 font-semibold">3. Character Profile System</h4>
          <p>
            Scriptus Maximus AI v7.0 includes a deep character module. Each
            character can hold both practical and cinematic data: name, age,
            background, voice, traits, motivations, flaws, public and private
            self, signature wardrobe, energy, featured scenes, arc, and canon
            notes. Users can also generate character profiles by pasting prompts
            into the platform.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>rich character organization</li>
            <li>faster creation of full profiles from prompts</li>
            <li>easier maintenance of character consistency</li>
            <li>
              better tracking of how a character functions in the story
            </li>
            <li>improved continuity during revisions</li>
          </ul>

          <h4 className="pt-2 font-semibold">4. Relationship Tracking</h4>
          <p>
            Relationships are stored as their own controlled objects, not hidden
            inside general notes. The platform tracks who knows who, how they
            are connected, what hidden pressures exist, where loyalty stands,
            where humor exists, where conflict exists, and how relationships
            affect scenes.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>less confusion in large casts</li>
            <li>fewer relationship contradictions</li>
            <li>stronger scene logic</li>
            <li>
              easier detection when revisions disrupt social structure
            </li>
          </ul>

          <h4 className="pt-2 font-semibold">5. Location Management</h4>
          <p>
            Locations can be treated as structured story objects with their own
            descriptions, visual identity, story purpose, associated scenes,
            atmosphere, and non-negotiable details. This makes visual and
            screenplay continuity stronger.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>clearer world-building</li>
            <li>better setting continuity</li>
            <li>
              more organized location references for writing and visuals
            </li>
          </ul>

          <h4 className="pt-2 font-semibold">
            6. Scene and Storyboard System
          </h4>
          <p>
            The platform includes scene cards and storyboard logic. Scenes are
            not just text—they are structured units with number, purpose, title,
            location, characters present, emotional purpose, comedic function,
            reveals, callbacks, and notes. The storyboard view allows users to
            see the project visually as an organized grid of scenes.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>stronger scene planning</li>
            <li>easier story structure management</li>
            <li>visual understanding of screenplay flow</li>
            <li>better control of pacing and continuity</li>
          </ul>

          <h4 className="pt-2 font-semibold">
            7. Script Fragment and Screenplay Assembly
          </h4>
          <p>
            Instead of forcing every draft into one long unstable rewrite chain,
            the app supports script fragments linked to scenes. These fragments
            can be assembled into a larger screenplay draft. The system can then
            export the screenplay in Fountain format for use in screenplay
            software.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>more stable drafting workflow</li>
            <li>scene-by-scene or fragment-by-fragment building</li>
            <li>less risk of full-draft collapse during changes</li>
            <li>exportable screenplay output</li>
          </ul>

          <h4 className="pt-2 font-semibold">
            8. Storyline Summary Management
          </h4>
          <p>
            The storyline summary acts as a major AI anchor. It is the
            project’s high-level narrative explanation and can be saved,
            revised, compared, and locked. AI tools within the platform use it
            as one of the major references for future generation.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>a strong narrative center</li>
            <li>better AI alignment with actual story intent</li>
            <li>easier control over project direction</li>
          </ul>

          <h4 className="pt-2 font-semibold">9. AI Prompt Studio</h4>
          <p>
            The platform includes a structured AI generation environment where
            prompts can be pasted for full project generation, character
            generation, scene generation, and rewrite proposals. Instead of
            forcing the user to manually restructure every AI output, the app
            turns prompt results into organized drafts and candidate objects.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>faster development from existing prompt material</li>
            <li>more organized AI workflow</li>
            <li>less chaos from copy-paste generation</li>
            <li>easier conversion from prompt to project structure</li>
          </ul>

          <h4 className="pt-2 font-semibold">10. AI Assistant Integration</h4>
          <p>
            Scriptus Maximus AI v7.0 includes full integrated AI assistance
            through the platform back end. In production use, the platform is
            designed so standard users do not need to manage API keys manually.
            AI can be used for suggestions, project help, revisions, dialogue
            support, generation tasks, and structured writing assistance.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>AI help without leaving the app</li>
            <li>project-aware suggestions</li>
            <li>context-aware dialogue generation</li>
            <li>less manual friction during writing</li>
          </ul>

          <h4 className="pt-2 font-semibold">11. AI Dialogue Console</h4>
          <p>
            The platform supports conversational AI interaction tied to project
            context. Users can ask for help with scenes, character behavior,
            rewrite direction, or dialogue and receive AI-assisted responses
            without leaving the platform.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>interactive brainstorming</li>
            <li>faster refinement of writing problems</li>
            <li>on-demand creative and structural support</li>
          </ul>

          <h4 className="pt-2 font-semibold">12. Drift Detection Engine</h4>
          <p>
            This is one of the platform’s defining systems. Drift detection
            scans changes for omitted details, compressed descriptions, broken
            relationships, continuity contradictions, canon violations,
            dependency conflicts, tone shifts, and critical structural changes.
            Changes can be classified as pass, warning, blocked, or overridden.
            This gives the user a chance to review revisions before damage
            becomes permanent.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>greater confidence during revision</li>
            <li>less silent damage to story structure</li>
            <li>clearer awareness of what changed and why it matters</li>
            <li>improved protection against AI overreach</li>
          </ul>

          <h4 className="pt-2 font-semibold">
            13. Proposal-Based Revision Workflow
          </h4>
          <p>
            Instead of blindly rewriting the master, the platform creates{" "}
            <strong>proposals</strong>. The user can compare before/after
            states, inspect diffs, review drift warnings, and approve or reject
            changes. This protects the project from unstable updates.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>safer revision workflow</li>
            <li>more control over every change</li>
            <li>fewer unintended losses during rewriting</li>
          </ul>

          <h4 className="pt-2 font-semibold">
            14. Related Items and Dependency Mapping
          </h4>
          <p>
            When an object changes, the platform can show what other parts of
            the project are affected. For example, a character change may
            affect scenes, relationships, locations, or script fragments.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>better understanding of structural consequences</li>
            <li>less accidental breakage across the project</li>
            <li>more intelligent editing decisions</li>
          </ul>

          <h4 className="pt-2 font-semibold">15. Tones System</h4>
          <p>
            The application lets the user define tone objects and tone rules. A
            project can formally record how humor, threat, realism, emotion, and
            language should behave. These tones can then be attached to scenes
            or used as writing controls.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>more consistent tone across the script</li>
            <li>less flattening of emotional or comedic identity</li>
            <li>better scene-level control</li>
          </ul>

          <h4 className="pt-2 font-semibold">
            16. Image Generation and Visual Asset Support
          </h4>
          <p>
            The platform includes integrated image generation so users can
            create project artwork, character images, location concepts,
            posters, or other story visuals. These generated assets can be
            attached to projects and objects.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>visual support without leaving the platform</li>
            <li>stronger alignment between writing and visual identity</li>
            <li>
              faster creation of supporting material for development and pitch
              work
            </li>
          </ul>

          <h4 className="pt-2 font-semibold">17. Marketing and Asset Tools</h4>
          <p>
            The platform can support project artwork, QR-linked materials,
            taglines, asset descriptions, and visual consistency systems. This
            extends the script platform into development packaging and
            presentation support.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              easier organization of promotional and presentation assets
            </li>
            <li>
              better consistency between the script and its public-facing
              materials
            </li>
          </ul>

          <h4 className="pt-2 font-semibold">
            18. Export / Import and Snapshot Management
          </h4>
          <p>
            Projects can be exported, imported, and saved in snapshots. This
            allows users to back up work, move projects between systems, and
            restore earlier states if a draft or revision path goes wrong.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>safer project storage</li>
            <li>less fear of destructive editing</li>
            <li>easier recovery from unwanted revisions</li>
          </ul>

          <h4 className="pt-2 font-semibold">
            19. Resources and Tutorial System
          </h4>
          <p>
            The app includes guided learning resources, tutorial steps,
            screenplay format references, structure help, and internal
            documentation links. This helps new users learn the workflow without
            having to guess how the system is supposed to be used.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>faster onboarding</li>
            <li>less confusion about features</li>
            <li>better use of the platform’s more advanced systems</li>
          </ul>

          <h4 className="pt-2 font-semibold">
            20. Systems Check and Environment Validation
          </h4>
          <p>
            The application includes a systems check that can validate whether
            core platform features are working: storage, interface health,
            desktop bridge/API access, and related services.
          </p>
          <p className="font-semibold">What the user should expect:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>easier troubleshooting</li>
            <li>faster detection of environment problems</li>
            <li>more confidence that the platform is functioning correctly</li>
          </ul>

          <h3 className="pt-4 text-lg font-semibold">
            Overall User Experience
          </h3>
          <p>
            A writer using Scriptus Maximus AI v7.0 should expect the platform
            to feel like a <strong>disciplined writing studio</strong>, not just
            a blank page. It is meant to help the user think structurally,
            preserve story integrity, and use AI without letting AI quietly
            damage the project. It supports both creative generation and strict
            control.
          </p>
          <p>
            For users building large, emotionally layered,
            continuity-sensitive projects, the platform should feel
            significantly more secure than ordinary prompt-and-rewrite
            workflows. It is especially suited for users who need strong canon
            preservation, AI-driven assistance with safeguards, modular
            screenplay construction, structured character and scene
            development, and production-minded project organization.
          </p>

          <h3 className="pt-4 text-lg font-semibold">Final Summary</h3>
          <p>
            <strong>Scriptus Maximus AI v7.0</strong> is a screenplay and
            story-control platform built to help users create scripts with more
            depth, more continuity, more protection, and better AI support. It
            combines structured story management, AI generation, drift
            detection, screenplay assembly, character systems, storyboard
            planning, and asset creation into one environment. The user should
            expect a platform that helps them write more intelligently, revise
            more safely, and preserve the truth of their story while still
            moving fast.
          </p>
        </div>
      </Card>
    </div>
  );
}

