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
import { FALLBACK_PRODUCTS as FALLBACK } from '../../data/fallbackProducts';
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
