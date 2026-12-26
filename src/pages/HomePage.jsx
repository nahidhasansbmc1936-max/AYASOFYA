import { Link } from 'react-router-dom';
import { ChevronRight, RotateCcw, Truck, BadgePercent, ShieldCheck } from 'lucide-react';
import HeroSlider from '../components/home/HeroSlider';
import ProductSection from '../components/home/ProductSection';
import ReviewsSection from '../components/home/ReviewsSection';

const G = '#1a3a2a'; const GOLD = '#f5c518';
const CATS = [
  ['All Products', '/shop'], ['Clothing', '/category/clothing'],
  ["Women's Collection", '/category/womens-collection'], ["Men's Collection", '/category/mens-collection'],
  ['Perfume', '/category/perfume'], ['Watch', '/category/watch'], ['Shoes', '/category/shoes'],
  ['Sunnah', '/category/sunnah'], ['Offer Sale', '/offers'], ['Blog', '/blog'], ['Contact', '/contact'],
];
const HOT = [
  ['Premium Katan Jubba', '৳1,999', '/products/premium-katan-jubba.jpg', '/product/premium-katan-jubba'],
  ['Elegant Men\'s Watch - Gold', '৳3,999', '/products/elegant-mens-watch-gold.jpg', '/product/elegant-mens-watch-gold'],
  ['Luxury Abaya - Black', '৳2,799', '/products/luxury-abaya-black.jpg', '/product/luxury-abaya-black'],
];
function Sidebar() {
  return (
    <aside className="hidden lg:block w-[240px] shrink-0">
      <nav className="bg-white border border-[#e8e2cf]">
        <p className="px-4 py-3 text-sm font-extrabold uppercase text-white" style={{ background: G }}>Categories</p>
        {CATS.map(([label, url], i) => (
          <Link key={url} to={url}
            className={`flex items-center justify-between px-4 py-2.5 text-sm border-b border-[#f3eedd] hover:bg-[#fffbe6] ${i === 0 ? 'font-bold' : 'text-gray-700'}`}
            style={i === 0 ? { color: G, background: '#fdf3cf' } : {}}>
            {label} <ChevronRight size={14} className="text-gray-400" />
          </Link>
        ))}
      </nav>
      <div className="bg-white border border-[#e8e2cf] mt-4">
        <p className="px-4 py-3 text-sm font-extrabold uppercase" style={{ color: G }}>Hot Deals</p>
        {HOT.map(([name, price, img, url]) => (
          <Link key={url} to={url} className="flex gap-3 px-4 py-3 border-t border-[#f3eedd] hover:bg-[#fffbe6]">
            <img src={img} alt={name} className="w-14 h-16 object-cover object-top" />
            <span>
              <span className="block text-[13px] font-medium text-gray-800 leading-snug">{name}</span>
              <span className="block mt-1 text-sm font-bold" style={{ color: G }}>{price}</span>
            </span>
          </Link>
        ))}
      </div>
      <Link to="/offers" className="block mt-4 relative overflow-hidden">
        <img src="/products/luxury-abaya-black.jpg" alt="Special offer" className="w-full h-64 object-cover object-top" />
        <span className="absolute inset-x-0 bottom-0 p-4 text-white" style={{ background: 'linear-gradient(to top, rgba(13,34,24,0.9), transparent)' }}>
          <span className="block text-xs font-bold uppercase" style={{ color: GOLD }}>Special Offer</span>
          <span className="block text-lg font-extrabold">Luxury Abaya</span>
          <span className="text-sm">৳2,799 <s className="text-white/60">৳3,499</s></span>
        </span>
      </Link>
    </aside>
  );
}
function FeatureStrip() {
  const items = [
    [RotateCcw, 'MONEY BACK', '7-day easy return'],
    [Truck, 'FREE SHIPPING', 'On orders above ৳2,000'],
    [BadgePercent, 'SPECIAL SALE', 'Up to 40% off selected items'],
  ];
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-3">
      {items.map(([Icon, title, sub]) => (
        <div key={title} className="bg-white border border-[#e8e2cf] px-2 py-3 sm:px-4 flex items-center gap-2 sm:gap-3">
          <Icon size={22} style={{ color: G }} className="shrink-0" />
          <span className="min-w-0">
            <span className="block text-[10px] sm:text-xs font-extrabold uppercase" style={{ color: G }}>{title}</span>
            <span className="block text-[10px] sm:text-xs text-gray-500 truncate">{sub}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
function PromoCards() {
  return (
    <div className="mt-4 space-y-3">
      {/* Wide fashion sale card: text left, photo right, light background */}
      <Link to="/offers" className="grid grid-cols-5 bg-[#f4f1e6] border border-[#e8e2cf] overflow-hidden">
        <span className="col-span-2 flex flex-col justify-center px-4 sm:px-8 py-6">
          <span className="text-2xl sm:text-4xl font-extrabold leading-none" style={{ color: G }}>FASHION<br />SALE</span>
          <span className="text-[11px] sm:text-sm text-gray-500 mt-2">Premium shoes & more</span>
          <span className="mt-3 inline-block w-fit px-4 py-2 text-[11px] sm:text-xs font-bold uppercase" style={{ background: GOLD, color: G }}>Shop Now</span>
        </span>
        <img src="/products/premium-leather-shoes.jpg" alt="Fashion sale" className="col-span-3 w-full h-40 sm:h-56 object-cover" />
      </Link>
      {/* Two half cards: text left, photo right */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link to="/category/mens-collection" className="grid grid-cols-5 bg-[#f4f1e6] border border-[#e8e2cf] overflow-hidden">
          <span className="col-span-2 flex flex-col justify-center px-4 py-5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Men's</span>
            <span className="text-xl sm:text-2xl font-extrabold leading-tight" style={{ color: G }}>Fashion</span>
            <span className="text-[11px] text-gray-500 mt-1">Jubba & Panjabi sale</span>
            <span className="mt-3 inline-block w-fit px-3 py-1.5 text-[11px] font-bold uppercase text-white" style={{ background: G }}>Shop Now</span>
          </span>
          <img src="/products/classic-white-panjabi.jpg" alt="Men's fashion" className="col-span-3 w-full h-40 sm:h-48 object-cover object-top" />
        </Link>
        <Link to="/category/womens-collection" className="grid grid-cols-5 bg-[#f4f1e6] border border-[#e8e2cf] overflow-hidden">
          <span className="col-span-2 flex flex-col justify-center px-4 py-5">
            <span className="text-xl sm:text-2xl font-extrabold leading-tight" style={{ color: G }}>Abaya</span>
            <span className="text-[11px] text-gray-500 mt-1">Stylish modest wear</span>
            <span className="mt-3 inline-block w-fit px-3 py-1.5 text-[11px] font-bold uppercase text-white" style={{ background: G }}>Shop Now</span>
          </span>
          <img src="/products/luxury-abaya-black.jpg" alt="Abaya collection" className="col-span-3 w-full h-40 sm:h-48 object-cover object-top" />
        </Link>
      </div>
    </div>
  );
}
export default function HomePage() {
  return (
    <div style={{ background: '#f6f1de' }}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex gap-4 items-start">
        <Sidebar />
        <main className="flex-1 min-w-0">
          <HeroSlider />
          <FeatureStrip />
          <ProductSection title="New Products" queryParams={{ new_arrival: '1' }} viewAllUrl="/shop?new_arrival=1" />
          <PromoCards />
          <ProductSection title="Featured Products" queryParams={{ featured: '1' }} viewAllUrl="/shop" />
          <ProductSection title="Best Sellers" queryParams={{ bestseller: '1' }} viewAllUrl="/shop?bestseller=1" />
          <ProductSection title="Women's Collection" queryParams={{ category: 'womens-collection' }} viewAllUrl="/category/womens-collection" />
          <ProductSection title="Men's Collection" queryParams={{ category: 'mens-collection' }} viewAllUrl="/category/mens-collection" />
          <div className="mt-4 bg-white border border-[#e8e2cf] px-4 py-4 flex items-center gap-3">
            <ShieldCheck size={26} style={{ color: G }} />
            <p className="text-xs sm:text-sm text-gray-600"><b style={{ color: G }}>Cash on Delivery</b> available all over Bangladesh. Pay when you receive your order.</p>
          </div>
        </main>
      </div>
      <ReviewsSection />
    </div>
  );
}
