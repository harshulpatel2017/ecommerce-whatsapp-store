import React, { useState } from 'react';
import {
  Check,
  Copy,
  KeyRound,
  Lock,
  Mail,
  MessageCircle,
  Send,
  ShieldAlert,
  Unlock,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '../data/storeData';

export function DemoInquiryModal({
  isOpen,
  lockedTarget,
  onClose,
  onUnlockSuccess,
}) {
  const [channel, setChannel] = useState('whatsapp');
  const [copied, setCopied] = useState(false);
  const [passkey, setPasskey] = useState('');
  const [passkeyError, setPasskeyError] = useState('');
  const [showPasskeyBox, setShowPasskeyBox] = useState(false);
  const [form, setForm] = useState({
    name: '',
    business: '',
    phone: '',
    email: '',
    notes: '',
  });

  if (!isOpen) return null;

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const messageText = [
    'Hello Harshul,',
    '',
    'I explored your E-Commerce + WhatsApp Checkout Demo (AuraMart SmartTech) and want Full Demo Access.',
    '',
    `Requested Feature: ${lockedTarget || 'Full Merchant Admin & B2B Portal'}`,
    `Name: ${form.name.trim() || 'Visitor'}`,
    `Business / Store: ${form.business.trim() || 'Not specified'}`,
    `Phone / WhatsApp: ${form.phone.trim() || 'Not provided'}`,
    `Email: ${form.email.trim() || 'Not provided'}`,
    `Requirements: ${form.notes.trim() || 'Interested in custom E-Commerce + WhatsApp Checkout & Odoo sync.'}`,
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    if (channel === 'email' && !form.email.trim()) return;

    if (channel === 'whatsapp') {
      const url = `https://wa.me/${STORE_CONFIG.whatsappDigits}?text=${encodeURIComponent(messageText)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      const subject = `E-Commerce Demo Inquiry — ${form.business.trim() || form.name.trim()}`;
      window.location.href = `mailto:${STORE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageText)}`;
    }
  };

  const handlePasskeySubmit = (e) => {
    e.preventDefault();
    if (passkey.trim().toUpperCase() === STORE_CONFIG.unlockPasskey) {
      setPasskeyError('');
      onUnlockSuccess?.();
      onClose();
    } else {
      setPasskeyError('Invalid passkey. Please request access via WhatsApp or Email.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="store-inquiry-title"
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-5 border-b border-slate-100 bg-slate-50">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold mb-2">
              <Lock className="w-3.5 h-3.5" />
              Restricted in Visitor Preview
            </div>
            <h3 id="store-inquiry-title" className="text-lg sm:text-xl font-bold font-display text-slate-900">
              Request Full Store &amp; Admin Access
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Locked module: <span className="font-semibold text-emerald-700">{lockedTarget}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
            aria-label="Close inquiry modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              Visitors can browse products and test WhatsApp Cart Checkout freely. B2B wholesale price slabs, Razorpay admin, and Odoo stock sync unlock after a quick inquiry.
            </span>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Send Inquiry Via
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setChannel('whatsapp')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-semibold transition-all ${
                  channel === 'whatsapp'
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </button>
              <button
                type="button"
                onClick={() => setChannel('email')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-semibold transition-all ${
                  channel === 'email'
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <Mail className="w-4 h-4" />
                Email
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="inq-name" className="block text-xs font-medium text-slate-600 mb-1">
                Full Name *
              </label>
              <input
                id="inq-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={updateField('name')}
                placeholder="e.g., Mihir Patel"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none text-sm"
              />
            </div>
            <div>
              <label htmlFor="inq-business" className="block text-xs font-medium text-slate-600 mb-1">
                Store / Company Name
              </label>
              <input
                id="inq-business"
                name="business"
                type="text"
                value={form.business}
                onChange={updateField('business')}
                placeholder="e.g., Shreeji Retail"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="inq-phone" className="block text-xs font-medium text-slate-600 mb-1">
                Phone / WhatsApp *
              </label>
              <input
                id="inq-phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={updateField('phone')}
                placeholder="+91 98XXX XXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none text-sm"
              />
            </div>
            <div>
              <label htmlFor="inq-email" className="block text-xs font-medium text-slate-600 mb-1">
                Email Address {channel === 'email' ? '*' : '(Optional)'}
              </label>
              <input
                id="inq-email"
                name="email"
                type="email"
                required={channel === 'email'}
                value={form.email}
                onChange={updateField('email')}
                placeholder="you@store.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="inq-notes" className="block text-xs font-medium text-slate-600 mb-1">
              Store Requirements
            </label>
            <textarea
              id="inq-notes"
              name="notes"
              rows={2}
              value={form.notes}
              onChange={updateField('notes')}
              placeholder="Mention product count, Razorpay/UPI, or Odoo inventory needs..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none text-sm resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              <Send className="w-4 h-4" />
              {channel === 'whatsapp' ? 'Send via WhatsApp' : 'Send via Email'}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowPasskeyBox((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800"
            >
              <KeyRound className="w-3.5 h-3.5" />
              Already received a Demo Passkey from Harshul?
            </button>

            {showPasskeyBox && (
              <div className="mt-2.5 flex items-center gap-2">
                <input
                  type="text"
                  value={passkey}
                  onChange={(e) => setPasskey(e.target.value)}
                  placeholder="Enter demo passkey"
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono uppercase outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={handlePasskeySubmit}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  Unlock
                </button>
              </div>
            )}
            {passkeyError && <p className="text-xs text-rose-600 mt-1.5">{passkeyError}</p>}
          </div>
        </form>
      </div>
    </div>
  );
}
