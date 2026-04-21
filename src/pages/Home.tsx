import { Navbar } from '@/sections/Navbar';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Menu } from '@/sections/Menu';
import { Reviews } from '@/sections/Reviews';
import { Location } from '@/sections/Location';
import { Footer } from '@/sections/Footer';
import { Map } from '@/sections/Map';

export default function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Reviews />
        <Location />
        <div className='w-full flex justify-between items-center'>
        <Map/>
        </div>
      </main>
      <Footer />
    </div>
  );
}
