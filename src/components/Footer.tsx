import { Link } from 'react-router-dom';
import { Bus, Mail, MapPin, Phone } from 'lucide-react';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Packages', to: '/packages' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

const routes = [
  'Kathmandu to Pokhara',
  'Kathmandu to Chitwan',
  'Pokhara to Lumbini',
  'Kathmandu to Biratnagar',
  'Kathmandu to Kakarbhitta',
];

const contacts = [
  { Icon: MapPin, text: 'Kalanki, Kathmandu, Nepal' },
  { Icon: Phone, text: '+977 980-0000000' },
  { Icon: Mail, text: 'hello@mirmiretravels.com' },
];

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink-950 text-ink-200">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-700 text-white">
              <Bus size={20} />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-lg font-bold text-white">Mirmire</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold-400">Travels and Tours</span>
            </span>
          </Link>
          <p className="mt-4 text-sm text-ink-400">
            Premium bus journeys and curated tour packages across Nepal. Travel in comfort, arrive refreshed.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-white/5 hover:bg-brand-700 transition">
              <FacebookIcon size={16} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-white/5 hover:bg-brand-700 transition">
              <InstagramIcon size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-base font-semibold text-white">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-ink-400 hover:text-gold-400">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-base font-semibold text-white">Popular Routes</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-400">
            {routes.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-base font-semibold text-white">Get in Touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-ink-400">
            {contacts.map(({ Icon, text }) => (
              <li key={text} className="flex gap-3">
                <Icon size={16} className="mt-0.5 shrink-0 text-gold-400" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-500 sm:flex-row">
          <p>Copyright {new Date().getFullYear()} Mirmire Travels and Tours. All rights reserved.</p>
          <p>Made with care in Nepal</p>
        </div>
      </div>
    </footer>
  );
}
