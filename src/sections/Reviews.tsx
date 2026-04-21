import { useInView } from '@/hooks/useInView';
import { Star, Quote, ThumbsUp } from 'lucide-react';

const reviews = [
  {
    name: 'J WW',
    role: 'Local Guide · 127 reviews',
    rating: 5,
    text: 'Went to Chiti for lunch. Very cool little place hidden on the edge of Vake park. They have indoor and outside seating. Waitstaff spoke some English and had menus in English. Ordered the Potato Draniki with Salmon, Chicken Borsch...',
    price: '₾40–50',
    meal: 'Lunch',
    likes: 3,
  },
  {
    name: 'Tanya Karpukhina',
    role: '2 reviews',
    rating: 5,
    text: 'Super cool place, very very tasty syrniki, deruny and we were during the week of crepes! So we took a lot of different things to try and eat very fast, forget to take a photo even. Ladies are nice, polite and extremely friendly.',
    price: '₾30–40',
    meal: 'Breakfast',
    likes: 4,
  },
  {
    name: 'Sonya Klich',
    role: '8 reviews',
    rating: 5,
    text: 'Such a nice location in the heart of Vake Park! Great atmosphere, tasty food and great coffee)',
    price: '₾20–30',
    meal: 'Lunch',
    likes: 5,
  },
  {
    name: 'Jazira Kizilbaeva',
    role: 'Local Guide · 12 reviews',
    rating: 5,
    text: 'Definitely 10/10! Food, atmosphere, tea, dessert were all excellent! Live performance of piano was a top notch!!!',
    price: '₾30–40',
    meal: 'Dinner',
    likes: 5,
  },
  {
    name: 'Ekaterine Gamjashvili',
    role: 'Local Guide · 25 reviews',
    rating: 4,
    text: 'Nice place, smacked in the middle of the noisy city but still very calm and chilly spot. Menu is bit simple but for breakfast place good enough. Prices are good and very friendly staff.',
    price: '₾30–40',
    meal: 'Brunch',
    likes: 3,
  },
  {
    name: 'Leo Violet',
    role: '11 reviews',
    rating: 5,
    text: 'Best breakfast I had in Tbilisi! They have a strong flavorful espresso and the potato pancakes is a must.',
    price: '₾40–50',
    meal: 'Breakfast',
    likes: 5,
  },
];

export function Reviews() {
  const { ref, isInView } = useInView();

  return (
    <section id="reviews" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-terracotta font-medium text-sm uppercase tracking-widest mb-4 block">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest mb-4">
            What Our Guests Say
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-6 h-6 ${
                    i < 4 ? 'text-amber-400 fill-amber-400' : 'text-amber-400 fill-amber-400 opacity-50'
                  }`}
                />
              ))}
            </div>
            <span className="text-forest font-semibold text-xl">4.6</span>
            <span className="text-forest/50">· 136 Google Reviews</span>
          </div>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`bg-white rounded-2xl p-6 shadow-soft hover:shadow-lg transition-all duration-700 hover:-translate-y-1 ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <Quote className="w-8 h-8 text-terracotta/20 mb-4" />
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="text-xs text-forest/40 ml-2">
                  {review.meal} · {review.price}
                </span>
              </div>
              <p className="text-forest/70 text-sm leading-relaxed mb-5">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-forest/10">
                <div>
                  <p className="font-semibold text-forest text-sm">{review.name}</p>
                  <p className="text-forest/50 text-xs">{review.role}</p>
                </div>
                <div className="flex items-center gap-1 text-forest/40">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span className="text-xs">{review.likes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary tags */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-12">
          {['syrniki', 'children\'s menu', 'potato pancakes', 'potato waffles', 'crepes', 'espresso', 'live piano'].map((tag) => (
            <span
              key={tag}
              className="bg-forest/5 text-forest/60 px-4 py-2 rounded-full text-sm border border-forest/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
