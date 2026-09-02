import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TraderPortal from './components/TraderPortal';
import InspectorPortal from './components/InspectorPortal';
import PublicVerification from './components/PublicVerification';
import AdminDashboard from './components/AdminDashboard';
import CertificateView from './components/CertificateView';
import { INITIAL_INSTRUMENTS, INITIAL_CONSUMER_REPORTS } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('trader');
  const [instruments, setInstruments] = useState(() => {
    const saved = localStorage.getItem('sih26036_instruments');
    return saved ? JSON.parse(saved) : INITIAL_INSTRUMENTS;
  });

  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('sih26036_reports');
    return saved ? JSON.parse(saved) : INITIAL_CONSUMER_REPORTS;
  });

  const [selectedCertInstrument, setSelectedCertInstrument] = useState(null);

  // Persist to local storage
  useEffect(() => {
    localStorage.setItem('sih26036_instruments', JSON.stringify(instruments));
  }, [instruments]);

  useEffect(() => {
    localStorage.setItem('sih26036_reports', JSON.stringify(reports));
  }, [reports]);

  // Check URL query parameters for direct QR scan verification
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const verifyCode = params.get('verify');
    if (verifyCode) {
      setActiveTab('public');
    }
  }, []);

  // Handlers
  const handleRegisterInstrument = (newInst) => {
    setInstruments([newInst, ...instruments]);
  };

  const handleApproveInspection = (instId, updatedData) => {
    setInstruments(instruments.map(inst => 
      inst.id === instId ? { ...inst, ...updatedData } : inst
    ));
  };

  const handleRejectInspection = (instId, remarks) => {
    setInstruments(instruments.map(inst => 
      inst.id === instId ? { ...inst, status: 'Recalibration Needed', lmoRemarks: remarks } : inst
    ));
  };

  const handlePayFee = (instId) => {
    setInstruments(instruments.map(inst => 
      inst.id === instId ? { ...inst, status: 'Pending Inspection', nextDueDate: 'Processing' } : inst
    ));
  };

  const handleReportGrievance = (newReport) => {
    setReports([newReport, ...reports]);
  };

  // Stats calculation
  const verifiedCount = instruments.filter(i => i.status === 'Verified').length;
  const pendingCount = instruments.filter(i => i.status === 'Pending Inspection' || i.status === 'Inspection Scheduled').length;
  const totalRevenue = instruments.reduce((sum, i) => sum + (i.feePaid || 450), 0);

  const stats = {
    totalInstruments: instruments.length,
    verifiedCount,
    pendingCount,
    totalRevenue
  };

  const pendingList = instruments.filter(i => i.status === 'Pending Inspection' || i.status === 'Inspection Scheduled');

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} stats={stats} />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'trader' && (
          <TraderPortal
            instruments={instruments}
            onRegisterInstrument={handleRegisterInstrument}
            onViewCertificate={(inst) => setSelectedCertInstrument(inst)}
            onPayFee={handlePayFee}
          />
        )}

        {activeTab === 'inspector' && (
          <InspectorPortal
            pendingList={pendingList}
            onApproveInspection={handleApproveInspection}
            onRejectInspection={handleRejectInspection}
          />
        )}

        {activeTab === 'public' && (
          <PublicVerification
            instruments={instruments}
            reports={reports}
            onReportGrievance={handleReportGrievance}
            onViewCertificate={(inst) => setSelectedCertInstrument(inst)}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard
            instruments={instruments}
            reports={reports}
            stats={stats}
          />
        )}
      </main>

      {/* Official Government e-Verification Certificate Modal */}
      {selectedCertInstrument && (
        <CertificateView
          instrument={selectedCertInstrument}
          onClose={() => setSelectedCertInstrument(null)}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div>
            <p className="font-bold text-white">SIH26036: Development of an Online Verification System for Weighing and Measuring Instruments</p>
            <p className="text-slate-500 mt-0.5">Ministry of Consumer Affairs, Food & Public Distribution • Legal Metrology Act, 2009</p>
          </div>
          <div className="flex items-center space-x-4 text-slate-400">
            <span>Smart India Hackathon Prototype</span>
            <span>•</span>
            <span>React + Tailwind CSS + QR Engine</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
