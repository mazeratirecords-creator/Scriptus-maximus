import { prisma } from "@canon-lock/database";

async function main() {
  await prisma.revisionProposal.deleteMany();
  await prisma.driftAlert.deleteMany();
  await prisma.driftRule.deleteMany();
  await prisma.storylineSummary.deleteMany();
  await prisma.asset.deleteMany();
  await prisma.scriptFragment.deleteMany();
  await prisma.relationship.deleteMany();
  await prisma.scene.deleteMany();
  await prisma.location.deleteMany();
  await prisma.character.deleteMany();
  await prisma.project.deleteMany();

  const project = await prisma.project.create({
    data: {
      name: "Neon Covenant",
      description:
        "A canon-heavy sci-fi noir pilot about memory theft and inherited guilt.",
      genre: "Sci-Fi Noir",
      formatType: "series",
      tonePreset: "melancholic-threat",
      driftStrictness: "high",
      constitutionText:
        "Keep Mara as the moral center. Never reveal the Covenant's full origin in episode one.",
    },
  });

  const [mara, silas] = await Promise.all([
    prisma.character.create({
      data: {
        projectId: project.id,
        name: "MARA VEIL",
        fullName: "Mara Veil",
        roleType: "Lead",
        speechTone: "Precise, restrained, emotionally compressed",
        primaryMotivation: "Discover who edited her brother's memory",
        internalConflict: "Needs truth but fears what it will make of her",
        cinematicDescription:
          "Late-30s investigator with a stillness that makes every room tense.",
        nonNegotiableCanonRules:
          "Never jokes during an active threat; avoids making promises she cannot keep.",
      },
    }),
    prisma.character.create({
      data: {
        projectId: project.id,
        name: "SILAS WREN",
        fullName: "Silas Wren",
        roleType: "Shadow Ally",
        speechTone: "Warm, improvisational, slightly evasive",
        primaryMotivation:
          "Protect Mara while hiding his role in the archive breach",
        internalConflict: "Loyalty to Mara vs guilt over the cover-up",
        cinematicDescription:
          "Former systems diver with a charismatic ease that thins under pressure.",
      },
    }),
  ]);

  await prisma.driftRule.createMany({
    data: [
      {
        projectId: project.id,
        scope: "character",
        ruleText:
          "Locked character motivations may not be removed or inverted without proposal approval.",
        priority: 10,
      },
      {
        projectId: project.id,
        scope: "scene",
        ruleText:
          "Scene location must reference an existing project location or remain empty.",
        priority: 20,
      },
      {
        projectId: project.id,
        scope: "character",
        ruleText:
          "Non-negotiable canon rules on a locked character are immutable — Aurelius enforces.",
        priority: 15,
      },
      {
        projectId: project.id,
        scope: "tone",
        ruleText:
          "Tone threat weight swings of 40+ points trigger a Driftus warning.",
        priority: 25,
      },
      {
        projectId: project.id,
        scope: "storyline",
        ruleText:
          "Locked storyline summaries may not be rewritten — Aurelius holds the narrative.",
        priority: 12,
      },
      {
        projectId: project.id,
        scope: "project",
        ruleText:
          "AI-generated proposals must pass drift scan before application.",
        priority: 5,
      },
    ],
  });

  await prisma.storylineSummary.create({
    data: {
      projectId: project.id,
      summary:
        "Mara Veil investigates a missing memory record tied to her brother and uncovers a buried conspiracy inside the Rain Archive while her closest ally conceals his part in the breach.",
    },
  });

  console.log("Seeded project:", project.name, project.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
