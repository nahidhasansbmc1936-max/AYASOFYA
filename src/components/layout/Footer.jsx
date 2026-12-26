import { Link } from 'react-router-dom';
import { Smartphone } from 'lucide-react';
import useSettingsStore from '../../store/useSettingsStore';
const G = '#1a3a2a'; const GOLD = '#f5c518';
const FacebookIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const InstagramIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>;
const YoutubeIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon fill="#0d2218" points="9.75 15.02 15.5 12 9.75 8.98"/></svg>;
const SERVICE = [['Customer Service','/contact'],['Privacy Policy','/privacy'],['Contact Us','/contact'],['Customer Service','/contact']];
const CORP = [['About Us','/about'],['Press','/blog'],['Corporate Details','/about'],['Privacy Policy','/privacy']];
export default function Footer() {
  const { get: getSetting } = useSettingsStore();
  const phone = getSetting('site_phone', '+880 1609-026928');
  const email = getSetting('site_email', 'ayasofyabrand@gmail.com');
  const fb = getSetting('facebook_url', 'https://facebook.com/ayasofya.bd');
  const ig = getSetting('instagram_url'); const yt = getSetting('youtube_url');
  return (
    <footer className="mt-6">
      {/* App banner */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="bg-[#f4f1e6] border border-[#e8e2cf] grid grid-cols-5 items-center overflow-hidden">
          <img src="/products/elegant-mens-watch-gold.jpg" alt="" className="col-span-1 w-full h-24 sm:h-32 object-cover hidden sm:block" />
          <div className="col-span-5 sm:col-span-3 text-center px-4 py-5">
            <p className="flex items-center justify-center gap-2"><img src="/logo-wordmark.png" alt="AYASOFYA" className="h-6 sm:h-8 w-auto" /><span className="text-lg sm:text-2xl font-extrabold" style={{ color: G }}>App</span></p>
            <p className="text-[11px] sm:text-xs text-gray-500 mt-1">Download our mobile app and shop easily</p>
            <span className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-bold uppercase" style={{ background: GOLD, color: G }}>
              <Smartphone size={14} /> Download App
            </span>
          </div>
          <img src="/products/rose-musk-perfume-100ml.jpg" alt="" className="col-span-1 w-full h-24 sm:h-32 object-cover hidden sm:block" />
        </div>
        {/* Brand strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-4 text-gray-400 font-extrabold tracking-widest text-xs sm:text-sm uppercase">
          <img src="/logo-wordmark.png" alt="AYASOFYA" className="h-4 w-auto opacity-70" /><span>Jubba</span><span>Panjabi</span><span>Hijab</span><span>Abaya</span><span>Perfume</span><span>Watch</span>
        </div>
      </div>
      {/* Dark footer */}
      <div style={{ background: '#0d2218' }} className="text-white">
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <img src="/logo-wordmark-white.png" alt="AYASOFYA" className="h-8 w-auto" />
            <p className="mt-3 text-xs leading-relaxed text-white/60">
              Email: {email}<br />WhatsApp: {phone}<br />{getSetting('site_address', 'Dhaka, Bangladesh')}
            </p>
          </div>
          <nav>
            <p className="text-xs font-extrabold uppercase tracking-wider" style={{ color: GOLD }}>Customer Service</p>
            {SERVICE.map(([label, url], i) => (
              <Link key={i} to={url} className="block mt-2.5 text-xs text-white/65 hover:text-white">{label}</Link>
            ))}
          </nav>
          <nav>
            <p className="text-xs font-extrabold uppercase tracking-wider" style={{ color: GOLD }}>Corporate</p>
            {CORP.map(([label, url], i) => (
              <Link key={i} to={url} className="block mt-2.5 text-xs text-white/65 hover:text-white">{label}</Link>
            ))}
          </nav>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider" style={{ color: GOLD }}>Social Media</p>
            <div className="flex gap-2 mt-3">
              <a href={fb} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f5c518] hover:text-[#1a3a2a]"><FacebookIcon /></a>
              {ig && <a href={ig} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f5c518] hover:text-[#1a3a2a]"><InstagramIcon /></a>}
              {yt && <a href={yt} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f5c518] hover:text-[#1a3a2a]"><YoutubeIcon /></a>}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="max-w-7xl mx-auto px-4 py-3 text-[11px] text-white/45">Copyright © {new Date().getFullYear()} AYASOFYA. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
