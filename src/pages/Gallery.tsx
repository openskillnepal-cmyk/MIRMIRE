import PageHero from '../components/PageHero';

const photos = [
  { src: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?q=80&w=1200&auto=format&fit=crop', alt: 'Phewa Lake, Pokhara', span: 'lg:col-span-2 lg:row-span-2' },
  { src: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop', alt: 'Everest region', span: '' },
  { src: 'https://images.unsplash.com/photo-1558799401-1dcba79834c2?q=80&w=1200&auto=format&fit=crop', alt: 'Kathmandu Durbar Square', span: '' },
  { src: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=1200&auto=format&fit=crop', alt: 'Chitwan jungle', span: 'lg:col-span-2' },
  { src: 'https://images.unsplash.com/photo-1600096194534-95cf5ece04cf?q=80&w=1200&auto=format&fit=crop', alt: 'Lumbini', span: '' },
  { src: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', alt: 'Mustang valley', span: '' },
  { src: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop', alt: 'Highway journey', span: 'lg:col-span-2' },
  { src: 'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?q=80&w=1200&auto=format&fit=crop', alt: 'Mountain road', span: '' },
];

export default function Gallery() {
  return (
    <div>
      <PageHero
        crumb="Gallery"
        title="Moments from the road"
        subtitle="A glimpse of the destinations, vehicles, and happy travelers that make Mirmire journeys special."
      />

      <section className="container-x py-20">
        <div className="grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4">
          {photos.map((p, i) => (
            <div key={i} className={`group relative overflow-hidden rounded-2xl ${p.span}`}>
              <img
                src={p.src}
                alt={p.alt}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute bottom-3 left-4 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">
                {p.alt}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
