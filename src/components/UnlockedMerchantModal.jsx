import React, { useState } from 'react';
import { CheckCircle2, FileSpreadsheet, PackageCheck, ShieldCheck, X } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/storeData';

export function UnlockedMerchantModal({ isOpen, onClose }) {
  const [moqTier, setMoqTier] = useState(25);

  if (!isOpen) return null;

  const discountRate = moqTier === 50 ? 0.28 : moqTier === 25 ? 0.2 : 0.12;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-3xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 p-5 border-b border-slate-100 bg-emerald-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-display text-slate-900">
                Full Merchant &amp; B2B Wholesale Console (Unlocked)
              </h3>
              <p className="text-xs text-slate-600">
                Live dealer MOQ slabs, GST invoicing preview &amp; Odoo SKU sync status
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-white transition-colors"
            aria-label="Close merchant console"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Select Wholesale MOQ Slab
              </div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">
                Dealer Margin: {Math.round(discountRate * 100)}% Off Retail MRP
              </div>
            </div>
            <div className="flex items-center gap-2">
              {[10, 25, 50].map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setMoqTier(tier)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    moqTier === tier
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {tier}+ Units
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">SKU &amp; Product</th>
                  <th className="py-2.5 px-3 font-semibold">D2C Price</th>
                  <th className="py-2.5 px-3 font-semibold">B2B Rate ({moqTier}+)</th>
                  <th className="py-2.5 px-3 font-semibold">Odoo Warehouse</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PRODUCTS.slice(0, 5).map((item) => {
                  const dealerPrice = Math.round(item.price * (1 - discountRate));
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-slate-900">{item.name}</div>
                        <div className="text-xs font-mono text-slate-500">{item.sku}</div>
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">{formatINR(item.price)}</td>
                      <td className="py-2.5 px-3 font-bold text-emerald-700">{formatINR(dealerPrice)}</td>
                      <td className="py-2.5 px-3">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" />
                          Synced
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center gap-3">
              <FileSpreadsheet className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <div className="font-semibold text-slate-900">GST 18% Tax Invoice Ready</div>
                <div className="text-slate-600">HSN code &amp; Razorpay UTR auto-linked to Odoo accounting.</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center gap-3">
              <PackageCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <div className="font-semibold text-slate-900">WhatsApp Dispatch Alerts</div>
                <div className="text-slate-600">Tracking link fires automatically when picking validates.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
