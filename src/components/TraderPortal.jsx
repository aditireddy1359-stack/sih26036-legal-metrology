import React, { useState } from 'react';
import { PlusCircle, Award, CheckCircle2, Clock, AlertTriangle, Scale, Building2, Search, Filter, ShieldCheck, DollarSign } from 'lucide-react';
import { ACCURACY_CLASS_GUIDELINES } from '../data/mockData';

export default function TraderPortal({ instruments, onRegisterInstrument, onViewCertificate, onPayFee }) {
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  // Form State
  const [formData, setFormData] = useState({
    traderName: 'Apex Retail Mart',
    traderGst: '07AAAAA0000A1Z5',
    category: 'Electronic Weighing Scale',
    accuracyClass: 'Class III (Medium)',
    brand: '',
    modelNo: '',
    serialNo: '',
    maxCapacity: '30 kg',
    location: '',
    verificationInterval: 'Annual'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.brand || !formData.serialNo || !formData.location) {
      alert("Please fill in Brand, Serial Number, and Location");
      return;
    }

    const newInst = {
      ...formData,
      id: `INST-2026-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Pending Inspection',
      lastVerificationDate: 'N/A',
      nextDueDate: 'Pending Clearance',
      certificateNo: '',
      mpeTolerance: ACCURACY_CLASS_GUIDELINES[formData.accuracyClass.split(' ')[0]]?.mpeBase || '± 1.5 g',
      lmoName: 'Assigned to Inspector Queue',
      feePaid: 450
    };

    onRegisterInstrument(newInst);
    setShowRegisterForm(false);
    setFormData({
      traderName: 'Apex Retail Mart',
      traderGst: '07AAAAA0000A1Z5',
      category: 'Electronic Weighing Scale',
      accuracyClass: 'Class III (Medium)',
      brand: '',
      modelNo: '',
      serialNo: '',
      maxCapacity: '30 kg',
      location: '',
      verificationInterval: 'Annual'
    });
  };

  const filteredInstruments = instruments.filter(inst => {
    const matchesSearch = inst.traderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          inst.serialNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          inst.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || inst.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 text-white rounded-2xl p-6 shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Building2 className="w-4 h-4" /> Trader & Dealer Self-Service Portal
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Legal Metrology Equipment Verification</h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Register commercial weighing scales, petrol dispensing units, and measuring devices. Apply for annual verification, pay statutory fees online, and download official e-Certificates with QR verification tags.
          </p>
        </div>
        <button
          onClick={() => setShowRegisterForm(!showRegisterForm)}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-3 rounded-xl font-extrabold text-sm flex items-center space-x-2 shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 shrink-0"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Register New Equipment</span>
        </button>
      </div>

      {/* Registration Modal Form */}
      {showRegisterForm && (
        <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-amber-400 animate-in fade-in duration-200">
          <div className="flex justify-between items-center pb-4 border-b border-slate-200 mb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Scale className="w-5 h-5 text-amber-600" /> New Instrument Verification Application
              </h3>
              <p className="text-xs text-slate-500">As per Rule 14 of the Legal Metrology (General) Rules, 2011</p>
            </div>
            <button
              onClick={() => setShowRegisterForm(false)}
              className="text-xs text-slate-500 hover:text-slate-900 font-bold px-3 py-1 bg-slate-100 rounded-lg"
            >
              Cancel
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Business / Trader Name</label>
              <input
                type="text"
                value={formData.traderName}
                onChange={e => setFormData({ ...formData, traderName: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">GSTIN Number</label>
              <input
                type="text"
                value={formData.traderGst}
                onChange={e => setFormData({ ...formData, traderGst: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono focus:ring-2 focus:ring-amber-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Instrument Category</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
              >
                <option value="Electronic Weighing Scale">Electronic Commercial Weighing Scale</option>
                <option value="Electronic Weighbridge">Electronic Weighbridge (Heavy Freight)</option>
                <option value="Petrol Dispensing Pump">Petrol & Diesel Dispensing Pump</option>
                <option value="Precision Micro-Balance">Precision Micro-Balance (Gold/Chemical)</option>
                <option value="Spring Balance & Counter Scale">Spring Balance / Counter Scale</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Accuracy Class (Rules 2011)</label>
              <select
                value={formData.accuracyClass}
                onChange={e => setFormData({ ...formData, accuracyClass: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
              >
                <option value="Class III (Medium)">Class III (Medium Precision - Commercial)</option>
                <option value="Class II (High Precision)">Class II (High Precision - Jewellery)</option>
                <option value="Class I (Special)">Class I (Special Precision - Labs)</option>
                <option value="Class IIII (Ordinary)">Class IIII (Ordinary Precision - Mandi)</option>
                <option value="Flow Meter (Fuel)">Flow Meter (Fuel Dispensers)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Brand / Manufacturer</label>
              <input
                type="text"
                placeholder="e.g. Essae / Avery / Tokheim"
                value={formData.brand}
                onChange={e => setFormData({ ...formData, brand: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Model Number</label>
              <input
                type="text"
                placeholder="e.g. DS-92D / WB-60T"
                value={formData.modelNo}
                onChange={e => setFormData({ ...formData, modelNo: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Serial Number (Engraved on Scale)</label>
              <input
                type="text"
                placeholder="e.g. SN-883910"
                value={formData.serialNo}
                onChange={e => setFormData({ ...formData, serialNo: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono focus:ring-2 focus:ring-amber-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Maximum Capacity</label>
              <input
                type="text"
                placeholder="e.g. 30 kg / 60 Metric Ton"
                value={formData.maxCapacity}
                onChange={e => setFormData({ ...formData, maxCapacity: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Business Premises Address</label>
              <input
                type="text"
                placeholder="Shop number, Market, District"
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                required
              />
            </div>

            <div className="md:col-span-3 flex justify-end gap-3 pt-3 border-t border-slate-200">
              <div className="text-left mr-auto text-xs text-slate-500">
                Statutory Verification Fee: <span className="font-extrabold text-slate-900 text-sm">₹450.00</span> (Includes e-Stamp & QR Certificate Generation)
              </div>
              <button
                type="button"
                onClick={() => setShowRegisterForm(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg font-extrabold shadow-md transition-colors"
              >
                Submit Application & Pay Fee
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter and Search Toolbar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Trader Name, Serial No, Category..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-500" />
          <select
            value={filterCategory}
            onChange={e => setFilterCategory(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Electronic Weighing Scale">Electronic Weighing Scale</option>
            <option value="Electronic Weighbridge">Electronic Weighbridge</option>
            <option value="Petrol Dispensing Pump">Petrol Dispensing Pump</option>
            <option value="Precision Micro-Balance">Precision Micro-Balance</option>
            <option value="Spring Balance & Counter Scale">Spring Balance & Counter Scale</option>
          </select>
        </div>
      </div>

      {/* Equipment List Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-slate-900">Registered Business Instruments</h3>
            <p className="text-xs text-slate-500">Track verification status, certificate validity, and scheduled officer visits</p>
          </div>
          <span className="bg-slate-200 text-slate-700 text-xs font-extrabold px-3 py-1 rounded-full">
            {filteredInstruments.length} Equipment Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-600 font-bold text-xs uppercase tracking-wider border-b border-slate-200">
                <th className="py-3.5 px-4">Instrument & Serial No</th>
                <th className="py-3.5 px-4">Trader & Location</th>
                <th className="py-3.5 px-4">Class & Tolerance</th>
                <th className="py-3.5 px-4">Verification Status</th>
                <th className="py-3.5 px-4">Valid Until</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredInstruments.map((inst) => {
                const isVerified = inst.status === 'Verified';
                const isPending = inst.status === 'Pending Inspection' || inst.status === 'Inspection Scheduled';
                const isExpired = inst.status.includes('Expired');

                return (
                  <tr key={inst.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-bold text-slate-900">{inst.category}</div>
                      <div className="text-xs text-slate-500 font-mono flex items-center gap-1 mt-0.5">
                        <span>{inst.brand} ({inst.modelNo})</span>
                        <span>•</span>
                        <span className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 font-bold">{inst.serialNo}</span>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <div className="font-semibold text-slate-900">{inst.traderName}</div>
                      <div className="text-xs text-slate-500 truncate max-w-xs">{inst.location}</div>
                    </td>

                    <td className="py-4 px-4">
                      <div className="font-medium text-amber-900 text-xs bg-amber-50 inline-block px-2 py-0.5 rounded border border-amber-200">
                        {inst.accuracyClass}
                      </div>
                      <div className="text-xs text-slate-500 font-mono mt-1">MPE: {inst.mpeTolerance}</div>
                    </td>

                    <td className="py-4 px-4">
                      {isVerified && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Stamped & Verified
                        </span>
                      )}
                      {isPending && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                          <Clock className="w-3.5 h-3.5 text-amber-600" /> {inst.status}
                        </span>
                      )}
                      {isExpired && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-600" /> Re-verification Due
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-4">
                      <div className="font-semibold text-xs text-slate-800">{inst.nextDueDate}</div>
                      {inst.certificateNo && (
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">Cert: {inst.certificateNo}</div>
                      )}
                    </td>

                    <td className="py-4 px-4 text-right space-x-2">
                      {isVerified ? (
                        <button
                          onClick={() => onViewCertificate(inst)}
                          className="bg-slate-900 hover:bg-slate-800 text-white text-xs px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 inline-flex shadow-sm transition-colors"
                        >
                          <Award className="w-3.5 h-3.5 text-amber-400" /> e-Certificate
                        </button>
                      ) : isExpired ? (
                        <button
                          onClick={() => onPayFee(inst.id)}
                          className="bg-rose-600 hover:bg-rose-700 text-white text-xs px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 inline-flex shadow-sm transition-colors"
                        >
                          <DollarSign className="w-3.5 h-3.5" /> Pay Renewal Fee
                        </button>
                      ) : (
                        <button
                          onClick={() => onViewCertificate(inst)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs px-3 py-1.5 rounded-lg font-semibold inline-flex transition-colors"
                        >
                          View Status
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
