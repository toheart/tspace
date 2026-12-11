import { SITE_META } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-2 px-6 py-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center">
        <div>
          © {new Date().getFullYear()} {SITE_META.brand} · {SITE_META.brandSub}
        </div>
        <div>SPEC → ARCH → GATE → E2E</div>
      </div>
    </footer>
  );
}
