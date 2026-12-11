import { SITE_META } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 text-xs text-zinc-500 sm:flex-row">
        <div className="font-mono">
          © {new Date().getFullYear()} {SITE_META.brand} · {SITE_META.brandSub}
        </div>
        <div className="font-mono text-zinc-600">
          Built with Next.js & Tailwind CSS
        </div>
      </div>
    </footer>
  );
}
