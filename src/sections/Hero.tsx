import { useInView } from '@/hooks/useInView';
import { Star, ChevronDown } from 'lucide-react';

export function Hero() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-cafe.jpg"
          alt="Chiti Cafe Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/60 via-forest/40 to-forest/70" />
      </div>

      {/* Content */}
      <div
        ref={ref}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
      >
        <div
          className={`transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < 4 ? 'text-amber-400 fill-amber-400' : 'text-amber-400 fill-amber-400 opacity-60'
                  }`}
                />
              ))}
            </div>
            <span className="text-cream/90 text-sm font-medium ml-2">4.6 (136 reviews)</span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-cream mb-4 tracking-tight">
            Chiti
          </h1>
          <p className="font-serif text-2xl md:text-3xl text-terracotta-light italic mb-6">
            ჩიტი — A Little Bird in Vake Park
          </p>
          <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Hidden among the trees of Vake Park, where syrniki meets sunshine and every cup of coffee comes with a side of cicadas.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-terracotta text-cream px-8 py-4 rounded-full font-medium text-lg hover:bg-terracotta-dark transition-all duration-300 shadow-glow hover:shadow-lg hover:-translate-y-0.5"
            >
              Explore Our Menu
            </a>
            <a
              href="#location"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#location')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-2 border-cream/40 text-cream px-8 py-4 rounded-full font-medium text-lg hover:bg-cream/10 transition-all duration-300"
            >
              Visit Us
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-col items-center text-cream/60 hover:text-cream transition-colors"
        >
          <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
