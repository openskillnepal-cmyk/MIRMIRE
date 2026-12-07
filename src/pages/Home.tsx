import { Link } from 'react-router-dom';
import { ArrowRight, Bus, Clock, Headphones, MapPin, ShieldCheck, Star } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(212,162,76,0.35),transparent_55%)]" />
        <div className="container-x relative grid items-center gap-12 py-24 lg:grid-cols-2 lg:py-32">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
              <Star size={12} className="fill-gold-400 text-gold-400" /> Nepal's trusted travel partner
            </span>
            <h1 className="mt-6 font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Journey Nepal in <span className="text-gold-400">comfort</span> &amp; style.
            </h1>
            <p className="mt-6 max-w-xl text-brand-100">
              Premium bus services and curated tour packages connecting Nepal's most beautiful destinations. Safe, punctual, and unforgettable.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/packages" className="btn-gold">Explore Packages <ArrowRight size={16} /></Link>
              <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-brand-900">Book a Seat</Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-6">
              {[
                { k: '25+', v: 'Years of service' },
                { k: '60+', v: 'Daily departures' },
                { k: '1M+', v: 'Happy passengers' },
              ].map((s) => (
                <div key={s.v}>
                  <div className="font-serif text-2xl font-bold text-gold-400">{s.k}</div>
                  <div className="text-xs text-brand-200">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop"
                alt="Luxury bus on scenic Nepal highway"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 text-brand-700"><Headphones size={20} /></span>
                <div>
                  <div className="text-xs text-ink-500">24/7 support</div>
                  <div className="text-sm font-semibold text-ink-900">Always here to help</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container-x py-20">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">Why Mirmire</p>
          <h2 className="section-title mx-auto mt-3 max-w-2xl">Travel that feels effortless</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, title: 'Safety First', text: 'Well-maintained fleet and experienced drivers on every route.' },
            { icon: Clock, title: 'On-Time Promise', text: 'Punctual departures with live tracking on all major routes.' },
            { icon: Bus, title: 'Luxury Comfort', text: 'Reclining seats, AC cabins, Wi-Fi and onboard refreshments.' },
            { icon: MapPin, title: 'Nationwide', text: 'Connecting 40+ cities and hidden gems across Nepal.' },
          ].map((f) => (
            <div key={f.title} className="group rounded-2xl border border-cream-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                <f.icon size={22} />
              </span>
              <h3 className="mt-5 font-serif text-lg font-semibold text-ink-900">{f.title}</h3>
              <p className="mt-2 text-sm text-ink-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR ROUTES */}
      <section className="bg-cream-100 py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">Popular Routes</p>
              <h2 className="section-title mt-3">Where will you go next?</h2>
            </div>
            <Link to="/packages" className="btn-outline">View all <ArrowRight size={16} /></Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { from: 'Kathmandu', to: 'Pokhara', price: 'NPR 1,200', img: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?q=80&w=1000&auto=format&fit=crop' },
              { from: 'Kathmandu', to: 'Chitwan', price: 'NPR 900', img: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=1000&auto=format&fit=crop' },
              { from: 'Pokhara', to: 'Lumbini', price: 'NPR 1,000', img: 'https://images.unsplash.com/photo-1600096194534-95cf5ece04cf?q=80&w=1000&auto=format&fit=crop' },
            ].map((r) => (
              <div key={r.to} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={r.img} alt={r.to} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm font-medium text-ink-500">
                    <span>{r.from}</span><ArrowRight size={14} /><span>{r.to}</span>
                  </div>
                  <div className="mt-3 flex items-end justify-between">
                    <div>
                      <div className="text-xs text-ink-500">From</div>
                      <div className="font-serif text-xl font-bold text-brand-700">{r.price}</div>
                    </div>
                    <Link to="/contact" className="text-sm font-semibold text-gold-600 hover:text-gold-700">Book →</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-20">
        <div className="relative overflow-hidden rounded-3xl bg-brand-700 px-8 py-16 text-center text-white sm:px-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,162,76,0.35),transparent_55%)]" />
          <div className="relative">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">Ready to ride with us?</h2>
            <p className="mx-auto mt-4 max-w-xl text-brand-100">Book your seat today or talk to our team to design the perfect Nepal itinerary for you.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn-gold">Book Now</Link>
              <a href="tel:+9779800000000" className="btn-outline border-white text-white hover:bg-white hover:text-brand-900">Call +977 980-0000000</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
