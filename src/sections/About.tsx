import { useInView } from '@/hooks/useInView';
import { TreePine, Sun, Music, Baby } from 'lucide-react';

export function About() {
  const { ref, isInView } = useInView();
  const { ref: ref2, isInView: isInView2 } = useInView();

  const features = [
    {
      icon: TreePine,
      title: 'Park Setting',
      desc: 'Nestled on the edge of Vake Park, surrounded by greenery and the sound of cicadas.',
    },
    {
      icon: Sun,
      title: 'Indoor & Outdoor',
      desc: 'Cozy interior seating and a beautiful terrace for sunny days.',
    },
    {
      icon: Music,
      title: 'Live Piano',
      desc: 'Evening piano performances that turn dinner into an experience.',
    },
    {
      icon: Baby,
      title: 'Family Friendly',
      desc: 'Dedicated children\'s play area so parents can relax and enjoy.',
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* Story block */}
        <div ref={ref} className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          <div
            className={`transition-all duration-1000 delay-100 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <span className="text-terracotta font-medium text-sm uppercase tracking-widest mb-4 block">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest mb-6 leading-tight">
              A Hidden Gem in the Heart of Vake
            </h2>
            <p className="text-forest/70 text-lg leading-relaxed mb-6">
              Chiti — meaning "little bird" in Georgian — is a cozy cafe-restaurant tucked away on the edge of Vake Park. What started as a family dream has become Tbilisi's favorite spot for breakfast, brunch, and relaxed evenings.
            </p>
            <p className="text-forest/70 text-lg leading-relaxed">
              We believe in simple, heartfelt cooking. Our syrniki are made fresh every morning, our borsch simmers for hours, and our baristas pour some of the strongest, most flavorful espresso in the city. English menus and friendly staff make everyone feel at home.
            </p>
          </div>
          <div
            className={`transition-all duration-1000 delay-300 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/outdoor.jpg"
                alt="Outdoor terrace"
                className="rounded-2xl shadow-soft w-full h-64 object-cover"
              />
              <img
                src="/images/coffee.jpg"
                alt="Coffee and croissant"
                className="rounded-2xl shadow-soft w-full h-64 object-cover mt-8"
              />
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div ref={ref2} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`bg-white rounded-2xl p-8 shadow-soft hover:shadow-lg transition-all duration-500 hover:-translate-y-1 ${
                isInView2
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center mb-5">
                <feature.icon className="w-6 h-6 text-forest" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-forest mb-3">
                {feature.title}
              </h3>
              <p className="text-forest/60 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
