import PageHero from '../components/PageHero';
import { Award, Heart, Target, Users } from 'lucide-react';

export default function About() {
  return (
    <div>
      <PageHero
        crumb="About Us"
        title="A journey of trust since 2000"
        subtitle="Mirmire Travels & Tours has been connecting Nepal's people and places with safe, comfortable, and dependable bus travel for over two decades."
      />

      <section className="container-x grid gap-12 py-20 lg:grid-cols-2 lg:items-center">
        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?q=80&w=1200&auto=format&fit=crop"
              alt="Nepal mountain highway"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">Our Story</p>
          <h2 className="section-title mt-3">Built on reliability, driven by care.</h2>
          <p className="mt-5 text-ink-600">
            What began as a single bus on the Kathmandu–Pokhara route has grown into one of Nepal's most trusted travel companies. We operate a modern fleet, employ the best drivers, and treat every passenger like family.
          </p>
          <p className="mt-4 text-ink-600">
            From daily intercity departures to custom Himalayan tour packages, our mission has never changed: to make travel across Nepal feel effortless, safe, and genuinely enjoyable.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { k: '25+', v: 'Years' },
              { k: '40+', v: 'Routes' },
              { k: '120+', v: 'Buses' },
            ].map((s) => (
              <div key={s.v} className="rounded-xl border border-cream-200 bg-cream-100 p-4 text-center">
                <div className="font-serif text-2xl font-bold text-brand-700">{s.k}</div>
                <div className="text-xs text-ink-500">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-100 py-20">
        <div className="container-x">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">Our Values</p>
            <h2 className="section-title mx-auto mt-3 max-w-2xl">What we stand for</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Heart, title: 'Passenger First', text: 'Every decision starts with the comfort and safety of our travelers.' },
              { icon: Award, title: 'Excellence', text: 'Maintained fleet, trained staff, and consistent premium service.' },
              { icon: Target, title: 'Punctuality', text: 'Departures on time, arrivals as promised — no surprises.' },
              { icon: Users, title: 'Community', text: 'Proudly Nepali, creating jobs and supporting local tourism.' },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700"><v.icon size={22} /></span>
                <h3 className="mt-5 font-serif text-lg font-semibold text-ink-900">{v.title}</h3>
                <p className="mt-2 text-sm text-ink-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
