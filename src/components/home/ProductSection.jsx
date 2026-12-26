import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ProductCard from '../product/ProductCard';
import api from '../../api/axios';
const G = '#1a3a2a'; const GOLD = '#f5c518';
export default function ProductSection({ title, subtitle, queryParams = {}, viewAllUrl = '/shop', limit = 8 }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const queryKey = JSON.stringify(queryParams);
  useEffect(() => {
    const params = new URLSearchParams({ limit, ...JSON.parse(queryKey) }).toString();
    api.get(`/products?${params}`)
      .then((res) => setProducts(res.data.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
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
      <div className="p-3 sm:p-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
        {loading
          ? [...Array(4)].map((_, i) => <div key={i} className="aspect-[4/5] bg-[#f3ead2] animate-pulse" />)
          : products.map((product, i) => <ProductCard key={product.id} product={product} index={i} />)}
      </div>
    </section>
  );
}
