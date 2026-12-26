import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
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
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.05 }}
      className="group relative overflow-hidden bg-[#f3ead2] shadow-sm hover:shadow-2xl transition-shadow duration-300"
      style={{ borderRadius: 28 }}
    >
      <Link to={`/product/${product.slug}`} className="block relative aspect-[3/4]">
        <img
          src={imgUrl(images[0])}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/5" style={{ background: 'linear-gradient(to top, rgba(13,34,24,0.82), rgba(13,34,24,0))' }} />

        <div className="absolute top-3 left-3 md:top-4 md:left-4 flex flex-col gap-2">
          {hasDiscount && discount > 0 && (
            <span className="rounded-full px-3 py-1 text-[11px] font-bold" style={{ background: GOLD, color: G }}>{discount}% OFF</span>
          )}
          {product.is_new_arrival && !hasDiscount && (
            <span className="rounded-full px-3 py-1 text-[11px] font-bold text-white" style={{ background: G }}>NEW</span>
          )}
        </div>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label="Add to wishlist"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart size={17} className={wishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
        </button>

        {outOfStock && (
          <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
            <span className="bg-white text-gray-800 text-xs font-bold px-4 py-2 rounded-full">Out of Stock</span>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 p-3.5 md:p-5 flex items-end justify-between gap-2">
          <div className="min-w-0 text-white">
            <h3 className="font-semibold text-[13px] md:text-lg leading-snug line-clamp-2">{product.name}</h3>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-bold text-[15px] md:text-lg whitespace-nowrap" style={{ color: GOLD }}>{formatPrice(price)}</span>
              {hasDiscount && <span className="text-[11px] md:text-sm text-white/70 line-through whitespace-nowrap">{formatPrice(product.regular_price)}</span>}
            </div>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={outOfStock}
            aria-label={`Add ${product.name} to cart`}
            className="shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 disabled:opacity-50"
            style={{ background: GOLD, color: G }}
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </Link>
    </motion.article>
  );
}
