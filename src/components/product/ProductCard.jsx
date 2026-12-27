import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { formatPrice, imgUrl } from '../../utils/format';
import useCartStore from '../../store/useCartStore';
import useAuthStore from '../../store/useAuthStore';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const G = '#1a3a2a';
const GOLD = '#f5c518';

/**
 * Reference-led card: tall rounded photo, name + price overlaid at the
 * bottom-left, cart button at the bottom-right. AYASOFYA colors kept.
 */
export default function ProductCard({ product, index = 0 }) {
  const [wishlisted, setWishlisted] = useState(false);
  const { addItem } = useCartStore();
  const { customer } = useAuthStore();
  if (!product) return null;

  let images = [];
  try { images = Array.isArray(product.images) ? product.images : JSON.parse(product.images || '[]'); } catch (_) { images = []; }
  const price = product.sale_price || product.regular_price;
  const hasDiscount = product.sale_price && product.sale_price < product.regular_price;
  const discount = hasDiscount ? Math.round(((product.regular_price - product.sale_price) / product.regular_price) * 100) : 0;
  const outOfStock = product.stock_status === 'out_of_stock' || product.stock_quantity === 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addItem(product, 1, {});
    toast.success(`${product.name} added to cart!`, { icon: '🛒', duration: 2000 });
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!customer) { toast.error('Please login to add to wishlist'); return; }
    try {
      const res = await api.post(`/customers/wishlist/${product.id}`);
      setWishlisted(res.data.added);
      toast.success(res.data.message);
    } catch { toast.error('Failed'); }
  };

  return (
    <article className="group w-full min-w-0 overflow-hidden bg-white border border-[#eee7d2] hover:shadow-lg transition-shadow flex flex-col">
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#f7f3e6]">
          <img src={imgUrl(images[0] || (product.slug ? `/products/${product.slug}.webp` : ''))} alt={product.name} loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
          {hasDiscount && discount > 0 && (
            <span className="absolute top-0 left-0 px-2 py-1 text-[10px] font-bold" style={{ background: GOLD, color: G }}>-{discount}%</span>
          )}
          {product.is_new_arrival && !hasDiscount && (
            <span className="absolute top-0 left-0 px-2 py-1 text-[10px] font-bold text-white" style={{ background: G }}>NEW</span>
          )}
          {outOfStock && (
            <span className="absolute inset-0 bg-black/35 flex items-center justify-center">
              <span className="bg-white text-gray-800 text-xs font-bold px-3 py-1.5">Out of Stock</span>
            </span>
          )}
        </div>
        <div className="p-3">
          <h3 className="text-[13px] md:text-sm font-medium text-gray-800 leading-snug line-clamp-2 min-h-[34px]">{product.name}</h3>
          <div className="mt-1 flex gap-0.5" aria-label="Rated 5 out of 5">
            {[1,2,3,4,5].map((s) => <Star key={s} size={12} fill={GOLD} color={GOLD} />)}
          </div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-bold text-[15px] md:text-base" style={{ color: G }}>{formatPrice(price)}</span>
            {hasDiscount && <span className="text-[11px] md:text-xs text-gray-400 line-through">{formatPrice(product.regular_price)}</span>}
          </div>
        </div>
      </Link>
      <div className="px-3 pb-3 pt-1 mt-auto flex items-stretch gap-2">
        <button type="button" onClick={handleAddToCart} disabled={outOfStock}
          className="flex-1 min-w-0 h-11 px-1 text-[11px] sm:text-[12px] leading-none font-bold uppercase tracking-normal sm:tracking-wider disabled:opacity-50 flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap overflow-hidden"
          style={{ background: GOLD, color: G }}>
          <ShoppingCart size={15} className="shrink-0" /><span>Add to Cart</span>
        </button>
        <button type="button" onClick={handleWishlist} aria-label="Add to wishlist"
          className="w-10 sm:w-11 h-11 shrink-0 border border-[#e8e2cf] flex items-center justify-center">
          <Heart size={16} className={wishlisted ? 'fill-red-500 text-red-500' : 'text-gray-500'} />
        </button>
      </div>
    </article>
  );
}
