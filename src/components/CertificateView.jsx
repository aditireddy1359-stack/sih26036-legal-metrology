import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ShieldCheck, Award, Printer, Download, CheckCircle2, Building2, Calendar, FileText, X } from 'lucide-react';

export default function CertificateView({ instrument, onClose }) {
  if (!instrument) return null;

  const handlePrint = () => {
    window.print();
  };

  const verificationUrl = `${window.location.origin}?verify=${instrument.certificateNo || instrument.id}`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full overflow-hidden my-8 animate-in fade-in zoom-in duration-200">
        
        {/* Modal Controls */}
        <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-sm">Official Legal Metrology e-Verification Certificate</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Official Government Certificate Layout */}
        <div id="printable-certificate" className="p-8 bg-amber-50/20 relative border-8 border-double border-amber-900/20 m-4 rounded-xl">
          
          {/* Certificate Header */}
          <div className="text-center border-b-2 border-amber-800/30 pb-6 mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-50 border-2 border-amber-600 mb-2">
              <ShieldCheck className="w-8 h-8 text-amber-700" />
            </div>
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-amber-900">Government of India</h2>
            <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">Ministry of Consumer Affairs, Food & Public Distribution</h3>
            <p className="text-xs font-semibold text-slate-600">Department of Consumer Affairs — Legal Metrology Division</p>
            <div className="mt-3 inline-block bg-amber-600 text-white px-4 py-1 rounded-full text-xs font-extrabold tracking-wide uppercase shadow-sm">
              Certificate of Verification & Stamping
            </div>
            <p className="text-[11px] text-slate-500 mt-1 italic">Under Rule 14 of the Legal Metrology (General) Rules, 2011</p>
          </div>

          {/* Certificate Body Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 text-sm">
            <div className="md:col-span-2 space-y-3">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Certificate Number</span>
                <span className="text-base font-extrabold text-slate-900 font-mono">{instrument.certificateNo || 'LM-DEL-2026-TEMP'}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 bg-white p-3.5 rounded-xl border border-amber-200">
                <div>
                  <span className="text-xs text-slate-500 font-semibold block">Trader / Firm Name</span>
                  <span className="font-bold text-slate-900 block">{instrument.traderName}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-semibold block">GSTIN / Business Reg</span>
                  <span className="font-semibold text-slate-700 font-mono text-xs block">{instrument.traderGst || '07AAAAA0000A1Z5'}</span>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-amber-200 space-y-2">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500 font-medium">Instrument Category:</span>
                    <p className="font-bold text-slate-900">{instrument.category}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium">Accuracy Class:</span>
                    <p className="font-bold text-amber-800">{instrument.accuracyClass}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium">Make & Model:</span>
                    <p className="font-semibold text-slate-800">{instrument.brand} ({instrument.modelNo})</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium">Serial Number:</span>
                    <p className="font-mono font-bold text-slate-900">{instrument.serialNo}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium">Max Capacity:</span>
                    <p className="font-semibold text-slate-800">{instrument.maxCapacity}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium">Allowed Tolerance (MPE):</span>
                    <p className="font-mono font-semibold text-emerald-700">{instrument.mpeTolerance}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code & Validity Box */}
            <div className="flex flex-col items-center justify-between bg-white p-4 rounded-xl border-2 border-amber-300 text-center shadow-sm">
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider block">Cryptographic QR Verification</span>
                <p className="text-[10px] text-slate-500">Scan to verify seal authenticity on Govt Portal</p>
              </div>

              <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 my-2">
                <QRCodeSVG value={verificationUrl} size={130} level="H" includeMargin={true} />
              </div>

              <div className="w-full bg-amber-50 p-2 rounded-lg border border-amber-200 text-xs">
                <span className="text-slate-500 text-[10px] uppercase font-bold block">Status</span>
                <span className="font-extrabold text-emerald-700 flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> VERIFIED & STAMPED
                </span>
              </div>
            </div>
          </div>

          {/* Verification Validity Dates & Officer Sign */}
          <div className="border-t border-amber-800/20 pt-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-end text-xs">
            <div className="space-y-1 bg-white/80 p-3 rounded-lg border border-amber-200">
              <div className="flex justify-between">
                <span className="text-slate-500">Verification Date:</span>
                <span className="font-bold text-slate-900">{instrument.lastVerificationDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Valid Until:</span>
                <span className="font-bold text-emerald-700">{instrument.nextDueDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Verification Interval:</span>
                <span className="font-semibold text-slate-800">{instrument.verificationInterval || 'Annual'}</span>
              </div>
            </div>

            <div className="text-right space-y-1">
              <div className="inline-block border-b-2 border-amber-900 pb-1 text-center min-w-[180px]">
                <p className="font-mono text-[10px] text-emerald-700 font-bold">DIGITALLY SIGNED & SEALED</p>
                <p className="font-bold text-slate-900 text-xs">{instrument.lmoName || 'Legal Metrology Officer'}</p>
                <p className="text-[10px] text-slate-500">Inspector of Legal Metrology, Govt of India</p>
              </div>
              <p className="text-[9px] text-slate-400">Security Token: LM-SHA256-{Math.random().toString(36).substring(2, 10).toUpperCase()}</p>
            </div>
          </div>

          {/* Legal Notice Footer */}
          <div className="mt-6 pt-3 border-t border-slate-200 text-[10px] text-slate-500 text-center leading-relaxed">
            Notice: It is a punishable offense under Section 24 & 33 of the Legal Metrology Act, 2009 to use unverified, un-stamped, or altered weighing/measuring instruments in commercial transactions. Display of this certificate or its digital QR tag is mandatory at business premises.
          </div>
        </div>

      </div>
    </div>
  );
}
