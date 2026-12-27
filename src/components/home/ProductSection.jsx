import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ProductCard from '../product/ProductCard';
import api from '../../api/axios';
const G = '#1a3a2a'; const GOLD = '#f5c518';
const CAT_MAP = {
  'mens-collection': ['mens-collection','jubba','panjabi','t-shirt','waistcoat','mens-shirt','mens-pants','mens-kurta','mens-perfume','mens-watch','mens-shoes'],
  'womens-collection': ['womens-collection','abaya','hijab','salat-hijab','womens-three-piece','three-piece','dresses','womens-perfume','womens-watch','womens-shoes'],
  perfume: ['perfume','premium-perfume','arabic-perfume','mens-perfume','womens-perfume'],
  watch: ['watch','mens-watch','womens-watch'],
  sunnah: ['sunnah','sunnah-gift'],
};
const FALLBACK = [{"id": "b3778002-dd97-45b7-b80c-7d2500c1f9e9", "name": "Men's Cotton T-Shirt", "slug": "mens-cotton-t-shirt", "regular_price": 799, "sale_price": 599, "stock_quantity": 200, "stock_status": "in_stock", "images": [], "category_slug": "t-shirt", "is_new_arrival": false, "is_featured": false, "is_bestseller": true}, {"id": "82b30ff6-f913-43b8-bfe5-a75da927d0f2", "name": "Women's Salat Hijab", "slug": "womens-salat-hijab", "regular_price": 599, "sale_price": 449, "stock_quantity": 150, "stock_status": "in_stock", "images": [], "category_slug": "salat-hijab", "is_new_arrival": true, "is_featured": false, "is_bestseller": false}, {"id": "1b174895-aacf-4f66-92d0-8194d4a430d6", "name": "Katan Three Piece", "slug": "katan-three-piece", "regular_price": 5999, "sale_price": 4999, "stock_quantity": 15, "stock_status": "in_stock", "images": [], "category_slug": "three-piece", "is_new_arrival": true, "is_featured": true, "is_bestseller": false}, {"id": "72ea89ae-eb12-4d43-a139-7c840096ceb8", "name": "Premium Leather Shoes", "slug": "premium-leather-shoes", "regular_price": 3499, "sale_price": 2799, "stock_quantity": 40, "stock_status": "in_stock", "images": [], "category_slug": "mens-shoes", "is_new_arrival": false, "is_featured": false, "is_bestseller": true}, {"id": "73114059-e351-4c63-a3c4-c82367e94a19", "name": "Sunnah Gift Box", "slug": "sunnah-gift-box", "regular_price": 1499, "sale_price": 1199, "stock_quantity": 60, "stock_status": "in_stock", "images": [], "category_slug": "sunnah-gift", "is_new_arrival": true, "is_featured": true, "is_bestseller": true}, {"id": "0993c056-0523-4a74-8e9e-8973a4c48113", "name": "Rose Musk Perfume - 100ml", "slug": "rose-musk-perfume-100ml", "regular_price": 1999, "sale_price": 1599, "stock_quantity": 45, "stock_status": "in_stock", "images": [], "category_slug": "premium-perfume", "is_new_arrival": true, "is_featured": false, "is_bestseller": true}, {"id": "d4b71bea-62db-4116-b86d-36e05962587d", "name": "Elegant Men's Watch - Gold", "slug": "elegant-mens-watch-gold", "regular_price": 4999, "sale_price": 3999, "stock_quantity": 20, "stock_status": "in_stock", "images": [], "category_slug": "mens-watch", "is_new_arrival": true, "is_featured": true, "is_bestseller": false}, {"id": "c993144b-d48c-4161-81b4-48023d8f9845", "name": "Arabic Oud Perfume - 50ml", "slug": "arabic-oud-perfume-50ml", "regular_price": 2999, "sale_price": 2499, "stock_quantity": 30, "stock_status": "in_stock", "images": [], "category_slug": "arabic-perfume", "is_new_arrival": false, "is_featured": true, "is_bestseller": true}, {"id": "02067752-7072-48df-ac46-7bcbf564af99", "name": "Premium Hijab Set", "slug": "premium-hijab-set", "regular_price": 899, "sale_price": 699, "stock_quantity": 100, "stock_status": "in_stock", "images": [], "category_slug": "hijab", "is_new_arrival": true, "is_featured": false, "is_bestseller": true}, {"id": "9acc9159-caa7-497a-8853-8b02ee858939", "name": "Classic White Panjabi", "slug": "classic-white-panjabi", "regular_price": 1299, "sale_price": 999, "stock_quantity": 35, "stock_status": "in_stock", "images": [], "category_slug": "panjabi", "is_new_arrival": true, "is_featured": true, "is_bestseller": false}, {"id": "0e644ba7-8336-45c8-a5ba-93ee8555edb7", "name": "Luxury Abaya - Black", "slug": "luxury-abaya-black", "regular_price": 3499, "sale_price": 2799, "stock_quantity": 25, "stock_status": "in_stock", "images": [], "category_slug": "abaya", "is_new_arrival": false, "is_featured": true, "is_bestseller": true}, {"id": "3a0ef6f9-1bff-4f2c-bfef-a254fe885864", "name": "Premium Katan Jubba", "slug": "premium-katan-jubba", "regular_price": 2499, "sale_price": 1999, "stock_quantity": 50, "stock_status": "in_stock", "images": [], "category_slug": "jubba", "is_new_arrival": true, "is_featured": true, "is_bestseller": true}];
let cache = null;
function fetchAll() {
  if (!cache) cache = api.get('/products?limit=50').then((r) => r.data.products || []).catch(() => []);
  return cache;
}
function filterProducts(all, q) {
  let list = all;
  if (q.new_arrival) list = list.filter((p) => p.is_new_arrival);
  if (q.featured) list = list.filter((p) => p.is_featured);
  if (q.bestseller) list = list.filter((p) => p.is_bestseller);
  if (q.offer) list = list.filter((p) => p.sale_price && p.sale_price < p.regular_price);
  if (q.category) {
    const slugs = CAT_MAP[q.category] || [q.category];
    list = list.filter((p) => slugs.includes(p.category_slug));
  }
  return list;
}
export default function ProductSection({ title, subtitle, queryParams = {}, viewAllUrl = '/shop', limit = 8 }) {
  const [products, setProducts] = useState(() => filterProducts(FALLBACK, queryParams).slice(0, limit));
  const [loading, setLoading] = useState(false);
  const queryKey = JSON.stringify(queryParams);
  useEffect(() => {
    let alive = true;
    fetchAll().then((all) => {
      if (!alive) return;
      setProducts(filterProducts(all, JSON.parse(queryKey)).slice(0, limit));
      setLoading(false);
    });
    return () => { alive = false; };
  }, [queryKey, limit]);
  if (!loading && products.length === 0) return null;
  return (
    <section className="bg-white border border-[#e8e2cf] mt-4">
      <div className="flex items-center justify-between border-b border-[#eee7d2] px-3 sm:px-4 py-3">
        <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wide" style={{ color: G }}>
          <span className="inline-block w-1.5 h-4 mr-2 align-[-2px]" style={{ background: GOLD }} />{title}
        </h2>
        <Link to={viewAllUrl} className="text-xs font-bold flex items-center gap-0.5" style={{ color: G }}>
          View All <ChevronRight size={14} />
        </Link>
      </div>
      {subtitle && <p className="px-3 sm:px-4 pt-2 text-xs text-gray-500">{subtitle}</p>}
      <div className="p-3 sm:p-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 [&>*]:min-w-0">
        {loading
          ? [...Array(4)].map((_, i) => <div key={i} className="aspect-[4/5] bg-[#f3ead2] animate-pulse" />)
          : products.map((product, i) => <ProductCard key={product.id} product={product} index={i} />)}
      </div>
    </section>
  );
}
