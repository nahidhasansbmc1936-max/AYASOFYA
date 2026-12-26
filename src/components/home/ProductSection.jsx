import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../product/ProductCard';
import api from '../../api/axios';

const G = '#1a3a2a';
const GOLD = '#f5c518';

/** Centered heading + 3-column grid, matching the reference layout. */
export default function ProductSection({ title, subtitle, queryParams = {}, viewAllUrl = '/shop', bgClass = '' }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const queryKey = JSON.stringify(queryParams);

  useEffect(() => {
    const params = new URLSearchParams({ limit: 6, ...JSON.parse(queryKey) }).toString();
    api.get(`/products?${params}`)
      .then((res) => setProducts(res.data.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [queryKey]);

  if (!loading && products.length === 0) return null;

  return (
    <section className={`py-14 md:py-20 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: G }}>{title}</h2>
          {subtitle && <p className="text-gray-500 text-sm md:text-base mt-2">{subtitle}</p>}
          <div className="mx-auto mt-4 h-1 w-16 rounded-full" style={{ background: GOLD }} />
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-7">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-[#f3ead2] animate-pulse" style={{ borderRadius: 28 }} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-7">
            {products.map((product, i) => <ProductCard key={product.id} product={product} index={i} />)}
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            to={viewAllUrl}
            className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white shadow transition-transform hover:scale-105"
            style={{ background: G }}
          >
            View All <ArrowRight size={16} style={{ color: GOLD }} />
          </Link>
        </div>
      </div>
    </section>
  );
}
