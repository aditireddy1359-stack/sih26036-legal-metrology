import React, { useState } from 'react';
import { UserCheck, Scale, CheckCircle2, XCircle, ShieldCheck, Lock, LogIn, LogOut, Key, BadgeCheck, AlertCircle, ArrowRight } from 'lucide-react';

const MOCK_INSPECTORS = [
  { id: "LMO-DEL-8801", name: "Inspector Rajesh Kumar", zone: "Zone 1 (Delhi NCR)", designation: "Senior Inspector, Legal Metrology", pass: "lmo123" },
  { id: "LMO-MUM-9012", name: "Inspector Sunita Sharma", zone: "Zone 2 (Mumbai Urban)", designation: "Assistant Director of Metrology", pass: "lmo123" },
  { id: "LMO-BLR-4019", name: "Inspector Venkatesh R", zone: "Zone 3 (Bengaluru Hub)", designation: "Field Inspection Officer", pass: "lmo123" }
];

export default function InspectorPortal({ pendingList, onApproveInspection, onRejectInspection }) {
  // LMO Authentication State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('sih26036_lmo_user');
    return saved ? JSON.parse(saved) : MOCK_INSPECTORS[0]; // Default logged in for smooth demo
  });

  const [loginBadge, setLoginBadge] = useState('LMO-DEL-8801');
  const [loginPassword, setLoginPassword] = useState('lmo123');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [authError, setAuthError] = useState('');

  const [selectedInst, setSelectedInst] = useState(null);
  
  // Test Mass Measurements state for MPE calculation
  const [testReadings, setTestReadings] = useState([
    { standardMass: '10.000', measuredMass: '10.001', unit: 'kg' },
    { standardMass: '20.000', measuredMass: '20.002', unit: 'kg' },
    { standardMass: '30.000', measuredMass: '30.001', unit: 'kg' }
  ]);

  const [inspectorNotes, setInspectorNotes] = useState('');

  // Handle Login
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError('');

    const match = MOCK_INSPECTORS.find(insp => 
      insp.id.toLowerCase() === loginBadge.trim().toLowerCase() && 
      insp.pass === loginPassword
    );

    if (match) {
      setCurrentUser(match);
      localStorage.setItem('sih26036_lmo_user', JSON.stringify(match));
      setShowLoginModal(false);
    } else {
      setAuthError('Invalid Officer Badge ID or PIN Password. Use demo ID: LMO-DEL-8801 / Pass: lmo123');
    }
  };

  const handleQuickDemoLogin = (officer) => {
    setCurrentUser(officer);
    localStorage.setItem('sih26036_lmo_user', JSON.stringify(officer));
    setShowLoginModal(false);
    setAuthError('');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('sih26036_lmo_user');
    setSelectedInst(null);
  };

  // Calculate MPE Pass/Fail
  const calculateTestResults = () => {
    if (!selectedInst) return { pass: false, maxError: 0, allowedLimit: 0 };
    
    let pass = true;
    let maxDiff = 0;

    testReadings.forEach(reading => {
      const std = parseFloat(reading.standardMass) || 0;
      const meas = parseFloat(reading.measuredMass) || 0;
      const diff = Math.abs(meas - std);
      if (diff > maxDiff) maxDiff = diff;
    });

    const allowedLimit = selectedInst.accuracyClass.includes('Class II') ? 0.005 : 0.015;
    pass = maxDiff <= allowedLimit;

    return {
      pass,
      maxError: maxDiff.toFixed(4),
      allowedLimit: allowedLimit.toFixed(4)
    };
  };

  const results = selectedInst ? calculateTestResults() : { pass: false, maxError: 0, allowedLimit: 0 };

  const handleApprove = () => {
    if (!selectedInst || !currentUser) return;
    const certNo = `LM-DEL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const nextDate = new Date();
    nextDate.setFullYear(nextDate.getFullYear() + 1);

    onApproveInspection(selectedInst.id, {
      certificateNo: certNo,
      status: 'Verified',
      lastVerificationDate: new Date().toISOString().split('T')[0],
      nextDueDate: nextDate.toISOString().split('T')[0],
      lmoName: `${currentUser.name} (${currentUser.id})`,
      mpeTolerance: `± ${results.allowedLimit} kg (Verified)`
    });

    setSelectedInst(null);
  };

  const handleReject = () => {
    if (!selectedInst) return;
    onRejectInspection(selectedInst.id, inspectorNotes || "Calibration failed MPE limit test.");
    setSelectedInst(null);
  };

  return (
    <div className="space-y-6">
      {/* Officer Status Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <UserCheck className="w-4 h-4" /> Legal Metrology Officer (LMO) Workdesk
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Field Calibration & Digital Stamping Workbench</h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Evaluate standard mass readings, calculate Maximum Permissible Error (MPE) tolerances under Legal Metrology Rules, and issue cryptographically signed digital certificates.
          </p>
        </div>

        {/* LMO Officer Profile Badge / Login Status */}
        {currentUser ? (
          <div className="bg-slate-800 p-3.5 rounded-xl border border-slate-700 text-xs flex items-center gap-3 shrink-0">
            <div className="h-10 w-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-extrabold text-lg shadow">
              <BadgeCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-sm">{currentUser.name}</span>
                <span className="bg-emerald-500/20 text-emerald-400 font-mono text-[10px] px-2 py-0.5 rounded font-bold border border-emerald-500/30">
                  {currentUser.id}
                </span>
              </div>
              <p className="text-slate-400 text-[11px] mt-0.5">{currentUser.zone}</p>
            </div>
            <button
              onClick={handleLogout}
              className="ml-2 text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg font-bold flex items-center gap-1 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowLoginModal(true)}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-3 rounded-xl font-extrabold text-sm flex items-center space-x-2 shadow-lg shadow-amber-500/20"
          >
            <LogIn className="w-5 h-5" />
            <span>Officer Sign-In / Authenticate</span>
          </button>
        )}
      </div>

      {/* LOCK SCREEN IF OFFICER NOT SIGNED IN */}
      {!currentUser ? (
        <div className="bg-white rounded-2xl p-12 text-center border-2 border-dashed border-amber-300 shadow-md space-y-4 max-w-2xl mx-auto my-8">
          <div className="h-16 w-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-extrabold text-slate-900">Restricted Legal Metrology Inspection Access</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Field calibration tools, digital stamping seals, and MPE evaluation modules are restricted to authorized Legal Metrology Officers (LMO).
            </p>
          </div>

          {/* Quick Demo Sign-In Buttons */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <span className="text-xs font-bold text-slate-700 uppercase block tracking-wider">Quick Select Demo Officer to Sign In:</span>
            <div class="flex flex-wrap justify-center gap-2">
              {MOCK_INSPECTORS.map(officer => (
                <button
                  key={officer.id}
                  onClick={() => handleQuickDemoLogin(officer)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs px-3.5 py-2 rounded-xl font-bold flex items-center gap-2 shadow transition-all"
                >
                  <UserCheck className="w-4 h-4 text-amber-400" />
                  <span>{officer.name} ({officer.id})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* MAIN WORKBENCH GRID WHEN SIGNED IN */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in">
          
          {/* Left Column: Pending Request Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Scale className="w-4 h-4 text-amber-600" /> Requests Awaiting Calibration
              </h3>
              <span className="text-xs text-slate-500 font-medium">{pendingList.length} Items</span>
            </div>

            {pendingList.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2 opacity-80" />
                <p className="font-bold text-slate-800 text-sm">Inspection Queue Clear!</p>
                <p className="text-xs text-slate-500 mt-1">All pending scale verifications have been processed for your assigned zone.</p>
              </div>
            ) : (
              pendingList.map((inst) => {
                const isSelected = selectedInst?.id === inst.id;
                return (
                  <div
                    key={inst.id}
                    onClick={() => setSelectedInst(inst)}
                    className={`bg-white rounded-xl p-4 border transition-all cursor-pointer shadow-sm ${
                      isSelected
                        ? 'border-2 border-amber-500 ring-2 ring-amber-500/20 bg-amber-50/30'
                        : 'border-slate-200 hover:border-amber-300 hover:shadow-md'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                          {inst.accuracyClass}
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm mt-1">{inst.category}</h4>
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-500">{inst.serialNo}</span>
                    </div>

                    <div className="text-xs space-y-1 text-slate-600">
                      <p className="font-semibold text-slate-800">{inst.traderName}</p>
                      <p className="text-slate-500 truncate">{inst.location}</p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
                      <span className="text-slate-500">Capacity: <strong className="text-slate-800">{inst.maxCapacity}</strong></span>
                      <span className="text-amber-600 font-bold flex items-center gap-1">
                        Calibrate Now <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Column: Interactive MPE Inspection Workbench (7 Cols) */}
          <div className="lg:col-span-7">
            {selectedInst ? (
              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-amber-500 space-y-6">
                
                {/* Selected Instrument Summary */}
                <div className="bg-slate-900 text-white p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Active Inspection Target</span>
                    <h3 className="text-lg font-bold">{selectedInst.category}</h3>
                    <p className="text-xs text-slate-300">{selectedInst.traderName} • {selectedInst.serialNo}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs bg-amber-500 text-slate-950 px-2.5 py-1 rounded font-extrabold block">
                      {selectedInst.accuracyClass}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-1 block">Cap: {selectedInst.maxCapacity}</span>
                  </div>
                </div>

                {/* MPE Calibration Test Input Matrix */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Scale className="w-4 h-4 text-amber-600" /> Standard Mass Verification Readout (Rules 2011)
                    </h4>
                    <span className="text-xs text-slate-500">Max Permissible Error Check</span>
                  </div>

                  <div className="space-y-3">
                    {testReadings.map((reading, idx) => {
                      const std = parseFloat(reading.standardMass) || 0;
                      const meas = parseFloat(reading.measuredMass) || 0;
                      const diff = (meas - std).toFixed(4);
                      const isDiffPass = Math.abs(diff) <= (selectedInst.accuracyClass.includes('Class II') ? 0.005 : 0.015);

                      return (
                        <div key={idx} className="grid grid-cols-3 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 items-center text-xs">
                          <div>
                            <label className="text-[10px] text-slate-500 font-bold block mb-1">Standard Test Mass #{idx + 1}</label>
                            <div className="flex items-center gap-1">
                              <input
                                type="number"
                                step="0.001"
                                value={reading.standardMass}
                                onChange={e => {
                                  const copy = [...testReadings];
                                  copy[idx].standardMass = e.target.value;
                                  setTestReadings(copy);
                                }}
                                className="w-full px-2 py-1 border border-slate-300 rounded font-mono text-xs font-bold"
                              />
                              <span className="text-slate-500 font-bold">{reading.unit}</span>
                            </div>
                          </div>

                          <div>
                            <label className="text-[10px] text-slate-500 font-bold block mb-1">Instrument Displayed Reading</label>
                            <div className="flex items-center gap-1">
                              <input
                                type="number"
                                step="0.001"
                                value={reading.measuredMass}
                                onChange={e => {
                                  const copy = [...testReadings];
                                  copy[idx].measuredMass = e.target.value;
                                  setTestReadings(copy);
                                }}
                                className="w-full px-2 py-1 border border-slate-300 rounded font-mono text-xs font-bold"
                              />
                              <span className="text-slate-500 font-bold">{reading.unit}</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <label className="text-[10px] text-slate-500 font-bold block mb-1">Deviation ($\Delta$ Error)</label>
                            <span className={`font-mono font-extrabold text-xs px-2 py-1 rounded inline-block ${
                              isDiffPass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {diff >= 0 ? `+${diff}` : diff} {reading.unit}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Automatic MPE Evaluation Summary */}
                <div className={`p-4 rounded-xl border flex items-center justify-between ${
                  results.pass
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}>
                  <div className="flex items-center space-x-3">
                    {results.pass ? (
                      <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-8 h-8 text-rose-600 shrink-0" />
                    )}
                    <div>
                      <h5 className="font-extrabold text-sm">
                        {results.pass ? 'PASS: Compliance with Legal Metrology Standard' : 'FAIL: Maximum Error Exceeded'}
                      </h5>
                      <p className="text-xs opacity-90">
                        Calculated Max Error: <strong className="font-mono">{results.maxError} kg</strong> (Max Permissible Limit: <strong className="font-mono">±{results.allowedLimit} kg</strong>)
                      </p>
                    </div>
                  </div>

                  <span className={`text-xs px-3 py-1 rounded-full font-extrabold uppercase ${
                    results.pass ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                  }`}>
                    {results.pass ? 'Stampable' : 'Reject'}
                  </span>
                </div>

                {/* Inspector Remarks */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Officer Field Notes & Digital Signature Remarks</label>
                  <textarea
                    rows={2}
                    value={inspectorNotes}
                    onChange={e => setInspectorNotes(e.target.value)}
                    placeholder="Record verification seal sticker ID or officer remarks..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                  <button
                    onClick={handleReject}
                    className="px-4 py-2.5 bg-rose-100 hover:bg-rose-200 text-rose-800 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <XCircle className="w-4 h-4 text-rose-600" /> Reject & Issue Notice
                  </button>
                  <button
                    onClick={handleApprove}
                    disabled={!results.pass}
                    className={`px-6 py-2.5 rounded-xl font-extrabold text-xs flex items-center gap-2 shadow-lg transition-all ${
                      results.pass
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" /> Issue Digital Verification Certificate & Stamp
                  </button>
                </div>

              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3 text-slate-400">
                <Scale className="w-16 h-16 text-slate-300 mx-auto" />
                <h4 className="font-bold text-slate-700 text-base">Select an Instrument to Begin Calibration</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Click any pending inspection request from the left queue to open the Legal Metrology MPE test calculator and issue digital seals.
                </p>
              </div>
            )}
          </div>

        </div>
      )}

      {/* OFFICER LOGIN MODAL */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border-2 border-amber-500 space-y-5 animate-in fade-in">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-6 h-6 text-amber-600" />
                <h3 className="font-extrabold text-base text-slate-900">Legal Metrology Officer Sign-In</h3>
              </div>
              <button onClick={() => setShowLoginModal(false)} className="text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-lg font-bold">
                Close
              </button>
            </div>

            {authError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Government Officer Badge ID</label>
                <div className="relative">
                  <UserCheck className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="e.g. LMO-DEL-8801"
                    value={loginBadge}
                    onChange={e => setLoginBadge(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl font-mono text-xs font-bold focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Security PIN / Password</label>
                <div className="relative">
                  <Key className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="password"
                    placeholder="Enter PIN password"
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl font-mono text-xs font-bold focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 py-2.5 rounded-xl font-extrabold text-sm shadow-md"
              >
                Authenticate Officer Credentials
              </button>
            </form>

            <div className="pt-3 border-t border-slate-200 text-center space-y-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Or Select Quick Demo Inspector Account:</span>
              <div className="flex flex-col gap-1.5">
                {MOCK_INSPECTORS.map(officer => (
                  <button
                    key={officer.id}
                    onClick={() => handleQuickDemoLogin(officer)}
                    className="bg-slate-100 hover:bg-amber-50 text-slate-800 hover:text-amber-900 border border-slate-200 text-xs p-2 rounded-xl text-left flex justify-between items-center font-bold"
                  >
                    <span>{officer.name}</span>
                    <span className="font-mono text-[10px] text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">{officer.id}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
