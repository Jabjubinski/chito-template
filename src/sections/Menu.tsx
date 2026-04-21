import { useInView } from '@/hooks/useInView';
import { Star } from 'lucide-react';

const menuItems = [
  {
    name: 'Syrniki',
    description: 'Golden cottage cheese pancakes served with fresh berries, sour cream, and a drizzle of honey.',
    price: '₾18',
    image: '/images/syrniki.jpg',
    tags: ['Breakfast', 'Sweet'],
    rating: 5,
  },
  {
    name: 'Potato Draniki with Salmon',
    description: 'Crispy potato pancakes topped with smoked salmon, fresh dill, and sour cream.',
    price: '₾32',
    image: '/images/potato-pancakes.jpg',
    tags: ['Lunch', 'Savory'],
    rating: 5,
  },
  {
    name: 'Chicken Borsch',
    description: 'Traditional beet soup with tender chicken, served with dark rye bread and sour cream.',
    price: '₾22',
    image: '/images/borsch.jpg',
    tags: ['Lunch', 'Dinner'],
    rating: 4,
  },
  {
    name: 'Artisan Coffee',
    description: 'Strong, flavorful espresso and specialty drinks — considered the best breakfast coffee in Tbilisi.',
    price: '₾8–14',
    image: '/images/coffee.jpg',
    tags: ['Drinks', 'Breakfast'],
    rating: 5,
  },
];

export function Menu() {
  const { ref, isInView } = useInView();

  return (
    <section id="menu" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-terracotta font-medium text-sm uppercase tracking-widest mb-4 block">
            Our Favorites
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest mb-4">
            Menu Highlights
          </h2>
          <p className="text-forest/60 text-lg max-w-2xl mx-auto">
            From sweet morning syrniki to hearty evening borsch — dishes that keep our guests coming back.
          </p>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 gap-8">
          {menuItems.map((item, i) => (
            <div
              key={item.name}
              className={`group flex flex-col sm:flex-row gap-6 bg-cream rounded-2xl overflow-hidden shadow-soft hover:shadow-lg transition-all duration-700 hover:-translate-y-1 ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="sm:w-48 h-48 sm:h-auto flex-shrink-0 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex-1 p-6 sm:py-6 sm:pr-6 flex flex-col justify-center">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif text-xl font-semibold text-forest group-hover:text-terracotta transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-terracotta font-semibold text-lg">
                    {item.price}
                  </span>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < item.rating
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="text-xs text-forest/50 ml-2">Guest favorite</span>
                </div>
                <p className="text-forest/60 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="flex gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-forest/10 text-forest/70 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-forest/50 text-sm mb-4">
            Full menu available in English and Georgian at the cafe.
          </p>
          <div className="inline-flex items-center gap-2 text-terracotta font-medium">
            <span>Breakfast</span>
            <span className="w-1 h-1 rounded-full bg-terracotta" />
            <span>Lunch</span>
            <span className="w-1 h-1 rounded-full bg-terracotta" />
            <span>Brunch</span>
            <span className="w-1 h-1 rounded-full bg-terracotta" />
            <span>Dinner</span>
          </div>
        </div>
      </div>
    </section>
  );
}
