import { MapPin } from 'lucide-react';

export function Map() {
  const locations = [
    {
      label: 'Cafe Chiti',
      address: 'Vake Park Entrance, Tbilisi',
      src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d744.6387757984694!2d44.777696!3d41.708539099999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40440dc4cdb488a5%3A0xdc6c7c99ac76a12f!2sCafe%20Chiti!5e0!3m2!1sen!2sge!4v1776811492816!5m2!1sen!2sge',
    },
    {
      label: 'ჩიტა',
      address: 'Tbilisi, Georgia',
      src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2504.5261855988942!2d44.751458710367444!3d41.711878921271854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x404473ff015db521%3A0xc7d53a2f4834b8d0!2z4YOp4YOY4YOi4YOY!5e0!3m2!1sen!2sge!4v1776812695029!5m2!1sen!2sge',
    },
  ];

  return (
    <section id="map" className="py-24 md:py-32 bg-cream w-full">
      <div className="w-full px-6">

        {/* Map cards */}
        <div className="grid md:grid-cols-2 gap-8 w-full">
          {locations.map((loc) => (
            <div
              key={loc.label}
              className="bg-white rounded-2xl shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all duration-500 overflow-hidden"
            >
              {/* Map iframe */}
              <div className="relative overflow-hidden flex items-center justify-center" style={{ height: '320px' }}>
                <iframe
                  src={loc.src}
                  width="100%"
                  height="100%"
                  style={{ border: 'none', display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={loc.label}
                />
              </div>

              {/* Card footer */}
              <div className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 bg-forest/10 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-forest" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-forest mb-1">
                    {loc.label}
                  </h3>
                  <p className="text-forest/60 text-sm leading-relaxed">
                    {loc.address}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}