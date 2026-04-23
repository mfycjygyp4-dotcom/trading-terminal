import Link from "next/link";

export function Hero() {
  return (
    <section className="card-surface relative overflow-hidden p-8 sm:p-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(201,166,107,0.24),_transparent_52%)]" />
      <div className="relative max-w-3xl space-y-6">
        <p className="text-xs uppercase tracking-[0.28em] text-gold">Collection privée de love rooms</p>
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
          L&apos;expérience romantique qui réunit réservation, inspiration et communauté.
        </h1>
        <p className="text-white/75">
          Découvrez des adresses triées sur le volet, publiez vos moments, suivez des couples inspirants et sauvegardez vos escapades.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/rooms" className="rounded-full bg-rose px-6 py-3 text-sm font-medium text-plum transition hover:bg-white">
            Explorer les love rooms
          </Link>
          <Link href="/feed" className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium hover:border-rose">
            Ouvrir le feed social
          </Link>
        </div>
      </div>
    </section>
  );
}
