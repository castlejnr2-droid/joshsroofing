import { useState, useEffect, useRef } from "react";

// ─── EMAILJS CONFIGURATION ────────────────────────────────────────────────────
// SETUP INSTRUCTIONS (takes ~5 minutes, free):
//  1. Go to https://www.emailjs.com and create a free account
//  2. Click "Add New Service" → choose Gmail → connect Jdpearsall123@gmail.com
//     Copy the Service ID (looks like "service_xxxxxxx") → paste below
//  3. Click "Email Templates" → "Create New Template"
//     In the template body use these variables:
//       From: {{from_name}}  |  Phone: {{from_phone}}
//       Email: {{from_email}} | City: {{from_city}}
//       Message: {{message}}
//     Set "To Email" to Jdpearsall123@gmail.com → Save
//     Copy the Template ID (looks like "template_xxxxxxx") → paste below
//  4. Click your account name (top right) → "Account" → copy Public Key → paste below
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";   // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";  // e.g. "template_xyz789"
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";   // e.g. "aBcDeFgHiJkLmNoP"

// ─── LOGO ANIMATION — individual shingle planks drop onto roof one-by-one ─────
const HOUSE_IMG = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAA9AEoDASIAAhEBAxEB/8QAHQAAAgIDAQEBAAAAAAAAAAAAAAkFCAIDBwYEAf/EADcQAAECBAIGCAUDBQAAAAAAAAECAwAEBREGEgcIEyExQRY4UWRzo7ThFBUiMmElcYE0NZGhsf/EABkBAAMBAQEAAAAAAAAAAAAAAAACAwQBBf/EACoRAAEEAQIDBwUAAAAAAAAAAAEAAgMRMQQhEkFhBRNRgaHBwiJicbHw/9oADAMBAAIRAxEAPwDr2uf1dsQ+LKepbhd8MQ1z+rtiHxZT1LcLvh48JX5RBBBDpEQQRilxCnC2FAqHEQIWUEEECEQRvkJV2dnGpRlTKXHVBKS88hpAJ7VrISkfkkCOnp1dNM6khScETCgRcETssQfMgtCt1rn9XbEPiynqW4XfDENc/q7Yh8WU9S3C74SPCd+UQQRrmSsMnJe/O3ZDpVN4JwvW8bYkYw/h+WW9MOqAWsC4bHaf9/4PAAkWmxnqo09vRbLS9AfKsTSSVOrd5PqIF08Lnhz48rcI9lq4YPk8O6FaPiDCUh+rVdlD7zjmVSwhV7pud3IX7f2AA61UncQpw1Krk271M5dsnKnduN+O7jaIt0j9QA9zg2zQF46n+rkrS9qxaBzoY4y/hFuPDYd9ree3kee21K7npSdptQfptSl1y07LqyuNrFv5H4jVFtNePBtHl8B0nHD8kpnED021JvKaypClrbWsqVy4oII53v23qUjMUJKhZVt/7w0Zfu1+R4YPULkwiNPiJpwujkdD1HT0wP2G603+3S3go/4IU1hynN1WtSsg9PSsgy6sB2ZmXQhtpHNRJ/HIXJ5RfxGtDoclUJlfn067sRs86Kc9lVbdcfTwMM4WptWzXP6u2IfFlPUtwu+GIa5/V2xD4sp6luF3xyPC6/KIxd3NqJ7DGUYuBRylKW15VhWVf2qsb2P4hzhIr4YOrlVw9qo4MqFHmvhpn4SXRn2aV/Sc1xZQI5R0umz2Iqno8pFQkXdrU5hltx5eVtOa6Tc2ICRvtwiicjp0xvL0X5I/TcPztMTk2Uo+mZ2bOW9sgS8nLxO4bo+l/WF0mENNybtNp0sy0lpqXlHJpDaEpFhYbUn+SY8yI6uOfvyyxQ+kna/0r6zUsn7GbpmxlsxcbIIBDSOTs+i7/r3fFDQPQTPf1Pz2V23D7tg/fhu49kUqj3eLdL+O8V0KYotedkp6TfSbofW+4EKsQFpCnCAoXuDbdHgmwUtpSTcgAGNkMkj7MjOHztYdO6QsqRtVtmyepX30OnrqtYlKa24ltcy6lsLVwTc8Yln5HCTD7jC6nXVLbUUKIpzYBINubt4882tbbiXG1qQtJBSpJsQRzBieGNMWgAdIqlu7X1GJ6iOdzgYzt+a+J9l6mnk07WkSN38av5N91fDXP6u2IfFlPUtwu+GIa5/V2xD4sp6luF3xyPC6/KIxd3NqJ7DGUYuBRylKW15VhWVf2qsb2P4hzhIr4YOrlVw9qo4MqFHmvhpn4SXRn2aV/Sc1xZQI5R0umz2Iqno8pFQkXdrU5hltx5eVtOa6Tc2ICRvtwiicjp0xvL0X5I/TcPztMTk2Uo+mZ2bOW9sgS8nLxO4bo+l/WF0mENNybtNp0sy0lpqXlHJpDaEpFhYbUn+SY8yI6uOfvyyxQ+kna/0r6zUsn7GbpmxlsxcbIIBDSOTs+i7/r3fFDQPQTPf1Pz2V23D7tg/fhu49kUqj3eLdL+O8V0KYotedkp6TfSbofW+4EKsQFpCnCAoXuDbdHgmwUtpSTcgAGNkMkj7MjOHztYdO6QsqRtVtmyepX30OnrqtYlKa24ltcy6lsLVwTc8Yln5HCTD7jC6nXVLbUUKIpzYBINubt4882tbbiXG1qQtJBSpJsQRzBieGNMWgAdIqlu7X1GJ6iOdzgYzt+a+J9l6mnk07WkSN38av5N91fDXP6u2IfFlPUtwu+GIa5/V2xD4sp6luF3w==";

// Planks laid bottom-row → top-row, left → right within each row
// Coordinates match the 74×61 pixel house image (roof peak ≈ x37,y3; eaves ≈ y26)
const ROOF_PLANKS = [
  // Row 1 — bottom (y 21.5–26)
  {x:4,   y:21.5, w:10,  h:4.4}, {x:14.5,y:21.5,w:10, h:4.4},
  {x:25,  y:21.5, w:10,  h:4.4}, {x:35.5,y:21.5,w:10, h:4.4},
  {x:46,  y:21.5, w:10,  h:4.4}, {x:56.5,y:21.5,w:10, h:4.4},
  // Row 2 (y 17–21.5)
  {x:8,   y:17,   w:9.5, h:4.4}, {x:18,  y:17,  w:9.5,h:4.4},
  {x:28,  y:17,   w:9.5, h:4.4}, {x:38,  y:17,  w:9.5,h:4.4},
  {x:48,  y:17,   w:9.5, h:4.4}, {x:57.5,y:17,  w:9,  h:4.4},
  // Row 3 (y 12.5–17)
  {x:12,  y:12.5, w:9,   h:4.4}, {x:21.5,y:12.5,w:9,  h:4.4},
  {x:31,  y:12.5, w:9,   h:4.4}, {x:40.5,y:12.5,w:9,  h:4.4},
  {x:50,  y:12.5, w:8,   h:4.4},
  // Row 4 (y 8–12.5)
  {x:17,  y:8,    w:8.5, h:4.4}, {x:26,  y:8,   w:8.5,h:4.4},
  {x:35,  y:8,    w:8.5, h:4.4}, {x:44,  y:8,   w:8.5,h:4.4},
  // Row 5 — peak (y 3.5–8)
  {x:23,  y:3.5,  w:8,   h:4.4}, {x:31.5,y:3.5, w:8,  h:4.4},
  {x:40,  y:3.5,  w:7.5, h:4.4},
];
const _NP = ROOF_PLANKS.length; // 24
const PLANK_ANIM_CSS = ROOF_PLANKS.map((_, i) => {
  const s = Math.round((i / _NP) * 68); // stagger start: 0%–68%
  const a = Math.min(s + 5, 71);        // fully appeared
  return `@keyframes rp${i}{0%,${s}%{opacity:0;transform:translateY(-10px)}${a}%,83%{opacity:0.93;transform:translateY(0)}91%,100%{opacity:0;transform:translateY(0)}}`;
}).join('');

// ─── INITIAL PORTFOLIO DATA ───────────────────────────────────────────────────
const INITIAL_PROJECTS = [
  {
    id: 1,
    title: "Full Shingle Replacement",
    description: "Complete tear-off and re-shingle of a 2,400 sq ft family home. Installed IKO Cambridge architectural shingles with 30-year warranty.",
    location: "Calgary, AB",
    price: 9800,
    beforeImg: null,
    afterImg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    date: "2024-09",
  },
  {
    id: 2,
    title: "Flat Roof Installation",
    description: "Commercial flat roof installation using TPO membrane system on a 3,000 sq ft retail unit. Fully sealed, drained, and insulated.",
    location: "Toronto, ON",
    price: 14500,
    beforeImg: null,
    afterImg: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    date: "2024-07",
  },
  {
    id: 3,
    title: "Metal Roof Install",
    description: "Standing seam steel metal roofing on a rural farmhouse. Galvalume steel panels, snow guards installed for harsh Prairie winters.",
    location: "Saskatoon, SK",
    price: 18200,
    beforeImg: null,
    afterImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80",
    date: "2024-05",
  },
  {
    id: 4,
    title: "Emergency Leak Repair",
    description: "Storm damage repair — replaced 14 broken shingles, re-sealed flashing around two skylights, and resealed all ridge caps.",
    location: "Vancouver, BC",
    price: 1750,
    beforeImg: null,
    afterImg: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=600&q=80",
    date: "2024-10",
  },
  {
    id: 5,
    title: "Roof Inspection & Report",
    description: "Full 47-point inspection with written report, drone photography, and insurance documentation for a residential property.",
    location: "Ottawa, ON",
    price: 350,
    beforeImg: null,
    afterImg: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    date: "2024-11",
  },
  {
    id: 6,
    title: "Cedar Shake Restoration",
    description: "Full cedar shake restoration on a heritage home — cleaned, re-sealed, replaced damaged shakes, and applied UV protectant.",
    location: "Victoria, BC",
    price: 6400,
    beforeImg: null,
    afterImg: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
    date: "2024-08",
  },
];

