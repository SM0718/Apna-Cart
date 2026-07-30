import { lazy, Suspense } from 'react';
import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
  Outlet,
  Link,
  useNavigate,
  useParams,
  useSearch,
  NotFoundRoute,
} from '@tanstack/react-router';
import RootLayout from '@/layouts/RootLayout';
import AuthLayout from '@/layouts/AuthLayout';
import AccountLayout from '@/layouts/AccountLayout';
import PageLoader from '@/components/custom/PageLoader';

// Lazy load all pages
const HomePage = lazy(() => import('@/pages/home/HomePage'));
const ProductListingPage = lazy(() => import('@/pages/products/ProductListingPage'));
const ProductDetailPage = lazy(() => import('@/pages/product/ProductDetailPage'));
const SearchPage = lazy(() => import('@/pages/search/SearchPage'));
const CartPage = lazy(() => import('@/pages/cart/CartPage'));
const CheckoutPage = lazy(() => import('@/pages/checkout/CheckoutPage'));
const CollectionPage = lazy(() => import('@/pages/collections/CollectionPage'));
const CategoryPage = lazy(() => import('@/pages/category/CategoryPage'));
const BrandPage = lazy(() => import('@/pages/brand/BrandPage'));
const AboutPage = lazy(() => import('@/pages/about/AboutPage'));
const ContactPage = lazy(() => import('@/pages/contact/ContactPage'));
const BlogPage = lazy(() => import('@/pages/blog/BlogPage'));
const BlogPostPage = lazy(() => import('@/pages/blog/BlogPostPage'));
const SellerPage = lazy(() => import('@/pages/seller/SellerPage'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage'));
const OtpPage = lazy(() => import('@/pages/auth/OtpPage'));
const ProfilePage = lazy(() => import('@/pages/account/ProfilePage'));
const OrdersPage = lazy(() => import('@/pages/account/OrdersPage'));
const AddressesPage = lazy(() => import('@/pages/account/AddressesPage'));
const WishlistPage = lazy(() => import('@/pages/account/WishlistPage'));
const NotificationsPage = lazy(() => import('@/pages/account/NotificationsPage'));
const SettingsPage = lazy(() => import('@/pages/account/SettingsPage'));
const NotFoundPage = lazy(() => import('@/pages/error/NotFoundPage'));
const ErrorPage = lazy(() => import('@/pages/error/ErrorPage'));
const OfflinePage = lazy(() => import('@/pages/error/OfflinePage'));

function LazyPage({ Component }: { Component: React.LazyExoticComponent<any> }) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

// Root route (/) — uses RootLayout with Outlet
const rootRoute = createRootRoute({
  component: () => <RootLayout />,
  notFoundComponent: () => <LazyPage Component={NotFoundPage} />,
});

// All main layout routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => <LazyPage Component={HomePage} />,
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products',
  component: () => <LazyPage Component={ProductListingPage} />,
});

const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/product/$slug',
  component: () => <LazyPage Component={ProductDetailPage} />,
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/search',
  component: () => <LazyPage Component={SearchPage} />,
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/cart',
  component: () => <LazyPage Component={CartPage} />,
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout',
  component: () => <LazyPage Component={CheckoutPage} />,
});

const collectionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/collections/$slug',
  component: () => <LazyPage Component={CollectionPage} />,
});

const categoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/category/$slug',
  component: () => <LazyPage Component={CategoryPage} />,
});

const brandRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/brand/$slug',
  component: () => <LazyPage Component={BrandPage} />,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: () => <LazyPage Component={AboutPage} />,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: () => <LazyPage Component={ContactPage} />,
});

const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blog',
  component: () => <LazyPage Component={BlogPage} />,
});

const blogPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blog/$slug',
  component: () => <LazyPage Component={BlogPostPage} />,
});

const sellerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/seller/$slug',
  component: () => <LazyPage Component={SellerPage} />,
});

// Auth routes — minimal centered layout
const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'auth-layout',
  component: () => <AuthLayout />,
});

const loginRoute = createRoute({
  getParentRoute: () => authRoute,
  path: '/login',
  component: () => <LazyPage Component={LoginPage} />,
});

const registerRoute = createRoute({
  getParentRoute: () => authRoute,
  path: '/register',
  component: () => <LazyPage Component={RegisterPage} />,
});

const forgotPasswordRoute = createRoute({
  getParentRoute: () => authRoute,
  path: '/forgot-password',
  component: () => <LazyPage Component={ForgotPasswordPage} />,
});

const otpRoute = createRoute({
  getParentRoute: () => authRoute,
  path: '/otp',
  component: () => <LazyPage Component={OtpPage} />,
});

// Account routes — sidebar + content layout
const accountRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'account-layout',
  component: () => <AccountLayout />,
});

const profileRoute = createRoute({
  getParentRoute: () => accountRoute,
  path: '/account/profile',
  component: () => <LazyPage Component={ProfilePage} />,
});

const ordersRoute = createRoute({
  getParentRoute: () => accountRoute,
  path: '/account/orders',
  component: () => <LazyPage Component={OrdersPage} />,
});

const addressesRoute = createRoute({
  getParentRoute: () => accountRoute,
  path: '/account/addresses',
  component: () => <LazyPage Component={AddressesPage} />,
});

const wishlistAccountRoute = createRoute({
  getParentRoute: () => accountRoute,
  path: '/account/wishlist',
  component: () => <LazyPage Component={WishlistPage} />,
});

const notificationsRoute = createRoute({
  getParentRoute: () => accountRoute,
  path: '/account/notifications',
  component: () => <LazyPage Component={NotificationsPage} />,
});

const settingsRoute = createRoute({
  getParentRoute: () => accountRoute,
  path: '/account/settings',
  component: () => <LazyPage Component={SettingsPage} />,
});

// Error routes
const errorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/error',
  component: () => <LazyPage Component={ErrorPage} />,
});

const offlineRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/offline',
  component: () => <LazyPage Component={OfflinePage} />,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  productsRoute,
  productDetailRoute,
  searchRoute,
  cartRoute,
  checkoutRoute,
  collectionRoute,
  categoryRoute,
  brandRoute,
  aboutRoute,
  contactRoute,
  blogRoute,
  blogPostRoute,
  sellerRoute,
  authRoute.addChildren([loginRoute, registerRoute, forgotPasswordRoute, otpRoute]),
  accountRoute.addChildren([
    profileRoute,
    ordersRoute,
    addressesRoute,
    wishlistAccountRoute,
    notificationsRoute,
    settingsRoute,
  ]),
  errorRoute,
  offlineRoute,
]);

const router = createRouter({
  routeTree,
  defaultPendingComponent: () => <PageLoader />,
});

export { router, Link, useNavigate, useParams, useSearch };
export type Router = typeof router;
