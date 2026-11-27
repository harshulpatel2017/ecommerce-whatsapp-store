import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Lock,
  MessageCircle,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Unlock,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  LOCKED_MERCHANT_MODULES,
  PRODUCTS,
  STORE_CONFIG,
  formatINR,
} from './data/storeData';
import { ProductArtwork } from './components/ProductArtwork';
import { CartDrawer } from './components/CartDrawer';
import { DemoInquiryModal } from './components/DemoInquiryModal';
import { UnlockedMerchantModal } from './components/UnlockedMerchantModal';

function QuickViewModal({ product, selectedVariant, onSelectVariant, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-slate-50 flex items-center justify-center">
          <ProductArtwork
            type={product.visualType}
            accentHex={selectedVariant.hex}
            className="w-full h-64"
          />
        </div>
        <div className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                {product.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                aria-label="Close quick view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <h3 className="text-xl font-bold font-display text-slate-900 mt-3">{product.name}</h3>
            <p className="text-xs font-mono text-slate-400 mt-0.5">SKU: {product.sku}</p>
            <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{product.shortDesc}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {product.specs.map((spec) => (
                <span
                  key={spec}
                  className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium"
                >
                  {spec}
                </span>
              ))}
            </div>

            <div className="mt-4">
              <div className="text-xs font-semibold text-slate-500 mb-2">
                Finish: <span className="text-slate-900">{selectedVariant.name}</span>
              </div>
              <div className="flex items-center gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.name}
                    type="button"
                    onClick={() => onSelectVariant(product.id, variant)}
                    className={`w-7 h-7 rounded-full border-2 transition-transform ${
                      selectedVariant.name === variant.name
                        ? 'border-emerald-600 scale-110'
                        : 'border-white shadow-sm'
                    }`}
                    style={{ backgroundColor: variant.hex }}
                    title={variant.name}
                    aria-label={variant.name}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <div>
              <div className="text-xl font-bold text-slate-900">{formatINR(product.price)}</div>
              <div className="text-xs text-slate-400 line-through">{formatINR(product.mrp)}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedVariant);
                onClose();
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const initialFullAccess =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('access') === 'full';

  const [isFullAccess, setIsFullAccess] = useState(initialFullAccess);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedVariants, setSelectedVariants] = useState(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.variants[0]]))
  );
  const [cartItems, setCartItems] = useState([
    { ...PRODUCTS[0], variant: PRODUCTS[0].variants[0], qty: 1 },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [inquiryModal, setInquiryModal] = useState({ open: false, lockedTarget: '' });
  const [isMerchantConsoleOpen, setIsMerchantConsoleOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const textMatch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query);
      return catMatch && textMatch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const handleSelectVariant = (productId, variant) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variant }));
  };

  const handleAddToCart = (product, variant) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.id === product.id && item.variant.name === variant.name
      );
      if (idx >= 0) {
        return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, variant, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id, variantName, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id && item.variant.name === variantName
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (id, variantName) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.variant.name === variantName))
    );
  };

  const handleLockedFeatureClick = (title) => {
    if (isFullAccess) {
      setIsMerchantConsoleOpen(true);
    } else {
      setInquiryModal({ open: true, lockedTarget: title });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Preview Mode Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <a
              href={STORE_CONFIG.portfolioUrl}
              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Portfolio Brochure
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="inline-flex items-center gap-1.5">
              {isFullAccess ? (
                <>
                  <Unlock className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300 font-semibold">Full Merchant Demo Unlocked</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 text-amber-400" />
                  <span>
                    <strong className="text-white">Visitor Preview Mode:</strong> Browse &amp; test WhatsApp Cart freely. B2B &amp; Admin locked.
                  </span>
                </>
              )}
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleLockedFeatureClick('Full Storefront, B2B Portal & Odoo Sync')}
            className="px-3 py-1 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors"
          >
            {isFullAccess ? 'Open Merchant Console' : 'Request Full Demo Access'}
          </button>
        </div>
      </div>

      {/* Store Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold font-display shadow-sm">
              AM
            </div>
            <div>
              <div className="font-display font-bold text-slate-900 leading-none">
                {STORE_CONFIG.brand}
              </div>
              <div className="text-[11px] text-slate-500 hidden sm:block">
                WhatsApp Commerce Store
              </div>
            </div>
          </a>

          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search earbuds, smart watch, GaN charger..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 border border-transparent focus:bg-white focus:border-emerald-500 outline-none text-sm"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleLockedFeatureClick('B2B Wholesale & Merchant Admin')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-amber-400 text-xs font-semibold text-slate-700 bg-white"
            >
              {isFullAccess ? (
                <Unlock className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-amber-500" />
              )}
              B2B / Admin
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-emerald-400" />
              <span>Cart</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-xs font-bold">
                {totalCartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                <MessageCircle className="w-3.5 h-3.5" />
                E-Commerce + Instant WhatsApp Checkout Demo
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight leading-tight">
                Smart Gadgets. <span className="text-emerald-400">One-Tap WhatsApp</span> Order Flow.
              </h1>
              <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
                Explore a conversion-focused Indian D2C storefront: filter products, pick finish variants, test promo code <code className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 font-mono text-sm">WELCOME10</code>, and generate formatted WhatsApp orders right from the cart drawer.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm transition-colors"
                >
                  Browse Store Catalog
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  Try WhatsApp Cart ({totalCartCount})
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-md space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="font-semibold text-emerald-300 uppercase tracking-wider">
                    How This Store Works
                  </span>
                  <span>D2C + Odoo Ready</span>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      step: '01',
                      title: 'Shop & Customize Variants',
                      desc: 'Visitors browse SKUs, switch finishes, and add items to the slide-out cart.',
                    },
                    {
                      step: '02',
                      title: 'Instant WhatsApp Checkout',
                      desc: 'Cart compiles SKU, quantity, promo & delivery city into a ready WhatsApp order.',
                    },
                    {
                      step: '03',
                      title: 'Merchant Admin & B2B (Gated)',
                      desc: 'Razorpay gateway, GST invoicing & Odoo stock sync unlock after demo inquiry.',
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-white/5"
                    >
                      <span className="text-xs font-mono font-bold text-emerald-400 mt-0.5">
                        {item.step}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-white">{item.title}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Strip */}
        <section className="bg-white border-b border-slate-200 py-5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 text-slate-700 font-medium">
              <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              Instant WhatsApp Order Flow
            </div>
            <div className="flex items-center gap-2.5 text-slate-700 font-medium">
              <Truck className="w-5 h-5 text-emerald-600 shrink-0" />
              Pan-India Dispatch Ready
            </div>
            <div className="flex items-center gap-2.5 text-slate-700 font-medium">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              1-Year Brand Warranty UX
            </div>
            <div className="flex items-center gap-2.5 text-slate-700 font-medium">
              <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
              Promo Code: WELCOME10
            </div>
          </div>
        </section>

        {/* Catalog */}
        <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
                SmartTech Storefront Catalog
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Pick a finish swatch and click Add to Cart to test WhatsApp Checkout.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="md:hidden relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 outline-none focus:border-emerald-500"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <p className="text-slate-600 text-sm">No products match "{searchQuery}".</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-3 text-sm font-semibold text-emerald-600 hover:underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const activeVariant = selectedVariants[product.id] || product.variants[0];
                const discountPct = Math.round(
                  ((product.mrp - product.price) / product.mrp) * 100
                );

                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col justify-between hover:shadow-lg hover:border-emerald-200 transition-all"
                  >
                    <div>
                      <div className="relative">
                        <ProductArtwork
                          type={product.visualType}
                          accentHex={activeVariant.hex}
                          className="w-full h-44 cursor-pointer"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/95 border border-slate-200 text-[11px] font-semibold text-slate-800 shadow-sm">
                          {product.badge}
                        </span>
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[11px] font-bold">
                          {discountPct}% OFF
                        </span>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>{product.category}</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            {product.rating} ({product.reviews})
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 mt-1">{product.name}</h3>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                          {product.shortDesc}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center gap-1.5">
                        {product.variants.map((variant) => (
                          <button
                            key={variant.name}
                            type="button"
                            onClick={() => handleSelectVariant(product.id, variant)}
                            className={`w-5 h-5 rounded-full border-2 transition-transform ${
                              activeVariant.name === variant.name
                                ? 'border-emerald-600 scale-110'
                                : 'border-white shadow-sm'
                            }`}
                            style={{ backgroundColor: variant.hex }}
                            title={variant.name}
                            aria-label={`${product.name} ${variant.name}`}
                          />
                        ))}
                        <span className="text-[11px] text-slate-500 ml-1 truncate">
                          {activeVariant.name}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-lg font-extrabold text-slate-900">
                          {formatINR(product.price)}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          {formatINR(product.mrp)}
                        </span>
                      </div>
                      <div className="grid grid-cols-5 gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddToCart(product, activeVariant)}
                          className="col-span-3 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Add to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuickViewProduct(product)}
                          className="col-span-2 py-2.5 px-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
                        >
                          Quick View
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Gated Merchant & B2B Section */}
        <section className="bg-slate-900 text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-3">
                  {isFullAccess ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  {isFullAccess ? 'Merchant Features Unlocked' : 'Restricted in Visitor Preview Mode'}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
                  Backend Merchant, B2B &amp; Odoo ERP Controls
                </h2>
                <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                  Click any module below to request a guided walkthrough via WhatsApp or Email.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleLockedFeatureClick('Complete Merchant & Odoo Suite')}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shrink-0"
              >
                {isFullAccess ? 'Launch Merchant Console' : 'Unlock Full Merchant Demo'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {LOCKED_MERCHANT_MODULES.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleLockedFeatureClick(mod.title)}
                  className="text-left p-6 rounded-2xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 hover:border-amber-400/50 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-700 text-emerald-300">
                        {mod.badge}
                      </span>
                      <span className="p-1.5 rounded-lg bg-amber-500/15 text-amber-300">
                        {isFullAccess ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-700/80 text-xs font-semibold text-amber-300 flex items-center justify-between">
                    <span>{isFullAccess ? 'Open Unlocked Tool' : 'Inquire to Unlock'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-900 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <span className="font-semibold text-white">{STORE_CONFIG.brand}</span> — Built as an E-Commerce + WhatsApp Checkout Demo by{' '}
            <a
              href={STORE_CONFIG.portfolioUrl}
              className="text-emerald-400 hover:underline font-medium"
            >
              Harshul Patel
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href={`mailto:${STORE_CONFIG.email}`} className="hover:text-white">
              {STORE_CONFIG.email}
            </a>
            <span>•</span>
            <span>{STORE_CONFIG.whatsapp}</span>
          </div>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onAddSampleProduct={() => handleAddToCart(PRODUCTS[0], PRODUCTS[0].variants[0])}
        onOpenInquiry={(target) => {
          setIsCartOpen(false);
          handleLockedFeatureClick(target);
        }}
      />

      <QuickViewModal
        product={quickViewProduct}
        selectedVariant={
          quickViewProduct ? selectedVariants[quickViewProduct.id] || quickViewProduct.variants[0] : null
        }
        onSelectVariant={handleSelectVariant}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <DemoInquiryModal
        isOpen={inquiryModal.open}
        lockedTarget={inquiryModal.lockedTarget}
        onClose={() => setInquiryModal({ open: false, lockedTarget: '' })}
        onUnlockSuccess={() => {
          setIsFullAccess(true);
          setIsMerchantConsoleOpen(true);
        }}
      />

      <UnlockedMerchantModal
        isOpen={isMerchantConsoleOpen}
        onClose={() => setIsMerchantConsoleOpen(false)}
      />
    </div>
  );
}
