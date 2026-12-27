import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
const G = '#1a3a2a'; const GOLD = '#f5c518';
export default function HeroSlider() {
  return (
    <section className="relative bg-white border border-[#e8e2cf] overflow-hidden">
      <div className="grid grid-cols-2 items-center">
        <div className="px-4 py-6 sm:px-8 md:py-12">
          <p className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase" style={{ color: GOLD }}>Premium Fashion & Lifestyle</p>
          <h1 className="mt-2 font-extrabold leading-[1.05] text-2xl sm:text-4xl lg:text-5xl" style={{ color: G }}>
            NEW<br />COLLECTIONS
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-gray-500 max-w-[260px]">Jubba, Panjabi, Hijab, Abaya, Perfume and more — modest fashion for every day.</p>
          <Link to="/shop" className="mt-4 inline-block px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wide shadow" style={{ background: GOLD, color: G }}>
            Shop Now
          </Link>
        </div>
        <div className="relative h-full min-h-[210px] sm:min-h-[320px]">
          <img src="/products/premium-katan-jubba.webp" alt="AYASOFYA new collection" className="absolute inset-0 w-full h-full object-cover object-top" />
        </div>
      </div>
      <span className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/25 text-white items-center justify-center"><ChevronLeft size={18} /></span>
      <span className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/25 text-white items-center justify-center"><ChevronRight size={18} /></span>
    </section>
  );
}
