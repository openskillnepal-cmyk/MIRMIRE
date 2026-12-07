interface Props { title: string; subtitle: string; crumb: string }
export default function PageHero({ title, subtitle, crumb }: Props) {
  return (
    <section className="relative overflow-hidden bg-brand-900 py-20 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,162,76,0.35),transparent_60%)]" />
      <div className="container-x relative">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-400">{crumb}</p>
        <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-brand-100">{subtitle}</p>
      </div>
    </section>
  );
}
