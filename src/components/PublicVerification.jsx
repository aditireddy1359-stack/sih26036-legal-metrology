import React, { useState } from 'react';
import { Search, ShieldCheck, ShieldAlert, Award, QrCode, AlertTriangle, CheckCircle2, Building2, MapPin, Send, HelpCircle, XCircle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function PublicVerification({ instruments, reports, onReportGrievance, onViewCertificate }) {
  const [query, setQuery] = useState('');
  const [searchedInst, setSearchedInst] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [showReportForm, setShowReportForm] = useState(false);

  // Grievance form state
  const [reportData, setReportData] = useState({
    traderName: '',
    marketLocation: '',
    instrumentType: 'Counter Weighing Scale',
    issueType: 'No Stamp / Expired Verification Seal',
    description: '',
    reporterContact: ''
  });

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const match = instruments.find(inst => 
      (inst.certificateNo && inst.certificateNo.toLowerCase() === query.toLowerCase().trim()) ||
      (inst.serialNo && inst.serialNo.toLowerCase() === query.toLowerCase().trim()) ||
      (inst.id && inst.id.toLowerCase() === query.toLowerCase().trim())
    );

    setSearchedInst(match || null);
    setHasSearched(true);
  };

  const handleQuickScanSample = (certNo) => {
    setQuery(certNo);
    const match = instruments.find(inst => inst.certificateNo === certNo || inst.serialNo === certNo);
    setSearchedInst(match || null);
    setHasSearched(true);
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (!reportData.marketLocation || !reportData.description) {
      alert("Please provide the market location and a description of the issue.");
      return;
    }

    const newReport = {
      ...reportData,
      id: `REP-${Math.floor(9000 + Math.random() * 999)}`,
      status: 'Under Investigation',
      dateReported: new Date().toISOString().split('T')[0]
    };

    onReportGrievance(newReport);
    setShowReportForm(false);
    setReportData({
      traderName: '',
      marketLocation: '',
      instrumentType: 'Counter Weighing Scale',
      issueType: 'No Stamp / Expired Verification Seal',
      description: '',
      reporterContact: ''
    });
  };

  return (
    <div className="space-y-6">
      {/* Search Hero Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl border border-slate-800 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <QrCode className="w-4 h-4" /> Consumer Transparency & QR Authenticity Checker
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">Verify Any Scale or Measuring Instrument Instantaneously</h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Scan the QR code printed on the scale’s Legal Metrology Certificate or enter the Certificate ID / Serial Number below to check official government stamping status.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto pt-2">
            <div className="relative flex-grow">
              <Search className="w-5 h-5 absolute left-4 top-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Enter Certificate No (e.g. LM-DEL-2026-8812) or Serial No..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white text-slate-900 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-md"
              />
            </div>
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-6 py-3 rounded-xl font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all"
            >
              Verify Authenticity
            </button>
          </form>

          {/* Sample Instant Test QR Clickers */}
          <div className="pt-3 text-xs text-slate-400 flex items-center justify-center gap-2 flex-wrap">
            <span className="font-semibold text-slate-300">Quick Demo Certificates:</span>
            <button
              onClick={() => handleQuickScanSample('LM-DEL-2026-8812')}
              className="bg-slate-800 hover:bg-slate-700 text-amber-300 font-mono text-[11px] px-2.5 py-1 rounded border border-slate-700 font-bold"
            >
              LM-DEL-2026-8812 (Retail Scale)
            </button>
            <button
              onClick={() => handleQuickScanSample('LM-DEL-2026-1934')}
              className="bg-slate-800 hover:bg-slate-700 text-amber-300 font-mono text-[11px] px-2.5 py-1 rounded border border-slate-700 font-bold"
            >
              LM-DEL-2026-1934 (Petrol Pump)
            </button>
          </div>
        </div>
      </div>

      {/* Verification Result Section */}
      {hasSearched && (
        <div className="animate-in fade-in duration-200">
          {searchedInst ? (
            <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-emerald-500 space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-emerald-50 p-4 rounded-xl border border-emerald-200">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-emerald-600 text-white rounded-xl">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide">Government Authenticity Verified</span>
                    <h3 className="text-xl font-extrabold text-slate-900">{searchedInst.category}</h3>
                    <p className="text-xs text-slate-600 font-mono">Certificate ID: {searchedInst.certificateNo || searchedInst.id}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-emerald-600 text-white font-extrabold text-xs px-3 py-1.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> VERIFIED & STAMPED
                  </span>
                  <button
                    onClick={() => onViewCertificate(searchedInst)}
                    className="bg-slate-900 hover:bg-slate-800 text-white text-xs px-4 py-2 rounded-xl font-bold flex items-center gap-1.5"
                  >
                    <Award className="w-4 h-4 text-amber-400" /> Full e-Certificate
                  </button>
                </div>
              </div>

              {/* Verified Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] block">Trader Details</span>
                  <p className="font-extrabold text-slate-900 text-sm">{searchedInst.traderName}</p>
                  <p className="text-slate-600 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {searchedInst.location}
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] block">Instrument Technical Specs</span>
                  <p className="font-semibold text-slate-800">{searchedInst.brand} ({searchedInst.modelNo})</p>
                  <p className="text-slate-600">Serial No: <strong className="font-mono text-slate-900">{searchedInst.serialNo}</strong></p>
                  <p className="text-amber-800 font-medium">Class: {searchedInst.accuracyClass}</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] block">Verification Validity</span>
                  <p className="text-slate-600">Last Stamped: <strong className="text-slate-900">{searchedInst.lastVerificationDate}</strong></p>
                  <p className="text-emerald-700 font-extrabold text-sm">Valid Until: {searchedInst.nextDueDate}</p>
                  <p className="text-slate-500">Inspector: {searchedInst.lmoName}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center border-2 border-rose-300 text-slate-700 shadow-md space-y-3">
              <XCircle className="w-12 h-12 text-rose-500 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900">Certificate / Serial Number Not Found</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                No active legal metrology verification record was found matching "<strong className="text-rose-600 font-mono">{query}</strong>". The instrument may be unverified, un-stamped, or fraudulent.
              </p>
              <button
                onClick={() => setShowReportForm(true)}
                className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2 rounded-xl inline-flex items-center gap-1.5 shadow-md"
              >
                <AlertTriangle className="w-4 h-4" /> Report Unstamped Equipment
              </button>
            </div>
          )}
        </div>
      )}

      {/* Consumer Grievance / Unstamped Scale Reporting Form Modal */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex justify-between items-center pb-4 border-b border-slate-200 mb-4">
          <div>
            <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600" /> Report Unverified / Fraudulent Equipment
            </h3>
            <p className="text-xs text-slate-500">Protect consumer rights. Directly alert Legal Metrology enforcement officers of faulty or unstamped scales.</p>
          </div>
          <button
            onClick={() => setShowReportForm(!showReportForm)}
            className="bg-slate-900 hover:bg-slate-800 text-white text-xs px-4 py-2 rounded-xl font-bold transition-colors"
          >
            {showReportForm ? 'Hide Form' : '+ File Complaint'}
          </button>
        </div>

        {showReportForm && (
          <form onSubmit={handleReportSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm pb-6 border-b border-slate-200 mb-6 animate-in fade-in">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Trader / Vendor / Shop Name</label>
              <input
                type="text"
                placeholder="e.g. Lajpat Nagar Fruit Vendor Stall #12"
                value={reportData.traderName}
                onChange={e => setReportData({ ...reportData, traderName: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Market Location / Address</label>
              <input
                type="text"
                placeholder="Specific market address or highway location"
                value={reportData.marketLocation}
                onChange={e => setReportData({ ...reportData, marketLocation: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Instrument Type</label>
              <select
                value={reportData.instrumentType}
                onChange={e => setReportData({ ...reportData, instrumentType: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-rose-500 focus:outline-none"
              >
                <option value="Counter Weighing Scale">Counter Weighing Scale</option>
                <option value="Petrol / Diesel Pump">Petrol / Diesel Pump Nozzle</option>
                <option value="Pre-Packaged Commodity Measure">Pre-Packaged Commodity Quantity Defect</option>
                <option value="Weighbridge">Weighbridge</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nature of Grievance</label>
              <select
                value={reportData.issueType}
                onChange={e => setReportData({ ...reportData, issueType: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-rose-500 focus:outline-none"
              >
                <option value="No Stamp / Expired Verification Seal">No Stamp / Expired Verification Hologram</option>
                <option value="Short Delivery / Dispensing Defect">Short Weighing / Short Delivery of Fuel</option>
                <option value="Tampered Weights / Magnet Attached">Tampered Weight / Altered Scale Calibration</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Detailed Grievance Description</label>
              <textarea
                rows={2}
                placeholder="Describe what happened (e.g. scale read 1.2kg for 1.0kg item, or missing hologram tag)..."
                value={reportData.description}
                onChange={e => setReportData({ ...reportData, description: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
                required
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs px-6 py-2.5 rounded-xl shadow-md flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" /> Submit Report to Legal Metrology Department
              </button>
            </div>
          </form>
        )}

        {/* Public Reports Feed */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Recent Consumer Reports & Enforcement Actions</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {reports.map((rep) => (
              <div key={rep.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-slate-900">{rep.traderName}</span>
                  <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded">
                    {rep.status}
                  </span>
                </div>
                <p className="text-slate-600 flex items-center gap-1 text-[11px]">
                  <MapPin className="w-3 h-3 text-slate-400" /> {rep.marketLocation}
                </p>
                <p className="text-slate-700 bg-white p-2 rounded border border-slate-200 text-[11px] italic">
                  "{rep.description}"
                </p>
                <div className="text-[10px] text-slate-400 flex justify-between">
                  <span>Report ID: {rep.id}</span>
                  <span>Date: {rep.dateReported}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
