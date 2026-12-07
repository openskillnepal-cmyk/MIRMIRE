import PageHero from '../components/PageHero';
import { Bus, CalendarCheck, Compass, Package, ShieldCheck, Users } from 'lucide-react';

const services = [
  { icon: Bus, title: 'Intercity Bus Service', text: 'Daily premium departures on all major Nepali routes with AC, reclining seats and onboard Wi-Fi.' },
  { icon: Package, title: 'Tour Packages', text: 'Curated multi-day tours to Pokhara, Chitwan, Lumbini, Mustang, and the Everest region.' },
  { icon: Users, title: 'Group & Corporate Travel', text: 'Charter a full bus for weddings, school trips, corporate retreats — fully customized.' },
  { icon: Compass, title: 'Custom Itineraries', text: 'Tell us your interests and dates; we design a personal Nepal travel plan around you.' },
  { icon: CalendarCheck, title: 'Advance Booking', text: 'Reserve seats online or by phone up to 30 days in advance with free cancellation.' },
  { icon: ShieldCheck, title: 'Travel Insurance', text: 'Optional insurance on every journey for total peace of mind across Nepal.' },
];

export default function Services() {
  return (
    <div>
      <PageHero
        crumb="Services"
        title="More than just a ride"
        subtitle="From daily intercity buses to fully guided Himalayan tours, we offer a complete range of travel services designed around you."
      />

      <section className="container-x py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group rounded-2xl border border-cream-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="grid h-14 w-14 place-items-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                <s.icon size={24} />
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-ink-900">{s.title}</h3>
              <p className="mt-3 text-sm text-ink-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-900 py-20 text-white">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">How it works</p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Booking in three easy steps</h2>
            <p className="mt-4 text-brand-100">Simple, transparent, and fast — so you can focus on the journey, not the logistics.</p>
          </div>
          <ol className="space-y-6">
            {[
              { n: '01', t: 'Choose your journey', d: 'Pick a route or tour package that matches your plans.' },
              { n: '02', t: 'Reserve your seat', d: 'Book online or call our team — pay securely, get instant confirmation.' },
              { n: '03', t: 'Travel in comfort', d: 'Show up, board, and enjoy a premium journey across Nepal.' },
            ].map((s) => (
              <li key={s.n} className="flex gap-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold-500 font-serif text-lg font-bold text-ink-900">{s.n}</span>
                <div>
                  <h3 className="font-serif text-lg font-semibold">{s.t}</h3>
                  <p className="text-sm text-brand-200">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
