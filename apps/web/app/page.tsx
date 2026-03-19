import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <Image
        src="/logo.png"
        alt="Scriptus Maximus logo"
        width={96}
        height={96}
        className="h-24 w-24 rounded-2xl object-contain"
        priority
      />
      <h1 className="text-2xl font-semibold">Scriptus Maximus v7.0</h1>
      <p className="text-neutral-400">
        Screenplay, storyboard & script — avoid drift
      </p>
      <Link
        href="/dashboard"
        className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
      >
        Open Dashboard
      </Link>
    </div>
  );
}
