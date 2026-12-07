import { useState } from 'react';
import PageHero from '../components/PageHero';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div>
      <PageHero
        crumb="Contact"
        title="Let's plan your journey"
        subtitle="Questions about routes, seats, or tours? Our team replies within an hour, every day of the week."
      />

      <section className="container-x grid gap-10 py-20 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-1">
          {[
            { icon: MapPin, title: 'Visit us', text: 'Kalanki Chowk, Kathmandu, Nepal' },
            { icon: Phone, title: 'Call us', text: '+977 980-0000000' },
            { icon: Mail, title: 'Email us', text: 'hello@mirmiretravels.com' },
            { icon: Clock, title: 'Office hours', text: 'Sun–Fri · 7:00 AM – 8:00 PM' },
          ].map((c) => (
            <div key={c.title} className="flex gap-4 rounded-2xl border border-cream-200 bg-white p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><c.icon size={20} /></span>
              <div>
                <h3 className="font-serif text-base font-semibold text-ink-900">{c.title}</h3>
                <p className="mt-0.5 text-sm text-ink-600">{c.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="rounded-2xl border border-cream-200 bg-white p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-ink-900">Send us a message</h2>
            <p className="mt-1 text-sm text-ink-600">Fill the form and we'll get back to you shortly.</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-ink-500">Full name</label>
                <input required type="text" className="mt-1 w-full rounded-lg border border-cream-200 bg-cream-50 px-4 py-3 text-sm outline-none focus:border-brand-500" placeholder="Your name" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-ink-500">Email</label>
                <input required type="email" className="mt-1 w-full rounded-lg border border-cream-200 bg-cream-50 px-4 py-3 text-sm outline-none focus:border-brand-500" placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-ink-500">Phone</label>
                <input type="tel" className="mt-1 w-full rounded-lg border border-cream-200 bg-cream-50 px-4 py-3 text-sm outline-none focus:border-brand-500" placeholder="+977 ..." />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-ink-500">Subject</label>
                <input type="text" className="mt-1 w-full rounded-lg border border-cream-200 bg-cream-50 px-4 py-3 text-sm outline-none focus:border-brand-500" placeholder="Booking enquiry" />
              </div>
            </div>
            <div className="mt-4">
              <label className="text-xs font-semibold uppercase tracking-wide text-ink-500">Message</label>
              <textarea required rows={5} className="mt-1 w-full rounded-lg border border-cream-200 bg-cream-50 px-4 py-3 text-sm outline-none focus:border-brand-500" placeholder="Tell us about your trip..." />
            </div>

            <button type="submit" className="btn-primary mt-6">
              Send Message <Send size={16} />
            </button>

            {sent && (
              <p className="mt-4 rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-700">
                ✓ Thanks! Your message has been received. We'll be in touch shortly.
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
