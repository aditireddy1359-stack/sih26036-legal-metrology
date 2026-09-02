import React from 'react';
import { LayoutDashboard, TrendingUp, ShieldCheck, AlertTriangle, Users, Building2, MapPin, DollarSign, Award, Bell } from 'lucide-react';

export default function AdminDashboard({ instruments, reports, stats }) {
  const complianceRate = Math.round((stats.verifiedCount / stats.totalInstruments) * 100) || 0;
  const totalRevenue = stats.totalRevenue || 12450;

  const regionalData = [
    { zone: "Delhi NCR (Zone 1)", registered: 1420, verified: 1310, compliance: "92%", inspector: "Rajesh Kumar" },
    { zone: "Mumbai & Thane (Zone 2)", registered: 2100, verified: 1890, compliance: "90%", inspector: "Sunita Sharma" },
    { zone: "Bengaluru Urban (Zone 3)", registered: 1650, verified: 1540, compliance: "93%", inspector: "Venkatesh R" },
    { zone: "Ahmedabad & Surat (Zone 4)", registered: 1280, verified: 1100, compliance: "86%", inspector: "Amit Patel" },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <LayoutDashboard className="w-4 h-4" /> Ministry & Director Dashboard
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">National Legal Metrology Analytics & Oversight</h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Real-time compliance monitoring, Legal Metrology Officer (LMO) field performance, revenue tracking, and automated expiration warnings across all commercial zones.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5">
            <Bell className="w-3.5 h-3.5 animate-pulse" /> Live System Sync Active
          </span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-2">
          <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Overall Compliance Rate</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-slate-900">{complianceRate}%</span>
            <span className="text-xs text-emerald-600 font-bold">+3.2% this month</span>
          </div>
          <p className="text-xs text-slate-500">{stats.verifiedCount} of {stats.totalInstruments} active scales stamped</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-2">
          <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Pending Inspection Queue</span>
            <Users className="w-4 h-4 text-amber-600" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-amber-600">{stats.pendingCount}</span>
            <span className="text-xs text-slate-500 font-medium">Assigned to LMOs</span>
          </div>
          <p className="text-xs text-slate-500">Avg Inspection Turnaround: 1.8 Days</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-2">
          <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Statutory Fees Collected</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-slate-900">₹{totalRevenue.toLocaleString()}</span>
            <span className="text-xs text-emerald-600 font-bold">Online Portal</span>
          </div>
          <p className="text-xs text-slate-500">Includes stamp fees & re-verification charges</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-2">
          <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Consumer Grievances</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-rose-600">{reports.length}</span>
            <span className="text-xs text-rose-600 font-bold">Active Enforcement</span>
          </div>
          <p className="text-xs text-slate-500">Under LMO investigation</p>
        </div>
      </div>

      {/* Regional Compliance Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Regional Legal Metrology Zones & Performance</h3>
            <p className="text-xs text-slate-500">District-wise instrument verification and inspector deployment</p>
          </div>
          <span className="text-xs bg-slate-900 text-amber-400 font-bold px-3 py-1 rounded-full">
            4 Administrative Zones
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-600 font-bold text-xs uppercase tracking-wider border-b border-slate-200">
                <th className="py-3 px-4">Zone / District</th>
                <th className="py-3 px-4">Registered Instruments</th>
                <th className="py-3 px-4">Verified & Stamped</th>
                <th className="py-3 px-4">Compliance Level</th>
                <th className="py-3 px-4">Assigned Nodal Officer (LMO)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {regionalData.map((reg, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-600 shrink-0" /> {reg.zone}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-slate-700">{reg.registered}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-emerald-700">{reg.verified}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-600 h-2 rounded-full" style={{ width: reg.compliance }}></div>
                      </div>
                      <span className="font-extrabold text-xs text-slate-900">{reg.compliance}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-800">{reg.inspector}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enforcement & Expiration Alerts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Expired Instrument Automated Alerts */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600" /> Overdue Re-Verification Notices
            </h4>
            <span className="text-xs bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded">Action Required</span>
          </div>

          <div className="space-y-3 text-xs">
            {instruments.filter(i => i.status.includes('Expired')).map(inst => (
              <div key={inst.id} className="p-3 bg-rose-50/50 rounded-xl border border-rose-200 flex justify-between items-center">
                <div>
                  <p className="font-bold text-slate-900">{inst.traderName}</p>
                  <p className="text-slate-500 font-mono">{inst.category} • SN: {inst.serialNo}</p>
                </div>
                <div className="text-right">
                  <span className="text-rose-700 font-extrabold text-xs block">Due: {inst.nextDueDate}</span>
                  <span className="text-[10px] text-slate-500">Notice Sent</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Log */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Audit Log & Cryptographic Seal Stream
            </h4>
            <span className="text-xs text-slate-400 font-mono">SHA-256 Ledger</span>
          </div>

          <div className="space-y-3 text-xs font-mono">
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-slate-700">
              <span className="text-emerald-700 font-bold">[STAMP_ISSUED]</span> Cert LM-DEL-2026-8812 stamped by LMO Rajesh Kumar (Zone 1).
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-slate-700">
              <span className="text-amber-700 font-bold">[INSPECTION_REQ]</span> New weighbridge WB-60T registered by Bharat Logistics.
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-slate-700">
              <span className="text-rose-700 font-bold">[GRIEVANCE_FILE]</span> Complaint #REP-9013 assigned to Inspector Zone 2.
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
