import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Velours Rooms",
  description: "Plateforme sociale premium dédiée aux love rooms en France"
};

const navItems = [
  { label: "Découvrir", href: "/rooms" },
  { label: "Feed", href: "/feed" },
  { label: "Admin", href: "/admin" },
  { label: "Connexion", href: "/auth/sign-in" }
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <div className="mx-auto min-h-screen max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          <header className="mb-8 flex items-center justify-between border-b border-white/10 py-5">
            <Link href="/" className="text-xl font-semibold tracking-wide text-rose">
              Velours Rooms
            </Link>
            <nav className="flex gap-4 text-sm text-white/80">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="transition hover:text-rose">
                  {item.label}
                </Link>
              ))}
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