const ADMIN_PASSWORD = "Josh@4510";

const PROVINCES = [
  { code: "AB", name: "Alberta" },
  { code: "BC", name: "British Columbia" },
  { code: "MB", name: "Manitoba" },
  { code: "NB", name: "New Brunswick" },
  { code: "NL", name: "Newfoundland & Labrador" },
  { code: "NS", name: "Nova Scotia" },
  { code: "NT", name: "Northwest Territories" },
  { code: "NU", name: "Nunavut" },
  { code: "ON", name: "Ontario" },
  { code: "PE", name: "Prince Edward Island" },
  { code: "QC", name: "Québec" },
  { code: "SK", name: "Saskatchewan" },
  { code: "YT", name: "Yukon" },
];

const INITIAL_SERVICES = [
  { icon: "🏠", name: "Asphalt Shingle Replacement", desc: "Full tear-off & re-roof with premium architectural shingles", price: "$4,500 – $15,000 CAD" },
  { icon: "🔲", name: "Flat / Low-Slope Roofing", desc: "TPO, EPDM, and modified bitumen systems for commercial & residential", price: "$8,000 – $25,000 CAD" },
  { icon: "⚙️", name: "Metal Roofing", desc: "Standing seam & corrugated steel or aluminum, built for Canadian winters", price: "$12,000 – $35,000 CAD" },
  { icon: "🔧", name: "Roof Repairs & Patches", desc: "Emergency leak fixes, flashing repairs, shingle replacement", price: "$300 – $3,500 CAD" },
  { icon: "🌲", name: "Cedar Shake & Wood Roofing", desc: "Installation, restoration, and sealing of cedar shake roofs", price: "$5,000 – $20,000 CAD" },
  { icon: "🔍", name: "Roof Inspections", desc: "47-point inspection with full written report, drone photography available", price: "$250 – $500 CAD" },
  { icon: "🧱", name: "Soffit, Fascia & Eavestroughs", desc: "Replacement and repair of all trim, gutters, and drainage components", price: "$800 – $6,000 CAD" },
  { icon: "❄️", name: "Ice Dam & Snow Removal", desc: "Safe winter ice dam treatment, heat cable installation", price: "$400 – $2,500 CAD" },
];

// ─── STYLES ───────────────────────────────────────────────────────────────────
const C = {
  bg: "#0d1117",
  bgCard: "#161b22",
  bgCard2: "#1c2333",
  border: "#30363d",
  slate: "#1e2d3d",
  slateLight: "#253545",
  blue: "#0d6efd",
  blueLight: "#4d9fff",
  orange: "#f97316",
  orangeLight: "#fb923c",
  orangeDark: "#ea6a0a",
  red: "#ef4444",
  green: "#22c55e",
  text: "#e6edf3",
  textMuted: "#8b949e",
  textDim: "#6e7681",
  white: "#ffffff",
  canadaRed: "#d52b1e",
};

