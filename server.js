const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-Memory Database (Synced with Frontend LocalStorage)
let mockInstruments = [
  {
    id: "INST-2026-001",
    traderName: "Apex Retail Mart & Grocery",
    category: "Electronic Weighing Scale",
    accuracyClass: "Class III (Medium)",
    brand: "Essae",
    modelNo: "DS-92D",
    serialNo: "ET-883921",
    location: "Shop #14, Connaught Place, New Delhi",
    status: "Verified",
    lastVerificationDate: "2026-01-15",
    nextDueDate: "2027-01-14",
    certificateNo: "LM-DEL-2026-8812",
    mpeTolerance: "± 1.5 g",
    lmoName: "Inspector Rajesh Kumar (LMO-DEL-8801)",
    feePaid: 450
  },
  {
    id: "INST-2026-002",
    traderName: "Green Fuel Station (IOCL Dealer)",
    category: "Petrol Dispensing Pump",
    accuracyClass: "Flow Meter (Fuel)",
    brand: "Tokheim",
    modelNo: "Quantium 510",
    serialNo: "TK-40291-B",
    location: "Plot 88, Outer Ring Road, Rohini, New Delhi",
    status: "Verified",
    lastVerificationDate: "2026-04-10",
    nextDueDate: "2026-10-09",
    certificateNo: "LM-DEL-2026-1934",
    mpeTolerance: "± 0.5%",
    lmoName: "Inspector Sunita Sharma (LMO-MUM-9012)",
    feePaid: 1200
  },
  {
    id: "INST-2026-003",
    traderName: "Bharat Logistics & Freight Hub",
    category: "Electronic Weighbridge",
    accuracyClass: "Class III (Medium)",
    brand: "Avery India",
    modelNo: "WB-60T",
    serialNo: "AV-99104",
    location: "Okhla Industrial Area, New Delhi",
    status: "Pending Inspection",
    lastVerificationDate: "N/A",
    nextDueDate: "Pending Clearance",
    certificateNo: "",
    mpeTolerance: "± 10.0 kg",
    lmoName: "Assigned to LMO Zone 1",
    feePaid: 3500
  }
];

let mockComplaints = [
  {
    id: "REP-9012",
    vendor: "Local Grocery Vendor (Unmarked)",
    location: "Subzi Mandi, Lajpat Nagar Market, Delhi",
    desc: "The digital scale has no hologram sticker and displayed 1.2kg for a standard 1.0kg box.",
    date: "2026-08-28"
  }
];

// --- REST API ENDPOINTS ---

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: "OK", system: "SIH26036 Legal Metrology Verification Engine" });
});

// Get All Instruments
app.get('/api/instruments', (req, res) => {
  res.json({ success: true, count: mockInstruments.length, data: mockInstruments });
});

// Register New Instrument
app.post('/api/instruments', (req, res) => {
  const newInst = {
    id: `INST-2026-${Math.floor(100 + Math.random() * 900)}`,
    status: "Pending Inspection",
    lastVerificationDate: "N/A",
    nextDueDate: "Pending Clearance",
    certificateNo: "",
    feePaid: 450,
    ...req.body
  };
  mockInstruments.unshift(newInst);
  res.status(201).json({ success: true, message: "Instrument registered successfully", data: newInst });
});

// LMO Field Inspection Approval
app.post('/api/lmo/approve', (req, res) => {
  const { id, certDetails } = req.body;
  const inst = mockInstruments.find(i => i.id === id);
  if (!inst) {
    return res.status(404).json({ success: false, message: "Instrument not found" });
  }
  Object.assign(inst, certDetails);
  res.json({ success: true, message: "Digital Verification Certificate issued", data: inst });
});

// Get & Post Complaints
app.get('/api/complaints', (req, res) => {
  res.json({ success: true, data: mockComplaints });
});

app.post('/api/complaints', (req, res) => {
  const complaint = {
    id: `REP-${Math.floor(9000 + Math.random() * 999)}`,
    date: new Date().toISOString().split('T')[0],
    ...req.body
  };
  mockComplaints.unshift(complaint);
  res.status(201).json({ success: true, data: complaint });
});

// Start Server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`⚖️ SIH26036 Legal Metrology Backend Server running on port ${PORT}`);
  });
}

module.exports = app;
