import PageHero from '../components/PageHero';
import { Clock, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const packages = [
  {
    title: 'Pokhara Escape',
    days: '3 Days / 2 Nights',
    price: 'NPR 14,500',
    img: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?q=80&w=1200&auto=format&fit=crop',
    highlights: ['Phewa Lake boating', 'Sarangkot sunrise', 'World Peace Pagoda'],
    rating: 4.9,
  },
  {
    title: 'Chitwan Safari',
    days: '3 Days / 2 Nights',
    price: 'NPR 16,900',
    img: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=1200&auto=format&fit=crop',
    highlights: ['Jungle jeep safari', 'Canoe ride', 'Tharu cultural show'],
    rating: 4.8,
  },
  {
    title: 'Lumbini Pilgrimage',
    days: '2 Days / 1 Night',
    price: 'NPR 9,900',
    img: 'https://images.unsplash.com/photo-1600096194534-95cf5ece04cf?q=80&w=1200&auto=format&fit=crop',
    highlights: ['Maya Devi Temple', 'Ashoka Pillar', 'Monastery tour'],
    rating: 4.9,
  },
  {
    title: 'Mustang Adventure',
    days: '6 Days / 5 Nights',
    price: 'NPR 34,500',
    img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop',
    highlights: ['Muktinath Temple', 'Kagbeni village', 'Marpha apple orchards'],
    rating: 5.0,
  },
  {
    title: 'Everest View Trek',
    days: '5 Days / 4 Nights',
    price: 'NPR 42,000',
    img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop',
    highlights: ['Tengboche Monastery', 'Namche Bazaar', 'Everest views'],
    rating: 4.9,
  },
  {
    title: 'Kathmandu Heritage',
    days: '1 Day',
    price: 'NPR 4,500',
    img: 'https://images.unsplash.com/photo-1558799401-1dcba79834c2?q=80&w=1200&auto=format&fit=crop',
    highlights: ['Durbar Square', 'Swayambhunath', 'Boudhanath Stupa'],
    rating: 4.7,
  },
];

export default function Packages() {
  return (
    <div>
      <PageHero
        crumb="Tour Packages"
        title="Handcrafted Nepal journeys"
        subtitle="All-inclusive tours designed by locals who love their country. Comfortable buses, handpicked hotels, and unforgettable experiences."
      />

      <section className="container-x py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((p) => (
            <div key={p.title} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink-800">
                  <Star size={12} className="fill-gold-400 text-gold-400" /> {p.rating}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-ink-900">{p.title}</h3>
                <div className="mt-2 flex items-center gap-4 text-xs text-ink-500">
                  <span className="inline-flex items-center gap-1"><Clock size={13} /> {p.days}</span>
                  <span className="inline-flex items-center gap-1"><MapPin size={13} /> Nepal</span>
                </div>
                <ul className="mt-4 space-y-1.5 text-sm text-ink-600">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500" /> {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-end justify-between border-t border-cream-200 pt-5">
                  <div>
                    <div className="text-xs text-ink-500">From</div>
                    <div className="font-serif text-xl font-bold text-brand-700">{p.price}</div>
                  </div>
                  <Link to="/contact" className="btn-primary text-xs">Book Now</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
