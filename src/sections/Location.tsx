import { useInView } from '@/hooks/useInView';
import { MapPin, Clock, Phone, Mail, Instagram, Facebook, Music } from 'lucide-react';

export function Location() {
  const { ref, isInView } = useInView();

  return (
    <section id="location" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-terracotta font-medium text-sm uppercase tracking-widest mb-4 block">
            Visit Us
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest mb-4">
            Find Chiti
          </h2>
          <p className="text-forest/60 text-lg max-w-2xl mx-auto">
            Hidden on the edge of Vake Park — your calm oasis in the middle of Tbilisi.
          </p>
        </div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Info card */}
          <div
            className={`bg-cream rounded-2xl p-8 md:p-10 shadow-soft transition-all duration-1000 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-forest" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-forest mb-1">Location</h3>
                  <p className="text-forest/70">Vake Park, Tbilisi, Georgia</p>
                  <p className="text-forest/50 text-sm mt-1">Near the entrance to Vake Park</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-forest" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-forest mb-1">Opening Hours</h3>
                  <div className="text-forest/70 space-y-1">
                    <p>Monday – Friday: 9:00 AM – 10:00 PM</p>
                    <p>Saturday – Sunday: 8:00 AM – 11:00 PM</p>
                    <p className="text-terracotta text-sm mt-2 flex items-center gap-2">
                      <Music className="w-3.5 h-3.5" />
                      Live piano on select evenings
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-forest" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-forest mb-1">Contact</h3>
                  <p className="text-forest/70">+(995)511-24-89-23</p>
                  <p className="text-forest/50 text-sm">English & Georgian spoken</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-forest" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-forest mb-1">Email</h3>
                  <p className="text-forest/70">hello@chiti.ge</p>
                </div>
              </div>

              <div className="pt-4 border-t border-forest/10">
                <p className="text-forest/60 text-sm mb-4">Follow us for updates & special events</p>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="w-10 h-10 bg-forest/10 rounded-full flex items-center justify-center text-forest hover:bg-forest hover:text-cream transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-forest/10 rounded-full flex items-center justify-center text-forest hover:bg-forest hover:text-cream transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map placeholder / image */}
          <div
            className={`relative rounded-2xl overflow-hidden shadow-soft min-h-[400px] transition-all duration-1000 delay-200 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <img
              src="/images/piano.jpg"
              alt="Chiti evening atmosphere"
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-terracotta rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-serif font-semibold text-forest">Chiti Cafe & Restaurant</p>
                    <p className="text-forest/60 text-sm">Vake Park, Tbilisi</p>
                  </div>
                </div>
                <a
                  href="https://maps.app.goo.gl/GMCozqecw4JYEx5t6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-forest text-cream py-3 rounded-lg font-medium hover:bg-forest-light transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
