import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "About", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Resources", href: "/dashboard" },
  { label: "Contact", href: "#" },
];

const FEATURES = [
  {
    title: "Canon Control",
    description:
      "Lock your story canon and protect continuity across every draft, revision, and collaboration.",
    icon: "/ui/aurelius/canon-lock.svg",
  },
  {
    title: "Drift Detection",
    description:
      "AI-powered monitoring that flags character, timeline, and plot inconsistencies before they ship.",
    icon: "/ui/driftus/corrupted-sigil.svg",
  },
  {
    title: "AI Assistant",
    description:
      "Get intelligent suggestions for dialogue, scene structure, and story arcs grounded in your canon.",
    icon: "/ui/aurelius/advisory-badge.svg",
  },
  {
    title: "Storyboard",
    description:
      "Visual scene planning with beat sheets, shot references, and structured screenplay output.",
    icon: "/ui/icons/scroll.svg",
  },
];

const SIDEBAR_LINKS = [
  "Manuscripts",
  "Calligraphy",
  "Engraving",
  "Design",
  "Resources",
];

export default function HomePage() {
  return (
    <div className="sm-shell relative overflow-hidden">
      <div className="sm-texture-marble pointer-events-none absolute inset-0 z-0 opacity-[0.03]" />

      {/* ── Top Nav Bar ── */}
      <nav className="sm-landing-nav relative z-20">
        <div className="flex items-center gap-3">
          <Image
            src="/assets/roman/logo/roman-crest.png"
            alt="Scriptus Maximus"
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg object-contain"
            priority
          />
          <span className="font-roman text-sm font-semibold tracking-[0.2em] uppercase text-[var(--sm-accent-gold)]">
            Scriptus Maximus
          </span>
        </div>
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className="sm-landing-nav-link">
              {link.label}
            </Link>
          ))}
        </div>
        <Link href="/dashboard" className="sm-button sm-button-primary sm-button-sm md:hidden">
          Dashboard
        </Link>
      </nav>

      {/* ── Hero Section ── */}
      <div className="relative z-10 flex flex-col items-center px-6 pb-16 pt-20 sm:pt-28">
        <div className="flex justify-center">
          <Image
            src="/assets/roman/logo/roman-crest.png"
            alt="Scriptus Maximus Crest"
            width={280}
            height={280}
            className="h-48 w-48 object-contain drop-shadow-2xl sm:h-64 sm:w-64 md:h-72 md:w-72"
            priority
          />
        </div>

        <div className="mt-8 w-full max-w-[180px] opacity-60">
          <img src="/ui/ornaments/laurel-divider.svg" alt="" className="h-4 w-full" aria-hidden="true" />
        </div>

        <h1 className="mt-6 font-roman text-4xl font-semibold tracking-[0.14em] uppercase text-[var(--sm-accent-gold)] sm:text-5xl md:text-6xl">
          Scriptus Maximus
        </h1>
        <p className="mt-3 font-roman text-sm tracking-[0.14em] uppercase text-[var(--sm-marble-ivory)] opacity-80 sm:text-base">
          The Art of Exquisite Writing & Design
        </p>

        <Link href="/dashboard" className="sm-button-marble mt-10">
          Explore Our Craft
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      {/* ── Section Separator ── */}
      <div className="flex justify-center pb-12">
        <img
          src="/ui/ornaments/section-separator.svg"
          alt=""
          className="h-3 w-40 opacity-30"
          aria-hidden="true"
        />
      </div>

      {/* ── Feature Cards Section ── */}
      <section id="features" className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <div className="flex flex-col gap-10 lg:flex-row">
          {/* Left sidebar list */}
          <div className="hidden flex-col gap-2 lg:flex lg:w-48">
            {SIDEBAR_LINKS.map((label) => (
              <div
                key={label}
                className="font-roman text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--sm-text-muted)] transition-colors hover:text-[var(--sm-accent-gold)]"
              >
                {label}
              </div>
            ))}
          </div>

          {/* 2×2 feature card grid */}
          <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="sm-feature-card group">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,162,91,0.35)] bg-[rgba(201,162,91,0.08)]">
                  <img
                    src={feature.icon}
                    alt=""
                    className="h-5 w-5 brightness-0 invert-[0.85]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-roman text-base font-semibold tracking-[0.1em] uppercase text-[var(--sm-text-strong)]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--sm-text-soft)]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer Ornament ── */}
      <div className="relative z-10 flex flex-col items-center gap-4 pb-16">
        <img
          src="/ui/ornaments/laurel-divider.svg"
          alt=""
          className="mx-auto h-5 w-full max-w-[240px] opacity-50"
          aria-hidden="true"
        />
        <div className="sm-meta text-center">
          Precision screenplay control for Brandon
        </div>
      </div>
    </div>
  );
}
