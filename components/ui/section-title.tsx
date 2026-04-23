export function SectionTitle({
  eyebrow,
  title,
  subtitle
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6 space-y-2">
      <p className="text-xs uppercase tracking-[0.24em] text-gold">{eyebrow}</p>
      <h2 className="text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
      {subtitle ? <p className="max-w-2xl text-white/70">{subtitle}</p> : null}
    </div>
  );
}
