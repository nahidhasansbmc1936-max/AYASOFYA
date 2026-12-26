import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import api from '../../api/axios';
import { imgUrl } from '../../utils/format';

const G = '#1a3a2a';
const GOLD = '#f5c518';
const CREAM = '#fffbe6';

/**
 * Reference-led hero: huge AYASOFYA wordmark behind the main visual,
 * curved sweep, small Shop Now pill. Existing AYASOFYA colors are kept.
 * Main visual priority: admin banner image -> first featured product photo.
 */
export default function HeroSlider() {
  const [banner, setBanner] = useState(null);
  const [productImage, setProductImage] = useState('');

  useEffect(() => {
    api.get('/settings/banners?type=hero')
      .then((res) => setBanner(res.data.banners?.find((b) => b.desktop_image || b.mobile_image) || res.data.banners?.[0] || null))
      .catch(() => {});
    api.get('/products?featured=1&limit=12')
      .then((res) => {
        const withImage = (res.data.products || []).find((p) => Array.isArray(p.images) && p.images[0]);
        if (withImage) setProductImage(withImage.images[0]);
      })
      .catch(() => {});
  }, []);

  const heroImage = banner?.desktop_image || banner?.mobile_image || productImage;
  const shopUrl = banner?.button_url || '/shop';

  return (
    <section className="relative overflow-hidden" style={{ background: `linear-gradient(180deg, ${CREAM} 0%, #f7ecd2 58%, #efe3c2 100%)` }}>
      {/* Curved sweep, like the reference, in AYASOFYA green/gold */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-120 560 C 260 180, 760 760, 1120 300 C 1280 100, 1420 80, 1560 170 L1560 0 L-120 0 Z" fill={G} opacity="0.10" />
        <path d="M-120 620 C 320 250, 820 820, 1180 360 C 1320 180, 1440 150, 1560 230" fill="none" stroke={GOLD} strokeWidth="54" opacity="0.28" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 pt-10 md:pt-14 pb-8 md:pb-12 min-h-[560px] md:min-h-[680px]">
        <p className="relative z-20 text-center text-[11px] md:text-xs font-bold tracking-[0.35em] uppercase" style={{ color: G }}>
          Premium Fashion &amp; Lifestyle
        </p>

        {/* Giant wordmark behind the visual */}
        <h1
          className="absolute left-1/2 top-[16%] md:top-[13%] -translate-x-1/2 z-0 whitespace-nowrap font-bold leading-none select-none"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(64px, 13.5vw, 210px)',
            letterSpacing: '0.01em',
            color: G,
          }}
        >
          AYASOFYA
        </h1>

        {/* Main visual */}
        <div className="relative z-10 mx-auto mt-24 md:mt-32 w-[min(78vw,430px)] md:w-[460px]">
          <div className="overflow-hidden shadow-2xl" style={{ borderRadius: '999px 999px 28px 28px', border: `6px solid rgba(255,255,255,0.75)` }}>
            <img
              src={imgUrl(heroImage)}
              alt="AYASOFYA collection"
              className="w-full aspect-[4/5] object-cover"
              draggable={false}
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-5 py-2 text-xs md:text-sm font-bold shadow-lg" style={{ background: GOLD, color: G }}>
            New Collection
          </div>
        </div>

        <div className="relative z-20 mt-12 flex items-end justify-between gap-6">
          <Link
            to={shopUrl}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
            style={{ background: G }}
          >
            Shop Now <ArrowRight size={16} style={{ color: GOLD }} />
          </Link>
          <p className="hidden sm:block max-w-[220px] text-right text-xs leading-relaxed" style={{ color: G }}>
            Step into elegance with AYASOFYA modest fashion.
          </p>
        </div>
      </div>
    </section>
  );
}
