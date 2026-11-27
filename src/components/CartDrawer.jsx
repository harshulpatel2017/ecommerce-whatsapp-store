import React, { useState } from 'react';
import {
  Check,
  Copy,
  CreditCard,
  Lock,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_CONFIG, formatINR } from '../data/storeData';
import { ProductArtwork } from './ProductArtwork';

function buildWhatsAppOrderMessage({ items, subtotal, discount, finalTotal, customer, couponApplied }) {
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.variant.name}) x ${item.qty} = ${formatINR(item.price * item.qty)} [${item.sku}]`
  );

  return [
    `Hello ${STORE_CONFIG.brand},`,
    'I would like to place the following order via WhatsApp Checkout:',
    '',
    ...lines,
    '',
    `Subtotal: ${formatINR(subtotal)}`,
    ...(couponApplied ? [`Promo (WELCOME10): -${formatINR(discount)}`] : []),
    `Payable Total: ${formatINR(finalTotal)}`,
    '',
    `Customer Name: ${customer.name.trim() || 'Guest Shopper'}`,
    `Phone: ${customer.phone.trim() || 'Not specified'}`,
    `Delivery City / Address: ${customer.city.trim() || 'Not specified'}`,
    '',
    '(Sent from AuraMart SmartTech E-Commerce Demo)',
  ].join('\n');
}

export function CartDrawer({
  isOpen,
  isFullAccess,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onAddSampleProduct,
  onOpenInquiry,
}) {
  const [couponInput, setCouponInput] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [copied, setCopied] = useState(false);
  const [customer, setCustomer] = useState({ name: '', phone: '', city: '' });

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = Math.max(0, subtotal - discount);

  const orderMessage = buildWhatsAppOrderMessage({
    items,
    subtotal,
    discount,
    finalTotal,
    customer,
    couponApplied,
  });

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput.trim().toUpperCase() === 'WELCOME10') {
      setCouponApplied(true);
    }
  };

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleWhatsAppCheckout = () => {
    const url = `https://wa.me/${STORE_CONFIG.whatsappDigits}?text=${encodeURIComponent(orderMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold font-display text-slate-900">
              Your Cart ({items.reduce((sum, i) => sum + i.qty, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Your Cart is Empty</h3>
            <p className="text-sm text-slate-500 mt-1.5 max-w-xs">
              Add any smart gadget to test instant WhatsApp Checkout order formatting.
            </p>
            <button
              type="button"
              onClick={onAddSampleProduct}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
            >
              <Sparkles className="w-4 h-4" />
              Add Sample Bestseller
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.variant.name}`}
                  className="flex gap-3.5 p-3 rounded-xl border border-slate-200/80 bg-slate-50/50"
                >
                  <ProductArtwork
                    type={item.visualType}
                    accentHex={item.variant.hex}
                    className="w-20 h-20 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 truncate">{item.name}</h4>
                        <p className="text-xs text-slate-500">{item.variant.name}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id, item.variant.name)}
                        className="p-1 text-slate-400 hover:text-rose-600"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-slate-200 rounded-lg bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.variant.name, -1)}
                          className="p-1.5 text-slate-600 hover:text-slate-900"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-slate-900">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.variant.name, 1)}
                          className="p-1.5 text-slate-600 hover:text-slate-900"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-slate-900">
                        {formatINR(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Try promo: WELCOME10"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs uppercase outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
                >
                  {couponApplied ? 'Applied' : 'Apply'}
                </button>
              </form>

              {/* Delivery Details */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Delivery Details (For WhatsApp Order)
                </div>
                <input
                  type="text"
                  value={customer.name}
                  onChange={(e) => setCustomer((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Your Name"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-emerald-500"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomer((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="Phone Number"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-emerald-500"
                  />
                  <input
                    type="text"
                    value={customer.city}
                    onChange={(e) => setCustomer((p) => ({ ...p, city: e.target.value }))}
                    placeholder="City / Pin Code"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Order Text Preview */}
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-[11px] font-mono text-emerald-950 whitespace-pre-wrap leading-relaxed">
                {orderMessage}
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 bg-slate-50 space-y-3">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Promo (WELCOME10)</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-slate-900 pt-1">
                  <span>Total Payable</span>
                  <span>{formatINR(finalTotal)}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleWhatsAppCheckout}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Checkout via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleCopyOrder}
                  className="px-3.5 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700"
                  title="Copy order text"
                  aria-label="Copy order text"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenInquiry('Razorpay / UPI Checkout & GST Invoice Admin')}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${
                  isFullAccess
                    ? 'border-slate-200 bg-white hover:bg-slate-100 text-slate-800'
                    : 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900'
                }`}
              >
                {!isFullAccess && <Lock className="w-3.5 h-3.5" />}
                <CreditCard className="w-3.5 h-3.5" />
                {isFullAccess
                  ? 'Merchant & B2B GST Billing Console'
                  : 'Online Payment (Razorpay) — Request Full Demo'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
