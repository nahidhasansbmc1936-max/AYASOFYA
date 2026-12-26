import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, ShoppingCart, User } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import useSettingsStore from '../../store/useSettingsStore';
import useCartStore from '../../store/useCartStore';

function MobileBottomNav() {
  const { pathname } = useLocation();
  const cartCount = useCartStore((s) => s.getItemCount());
  const items = [
    { to: '/', label: 'Home', Icon: Home, active: pathname === '/' },
    { to: '/shop', label: 'Shop', Icon: LayoutGrid, active: pathname.startsWith('/shop') || pathname.startsWith('/category') || pathname.startsWith('/product') },
    { to: '/cart', label: 'Cart', Icon: ShoppingCart, active: pathname.startsWith('/cart') || pathname.startsWith('/checkout'), badge: cartCount },
    { to: '/account', label: 'Account', Icon: User, active: pathname.startsWith('/account') || pathname === '/login' },
  ];
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-50 border-t" style={{ background: '#fffbe6', borderColor: '#eadfbd', paddingBottom: 'env(safe-area-inset-bottom)' }} aria-label="Mobile">
      <div className="grid grid-cols-4">
        {items.map(({ to, label, Icon, active, badge }) => (
          <Link key={to} to={to} className="relative flex flex-col items-center justify-center gap-0.5 py-2.5 min-h-[56px] text-[11px] font-semibold"
            style={{ color: active ? '#1a3a2a' : '#8a7d5a' }}>
            <span className="relative">
              <Icon size={22} strokeWidth={active ? 2.4 : 2} />
              {badge > 0 && (
                <span className="absolute -top-2 -right-3 text-[10px] font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center" style={{ background: '#f5c518', color: '#1a3a2a' }}>
                  {badge > 99 ? '99+' : badge}
                </span>
              )}
            </span>
            {label}
            {active && <span className="absolute top-0 h-0.5 w-10 rounded-full" style={{ background: '#f5c518' }} />}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default function Layout({ children }) {
  const { fetchSettings } = useSettingsStore();
  useEffect(() => { fetchSettings(); }, []);
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pb-[72px] lg:pb-0">{children}</main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
