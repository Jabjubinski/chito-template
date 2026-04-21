import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-forest text-cream/80 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-2xl font-bold text-cream mb-4">
              Chiti <span className="text-terracotta-light">ჩიტი</span>
            </h3>
            <p className="text-cream/60 leading-relaxed text-sm">
              A family cafe-restaurant hidden on the edge of Vake Park. Serving breakfast, brunch, lunch, and dinner with love since our first guest.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-cream mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <a href="#menu" className="block text-cream/60 hover:text-cream transition-colors">Our Menu</a>
              <a href="#about" className="block text-cream/60 hover:text-cream transition-colors">About Us</a>
              <a href="#reviews" className="block text-cream/60 hover:text-cream transition-colors">Reviews</a>
              <a href="#location" className="block text-cream/60 hover:text-cream transition-colors">Find Us</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-cream mb-4">Visit Us</h4>
            <div className="space-y-2 text-sm text-cream/60">
              <p>Vake Park, Tbilisi, Georgia</p>
              <p>Daily: 9:00 AM – 10:00 PM</p>
              <p className="text-terracotta-light">Live piano on select evenings</p>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-cream/50 flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-terracotta-light fill-terracotta-light" /> in Tbilisi
          </p>
          <p className="text-sm text-cream/50">
            © {new Date().getFullYear()} Chiti. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
