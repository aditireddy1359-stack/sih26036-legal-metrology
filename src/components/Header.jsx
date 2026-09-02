import React from 'react';
import { ShieldCheck, Scale, UserCheck, ShieldAlert, LayoutDashboard, Building2, Search } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, stats }) {
  const tabs = [
    { id: 'trader', label: 'Trader Portal', icon: Building2, desc: 'Register & Apply for Stamp' },
    { id: 'inspector', label: 'Inspector (LMO) Workdesk', icon: UserCheck, desc: 'Calibrate & Issue Stamps', badge: stats.pendingCount },
    { id: 'public', label: 'Public Certificate Verifier', icon: Search, desc: 'Scan QR & Report Fraud' },
    { id: 'admin', label: 'Ministry Analytics', icon: LayoutDashboard, desc: 'Compliance & Enforcement' }
  ];

  return (
    <header className="bg-slate-900 text-white shadow-xl border-b border-slate-800">
      {/* Top Banner */}
      <div className="bg-amber-500 text-slate-950 px-4 py-1.5 text-xs font-semibold flex justify-between items-center tracking-wide">
        <div className="flex items-center space-x-2">
          <span className="bg-slate-950 text-amber-400 px-2 py-0.5 rounded text-[10px] uppercase font-extrabold">SIH 2026</span>
          <span>Problem Statement #SIH26036: Online Verification System for Weighing & Measuring Instruments</span>
        </div>
        <div className="hidden sm:flex items-center space-x-4 text-[11px]">
          <span>Legal Metrology Act, 2009 Compliant</span>
          <span>•</span>
          <span>Ministry of Consumer Affairs, Food & Public Distribution</span>
        </div>
      </div>

      {/* Main Header Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 text-slate-950 font-bold text-2xl">
              <Scale className="h-7 w-7 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-extrabold tracking-tight text-white">e-Metrology Verified</h1>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Digital Stamping Portal
                </span>
              </div>
              <p className="text-xs text-slate-400">National Legal Metrology Digital Verification & QR Certification Network</p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex items-center gap-3 bg-slate-800/80 p-2 rounded-lg border border-slate-700 text-xs">
            <div className="px-3 border-r border-slate-700">
              <p className="text-slate-400 text-[10px]">Registered Scales</p>
              <p className="font-bold text-white">{stats.totalInstruments}</p>
            </div>
            <div className="px-3 border-r border-slate-700">
              <p className="text-slate-400 text-[10px]">Verified & Stamped</p>
              <p className="font-bold text-emerald-400">{stats.verifiedCount}</p>
            </div>
            <div className="px-3">
              <p className="text-slate-400 text-[10px]">Pending Inspection</p>
              <p className="font-bold text-amber-400">{stats.pendingCount}</p>
            </div>
          </div>
        </div>

        {/* Role Navigation Tabs */}
        <div className="mt-6 flex space-x-2 border-t border-slate-800 pt-4 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2.5 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-bold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    {tab.badge > 0 && (
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${isActive ? 'bg-slate-950 text-amber-400' : 'bg-amber-500/20 text-amber-400'}`}>
                        {tab.badge}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