const font = {
  display: "'Playfair Display', 'Georgia', serif",
  body: "'Barlow', 'Segoe UI', sans-serif",
  mono: "'JetBrains Mono', monospace",
};

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function App() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [aboutImg, setAboutImg] = useState(null);
  const [aboutContent, setAboutContent] = useState({
    heading1: "Canada's Roofer —",
    heading2: "No Job Too Far",
    bio1: "Hi, I'm Josh — a journeyman roofer with over 15 years of hands-on experience across Canada. Based in Ottawa, Ontario, I started swinging a hammer on the rooftops of Calgary and haven't stopped since. I've worked in the blistering summers of the Prairies, the rainy seasons of the West Coast, and the brutal winters of Ontario and Québec.",
    bio2: "What sets me apart? I travel. Whether you're in downtown Toronto, a farm outside Saskatoon, a fishing village in Nova Scotia, or a remote community in the Yukon — I'll come to you. Every roof I put on is built to handle Canadian weather: heavy snow loads, ice dams, freeze-thaw cycles, and everything in between.",
    bio3: "I work with homeowners, property managers, and commercial clients. No job is too large or too remote. I provide free quotes and honest advice — no upsells, no surprises.",
  });
  const [heroStats, setHeroStats] = useState([
    { id: 1, num: "200+",  label: "Projects Completed" },
    { id: 2, num: "13",    label: "Provinces & Territories Served" },
    { id: 3, num: "15+",   label: "Years Experience" },
    { id: 4, num: "100%",  label: "Satisfaction Guarantee" },
  ]);
  const [editingStatId, setEditingStatId] = useState(null);
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [adminTab, setAdminTab] = useState("projects"); // "projects" | "services"
  const [editService, setEditService] = useState(null);  // null | service object
  const [showAddService, setShowAddService] = useState(false);
  const [newService, setNewService] = useState({ icon: "🏠", name: "", desc: "", price: "" });
  const [navOpen, setNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [adminOpen, setAdminOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPw, setAdminPw] = useState("");
  const [adminError, setAdminError] = useState("");
  const [adminPassword, setAdminPassword] = useState(ADMIN_PASSWORD);
  // Reset password flow: "login" | "sending" | "verify" | "success"
  const [resetStep, setResetStep] = useState("login");
  const [resetCode, setResetCode] = useState("");
  const [resetCodeInput, setResetCodeInput] = useState("");
  const [resetNewPw, setResetNewPw] = useState("");
  const [resetNewPw2, setResetNewPw2] = useState("");
  const [resetError, setResetError] = useState("");
  const [resetSending, setResetSending] = useState(false);
  const [showAddProject, setShowAddProject] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", phone: "", email: "", city: "", message: "" });
  const [contactSent, setContactSent] = useState(false);
  const [contactSending, setContactSending] = useState(false);
  const [contactError, setContactError] = useState("");
  const [activePortfolioId, setActivePortfolioId] = useState(null);
  const [showBefore, setShowBefore] = useState({});
  const [newProject, setNewProject] = useState({ title: "", description: "", location: "", price: "", afterImg: null, beforeImg: null });
  const [editProject, setEditProject] = useState(null);
  const [mobileCallVisible, setMobileCallVisible] = useState(true);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const fileAfterRef = useRef();
  const fileBeforeRef = useRef();
  const editFileAfterRef = useRef();
  const editFileBeforeRef = useRef();
  const aboutImgRef = useRef();

  // Load Google Fonts
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Barlow:wght@300;400;500;600;700&display=swap";
    link.onload = () => setFontsLoaded(true);
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  // Load EmailJS SDK
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.onload = () => window.emailjs.init(EMAILJS_PUBLIC_KEY);
    document.head.appendChild(script);
    return () => document.head.removeChild(script);
  }, []);

  // Scroll spy
  useEffect(() => {
    const ids = ["hero", "about", "areas", "portfolio", "services", "contact"];
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }); },
      { threshold: 0.3 }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setNavOpen(false);
  };

  const handleAdminLogin = () => {
    if (adminPw === adminPassword) { setIsAdmin(true); setAdminError(""); setAdminPw(""); setResetStep("login"); }
    else setAdminError("Incorrect password. Try again.");
  };

  const handleSendResetCode = async () => {
    setResetSending(true);
    setResetError("");
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setResetCode(code);
    try {
      await window.emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  "Josh's Roofing Admin",
          from_phone: "",
          from_email: "Jdpearsall123@gmail.com",
          from_city:  "",
          message: `Your admin password reset code is: ${code}\n\nThis code is valid for this session only. Do not share it with anyone.`,
        }
      );
      setResetStep("verify");
    } catch (err) {
      setResetError("Failed to send code. Check your EmailJS setup.");
    } finally {
      setResetSending(false);
    }
  };

  const handleVerifyCode = () => {
    if (resetCodeInput !== resetCode) { setResetError("Incorrect code. Please try again."); return; }
    if (!resetNewPw) { setResetError("Please enter a new password."); return; }
    if (resetNewPw !== resetNewPw2) { setResetError("Passwords do not match."); return; }
    if (resetNewPw.length < 6) { setResetError("Password must be at least 6 characters."); return; }
    setAdminPassword(resetNewPw);
    setResetStep("success");
    setResetCode("");
    setResetCodeInput("");
    setResetNewPw("");
    setResetNewPw2("");
    setResetError("");
  };

  const handleDeleteProject = (id) => setProjects(p => p.filter(x => x.id !== id));

  const handleDeleteService = (id) => setServices(s => s.filter(x => x.id !== id));

  const handleSaveService = () => {
    if (!editService.name || !editService.price) return;
    setServices(s => s.map(x => x.id === editService.id ? { ...editService } : x));
    setEditService(null);
  };

  const handleAddService = () => {
    if (!newService.name || !newService.price) return;
    setServices(s => [...s, { ...newService, id: Date.now() }]);
    setNewService({ icon: "🏠", name: "", desc: "", price: "" });
    setShowAddService(false);
  };

  const handleEditImageUpload = (file, field) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setEditProject(p => ({ ...p, [field]: e.target.result }));
    reader.readAsDataURL(file);
  };

  const handleSaveEdit = () => {
    if (!editProject.title || !editProject.location) return;
    setProjects(p => p.map(x => x.id === editProject.id ? { ...editProject, price: parseFloat(editProject.price) || 0 } : x));
    setEditProject(null);
  };

  const handleImageUpload = (file, field) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setNewProject(p => ({ ...p, [field]: e.target.result }));
    reader.readAsDataURL(file);
  };

  const handleAddProject = () => {
    if (!newProject.title || !newProject.location) return;
    setProjects(p => [...p, { ...newProject, id: Date.now(), price: parseFloat(newProject.price) || 0, date: new Date().toISOString().slice(0, 7) }]);
    setNewProject({ title: "", description: "", location: "", price: "", afterImg: null, beforeImg: null });
    setShowAddProject(false);
  };

  const handleContactSubmit = async () => {
    if (!contactForm.name || !contactForm.phone) return;
    setContactSending(true);
    setContactError("");
    try {
      await window.emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  contactForm.name,
          from_phone: contactForm.phone,
          from_email: contactForm.email || "Not provided",
          from_city:  contactForm.city  || "Not provided",
          message:    contactForm.message || "No message provided",
        }
      );
      setContactSent(true);
      setContactForm({ name: "", phone: "", email: "", city: "", message: "" });
      setTimeout(() => setContactSent(false), 6000);
    } catch (err) {
      setContactError("Failed to send — please call or email Josh directly.");
    } finally {
      setContactSending(false);
    }
  };

  // ─── SUBCOMPONENTS ────────────────────────────────────────────────────────

  const NavBar = () => (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: "rgba(13,17,23,0.95)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${C.border}`, fontFamily: font.body }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        {/* Animated house logo — SVG styled like the 🏠 emoji, shingles laid one by one */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("hero")}>
          <div style={{ width: 36, height: 36, flexShrink: 0 }}>
            <style>{`
              @keyframes rp0 {0%,0%{opacity:0;transform:translateY(-8px)}8%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp1 {0%,4%{opacity:0;transform:translateY(-8px)}12%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp2 {0%,8%{opacity:0;transform:translateY(-8px)}16%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp3 {0%,12%{opacity:0;transform:translateY(-8px)}20%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp4 {0%,16%{opacity:0;transform:translateY(-8px)}24%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp5 {0%,20%{opacity:0;transform:translateY(-8px)}28%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp6 {0%,25%{opacity:0;transform:translateY(-8px)}33%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp7 {0%,29%{opacity:0;transform:translateY(-8px)}37%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp8 {0%,33%{opacity:0;transform:translateY(-8px)}41%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp9 {0%,37%{opacity:0;transform:translateY(-8px)}45%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp10{0%,42%{opacity:0;transform:translateY(-8px)}50%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp11{0%,46%{opacity:0;transform:translateY(-8px)}54%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp12{0%,51%{opacity:0;transform:translateY(-8px)}59%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp13{0%,55%{opacity:0;transform:translateY(-8px)}63%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp14{0%,60%{opacity:0;transform:translateY(-8px)}68%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp15{0%,64%{opacity:0;transform:translateY(-8px)}72%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
              @keyframes rp16{0%,68%{opacity:0;transform:translateY(-8px)}76%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(0)}}
            `}</style>
            <svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" style={{ width:"100%", height:"100%" }}>
              <defs>
                <clipPath id="roofMask">
                  <polygon points="18,2 34,18 2,18"/>
                </clipPath>
              </defs>

              {/* ── House body ── */}
              <rect x="5" y="17" width="26" height="17" rx="1" fill="#FFFFFF"/>
              {/* Door */}
              <rect x="13.5" y="25" width="9" height="9" rx="1" fill="#D52B1E"/>
              {/* Door knob */}
              <circle cx="21.5" cy="30" r="0.9" fill="#FFFFFF"/>
              {/* Windows */}
              <rect x="6.5" y="20" width="5.5" height="4.5" rx="0.5" fill="#FFFFFF"/>
              <rect x="24" y="20" width="5.5" height="4.5" rx="0.5" fill="#FFFFFF"/>
              {/* Window cross bars */}
              <line x1="9.25" y1="20" x2="9.25" y2="24.5" stroke="#D52B1E" strokeWidth="0.6"/>
              <line x1="6.5"  y1="22.25" x2="12" y2="22.25" stroke="#D52B1E" strokeWidth="0.6"/>
              <line x1="26.75" y1="20" x2="26.75" y2="24.5" stroke="#D52B1E" strokeWidth="0.6"/>
              <line x1="24"   y1="22.25" x2="29.5" y2="22.25" stroke="#D52B1E" strokeWidth="0.6"/>

              {/* ── Roof base (always visible, emoji-red) ── */}
              <polygon points="18,2 34,18 2,18" fill="#D52B1E"/>
              {/* Roof outline */}
              <polygon points="18,2 34,18 2,18" fill="none" stroke="#B01F15" strokeWidth="0.6"/>

              {/* ── Chimney (always visible) ── */}
              <rect x="25" y="8" width="4" height="8" rx="0.4" fill="#FFFFFF"/>
              <rect x="24.5" y="7.5" width="5" height="1.5" rx="0.3" fill="#D52B1E"/>

              {/* ── Animated shingle planks, clipped to roof triangle ── */}
              {/* Row 1 — bottom (y 13.8) */}
              <g clipPath="url(#roofMask)"><rect x="2"    y="13.8" width="7.5"  height="3.8" rx="0.5" fill="#D52B1E" style={{animation:"rp0  4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="10"   y="13.8" width="7.5"  height="3.8" rx="0.5" fill="#B01F15" style={{animation:"rp1  4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="18.5" y="13.8" width="7.5"  height="3.8" rx="0.5" fill="#D52B1E" style={{animation:"rp2  4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="27"   y="13.8" width="7.5"  height="3.8" rx="0.5" fill="#B01F15" style={{animation:"rp3  4.5s ease-in-out infinite",opacity:0}}/></g>
              {/* Row 2 (y 10) */}
              <g clipPath="url(#roofMask)"><rect x="5"    y="10"   width="7"    height="3.8" rx="0.5" fill="#B01F15" style={{animation:"rp4  4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="12.5" y="10"   width="7"    height="3.8" rx="0.5" fill="#D52B1E" style={{animation:"rp5  4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="20"   y="10"   width="7"    height="3.8" rx="0.5" fill="#B01F15" style={{animation:"rp6  4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="27.5" y="10"   width="6"    height="3.8" rx="0.5" fill="#D52B1E" style={{animation:"rp7  4.5s ease-in-out infinite",opacity:0}}/></g>
              {/* Row 3 (y 6.3) */}
              <g clipPath="url(#roofMask)"><rect x="8.5"  y="6.3"  width="6.5"  height="3.8" rx="0.5" fill="#D52B1E" style={{animation:"rp8  4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="15.5" y="6.3"  width="6.5"  height="3.8" rx="0.5" fill="#B01F15" style={{animation:"rp9  4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="22.5" y="6.3"  width="6.5"  height="3.8" rx="0.5" fill="#D52B1E" style={{animation:"rp10 4.5s ease-in-out infinite",opacity:0}}/></g>
              {/* Row 4 (y 3) */}
              <g clipPath="url(#roofMask)"><rect x="12"   y="3"    width="5.5"  height="3.8" rx="0.5" fill="#B01F15" style={{animation:"rp11 4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="18"   y="3"    width="5.5"  height="3.8" rx="0.5" fill="#D52B1E" style={{animation:"rp12 4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="24"   y="3"    width="5"    height="3.8" rx="0.5" fill="#B01F15" style={{animation:"rp13 4.5s ease-in-out infinite",opacity:0}}/></g>
              {/* Row 5 — peak cap */}
              <g clipPath="url(#roofMask)"><rect x="14.5" y="1.5"  width="5"    height="3"   rx="0.5" fill="#D52B1E" style={{animation:"rp14 4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="18"   y="1.5"  width="4.5"  height="3"   rx="0.5" fill="#B01F15" style={{animation:"rp15 4.5s ease-in-out infinite",opacity:0}}/></g>
              <g clipPath="url(#roofMask)"><rect x="20.5" y="0.5"  width="4"    height="3"   rx="0.5" fill="#D52B1E" style={{animation:"rp16 4.5s ease-in-out infinite",opacity:0}}/></g>
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: font.display, color: C.white, fontWeight: 700, fontSize: 18, lineHeight: 1.1 }}>Josh's Roofing</div>
            <div style={{ color: C.orange, fontSize: 10, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>🇨🇦 All of Canada</div>
          </div>
        </div>

        {/* Desktop Nav */}
        <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="desktop-nav">
          {[["about","About"],["areas","Service Areas"],["portfolio","Portfolio"],["services","Services"],["contact","Contact"]].map(([id, label]) => (
            <button key={id} onClick={() => scrollTo(id)} style={{ background: "none", border: "none", color: activeSection === id ? C.orange : C.textMuted, fontFamily: font.body, fontSize: 14, fontWeight: 500, padding: "8px 14px", cursor: "pointer", borderRadius: 6, transition: "color 0.2s" }}>
              {label}
            </button>
          ))}
          <button onClick={() => setAdminOpen(true)} style={{ background: isAdmin ? C.orange : "transparent", border: `1px solid ${isAdmin ? C.orange : C.border}`, color: isAdmin ? C.bg : C.textMuted, fontFamily: font.body, fontSize: 13, fontWeight: 600, padding: "7px 14px", borderRadius: 6, cursor: "pointer", marginLeft: 8 }}>
            {isAdmin ? "⚙️ Admin" : "Admin"}
          </button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setNavOpen(!navOpen)} style={{ display: "none", background: "none", border: "none", color: C.text, fontSize: 24, cursor: "pointer", padding: 4 }} className="hamburger">
          {navOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile drawer */}
      {navOpen && (
        <div style={{ background: C.bgCard, borderTop: `1px solid ${C.border}`, padding: "12px 20px 20px" }}>
          {[["hero","Home"],["about","About"],["areas","Service Areas"],["portfolio","Portfolio"],["services","Services"],["contact","Contact"]].map(([id, label]) => (
            <button key={id} onClick={() => scrollTo(id)} style={{ display: "block", width: "100%", background: "none", border: "none", color: C.text, fontFamily: font.body, fontSize: 16, fontWeight: 500, padding: "12px 0", cursor: "pointer", textAlign: "left", borderBottom: `1px solid ${C.border}` }}>
              {label}
            </button>
          ))}
          <button onClick={() => { setAdminOpen(true); setNavOpen(false); }} style={{ display: "block", width: "100%", background: "none", border: "none", color: C.orange, fontFamily: font.body, fontSize: 14, fontWeight: 600, padding: "12px 0", cursor: "pointer", textAlign: "left" }}>
            Admin Login
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );

  const Hero = () => (
    <section id="hero" style={{ minHeight: "100vh", background: `linear-gradient(160deg, #0a0f1a 0%, #0d1117 40%, #1a1000 100%)`, display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 64, fontFamily: font.body }}>
      {/* Background texture */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%, rgba(249,115,22,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(13,110,253,0.06) 0%, transparent 50%)", pointerEvents: "none" }} />

      {/* Diagonal accent */}
      <div style={{ position: "absolute", right: -100, top: 0, width: 600, height: "100%", background: "linear-gradient(135deg, transparent 40%, rgba(249,115,22,0.04) 100%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", position: "relative", zIndex: 1 }}>
        {/* Canadian badge */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(213,43,30,0.15)", border: "1px solid rgba(213,43,30,0.4)", borderRadius: 100, padding: "8px 18px", marginBottom: 32 }}>
          <span style={{ fontSize: 20 }}>🇨🇦</span>
          <span style={{ color: "#ff6b6b", fontWeight: 700, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase" }}>Available Nationwide Across Canada</span>
        </div>

        <h1 style={{ fontFamily: font.display, color: C.white, fontSize: "clamp(2.8rem, 7vw, 5.5rem)", fontWeight: 900, lineHeight: 1.05, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
          Josh's<br />
          <span style={{ color: C.orange, textShadow: "0 0 60px rgba(249,115,22,0.4)" }}>Roofing</span>
        </h1>

        <p style={{ color: C.textMuted, fontSize: "clamp(1rem, 2.5vw, 1.3rem)", maxWidth: 560, lineHeight: 1.6, margin: "0 0 40px", fontWeight: 300 }}>
          Quality Roofing Across Canada — Serving All Provinces & Territories.
          From Victoria to St. John's, Josh travels to get the job done right.
          <span style={{ display: "block", marginTop: 8, color: C.orange, fontSize: "0.85em", fontWeight: 600 }}>📍 Based in Ottawa, Ontario</span>
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a href="tel:+16134510337" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: C.orange, color: C.white, textDecoration: "none", fontFamily: font.body, fontWeight: 700, fontSize: 16, padding: "14px 28px", borderRadius: 10, boxShadow: "0 4px 24px rgba(249,115,22,0.4)", transition: "all 0.2s" }}>
            📞 Call Josh Now
          </a>
          <button onClick={() => scrollTo("portfolio")} style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "transparent", border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontWeight: 600, fontSize: 16, padding: "14px 28px", borderRadius: 10, cursor: "pointer" }}>
            View Our Work →
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 32, marginTop: 64, flexWrap: "wrap" }}>
          {heroStats.map(stat => (
            <div key={stat.id} style={{ borderLeft: `3px solid ${C.orange}`, paddingLeft: 16, position: "relative" }}>
              {editingStatId === stat.id ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <input
                    autoFocus
                    value={stat.num}
                    onChange={e => setHeroStats(s => s.map(x => x.id === stat.id ? { ...x, num: e.target.value } : x))}
                    onBlur={() => setEditingStatId(null)}
                    onKeyDown={e => e.key === "Enter" && setEditingStatId(null)}
                    style={{ fontFamily: font.display, color: C.orange, fontSize: 24, fontWeight: 700, background: "rgba(249,115,22,0.1)", border: `1px solid ${C.orange}`, borderRadius: 6, padding: "2px 8px", width: 100, outline: "none" }}
                  />
                  <input
                    value={stat.label}
                    onChange={e => setHeroStats(s => s.map(x => x.id === stat.id ? { ...x, label: e.target.value } : x))}
                    onBlur={() => setEditingStatId(null)}
                    onKeyDown={e => e.key === "Enter" && setEditingStatId(null)}
                    style={{ color: C.textMuted, fontSize: 12, background: "rgba(255,255,255,0.05)", border: `1px solid ${C.border}`, borderRadius: 6, padding: "2px 8px", width: 160, outline: "none", fontFamily: font.body }}
                  />
                </div>
              ) : (
                <div
                  onClick={() => isAdmin && setEditingStatId(stat.id)}
                  style={{ cursor: isAdmin ? "pointer" : "default", position: "relative" }}
                  title={isAdmin ? "Click to edit" : ""}>
                  <div style={{ fontFamily: font.display, color: C.orange, fontSize: 28, fontWeight: 700 }}>{stat.num}</div>
                  <div style={{ color: C.textMuted, fontSize: 13, marginTop: 2 }}>{stat.label}</div>
                  {isAdmin && (
                    <div style={{ position: "absolute", top: -6, right: -20, fontSize: 11, color: C.orange, opacity: 0.6 }}>✏️</div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const About = () => (
    <section id="about" style={{ background: C.bgCard, padding: "100px 24px", fontFamily: font.body }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        {/* Photo */}
        <div style={{ position: "relative" }}>
          <div style={{ background: `linear-gradient(135deg, ${C.slateLight}, ${C.slate})`, borderRadius: 20, aspectRatio: "4/5", maxWidth: 420, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, border: `1px solid ${C.border}`, overflow: "hidden", position: "relative" }}>
            {/* Canada flag stripe accent */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: `linear-gradient(90deg, ${C.canadaRed} 25%, white 25%, white 75%, ${C.canadaRed} 75%)`, zIndex: 2 }} />

            {/* Photo or placeholder */}
            {aboutImg ? (
              <img src={aboutImg} alt="Josh" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", position: "absolute", inset: 0 }} />
            ) : (
              <>
                <span style={{ fontSize: 80 }}>👷</span>
                <div style={{ color: C.textMuted, fontSize: 14 }}>Josh — Owner & Lead Roofer</div>
              </>
            )}

            {/* Admin upload overlay */}
            {isAdmin && (
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, zIndex: 3, opacity: 0, transition: "opacity 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0}>
                <button onClick={() => aboutImgRef.current.click()}
                  style={{ background: C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 14, padding: "10px 22px", borderRadius: 10, cursor: "pointer" }}>
                  📷 {aboutImg ? "Change Photo" : "Upload Photo"}
                </button>
                {aboutImg && (
                  <button onClick={() => setAboutImg(null)}
                    style={{ background: "rgba(239,68,68,0.85)", color: C.white, border: "none", fontFamily: font.body, fontWeight: 600, fontSize: 13, padding: "7px 18px", borderRadius: 8, cursor: "pointer" }}>
                    ✕ Remove
                  </button>
                )}
              </div>
            )}
            <input ref={aboutImgRef} type="file" accept="image/*" style={{ display: "none" }}
              onChange={e => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = ev => setAboutImg(ev.target.result);
                reader.readAsDataURL(file);
              }} />
          </div>

          {/* Floating badge */}
          <div style={{ position: "absolute", bottom: 24, right: -16, background: C.orange, color: C.white, padding: "10px 18px", borderRadius: 12, fontWeight: 700, fontSize: 13, boxShadow: "0 8px 24px rgba(249,115,22,0.4)", zIndex: 4 }}>
            🇨🇦 Travels All Canada
          </div>
        </div>

        <div>
          <div style={{ color: C.orange, fontWeight: 700, fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>About Josh</div>

          {/* Editable heading */}
          {isAdmin ? (
            <div style={{ marginBottom: 24 }}>
              <input value={aboutContent.heading1}
                onChange={e => setAboutContent(a => ({ ...a, heading1: e.target.value }))}
                style={{ display: "block", width: "100%", fontFamily: font.display, color: C.white, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 700, background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`, borderRadius: 8, padding: "6px 12px", outline: "none", marginBottom: 6, boxSizing: "border-box" }} />
              <input value={aboutContent.heading2}
                onChange={e => setAboutContent(a => ({ ...a, heading2: e.target.value }))}
                style={{ display: "block", width: "100%", fontFamily: font.display, color: C.orange, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 700, background: "rgba(249,115,22,0.06)", border: `1px solid rgba(249,115,22,0.3)`, borderRadius: 8, padding: "6px 12px", outline: "none", boxSizing: "border-box" }} />
            </div>
          ) : (
            <h2 style={{ fontFamily: font.display, color: C.white, fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, margin: "0 0 24px", lineHeight: 1.2 }}>
              {aboutContent.heading1}<br />
              <span style={{ color: C.orange }}>{aboutContent.heading2}</span>
            </h2>
          )}

          {/* Editable bio paragraphs */}
          {isAdmin ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
              {["bio1","bio2","bio3"].map((key, i) => (
                <div key={key} style={{ position: "relative" }}>
                  <div style={{ color: C.textDim, fontSize: 11, fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>Paragraph {i + 1}</div>
                  <textarea
                    rows={4}
                    value={aboutContent[key]}
                    onChange={e => setAboutContent(a => ({ ...a, [key]: e.target.value }))}
                    style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`, color: C.textMuted, fontFamily: font.body, fontSize: 14, lineHeight: 1.7, padding: "10px 14px", borderRadius: 8, outline: "none", resize: "vertical", boxSizing: "border-box" }}
                  />
                </div>
              ))}
              <div style={{ color: C.textDim, fontSize: 12, fontStyle: "italic" }}>✏️ Changes are live — visible to visitors immediately.</div>
            </div>
          ) : (
            <>
              <p style={{ color: C.textMuted, lineHeight: 1.8, marginBottom: 20 }}>{aboutContent.bio1}</p>
              <p style={{ color: C.textMuted, lineHeight: 1.8, marginBottom: 20 }}>{aboutContent.bio2}</p>
              <p style={{ color: C.textMuted, lineHeight: 1.8, marginBottom: 32 }}>{aboutContent.bio3}</p>
            </>
          )}

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {["Licensed & Insured", "Free Quotes", "Warranty on All Work", "Bilingual (EN/FR)"].map(badge => (
              <span key={badge} style={{ background: C.bgCard2, border: `1px solid ${C.border}`, color: C.textMuted, fontSize: 13, padding: "6px 14px", borderRadius: 100, fontWeight: 500 }}>
                ✓ {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );

  const ServiceAreas = () => (
    <section id="areas" style={{ background: C.bg, padding: "100px 24px", fontFamily: font.body }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ color: C.orange, fontWeight: 700, fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Where We Work</div>
          <h2 style={{ fontFamily: font.display, color: C.white, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, margin: "0 0 16px" }}>
            All 13 Provinces &<br /><span style={{ color: C.orange }}>Territories</span>
          </h2>
          <p style={{ color: C.textMuted, maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
            Josh is willing and ready to travel anywhere across Canada to get your roof done right. From major cities to rural communities — no location is off-limits.
          </p>
        </div>

        {/* Map visual placeholder with provinces */}
        <div style={{ background: `linear-gradient(135deg, ${C.bgCard}, ${C.bgCard2})`, border: `1px solid ${C.border}`, borderRadius: 20, padding: 40, marginBottom: 48, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(249,115,22,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <span style={{ fontSize: 48 }}>🍁</span>
            <div style={{ color: C.textMuted, fontSize: 14, marginTop: 8 }}>Serving Every Corner of Canada</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
            {PROVINCES.map(p => (
              <div key={p.code} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, transition: "border-color 0.2s" }}>
                <span style={{ background: C.canadaRed, color: C.white, fontWeight: 700, fontSize: 11, padding: "3px 7px", borderRadius: 5, minWidth: 32, textAlign: "center" }}>{p.code}</span>
                <span style={{ color: C.text, fontSize: 14, fontWeight: 500 }}>{p.name}</span>
                <span style={{ marginLeft: "auto", color: C.green, fontSize: 12 }}>✓</span>
              </div>
            ))}
          </div>
        </div>

        {/* Major cities */}
        <div style={{ textAlign: "center" }}>
          <div style={{ color: C.textDim, fontSize: 13, marginBottom: 16, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Major Cities Served</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {["Toronto","Vancouver","Calgary","Montréal","Edmonton","Ottawa","Winnipeg","Quebec City","Hamilton","Kitchener","Halifax","Victoria","Saskatoon","Regina","St. John's","Fredericton","Charlottetown","Whitehorse","Yellowknife","Iqaluit","Thunder Bay","Kelowna","Lethbridge","Red Deer"].map(city => (
              <span key={city} style={{ background: C.bgCard, border: `1px solid ${C.border}`, color: C.textMuted, fontSize: 13, padding: "6px 14px", borderRadius: 100 }}>
                {city}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const Portfolio = () => (
    <section id="portfolio" style={{ background: C.bgCard, padding: "100px 24px", fontFamily: font.body }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ color: C.orange, fontWeight: 700, fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Our Work</div>
            <h2 style={{ fontFamily: font.display, color: C.white, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, margin: 0 }}>
              Portfolio & <span style={{ color: C.orange }}>Past Projects</span>
            </h2>
          </div>
          {isAdmin && (
            <button onClick={() => setShowAddProject(true)} style={{ background: C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 14, padding: "12px 24px", borderRadius: 10, cursor: "pointer" }}>
              + Add Project
            </button>
          )}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 24 }}>
          {projects.map(project => (
            <div key={project.id} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 16, overflow: "hidden", transition: "transform 0.2s, border-color 0.2s", cursor: "pointer" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = C.orange; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = C.border; }}
              onClick={() => setActivePortfolioId(activePortfolioId === project.id ? null : project.id)}>

              {/* Image */}
              <div style={{ position: "relative", height: 220, background: C.slateLight, overflow: "hidden" }}>
                {(showBefore[project.id] && project.beforeImg) ? (
                  <img src={project.beforeImg} alt="Before" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : project.afterImg ? (
                  <img src={project.afterImg} alt="After" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48 }}>🏠</div>
                )}

                {/* Before/After toggle */}
                {project.beforeImg && (
                  <button onClick={e => { e.stopPropagation(); setShowBefore(s => ({ ...s, [project.id]: !s[project.id] })); }}
                    style={{ position: "absolute", bottom: 10, left: 10, background: "rgba(0,0,0,0.7)", border: "1px solid rgba(255,255,255,0.2)", color: C.white, fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 6, cursor: "pointer", fontFamily: font.body }}>
                    {showBefore[project.id] ? "▶ AFTER" : "◀ BEFORE"}
                  </button>
                )}

                {/* Price badge */}
                <div style={{ position: "absolute", top: 12, right: 12, background: C.orange, color: C.white, fontWeight: 700, fontSize: 14, padding: "4px 12px", borderRadius: 8 }}>
                  ${project.price.toLocaleString()} CAD
                </div>

                {isAdmin && (
                  <button onClick={e => { e.stopPropagation(); handleDeleteProject(project.id); }}
                    style={{ position: "absolute", top: 12, left: 12, background: "rgba(239,68,68,0.9)", border: "none", color: C.white, fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 6, cursor: "pointer", fontFamily: font.body }}>
                    🗑 Delete
                  </button>
                )}
              </div>

              {/* Info */}
              <div style={{ padding: "20px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                  <h3 style={{ fontFamily: font.display, color: C.white, fontSize: 18, fontWeight: 700, margin: 0, lineHeight: 1.3 }}>{project.title}</h3>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
                  <span style={{ fontSize: 14 }}>📍</span>
                  <span style={{ color: C.orange, fontSize: 13, fontWeight: 600 }}>{project.location}</span>
                  <span style={{ color: C.textDim, fontSize: 12, marginLeft: "auto" }}>{project.date}</span>
                </div>
                <p style={{ color: C.textMuted, fontSize: 14, lineHeight: 1.6, margin: 0 }}>{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        {projects.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0", color: C.textMuted }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🏗️</div>
            <div>No projects yet. {isAdmin ? "Add your first project above!" : "Check back soon!"}</div>
          </div>
        )}
      </div>

      {/* Add Project Modal */}
      {showAddProject && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 20, padding: 40, maxWidth: 560, width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
            <h3 style={{ fontFamily: font.display, color: C.white, fontSize: 24, margin: "0 0 24px" }}>Add New Project</h3>
            {[
              { label: "Project Title *", key: "title", placeholder: "e.g. Full Shingle Replacement" },
              { label: "Location (City, Province) *", key: "location", placeholder: "e.g. Calgary, AB" },
              { label: "Price (CAD $) *", key: "price", placeholder: "e.g. 9800", type: "number" },
            ].map(({ label, key, placeholder, type }) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={{ color: C.textMuted, fontSize: 13, fontFamily: font.body, display: "block", marginBottom: 6 }}>{label}</label>
                <input type={type || "text"} placeholder={placeholder} value={newProject[key]} onChange={e => setNewProject(p => ({ ...p, [key]: e.target.value }))}
                  style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontSize: 14, padding: "10px 14px", borderRadius: 8, outline: "none", boxSizing: "border-box" }} />
              </div>
            ))}
            <div style={{ marginBottom: 16 }}>
              <label style={{ color: C.textMuted, fontSize: 13, fontFamily: font.body, display: "block", marginBottom: 6 }}>Description</label>
              <textarea rows={3} placeholder="Describe the job..." value={newProject.description} onChange={e => setNewProject(p => ({ ...p, description: e.target.value }))}
                style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontSize: 14, padding: "10px 14px", borderRadius: 8, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
            </div>

            {/* Image uploads */}
            {[["After Photo (required)", "afterImg", fileAfterRef], ["Before Photo (optional)", "beforeImg", fileBeforeRef]].map(([label, field, ref]) => (
              <div key={field} style={{ marginBottom: 16 }}>
                <label style={{ color: C.textMuted, fontSize: 13, fontFamily: font.body, display: "block", marginBottom: 6 }}>{label}</label>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <button onClick={() => ref.current.click()} style={{ background: C.bgCard2, border: `1px dashed ${C.border}`, color: C.textMuted, fontFamily: font.body, fontSize: 13, padding: "8px 16px", borderRadius: 8, cursor: "pointer" }}>
                    📷 Upload Image
                  </button>
                  {newProject[field] && <span style={{ color: C.green, fontSize: 13 }}>✓ Uploaded</span>}
                </div>
                <input ref={ref} type="file" accept="image/*" style={{ display: "none" }} onChange={e => handleImageUpload(e.target.files[0], field)} />
              </div>
            ))}

            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <button onClick={handleAddProject} style={{ flex: 1, background: C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                Add Project
              </button>
              <button onClick={() => setShowAddProject(false)} style={{ flex: 1, background: C.bgCard2, color: C.textMuted, border: `1px solid ${C.border}`, fontFamily: font.body, fontWeight: 600, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );

  const Services = () => (
    <section id="services" style={{ background: C.bg, padding: "100px 24px", fontFamily: font.body }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ color: C.orange, fontWeight: 700, fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>What We Offer</div>
          <h2 style={{ fontFamily: font.display, color: C.white, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, margin: "0 0 16px" }}>
            Services & <span style={{ color: C.orange }}>Pricing</span>
          </h2>
          <p style={{ color: C.textMuted, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            All prices are in Canadian dollars (CAD $) and vary based on roof size, pitch, materials, and location. Contact us for a free, no-obligation quote.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
          {services.map(s => (
            <div key={s.id || s.name} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 16, padding: "28px 24px", transition: "all 0.2s", position: "relative" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.orange; e.currentTarget.style.background = C.bgCard2; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = C.bgCard; }}>
              {/* Admin controls */}
              {isAdmin && (
                <div style={{ position: "absolute", top: 12, right: 12, display: "flex", gap: 6 }}>
                  <button onClick={() => setEditService({ ...s, id: s.id || s.name })}
                    style={{ background: "rgba(13,110,253,0.2)", border: "1px solid rgba(13,110,253,0.4)", color: C.blueLight, fontFamily: font.body, fontWeight: 700, fontSize: 11, padding: "4px 10px", borderRadius: 6, cursor: "pointer" }}>
                    ✏️
                  </button>
                  <button onClick={() => handleDeleteService(s.id || s.name)}
                    style={{ background: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.4)", color: C.red, fontFamily: font.body, fontWeight: 700, fontSize: 11, padding: "4px 10px", borderRadius: 6, cursor: "pointer" }}>
                    🗑
                  </button>
                </div>
              )}
              <div style={{ fontSize: 36, marginBottom: 14 }}>{s.icon}</div>
              <h3 style={{ fontFamily: font.display, color: C.white, fontSize: 17, fontWeight: 700, margin: "0 0 8px", lineHeight: 1.3 }}>{s.name}</h3>
              <p style={{ color: C.textMuted, fontSize: 13, lineHeight: 1.6, margin: "0 0 16px" }}>{s.desc}</p>
              <div style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 12px" }}>
                <span style={{ color: C.orange, fontWeight: 700, fontSize: 14 }}>{s.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div style={{ marginTop: 56, background: `linear-gradient(135deg, ${C.slate}, ${C.slateLight})`, border: `1px solid ${C.border}`, borderRadius: 20, padding: "40px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
          <div>
            <div style={{ fontFamily: font.display, color: C.white, fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Ready for a Free Quote?</div>
            <div style={{ color: C.textMuted, fontSize: 15 }}>Call or message Josh directly — fast response, honest pricing.</div>
          </div>
          <a href="tel:+16134510337" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: C.orange, color: C.white, textDecoration: "none", fontFamily: font.body, fontWeight: 700, fontSize: 16, padding: "14px 28px", borderRadius: 10, whiteSpace: "nowrap", boxShadow: "0 4px 24px rgba(249,115,22,0.3)" }}>
            📞 Get a Free Quote
          </a>
        </div>
      </div>
    </section>
  );

  const Contact = () => (
    <section id="contact" style={{ background: C.bgCard, padding: "100px 24px", fontFamily: font.body }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ color: C.orange, fontWeight: 700, fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Get In Touch</div>
          <h2 style={{ fontFamily: font.display, color: C.white, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, margin: "0 0 16px" }}>
            Contact <span style={{ color: C.orange }}>Josh</span>
          </h2>
          <p style={{ color: C.textMuted, maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
            Available 7 days a week. Whether you're in a major city or a remote community, Josh is ready to discuss your project.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 48, alignItems: "start" }}>
          {/* Contact info */}
          <div>
            {[
              { icon: "📞", label: "Phone", value: "(613) 451-0337", href: "tel:+16134510337" },
              { icon: "✉️", label: "Email", value: "Jdpearsall123@gmail.com", href: "mailto:Jdpearsall123@gmail.com" },
              { icon: "𝕏", label: "X (Twitter)", value: "@blazedroofer", href: "https://x.com/blazedroofer" },
            ].map(({ icon, label, value, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 16, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 20px", marginBottom: 14, textDecoration: "none", transition: "border-color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = C.orange}
                onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
                <span style={{ fontSize: 24, width: 36, textAlign: "center" }}>{icon}</span>
                <div>
                  <div style={{ color: C.textDim, fontSize: 12, marginBottom: 2, fontWeight: 600 }}>{label}</div>
                  <div style={{ color: C.text, fontSize: 15, fontWeight: 600 }}>{value}</div>
                </div>
              </a>
            ))}

            <div style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 20px", marginTop: 14 }}>
              <div style={{ color: C.orange, fontWeight: 700, fontSize: 13, marginBottom: 8 }}>🇨🇦 Service Note</div>
              <div style={{ color: C.textMuted, fontSize: 13, lineHeight: 1.6 }}>Based in <strong style={{ color: C.text }}>Ottawa, Ontario</strong>. Josh serves all 13 provinces and territories. Travel costs may apply for remote locations — ask about travel packages when booking.</div>
            </div>
          </div>

          {/* Contact form */}
          <div style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 20, padding: 36 }}>
            {contactSent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <div style={{ fontFamily: font.display, color: C.white, fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Message Sent!</div>
                <div style={{ color: C.textMuted }}>Josh will be in touch shortly.</div>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: font.display, color: C.white, fontSize: 20, fontWeight: 700, margin: "0 0 24px" }}>Send a Message</h3>
                {[
                  { label: "Your Name *", key: "name", placeholder: "John Smith" },
                  { label: "Phone Number *", key: "phone", placeholder: "(613) 451-0337", type: "tel" },
                  { label: "Email Address", key: "email", placeholder: "Jdpearsall123@gmail.com", type: "email" },
                  { label: "Your City / Location", key: "city", placeholder: "e.g. Winnipeg, MB" },
                ].map(({ label, key, placeholder, type }) => (
                  <div key={key} style={{ marginBottom: 16 }}>
                    <label style={{ color: C.textMuted, fontSize: 13, display: "block", marginBottom: 6 }}>{label}</label>
                    <input type={type || "text"} placeholder={placeholder} value={contactForm[key]} onChange={e => setContactForm(f => ({ ...f, [key]: e.target.value }))}
                      style={{ width: "100%", background: C.bgCard, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontSize: 14, padding: "10px 14px", borderRadius: 8, outline: "none", boxSizing: "border-box" }} />
                  </div>
                ))}
                <div style={{ marginBottom: 20 }}>
                  <label style={{ color: C.textMuted, fontSize: 13, display: "block", marginBottom: 6 }}>Message / Project Details</label>
                  <textarea rows={4} placeholder="Describe your roofing project, roof size, any issues, timeline..." value={contactForm.message} onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))}
                    style={{ width: "100%", background: C.bgCard, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontSize: 14, padding: "10px 14px", borderRadius: 8, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
                </div>
                {contactError && (
                  <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.4)", color: C.red, fontSize: 13, padding: "10px 14px", borderRadius: 8, marginBottom: 12 }}>
                    ⚠️ {contactError}
                  </div>
                )}
                <button
                  onClick={handleContactSubmit}
                  disabled={contactSending}
                  style={{ width: "100%", background: contactSending ? C.slateLight : C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 16, padding: "14px", borderRadius: 10, cursor: contactSending ? "not-allowed" : "pointer", boxShadow: contactSending ? "none" : "0 4px 20px rgba(249,115,22,0.3)", transition: "all 0.2s" }}>
                  {contactSending ? "⏳ Sending..." : "Send Message 🍁"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );

  const Footer = () => (
    <footer style={{ background: "#080c12", borderTop: `1px solid ${C.border}`, padding: "56px 24px 32px", fontFamily: font.body }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 48, flexWrap: "wrap" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: 28 }}>🏠</span>
              <div style={{ fontFamily: font.display, color: C.white, fontWeight: 700, fontSize: 22 }}>Josh's Roofing</div>
            </div>
            <p style={{ color: C.textMuted, fontSize: 14, lineHeight: 1.7, maxWidth: 320, margin: "0 0 20px" }}>
              Professional roofing services across all of Canada. Quality workmanship, honest pricing, and a commitment to doing the job right — every time.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <a href="https://x.com/blazedroofer" target="_blank" rel="noopener noreferrer" style={{ width: 40, height: 40, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: 16, color: C.white, fontWeight: 700 }}>𝕏</a>
              <a href="tel:+16134510337" style={{ width: 40, height: 40, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: 18 }}>📞</a>
              <a href="mailto:Jdpearsall123@gmail.com" style={{ width: 40, height: 40, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: 18 }}>✉️</a>
            </div>
          </div>

          <div>
            <div style={{ color: C.white, fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Quick Links</div>
            {[["About", "about"],["Service Areas", "areas"],["Portfolio", "portfolio"],["Services", "services"],["Contact", "contact"]].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} style={{ display: "block", background: "none", border: "none", color: C.textMuted, fontFamily: font.body, fontSize: 14, padding: "5px 0", cursor: "pointer", textAlign: "left" }}>{label}</button>
            ))}
          </div>

          <div>
            <div style={{ color: C.white, fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Services</div>
            {["Shingle Roofing","Flat Roofing","Metal Roofing","Roof Repairs","Inspections","Soffit & Fascia"].map(s => (
              <div key={s} style={{ color: C.textMuted, fontSize: 14, padding: "5px 0" }}>{s}</div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ color: C.textDim, fontSize: 13 }}>© {new Date().getFullYear()} Josh's Roofing. All rights reserved.</div>
          <div style={{ color: C.canadaRed, fontSize: 13, fontWeight: 600 }}>🍁 Based in Ottawa, ON — Proudly serving all of Canada</div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );

  // Floating Call Now button
  const FloatingCall = () => (
    <a href="tel:+16134510337" style={{ position: "fixed", bottom: 24, right: 24, zIndex: 900, display: "flex", alignItems: "center", gap: 10, background: C.orange, color: C.white, textDecoration: "none", fontFamily: font.body, fontWeight: 700, fontSize: 15, padding: "14px 22px", borderRadius: 100, boxShadow: "0 8px 30px rgba(249,115,22,0.5)", animation: "pulse 2s infinite" }}>
      <span style={{ fontSize: 20 }}>📞</span>
      <span className="call-label">Call Now</span>
      <style>{`
        @keyframes pulse { 0%,100% { box-shadow: 0 8px 30px rgba(249,115,22,0.5); } 50% { box-shadow: 0 8px 50px rgba(249,115,22,0.8); } }
        @media (min-width: 769px) { .call-label { display: inline; } }
      `}</style>
    </a>
  );

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", fontFamily: font.body }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: ${C.bg}; }
        input::placeholder, textarea::placeholder { color: ${C.textDim}; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${C.bg}; }
        ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }
      `}</style>

      <NavBar />
      <Hero />
      <About />
      <ServiceAreas />
      <Portfolio />
      <Services />
      <Contact />
      <Footer />
      <FloatingCall />
      {adminOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 20, padding: 40, maxWidth: 520, width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
            {isAdmin ? (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <h3 style={{ fontFamily: font.display, color: C.white, fontSize: 24, margin: 0 }}>Admin Panel</h3>
                  <button onClick={() => setAdminOpen(false)} style={{ background: "none", border: "none", color: C.textDim, fontSize: 20, cursor: "pointer", lineHeight: 1 }}>✕</button>
                </div>
                <p style={{ color: C.textMuted, fontSize: 14, marginBottom: 16 }}>Logged in as admin — manage your content below.</p>

                {/* Tab switcher */}
                <div style={{ display: "flex", background: C.bg, borderRadius: 10, padding: 4, marginBottom: 20, gap: 4 }}>
                  {[["projects","🗂 Projects"],["services","⚙️ Services"]].map(([tab, label]) => (
                    <button key={tab} onClick={() => setAdminTab(tab)}
                      style={{ flex: 1, background: adminTab === tab ? C.orange : "transparent", color: adminTab === tab ? C.white : C.textMuted, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 13, padding: "9px", borderRadius: 7, cursor: "pointer", transition: "all 0.2s" }}>
                      {label}
                    </button>
                  ))}
                </div>

                {/* ── PROJECTS TAB ── */}
                {adminTab === "projects" && (<>
                  <div style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 18px", marginBottom: 20, display: "flex", gap: 24, flexWrap: "wrap" }}>
                    <div style={{ color: C.text, fontSize: 14 }}>📊 Projects: <strong style={{ color: C.orange }}>{projects.length}</strong></div>
                    <div style={{ color: C.text, fontSize: 14 }}>💰 Revenue Shown: <strong style={{ color: C.orange }}>${projects.reduce((s, p) => s + p.price, 0).toLocaleString()} CAD</strong></div>
                  </div>
                  <button onClick={() => { setShowAddProject(true); setAdminOpen(false); }} style={{ width: "100%", background: C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer", marginBottom: 20 }}>
                    + Add New Project
                  </button>
                  <div style={{ color: C.white, fontWeight: 700, fontSize: 13, marginBottom: 12, letterSpacing: "0.05em", textTransform: "uppercase" }}>All Projects</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {projects.length === 0 && <div style={{ color: C.textMuted, fontSize: 14, textAlign: "center", padding: "20px 0" }}>No projects yet.</div>}
                    {projects.map(p => (
                      <div key={p.id} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 48, height: 48, borderRadius: 8, background: C.slateLight, overflow: "hidden", flexShrink: 0 }}>
                          {p.afterImg ? <img src={p.afterImg} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🏠</div>}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ color: C.text, fontWeight: 600, fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</div>
                          <div style={{ color: C.textMuted, fontSize: 12, marginTop: 2 }}>📍 {p.location} &nbsp;·&nbsp; <span style={{ color: C.orange }}>${p.price.toLocaleString()} CAD</span></div>
                        </div>
                        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                          <button onClick={() => { setEditProject({ ...p, price: String(p.price) }); setAdminOpen(false); }}
                            style={{ background: "rgba(13,110,253,0.15)", border: "1px solid rgba(13,110,253,0.4)", color: C.blueLight, fontFamily: font.body, fontWeight: 700, fontSize: 12, padding: "6px 12px", borderRadius: 8, cursor: "pointer" }}
                            onMouseEnter={e => { e.currentTarget.style.background = "rgba(13,110,253,0.3)"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "rgba(13,110,253,0.15)"; }}>
                            ✏️ Edit
                          </button>
                          <button onClick={() => handleDeleteProject(p.id)} style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)", color: C.red, fontFamily: font.body, fontWeight: 700, fontSize: 12, padding: "6px 12px", borderRadius: 8, cursor: "pointer" }}
                            onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,0.35)"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "rgba(239,68,68,0.15)"; }}>
                            🗑 Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>)}

                {/* ── SERVICES TAB ── */}
                {adminTab === "services" && (<>
                  <div style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 18px", marginBottom: 20 }}>
                    <div style={{ color: C.text, fontSize: 14 }}>⚙️ Services listed: <strong style={{ color: C.orange }}>{services.length}</strong></div>
                  </div>
                  <button onClick={() => { setShowAddService(true); setAdminOpen(false); }} style={{ width: "100%", background: C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer", marginBottom: 20 }}>
                    + Add New Service
                  </button>
                  <div style={{ color: C.white, fontWeight: 700, fontSize: 13, marginBottom: 12, letterSpacing: "0.05em", textTransform: "uppercase" }}>All Services</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {services.map(s => (
                      <div key={s.id || s.name} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ fontSize: 26, flexShrink: 0 }}>{s.icon}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ color: C.text, fontWeight: 600, fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.name}</div>
                          <div style={{ color: C.orange, fontSize: 12, marginTop: 2, fontWeight: 600 }}>{s.price}</div>
                        </div>
                        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                          <button onClick={() => { setEditService({ ...s, id: s.id || s.name }); setAdminOpen(false); }}
                            style={{ background: "rgba(13,110,253,0.15)", border: "1px solid rgba(13,110,253,0.4)", color: C.blueLight, fontFamily: font.body, fontWeight: 700, fontSize: 12, padding: "6px 12px", borderRadius: 8, cursor: "pointer" }}
                            onMouseEnter={e => { e.currentTarget.style.background = "rgba(13,110,253,0.3)"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "rgba(13,110,253,0.15)"; }}>
                            ✏️ Edit
                          </button>
                          <button onClick={() => handleDeleteService(s.id || s.name)}
                            style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)", color: C.red, fontFamily: font.body, fontWeight: 700, fontSize: 12, padding: "6px 12px", borderRadius: 8, cursor: "pointer" }}
                            onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,0.35)"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "rgba(239,68,68,0.15)"; }}>
                            🗑 Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>)}
                <button onClick={() => { setIsAdmin(false); setAdminOpen(false); }} style={{ width: "100%", marginTop: 20, background: C.bgCard2, color: C.textMuted, border: `1px solid ${C.border}`, fontFamily: font.body, fontWeight: 600, fontSize: 14, padding: "11px", borderRadius: 10, cursor: "pointer" }}>
                  Log Out
                </button>
              </>
            ) : (
              <>
                {/* ── STEP: LOGIN ── */}
                {(resetStep === "login" || resetStep === "success") && (<>
                  <h3 style={{ fontFamily: font.display, color: C.white, fontSize: 24, margin: "0 0 8px" }}>Admin Login</h3>
                  {resetStep === "success" && (
                    <div style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.4)", color: C.green, fontSize: 13, padding: "10px 14px", borderRadius: 8, marginBottom: 16 }}>
                      ✅ Password updated successfully! Log in with your new password.
                    </div>
                  )}
                  <p style={{ color: C.textMuted, fontSize: 14, marginBottom: 20 }}>Enter your password to manage portfolio content.</p>
                  <label style={{ color: C.textMuted, fontSize: 13, display: "block", marginBottom: 8 }}>Password</label>
                  <input
                    autoFocus
                    type="password"
                    placeholder="Enter admin password"
                    value={adminPw}
                    onChange={e => setAdminPw(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleAdminLogin()}
                    style={{ width: "100%", background: C.bg, border: `1px solid ${adminError ? C.red : C.border}`, color: C.text, fontFamily: font.body, fontSize: 15, padding: "12px 16px", borderRadius: 10, outline: "none", boxSizing: "border-box", marginBottom: 8 }}
                  />
                  {adminError && <div style={{ color: C.red, fontSize: 13, marginBottom: 8 }}>{adminError}</div>}
                  <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
                    <button onClick={handleAdminLogin} style={{ flex: 1, background: C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                      Log In
                    </button>
                    <button onClick={() => { setAdminOpen(false); setAdminPw(""); setAdminError(""); setResetStep("login"); }} style={{ flex: 1, background: C.bgCard2, color: C.textMuted, border: `1px solid ${C.border}`, fontFamily: font.body, fontWeight: 600, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                      Cancel
                    </button>
                  </div>
                  <button onClick={() => { setResetStep("sending"); setAdminError(""); setAdminPw(""); }}
                    style={{ width: "100%", marginTop: 14, background: "none", border: "none", color: C.textMuted, fontFamily: font.body, fontSize: 13, cursor: "pointer", textDecoration: "underline", padding: "4px" }}>
                    Forgot password? Reset it
                  </button>
                </>)}

                {/* ── STEP: CONFIRM SEND ── */}
                {resetStep === "sending" && (<>
                  <h3 style={{ fontFamily: font.display, color: C.white, fontSize: 22, margin: "0 0 12px" }}>🔐 Reset Password</h3>
                  <p style={{ color: C.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>
                    A 6-digit verification code will be sent to:<br/>
                    <strong style={{ color: C.text }}>Jdpearsall123@gmail.com</strong>
                  </p>
                  {resetError && <div style={{ color: C.red, fontSize: 13, marginBottom: 12 }}>{resetError}</div>}
                  <div style={{ display: "flex", gap: 12 }}>
                    <button onClick={handleSendResetCode} disabled={resetSending}
                      style={{ flex: 1, background: resetSending ? C.slateLight : C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 15, padding: "12px", borderRadius: 10, cursor: resetSending ? "not-allowed" : "pointer" }}>
                      {resetSending ? "⏳ Sending..." : "📧 Send Code"}
                    </button>
                    <button onClick={() => { setResetStep("login"); setResetError(""); }}
                      style={{ flex: 1, background: C.bgCard2, color: C.textMuted, border: `1px solid ${C.border}`, fontFamily: font.body, fontWeight: 600, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                      Back
                    </button>
                  </div>
                </>)}

                {/* ── STEP: ENTER CODE + NEW PASSWORD ── */}
                {resetStep === "verify" && (<>
                  <h3 style={{ fontFamily: font.display, color: C.white, fontSize: 22, margin: "0 0 8px" }}>🔑 Enter Your Code</h3>
                  <p style={{ color: C.textMuted, fontSize: 13, marginBottom: 20 }}>
                    Check <strong style={{ color: C.text }}>Jdpearsall123@gmail.com</strong> for your 6-digit code.
                  </p>
                  <label style={{ color: C.textMuted, fontSize: 13, display: "block", marginBottom: 6 }}>Verification Code *</label>
                  <input
                    autoFocus
                    type="text"
                    placeholder="Enter 6-digit code"
                    maxLength={6}
                    value={resetCodeInput}
                    onChange={e => setResetCodeInput(e.target.value.replace(/\D/g, ""))}
                    style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.mono, fontSize: 20, letterSpacing: "0.3em", textAlign: "center", padding: "12px 16px", borderRadius: 10, outline: "none", boxSizing: "border-box", marginBottom: 16 }}
                  />
                  <label style={{ color: C.textMuted, fontSize: 13, display: "block", marginBottom: 6 }}>New Password *</label>
                  <input
                    type="password"
                    placeholder="New password (min 6 characters)"
                    value={resetNewPw}
                    onChange={e => setResetNewPw(e.target.value)}
                    style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontSize: 15, padding: "12px 16px", borderRadius: 10, outline: "none", boxSizing: "border-box", marginBottom: 12 }}
                  />
                  <label style={{ color: C.textMuted, fontSize: 13, display: "block", marginBottom: 6 }}>Confirm New Password *</label>
                  <input
                    type="password"
                    placeholder="Repeat new password"
                    value={resetNewPw2}
                    onChange={e => setResetNewPw2(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleVerifyCode()}
                    style={{ width: "100%", background: C.bg, border: `1px solid ${resetError && resetNewPw !== resetNewPw2 ? C.red : C.border}`, color: C.text, fontFamily: font.body, fontSize: 15, padding: "12px 16px", borderRadius: 10, outline: "none", boxSizing: "border-box", marginBottom: 8 }}
                  />
                  {resetError && <div style={{ color: C.red, fontSize: 13, marginBottom: 12 }}>{resetError}</div>}
                  <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                    <button onClick={handleVerifyCode}
                      style={{ flex: 1, background: C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                      ✅ Set New Password
                    </button>
                    <button onClick={() => { setResetStep("login"); setResetError(""); setResetCodeInput(""); setResetNewPw(""); setResetNewPw2(""); }}
                      style={{ flex: 1, background: C.bgCard2, color: C.textMuted, border: `1px solid ${C.border}`, fontFamily: font.body, fontWeight: 600, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                      Cancel
                    </button>
                  </div>
                  <button onClick={() => { setResetStep("sending"); setResetError(""); setResetCodeInput(""); }}
                    style={{ width: "100%", marginTop: 12, background: "none", border: "none", color: C.textMuted, fontFamily: font.body, fontSize: 12, cursor: "pointer", textDecoration: "underline", padding: "4px" }}>
                    Didn't get the code? Resend
                  </button>
                </>)}
              </>
            )}
          </div>
        </div>
      )}
      {/* ── Edit Project Modal ── */}
      {editProject && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 20, padding: 40, maxWidth: 560, width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h3 style={{ fontFamily: font.display, color: C.white, fontSize: 24, margin: 0 }}>✏️ Edit Project</h3>
              <button onClick={() => setEditProject(null)} style={{ background: "none", border: "none", color: C.textDim, fontSize: 20, cursor: "pointer" }}>✕</button>
            </div>

            {[
              { label: "Project Title *", key: "title", placeholder: "e.g. Full Shingle Replacement" },
              { label: "Location (City, Province) *", key: "location", placeholder: "e.g. Calgary, AB" },
              { label: "Price (CAD $) *", key: "price", placeholder: "e.g. 9800", type: "number" },
            ].map(({ label, key, placeholder, type }) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={{ color: C.textMuted, fontSize: 13, fontFamily: font.body, display: "block", marginBottom: 6 }}>{label}</label>
                <input
                  type={type || "text"}
                  placeholder={placeholder}
                  value={editProject[key]}
                  onChange={e => setEditProject(p => ({ ...p, [key]: e.target.value }))}
                  style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontSize: 14, padding: "10px 14px", borderRadius: 8, outline: "none", boxSizing: "border-box" }}
                />
              </div>
            ))}

            <div style={{ marginBottom: 16 }}>
              <label style={{ color: C.textMuted, fontSize: 13, fontFamily: font.body, display: "block", marginBottom: 6 }}>Description</label>
              <textarea
                rows={3}
                placeholder="Describe the job..."
                value={editProject.description}
                onChange={e => setEditProject(p => ({ ...p, description: e.target.value }))}
                style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontSize: 14, padding: "10px 14px", borderRadius: 8, outline: "none", resize: "vertical", boxSizing: "border-box" }}
              />
            </div>

            {/* Image previews & re-upload */}
            {[
              { label: "After Photo", field: "afterImg", ref: editFileAfterRef },
              { label: "Before Photo", field: "beforeImg", ref: editFileBeforeRef },
            ].map(({ label, field, ref }) => (
              <div key={field} style={{ marginBottom: 16 }}>
                <label style={{ color: C.textMuted, fontSize: 13, fontFamily: font.body, display: "block", marginBottom: 6 }}>{label}</label>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {editProject[field] && (
                    <img src={editProject[field]} alt={label} style={{ width: 64, height: 48, objectFit: "cover", borderRadius: 6, border: `1px solid ${C.border}` }} />
                  )}
                  <button onClick={() => ref.current.click()} style={{ background: C.bgCard2, border: `1px dashed ${C.border}`, color: C.textMuted, fontFamily: font.body, fontSize: 13, padding: "8px 16px", borderRadius: 8, cursor: "pointer" }}>
                    📷 {editProject[field] ? "Replace" : "Upload"}
                  </button>
                  {editProject[field] && (
                    <button onClick={() => setEditProject(p => ({ ...p, [field]: null }))} style={{ background: "none", border: "none", color: C.red, fontSize: 13, cursor: "pointer", fontFamily: font.body }}>
                      ✕ Remove
                    </button>
                  )}
                </div>
                <input ref={ref} type="file" accept="image/*" style={{ display: "none" }} onChange={e => handleEditImageUpload(e.target.files[0], field)} />
              </div>
            ))}

            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <button onClick={handleSaveEdit} style={{ flex: 1, background: C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                💾 Save Changes
              </button>
              <button onClick={() => setEditProject(null)} style={{ flex: 1, background: C.bgCard2, color: C.textMuted, border: `1px solid ${C.border}`, fontFamily: font.body, fontWeight: 600, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      {/* ── Edit Service Modal ── */}
      {editService && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 20, padding: 40, maxWidth: 500, width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h3 style={{ fontFamily: font.display, color: C.white, fontSize: 24, margin: 0 }}>✏️ Edit Service</h3>
              <button onClick={() => setEditService(null)} style={{ background: "none", border: "none", color: C.textDim, fontSize: 20, cursor: "pointer" }}>✕</button>
            </div>
            {[
              { label: "Icon (emoji) *", key: "icon", placeholder: "e.g. 🏠" },
              { label: "Service Name *", key: "name", placeholder: "e.g. Metal Roofing" },
              { label: "Price Range *", key: "price", placeholder: "e.g. $8,000 – $25,000 CAD" },
            ].map(({ label, key, placeholder }) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={{ color: C.textMuted, fontSize: 13, fontFamily: font.body, display: "block", marginBottom: 6 }}>{label}</label>
                <input type="text" placeholder={placeholder} value={editService[key]}
                  onChange={e => setEditService(s => ({ ...s, [key]: e.target.value }))}
                  style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontSize: 14, padding: "10px 14px", borderRadius: 8, outline: "none", boxSizing: "border-box" }} />
              </div>
            ))}
            <div style={{ marginBottom: 20 }}>
              <label style={{ color: C.textMuted, fontSize: 13, fontFamily: font.body, display: "block", marginBottom: 6 }}>Description</label>
              <textarea rows={3} placeholder="Describe this service..." value={editService.desc}
                onChange={e => setEditService(s => ({ ...s, desc: e.target.value }))}
                style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontSize: 14, padding: "10px 14px", borderRadius: 8, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={handleSaveService} style={{ flex: 1, background: C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                💾 Save Changes
              </button>
              <button onClick={() => setEditService(null)} style={{ flex: 1, background: C.bgCard2, color: C.textMuted, border: `1px solid ${C.border}`, fontFamily: font.body, fontWeight: 600, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Add Service Modal ── */}
      {showAddService && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 20, padding: 40, maxWidth: 500, width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h3 style={{ fontFamily: font.display, color: C.white, fontSize: 24, margin: 0 }}>+ New Service</h3>
              <button onClick={() => setShowAddService(false)} style={{ background: "none", border: "none", color: C.textDim, fontSize: 20, cursor: "pointer" }}>✕</button>
            </div>
            {[
              { label: "Icon (emoji) *", key: "icon", placeholder: "e.g. 🏠" },
              { label: "Service Name *", key: "name", placeholder: "e.g. Metal Roofing" },
              { label: "Price Range *", key: "price", placeholder: "e.g. $8,000 – $25,000 CAD" },
            ].map(({ label, key, placeholder }) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={{ color: C.textMuted, fontSize: 13, fontFamily: font.body, display: "block", marginBottom: 6 }}>{label}</label>
                <input type="text" placeholder={placeholder} value={newService[key]}
                  onChange={e => setNewService(s => ({ ...s, [key]: e.target.value }))}
                  style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontSize: 14, padding: "10px 14px", borderRadius: 8, outline: "none", boxSizing: "border-box" }} />
              </div>
            ))}
            <div style={{ marginBottom: 20 }}>
              <label style={{ color: C.textMuted, fontSize: 13, fontFamily: font.body, display: "block", marginBottom: 6 }}>Description</label>
              <textarea rows={3} placeholder="Describe this service..." value={newService.desc}
                onChange={e => setNewService(s => ({ ...s, desc: e.target.value }))}
                style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontFamily: font.body, fontSize: 14, padding: "10px 14px", borderRadius: 8, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={handleAddService} style={{ flex: 1, background: C.orange, color: C.white, border: "none", fontFamily: font.body, fontWeight: 700, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                ✅ Add Service
              </button>
              <button onClick={() => setShowAddService(false)} style={{ flex: 1, background: C.bgCard2, color: C.textMuted, border: `1px solid ${C.border}`, fontFamily: font.body, fontWeight: 600, fontSize: 15, padding: "12px", borderRadius: 10, cursor: "pointer" }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
