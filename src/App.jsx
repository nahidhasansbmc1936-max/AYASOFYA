import { Routes, Route, useParams } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { lazy, Suspense } from 'react';
import Layout from './components/layout/Layout';

import HomePage from './pages/HomePage';
const ShopPage = lazy(() => import('./pages/ShopPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrderConfirmationPage = lazy(() => import('./pages/OrderConfirmationPage'));
const TrackOrderPage = lazy(() => import('./pages/TrackOrderPage'));
const LoginPage = lazy(() => import('./pages/account/LoginPage'));
const RegisterPage = lazy(() => import('./pages/account/RegisterPage'));
const AccountPage = lazy(() => import('./pages/account/AccountPage'));
const ProfileTab = lazy(() => import('./pages/account/ProfileTab'));
const OrdersTab = lazy(() => import('./pages/account/OrdersTab'));
const WishlistTab = lazy(() => import('./pages/account/WishlistTab'));
const ChangePasswordTab = lazy(() => import('./pages/account/ChangePasswordTab'));
const BlogListPage = lazy(() => import('./pages/BlogPage').then(m => ({ default: m.BlogListPage })));
const BlogPostPage = lazy(() => import('./pages/BlogPage').then(m => ({ default: m.BlogPostPage })));
const StaticPage = lazy(() => import('./pages/StaticPages').then(m => ({ default: m.StaticPage })));
const ContactPage = lazy(() => import('./pages/StaticPages').then(m => ({ default: m.ContactPage })));
const AboutPage = lazy(() => import('./pages/StaticPages').then(m => ({ default: m.AboutPage })));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const DashboardPage = lazy(() => import('./pages/admin/DashboardPage'));
const AdminOrdersPage = lazy(() => import('./pages/admin/AdminOrdersPage'));
const AdminOrderDetailPage = lazy(() => import('./pages/admin/AdminOrderDetailPage'));
const AdminProductsPage = lazy(() => import('./pages/admin/AdminProductsPage'));
const AdminProductFormPage = lazy(() => import('./pages/admin/AdminProductFormPage'));
const AdminCategoriesPage = lazy(() => import('./pages/admin/AdminCategoriesPage'));
const AdminCouponsPage = lazy(() => import('./pages/admin/AdminCouponsPage'));
const AdminBannersPage = lazy(() => import('./pages/admin/AdminBannersPage'));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'));
const AdminAccountPage = lazy(() => import('./pages/admin/AdminAccountPage'));

const AdminCustomersPage = lazy(() => import('./pages/admin/AdminCustomersPage'));
const AdminReviewsPage = lazy(() => import('./pages/admin/AdminReviewsPage'));
const AdminBlogPage = lazy(() => import('./pages/admin/AdminBlogPage'));
const AdminMediaPage = lazy(() => import('./pages/admin/AdminMediaPage'));
const AdminPagesPage = lazy(() => import('./pages/admin/AdminPagesPage'));

const Spin = () => (
  <div className="flex items-center justify-center h-64">
    <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#1a3a2a', borderTopColor: 'transparent' }} />
  </div>
);

function CategoryPage() {
  const { slug } = useParams();
  return <ShopPage categorySlug={slug} />;
}

function AdminHomepagePage() {
  return (
    <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
      <div className="text-4xl mb-4">🏠</div>
      <h2 className="text-xl font-bold mb-2" style={{ color: '#1a3a2a' }}>Homepage Manager</h2>
      <p className="text-gray-500 text-sm">Section order and visibility coming soon. Use Settings to update site content.</p>
    </div>
  );
}

function NotFound() {
  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center px-4">
          <div className="text-7xl font-bold mb-4" style={{ color: '#1a3a2a' }}>404</div>
          <h2 className="text-2xl font-bold mb-2" style={{ color: '#1a3a2a' }}>Page Not Found</h2>
          <p className="text-gray-500 mb-6">The page you're looking for doesn't exist.</p>
          <a href="/" className="px-8 py-3 rounded-xl font-semibold text-white" style={{ background: '#1a3a2a' }}>Go Home</a>
        </div>
      </div>
    </Layout>
  );
}

export default function App() {
  return (
    <>
      <Suspense fallback={<Spin />}><Routes>
        {/* Store */}
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/shop" element={<Layout><ShopPage /></Layout>} />
        <Route path="/offers" element={<Layout><ShopPage title="Offer Sale" /></Layout>} />
        <Route path="/category/:slug" element={<Layout><CategoryPage /></Layout>} />
        <Route path="/product/:slug" element={<Layout><ProductDetailPage /></Layout>} />
        <Route path="/cart" element={<Layout><CartPage /></Layout>} />
        <Route path="/checkout" element={<Layout><CheckoutPage /></Layout>} />
        <Route path="/order-confirmation" element={<Layout><OrderConfirmationPage /></Layout>} />
        <Route path="/track-order" element={<Layout><TrackOrderPage /></Layout>} />

        {/* Auth */}
        <Route path="/login" element={<Layout><LoginPage /></Layout>} />
        <Route path="/register" element={<Layout><RegisterPage /></Layout>} />

        {/* Account */}
        <Route path="/account" element={<Layout><AccountPage /></Layout>}>
          <Route index element={<ProfileTab />} />
          <Route path="orders" element={<OrdersTab />} />
          <Route path="wishlist" element={<WishlistTab />} />
          <Route path="addresses" element={<ProfileTab />} />
          <Route path="change-password" element={<ChangePasswordTab />} />
        </Route>

        {/* Blog */}
        <Route path="/blog" element={<Layout><BlogListPage /></Layout>} />
        <Route path="/blog/:slug" element={<Layout><BlogPostPage /></Layout>} />

        {/* Static pages */}
        <Route path="/about" element={<Layout><AboutPage /></Layout>} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
        <Route path="/privacy-policy" element={<Layout><StaticPage slug="privacy-policy" /></Layout>} />
        <Route path="/return-refund-policy" element={<Layout><StaticPage slug="return-refund-policy" /></Layout>} />
        <Route path="/terms-conditions" element={<Layout><StaticPage slug="terms-conditions" /></Layout>} />
        <Route path="/faq" element={<Layout><StaticPage slug="faq" /></Layout>} />
        <Route path="/page/:slug" element={<Layout><StaticPage /></Layout>} />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="orders/:id" element={<AdminOrderDetailPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="products/new" element={<AdminProductFormPage />} />
          <Route path="products/:id/edit" element={<AdminProductFormPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="coupons" element={<AdminCouponsPage />} />
          <Route path="banners" element={<AdminBannersPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
          <Route path="customizer" element={<AdminSettingsPage />} />
          <Route path="account" element={<AdminAccountPage />} />
          <Route path="homepage" element={<AdminHomepagePage />} />
          <Route path="customers" element={<Suspense fallback={<Spin />}><AdminCustomersPage /></Suspense>} />
          <Route path="reviews" element={<Suspense fallback={<Spin />}><AdminReviewsPage /></Suspense>} />
          <Route path="blog" element={<Suspense fallback={<Spin />}><AdminBlogPage /></Suspense>} />
          <Route path="media" element={<Suspense fallback={<Spin />}><AdminMediaPage /></Suspense>} />
          <Route path="pages" element={<Suspense fallback={<Spin />}><AdminPagesPage /></Suspense>} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes></Suspense>

      <Toaster position="top-center" toastOptions={{
        duration: 3000,
        style: { borderRadius: '12px', padding: '12px 16px', fontSize: '14px', fontWeight: 500 }
      }} />
    </>
  );
}
