import Link from "next/link";
import { nav, profile } from "@/lib/profile";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="kicker">Available for conversation</p>
          <p className="mt-4 max-w-md font-display text-3xl tracking-tight">
            Operations leadership with a database engineer’s memory.
          </p>
        </div>
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-faint">
            Navigate
          </p>
          <div className="mt-4 flex flex-col gap-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted transition-colors hover:text-lime"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-faint">
            Connect
          </p>
          <div className="mt-4 flex flex-col gap-2 text-muted">
            <a href={`mailto:${profile.email}`} className="hover:text-lime">
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-lime"
            >
              LinkedIn
            </a>
            <p>{profile.location}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© 2026 {profile.name}</span>
          <span>San Diego · ServiceNow</span>
        </div>
      </div>
    </footer>
  );
}
