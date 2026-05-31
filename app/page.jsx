'use client';

import React, { useState, useEffect, useRef, useMemo } from "react";

/* ============================================================
   REVIVAL WELLNESS CENTER — Futuristic Landing → Marketplace
   Faith. Health. Renewal.
   ------------------------------------------------------------
   • LIGHT, futuristic landing with service tiles
   • Click a service / "Peptide Marketplace" → animated wipe
     transition into a cleaner, clinical marketplace layout
   • CSS/SVG 3D vials (yours to use — no stock-photo licensing)
   • Third-party lab-tested / COA verification trust layer
   • Cart + checkout → Stripe handoff (see INTEGRATION POINT)

   PAYMENTS: card data is NEVER collected here. Checkout hands
   off to Stripe's hosted page. PRICES are SAMPLE estimates.
   Many peptides are Rx-only and require provider review.
   ============================================================ */

const T = {
  accent: "#0f7d8c",     // clinical teal
  accent2: "#c9a45c",    // champagne gold (brand carryover)
  accentDeep: "#0a5763",
  ink: "#13242a",
  sub: "#5c6f76",
  line: "rgba(15,125,140,.14)",
  paper: "#f5f7f8",
  card: "#ffffff",
};

/* ============================================================
   LOGO (inline SVG — variant switches for light/dark bg)
   ============================================================ */
function RevivalMark({ variant = "ink", showText = true, size = 110 }) {
  const stroke = variant === "white" ? "#ffffff" : variant === "teal" ? T.accent : T.ink;
  const sub = variant === "white" ? "#bfe3e8" : T.accent;
  const uid = useRef("rm" + Math.random().toString(36).slice(2, 7)).current;
  return (
    <svg viewBox="0 0 200 260" width={size} height={(size * 260) / 200} role="img" aria-label="Revival Wellness Center" style={{ display: "block", overflow: "visible" }}>
      <defs><filter id={`${uid}-s`} x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="1" stdDeviation="1.2" floodColor={stroke} floodOpacity="0.25" /></filter></defs>
      <g fill="none" stroke={stroke} strokeWidth="4.2" strokeLinejoin="round">
        <path d="M86 18 h28 v44 h44 v28 h-44 v118 h-28 v-118 h-44 v-28 h44 z" opacity="0.95" />
      </g>
      <g stroke={stroke} fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" filter={`url(#${uid}-s)`}>
        <line x1="100" y1="40" x2="100" y2="62" /><line x1="92" y1="48" x2="108" y2="48" />
        <line x1="86" y1="74" x2="114" y2="74" /><rect x="91" y="74" width="18" height="96" rx="2" />
        <line x1="109" y1="92" x2="103" y2="92" /><line x1="109" y1="104" x2="103" y2="104" />
        <line x1="109" y1="116" x2="103" y2="116" /><line x1="109" y1="128" x2="103" y2="128" />
        <line x1="109" y1="140" x2="103" y2="140" /><line x1="109" y1="152" x2="103" y2="152" />
        <path d="M94 170 h12 l-3 14 h-6 z" /><line x1="100" y1="184" x2="100" y2="214" />
      </g>
      {showText && (
        <g textAnchor="middle">
          <text x="100" y="234" fill={stroke} style={{ fontFamily: "'Fraunces', serif", fontSize: 30, letterSpacing: 5, fontWeight: 600 }}>REVIVAL</text>
          <text x="100" y="250" fill={sub} style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, letterSpacing: 5 }}>WELLNESS CENTER</text>
        </g>
      )}
    </svg>
  );
}

/* ============================================================
   3D VIAL — layered CSS/SVG glass + liquid + cap + reflection
   Hue shifts per category so products read distinctly.
   ============================================================ */
function Vial3D({ hue = T.accent, size = 1, float = true }) {
  const w = 120 * size;
  return (
    <div style={{ width: w, height: w * 1.7, position: "relative" }} className={float ? "rv-float" : ""}>
      <svg viewBox="0 0 120 204" width={w} height={w * 1.7} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id={`g-${hue}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0.0" />
            <stop offset="0.18" stopColor="#fff" stopOpacity="0.75" />
            <stop offset="0.4" stopColor="#fff" stopOpacity="0.05" />
            <stop offset="0.75" stopColor="#000" stopOpacity="0.12" />
            <stop offset="1" stopColor="#000" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id={`liq-${hue}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={hue} stopOpacity="0.85" />
            <stop offset="1" stopColor={hue} stopOpacity="1" />
          </linearGradient>
          <linearGradient id={`cap-${hue}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#dfe6e9" /><stop offset="0.5" stopColor="#fbfdff" /><stop offset="1" stopColor="#aeb9be" />
          </linearGradient>
          <radialGradient id={`sh-${hue}`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#0a3940" stopOpacity="0.28" /><stop offset="1" stopColor="#0a3940" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* ground shadow */}
        <ellipse cx="60" cy="196" rx="40" ry="8" fill={`url(#sh-${hue})`} />
        {/* glass body */}
        <path d="M32 60 q0 -6 6 -6 h44 q6 0 6 6 v120 q0 14 -14 14 h-28 q-14 0 -14 -14 z" fill="#eef4f6" />
        {/* liquid fill */}
        <path d="M34 110 h52 v68 q0 12 -12 12 h-28 q-12 0 -12 -12 z" fill={`url(#liq-${hue})`} />
        {/* liquid meniscus */}
        <ellipse cx="60" cy="110" rx="26" ry="5" fill={hue} opacity="0.55" />
        {/* glass overlay (reflection / depth) */}
        <path d="M32 60 q0 -6 6 -6 h44 q6 0 6 6 v120 q0 14 -14 14 h-28 q-14 0 -14 -14 z" fill={`url(#g-${hue})`} />
        {/* highlight streak */}
        <rect x="40" y="62" width="6" height="120" rx="3" fill="#fff" opacity="0.55" />
        {/* neck */}
        <rect x="44" y="40" width="32" height="18" rx="2" fill="#e3eaed" />
        <rect x="46" y="42" width="4" height="14" fill="#fff" opacity="0.6" />
        {/* crimp ring */}
        <rect x="40" y="30" width="40" height="12" rx="3" fill={T.accent2} />
        <rect x="40" y="30" width="40" height="5" rx="2" fill="#fff" opacity="0.35" />
        {/* cap */}
        <rect x="46" y="18" width="28" height="14" rx="3" fill={`url(#cap-${hue})`} />
        <ellipse cx="60" cy="18" rx="14" ry="4" fill="#fbfdff" />
        {/* label */}
        <rect x="36" y="120" width="48" height="44" rx="4" fill="#fff" opacity="0.92" />
        <rect x="42" y="128" width="36" height="3" rx="1.5" fill={hue} opacity="0.8" />
        <rect x="42" y="136" width="26" height="2.4" rx="1.2" fill="#9fb0b5" />
        <rect x="42" y="143" width="30" height="2.4" rx="1.2" fill="#9fb0b5" />
        <rect x="42" y="153" width="20" height="6" rx="2" fill={T.accent2} opacity="0.85" />
      </svg>
    </div>
  );
}

/* ---------- catalog (25 wellness/longevity peptides) ---------- */
const CAT_HUE = {
  "Recovery & Repair": "#0f7d8c",
  "Longevity & Anti-Aging": "#7a5cc4",
  "Metabolic & Energy": "#c9893a",
  "Cognitive": "#2f6fb0",
  "Immune & Wellness": "#3a9d6b",
};
const CATEGORIES = ["All", ...Object.keys(CAT_HUE)];

const PRODUCTS = [
  { id: "bpc157", name: "BPC-157", cat: "Recovery & Repair", price: 89, unit: "5mg vial", purity: "99.2%", blurb: "Body-protective compound studied for tissue repair, gut health, and recovery support.", tags: ["Popular"] },
  { id: "tb500", name: "TB-500 (Thymosin β4)", cat: "Recovery & Repair", price: 95, unit: "5mg vial", purity: "98.9%", blurb: "Researched for flexibility, recovery, and connective-tissue support." },
  { id: "bpc-tb", name: "BPC-157 + TB-500 Blend", cat: "Recovery & Repair", price: 159, unit: "10mg vial", purity: "99.0%", blurb: "Combined recovery stack favored for synergistic tissue support.", tags: ["Best Value"] },
  { id: "ghkcu", name: "GHK-Cu (Copper Peptide)", cat: "Recovery & Repair", price: 79, unit: "50mg vial", purity: "99.4%", blurb: "Copper-binding peptide studied for skin, hair, and wound repair." },
  { id: "kpv", name: "KPV", cat: "Recovery & Repair", price: 84, unit: "5mg vial", purity: "99.1%", blurb: "Anti-inflammatory tripeptide researched for gut and skin support." },
  { id: "larazotide", name: "Larazotide", cat: "Recovery & Repair", price: 119, unit: "5mg vial", purity: "98.7%", blurb: "Studied for gut-barrier integrity and digestive wellness." },

  { id: "epitalon", name: "Epitalon (Epithalon)", cat: "Longevity & Anti-Aging", price: 99, unit: "10mg vial", purity: "99.3%", blurb: "Telomere-focused peptide researched for longevity and sleep-cycle support.", tags: ["Popular"] },
  { id: "ghk", name: "GHK Tripeptide", cat: "Longevity & Anti-Aging", price: 82, unit: "50mg vial", purity: "99.0%", blurb: "Studied for collagen, skin elasticity, and youthful repair signaling." },
  { id: "ss31", name: "SS-31 (Elamipretide)", cat: "Longevity & Anti-Aging", price: 149, unit: "10mg vial", purity: "98.6%", blurb: "Mitochondrial-targeted peptide researched for cellular energy and aging." },
  { id: "foxo4", name: "FOXO4-DRI", cat: "Longevity & Anti-Aging", price: 189, unit: "5mg vial", purity: "98.4%", blurb: "Senolytic research peptide studied in cellular-aging contexts.", tags: ["Advanced"] },
  { id: "nadplus", name: "NAD+ Peptide Support", cat: "Longevity & Anti-Aging", price: 129, unit: "100mg vial", purity: "99.1%", blurb: "Cellular-energy and longevity cofactor support." },

  { id: "aod9604", name: "AOD-9604", cat: "Metabolic & Energy", price: 92, unit: "5mg vial", purity: "99.0%", blurb: "Fragment peptide researched for metabolic and fat-metabolism support." },
  { id: "tesamorelin", name: "Tesamorelin", cat: "Metabolic & Energy", price: 139, unit: "5mg vial", purity: "98.8%", blurb: "Growth-hormone-releasing peptide studied for body composition.", tags: ["Popular"] },
  { id: "ipamorelin", name: "Ipamorelin", cat: "Metabolic & Energy", price: 88, unit: "5mg vial", purity: "99.2%", blurb: "Selective GH secretagogue researched for recovery and lean support." },
  { id: "cjc1295", name: "CJC-1295", cat: "Metabolic & Energy", price: 94, unit: "5mg vial", purity: "99.0%", blurb: "GHRH analog studied alongside ipamorelin for GH pulse support." },
  { id: "cjc-ipa", name: "CJC-1295 + Ipamorelin", cat: "Metabolic & Energy", price: 149, unit: "10mg blend", purity: "99.1%", blurb: "Popular paired stack for recovery, sleep, and body composition.", tags: ["Best Value"] },
  { id: "mots-c", name: "MOTS-c", cat: "Metabolic & Energy", price: 109, unit: "10mg vial", purity: "98.9%", blurb: "Mitochondrial-derived peptide researched for metabolism and endurance." },
  { id: "5amino", name: "5-Amino-1MQ", cat: "Metabolic & Energy", price: 124, unit: "50mg / 60ct", purity: "99.3%", blurb: "Oral research compound studied for metabolic and fat-cell support." },

  { id: "semax", name: "Semax", cat: "Cognitive", price: 86, unit: "30mg vial", purity: "99.2%", blurb: "Nootropic peptide researched for focus, clarity, and neuroprotection.", tags: ["Popular"] },
  { id: "selank", name: "Selank", cat: "Cognitive", price: 84, unit: "30mg vial", purity: "99.0%", blurb: "Studied for calm, stress resilience, and cognitive balance." },
  { id: "dihexa", name: "Dihexa", cat: "Cognitive", price: 169, unit: "10mg vial", purity: "98.5%", blurb: "Advanced research peptide studied for synaptic and cognitive support.", tags: ["Advanced"] },
  { id: "pinealon", name: "Pinealon", cat: "Cognitive", price: 91, unit: "10mg vial", purity: "99.1%", blurb: "Peptide bioregulator researched for brain and cognitive wellness." },

  { id: "ta1", name: "Thymosin Alpha-1", cat: "Immune & Wellness", price: 119, unit: "5mg vial", purity: "99.0%", blurb: "Immune-modulating peptide studied for resilience and recovery.", tags: ["Popular"] },
  { id: "ll37", name: "LL-37", cat: "Immune & Wellness", price: 104, unit: "5mg vial", purity: "98.7%", blurb: "Host-defense peptide researched for immune and microbial balance." },
  { id: "glutathione", name: "Glutathione Peptide", cat: "Immune & Wellness", price: 74, unit: "200mg vial", purity: "99.5%", blurb: "Master-antioxidant support for detox and cellular wellness." },
];

const SERVICES = [
  { id: "peptides", icon: "peptide", t: "Peptide Marketplace", d: "Browse and order lab-tested wellness & longevity peptides.", cta: "Shop Peptides", isShop: true },
  { id: "iv", icon: "iv", t: "Mobile IV Therapy", d: "In-home hydration, recovery, and energy infusions.", cta: "Learn More" },
  { id: "longevity", icon: "longevity", t: "Longevity Programs", d: "Data-driven protocols for healthspan and vitality.", cta: "Learn More" },
  { id: "weight", icon: "weight", t: "Weight Optimization", d: "Medical weight management built around your metabolism.", cta: "Learn More" },
  { id: "tele", icon: "tele", t: "Telehealth Consults", d: "Provider guidance from anywhere, statewide.", cta: "Learn More" },
  { id: "member", icon: "member", t: "Concierge Membership", d: "Priority access and ongoing optimization.", cta: "Learn More" },
];

const ICONS = {
  peptide: "M3 21l4-4M14 4l6 6M16.5 6.5l-9 9M10 8l6 6",
  iv: "M9 3h6M12 3v5M8 8h8l-1 9a3 3 0 0 1-3 3 3 3 0 0 1-3-3zM9.5 12h5",
  longevity: "M12 21s-7-4.6-9-9a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3M3 12h4l2-4 3 8 2-4h7",
  weight: "M12 7v5l3 2M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0",
  tele: "M3 4h18v13H3zM8 21h8M12 17v4",
  member: "M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 16l-4.9 2.6.9-5.5-4-3.9 5.5-.8z",
};

const money = (n) => "$" + n.toFixed(2);

/* ============================ APP ============================ */
function RevivalApp() {
  const [view, setView] = useState("landing");   // landing | shop
  const [transitioning, setTransitioning] = useState(false);

  const goShop = () => {
    setTransitioning(true);
    setTimeout(() => { setView("shop"); window.scrollTo(0, 0); }, 620);
    setTimeout(() => setTransitioning(false), 1240);
  };
  const goHome = () => {
    setTransitioning(true);
    setTimeout(() => { setView("landing"); window.scrollTo(0, 0); }, 620);
    setTimeout(() => setTransitioning(false), 1240);
  };

  return (
    <div style={{ ...st.root }}>
      <style>{CSS}</style>
      {view === "landing" ? <Landing goShop={goShop} /> : <Shop goHome={goHome} />}
      {/* transition wipe */}
      <div style={{ ...st.wipe, transform: transitioning ? "scaleY(1)" : "scaleY(0)", transformOrigin: transitioning ? "bottom" : "top" }}>
        <div style={st.wipeInner}><RevivalMark variant="white" showText={false} size={84} /></div>
      </div>
    </div>
  );
}

/* ============================ LANDING ============================ */
function Landing({ goShop }) {
  return (
    <div style={st.landing}>
      <div style={st.mesh} />
      <div style={st.gridLines} />

      <nav style={st.lnav}>
        <div style={st.lnavInner}>
          <div style={st.brand}><RevivalMark variant="ink" showText={false} size={36} /><span style={st.brandWord}>REVIVAL</span></div>
          <button style={st.navPill} className="rv-pill" onClick={goShop}>Enter Marketplace →</button>
        </div>
      </nav>

      <header style={st.lhero}>
        <div style={st.heroBadge} className="rv-up">◇ FAITH · HEALTH · RENEWAL</div>
        <h1 style={st.lh1} className="rv-up rv-d1">
          The future of<br /><span style={st.heroGrad}>personalized wellness.</span>
        </h1>
        <p style={st.lheroSub} className="rv-up rv-d2">
          Physician-guided peptide therapy, mobile IV, and longevity optimization —
          lab-tested, concierge-delivered, and built entirely around you.
        </p>
        <div style={st.lheroCtas} className="rv-up rv-d3">
          <button style={st.btnPrimary} className="rv-primary" onClick={goShop}>Explore the Marketplace</button>
          <a href="#services" style={st.btnLine} className="rv-line">View Services</a>
        </div>
        <div style={st.heroVials} className="rv-up rv-d4">
          <div style={{ transform: "translateY(10px) scale(.8)", opacity: .7 }}><Vial3D hue="#7a5cc4" size={0.7} /></div>
          <div style={{ transform: "scale(1.05)", zIndex: 2 }}><Vial3D hue={T.accent} size={0.9} /></div>
          <div style={{ transform: "translateY(10px) scale(.8)", opacity: .7 }}><Vial3D hue="#3a9d6b" size={0.7} /></div>
        </div>
      </header>

      <section id="services" style={st.servicesWrap}>
        <div style={st.secHead}>
          <span style={st.eyebrow}>WHAT WE OFFER</span>
          <h2 style={st.secTitle}>Choose your path to renewal</h2>
          <p style={st.secSub}>Select a service to begin. The marketplace opens a dedicated clinical storefront.</p>
        </div>
        <div style={st.tileGrid}>
          {SERVICES.map((s, i) => (
            <button key={s.id} onClick={s.isShop ? goShop : undefined} style={{ ...st.tile, ...(s.isShop ? st.tileHot : {}) }} className={`rv-tile rv-up rv-d${Math.min(i + 1, 5)}`}>
              <span style={{ ...st.tileIco, ...(s.isShop ? st.tileIcoHot : {}) }}>
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[s.icon]} /></svg>
              </span>
              <h3 style={st.tileT}>{s.t}</h3>
              <p style={st.tileD}>{s.d}</p>
              <span style={{ ...st.tileCta, ...(s.isShop ? st.tileCtaHot : {}) }}>{s.cta} →</span>
              {s.isShop && <span style={st.tileFlag}>STORE</span>}
            </button>
          ))}
        </div>
      </section>

      <footer style={st.lfooter}>
        <RevivalMark variant="ink" size={64} />
        <p style={st.lfootTag}>Faith. Health. Renewal.</p>
        <p style={st.lfootDisc}>For wellness and educational purposes. Statements not evaluated by the FDA. Certain peptides require a prescription and provider review. © {new Date().getFullYear()} Revival Wellness Center.</p>
      </footer>
    </div>
  );
}

/* ============================ SHOP ============================ */
function Shop({ goHome }) {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [stage, setStage] = useState("shop");
  const [info, setInfo] = useState({ name: "", email: "", address: "", ack: false });
  const [toast, setToast] = useState("");

  const filtered = useMemo(() => PRODUCTS.filter((p) =>
    (cat === "All" || p.cat === cat) &&
    (query.trim() === "" || (p.name + p.blurb).toLowerCase().includes(query.toLowerCase()))
  ), [cat, query]);

  const items = useMemo(() => Object.entries(cart).map(([id, q]) => ({ ...PRODUCTS.find((p) => p.id === id), qty: q })), [cart]);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 250 || subtotal === 0 ? 0 : 12;
  const total = subtotal + shipping;

  const add = (id) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    const p = PRODUCTS.find((x) => x.id === id);
    setToast(`${p.name} added`); setTimeout(() => setToast(""), 1600);
  };
  const setQty = (id, q) => setCart((c) => { const n = { ...c }; if (q <= 0) delete n[id]; else n[id] = q; return n; });

  /* ===== INTEGRATION POINT — STRIPE HANDOFF =====
     Swap for a real backend call returning a Stripe Checkout URL:
       const r = await fetch("/api/create-checkout-session", {
         method:"POST", headers:{ "Content-Type":"application/json" },
         body: JSON.stringify({ items: items.map(i=>({id:i.id,qty:i.qty})), customer: info })
       });
       const { url } = await r.json(); window.location.href = url;
     Card entry happens on Stripe's hosted page — never here. ===== */
  const checkout = () => {
    setStage("redirecting");
    setTimeout(() => { setStage("checkout"); setToast("Demo — connect your Stripe endpoint to go live."); setTimeout(() => setToast(""), 3000); }, 1500);
  };

  return (
    <div style={st.shop}>
      {/* clinical nav */}
      <nav style={st.snav}>
        <div style={st.snavInner}>
          <button style={st.backBtn} className="rv-back" onClick={goHome}>← Home</button>
          <div style={st.brand}><RevivalMark variant="teal" showText={false} size={34} /><span style={st.snavWord}>REVIVAL <span style={{ color: T.accent }}>APOTHECARY</span></span></div>
          <button style={st.cartBtn} className="rv-cart" onClick={() => setCartOpen(true)}>
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.4 12.3a1.5 1.5 0 0 0 1.5 1.2h8.2a1.5 1.5 0 0 0 1.5-1.2L22 7H6" /></svg>
            Cart{count > 0 && <span style={st.cartCount}>{count}</span>}
          </button>
        </div>
      </nav>

      {/* clinical hero strip */}
      <header style={st.shero} className="rv-fadein">
        <div>
          <span style={st.eyebrowT}>LAB-TESTED · PHARMACY-SOURCED</span>
          <h1 style={st.sh1}>The Peptide Marketplace</h1>
          <p style={st.sheroSub}>Every compound is third-party tested with a Certificate of Analysis. Add to cart and check out securely — a licensed provider reviews each order.</p>
        </div>
        {/* trust strip */}
        <div style={st.trustStrip}>
          {[["✓", "3rd-Party Lab Tested"], ["◇", "COA on Every Batch"], ["❄", "Cold-Chain Shipping"], ["♡", "Provider Reviewed"]].map(([sym, l]) => (
            <div key={l} style={st.trustChip}><span style={st.trustSym}>{sym}</span>{l}</div>
          ))}
        </div>
      </header>

      {/* controls */}
      <div style={st.scontrols}>
        <div style={st.cats}>
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)} style={{ ...st.catBtn, ...(cat === c ? st.catActive : {}) }} className="rv-cat">{c}</button>
          ))}
        </div>
        <div style={st.searchWrap}>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke={T.sub} strokeWidth="1.7"><circle cx="11" cy="11" r="7" /><path d="m20 20-3-3" /></svg>
          <input style={st.search} placeholder="Search peptides…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      {/* product grid */}
      <div style={st.grid}>
        {filtered.map((p, i) => {
          const hue = CAT_HUE[p.cat];
          const qty = cart[p.id] || 0;
          return (
            <div key={p.id} style={st.pcard} className="rv-pcard rv-fadein" >
              {p.tags && <div style={st.pTags}>{p.tags.map((t) => <span key={t} style={{ ...st.pTag, ...((t === "Popular" || t === "Best Value") ? { background: T.accent2, color: "#fff", border: "none" } : {}) }}>{t}</span>)}</div>}
              <div style={st.pImg}><Vial3D hue={hue} size={0.62} float={false} /></div>
              <div style={st.pCat}><span style={{ ...st.pDot, background: hue }} />{p.cat}</div>
              <h3 style={st.pName}>{p.name}</h3>
              <div style={st.pPurity}><span style={st.pTestBadge}>✓ TESTED</span><span style={st.pPurityTxt}>{p.purity} purity · COA</span></div>
              <p style={st.pBlurb}>{p.blurb}</p>
              <div style={st.pFoot}>
                <div><div style={st.pPrice}>{money(p.price)}</div><div style={st.pUnit}>{p.unit}</div></div>
                {qty === 0
                  ? <button style={st.addBtn} className="rv-add" onClick={() => add(p.id)}>Add to Cart</button>
                  : <div style={st.qtyRow}><button style={st.qBtn} className="rv-q" onClick={() => setQty(p.id, qty - 1)}>−</button><span style={st.qNum}>{qty}</span><button style={st.qBtn} className="rv-q" onClick={() => setQty(p.id, qty + 1)}>+</button></div>}
              </div>
            </div>
          );
        })}
      </div>
      {filtered.length === 0 && <p style={st.empty}>No peptides match your search.</p>}

      {/* testing standards band */}
      <section style={st.testBand}>
        <div style={st.testHead}><span style={st.eyebrowT}>QUALITY ASSURANCE</span><h2 style={st.testTitle}>Tested. Verified. Documented.</h2></div>
        <div style={st.testGrid}>
          {[
            ["Independent Labs", "Every batch is analyzed by accredited third-party laboratories — never in-house alone."],
            ["Certificate of Analysis", "Mass-spec & HPLC identity and purity results available with each order on request."],
            ["Sterility & Endotoxin", "Screened for sterility and endotoxin to clinical handling standards."],
            ["Chain of Custody", "Cold-chain shipping and tracked handling from pharmacy to your door."],
          ].map(([t, d]) => (
            <div key={t} style={st.testCard}><div style={st.testCheck}>✓</div><h3 style={st.testCardT}>{t}</h3><p style={st.testCardD}>{d}</p></div>
          ))}
        </div>
      </section>

      <footer style={st.sfooter}>
        <RevivalMark variant="teal" size={60} />
        <p style={st.lfootTag}>Faith. Health. Renewal.</p>
        <p style={st.lfootDisc}><strong style={{ color: T.sub }}>Disclaimer:</strong> Statements not evaluated by the FDA. Products are not intended to diagnose, treat, cure, or prevent disease. Several listed peptides are prescription-only and require provider evaluation. Pricing and purity values shown are sample/demonstration data. © {new Date().getFullYear()} Revival Wellness Center.</p>
      </footer>

      {/* cart drawer */}
      {cartOpen && <div style={st.overlay} onClick={() => { setCartOpen(false); setStage("shop"); }} />}
      <aside style={{ ...st.drawer, transform: cartOpen ? "translateX(0)" : "translateX(105%)" }}>
        <div style={st.drawerHead}><h2 style={st.drawerTitle}>{stage === "checkout" ? "Checkout" : "Your Cart"}</h2><button style={st.closeBtn} className="rv-close" onClick={() => { setCartOpen(false); setStage("shop"); }}>✕</button></div>

        {count === 0 && stage === "shop" && (
          <div style={st.cartEmpty}><div style={{ opacity: .5 }}><Vial3D hue={T.accent} size={0.5} float={false} /></div><p style={{ color: T.sub }}>Your cart is empty.</p><button style={st.btnLineDrawer} className="rv-line" onClick={() => setCartOpen(false)}>Browse Peptides</button></div>
        )}

        {count > 0 && stage === "shop" && (<>
          <div style={st.drawerBody}>
            {items.map((i) => (
              <div key={i.id} style={st.lineItem}>
                <div style={{ width: 34, flexShrink: 0 }}><Vial3D hue={CAT_HUE[i.cat]} size={0.28} float={false} /></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={st.liName}>{i.name}</div><div style={st.liUnit}>{i.unit} · {i.purity}</div>
                  <div style={st.qtyRowSm}><button style={st.qBtnSm} className="rv-q" onClick={() => setQty(i.id, i.qty - 1)}>−</button><span style={st.qNumSm}>{i.qty}</span><button style={st.qBtnSm} className="rv-q" onClick={() => setQty(i.id, i.qty + 1)}>+</button></div>
                </div>
                <div style={st.liPrice}>{money(i.price * i.qty)}</div>
              </div>
            ))}
          </div>
          <div style={st.drawerFoot}>
            <Row label="Subtotal" val={money(subtotal)} /><Row label={shipping === 0 ? "Shipping (free)" : "Shipping"} val={money(shipping)} />
            <div style={st.totalRow}><span>Total</span><span style={{ color: T.accent }}>{money(total)}</span></div>
            <button style={{ ...st.btnPrimary, width: "100%", marginTop: 10 }} className="rv-primary" onClick={() => setStage("checkout")}>Proceed to Checkout</button>
            <p style={st.secureNote}>🔒 Secure checkout powered by Stripe</p>
          </div>
        </>)}

        {stage === "checkout" && (<>
          <div style={st.drawerBody}>
            <h3 style={st.coHead}>Order Summary</h3>
            {items.map((i) => <div key={i.id} style={st.coLine}><span>{i.qty}× {i.name}</span><span>{money(i.price * i.qty)}</span></div>)}
            <div style={st.coDivider} />
            <Row label="Subtotal" val={money(subtotal)} /><Row label={shipping === 0 ? "Shipping (free)" : "Shipping"} val={money(shipping)} />
            <div style={st.totalRow}><span>Total</span><span style={{ color: T.accent }}>{money(total)}</span></div>
            <h3 style={{ ...st.coHead, marginTop: 24 }}>Your Details</h3>
            <input style={st.field} placeholder="Full name" value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} />
            <input style={st.field} placeholder="Email" type="email" value={info.email} onChange={(e) => setInfo({ ...info, email: e.target.value })} />
            <input style={st.field} placeholder="Shipping address" value={info.address} onChange={(e) => setInfo({ ...info, address: e.target.value })} />
            <label style={st.ack}><input type="checkbox" checked={info.ack} onChange={(e) => setInfo({ ...info, ack: e.target.checked })} style={{ marginTop: 3 }} /><span>I understand a licensed provider must review my order and that listed items may require a prescription.</span></label>
          </div>
          <div style={st.drawerFoot}>
            <div style={st.totalRow}><span>Pay today</span><span style={{ color: T.accent }}>{money(total)}</span></div>
            <button style={{ ...st.btnPrimary, width: "100%", marginTop: 10, opacity: (info.name && info.email && info.address && info.ack && stage !== "redirecting") ? 1 : .5, pointerEvents: (info.name && info.email && info.address && info.ack) ? "auto" : "none" }} className="rv-primary" onClick={checkout}>{stage === "redirecting" ? "Redirecting to secure payment…" : "Proceed to Payment →"}</button>
            <button style={{ ...st.btnLineDrawer, width: "100%", marginTop: 10 }} className="rv-line" onClick={() => setStage("shop")}>← Back to cart</button>
            <p style={st.secureNote}>🔒 Card details entered on Stripe's secure page — never stored here.</p>
          </div>
        </>)}
      </aside>

      {toast && <div style={st.toast}>{toast}</div>}
    </div>
  );
}

function Row({ label, val }) { return <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, color: T.sub, padding: "5px 0" }}><span>{label}</span><span>{val}</span></div>; }

/* ============================ STYLES ============================ */
const ease = "cubic-bezier(.16,1,.3,1)";
const serif = "'Fraunces', Georgia, serif";
const sans = "'Outfit', 'Helvetica Neue', system-ui, sans-serif";

const st = {
  root: { fontFamily: sans, position: "relative", minHeight: "100vh" },
  wipe: { position: "fixed", inset: 0, zIndex: 999, background: `linear-gradient(135deg, ${T.accentDeep}, ${T.accent})`, transition: `transform .6s ${ease}`, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" },
  wipeInner: { animation: "rvpulse 1.2s ease-in-out infinite" },

  /* ---------- LANDING ---------- */
  landing: { position: "relative", background: T.paper, color: T.ink, overflow: "hidden", minHeight: "100vh" },
  mesh: { position: "absolute", inset: 0, background: `radial-gradient(900px 600px at 75% -10%, rgba(15,125,140,.10), transparent 60%), radial-gradient(700px 500px at 10% 20%, rgba(201,164,92,.10), transparent 55%)`, pointerEvents: "none" },
  gridLines: { position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(15,125,140,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,125,140,.05) 1px, transparent 1px)", backgroundSize: "54px 54px", maskImage: "radial-gradient(circle at 50% 30%, #000 0%, transparent 75%)", WebkitMaskImage: "radial-gradient(circle at 50% 30%, #000 0%, transparent 75%)", pointerEvents: "none" },

  lnav: { position: "relative", zIndex: 5 },
  lnavInner: { maxWidth: 1180, margin: "0 auto", padding: "22px 26px", display: "flex", alignItems: "center", justifyContent: "space-between" },
  brand: { display: "flex", alignItems: "center", gap: 10 },
  brandWord: { fontFamily: serif, fontSize: 19, letterSpacing: 4, fontWeight: 600, color: T.ink },
  navPill: { background: T.ink, color: "#fff", border: "none", padding: "11px 20px", borderRadius: 40, fontFamily: sans, fontSize: 13, letterSpacing: .5, fontWeight: 500, cursor: "pointer", transition: `all .3s ${ease}` },

  lhero: { position: "relative", zIndex: 4, textAlign: "center", maxWidth: 820, margin: "0 auto", padding: "50px 26px 20px" },
  heroBadge: { display: "inline-block", fontSize: 12, letterSpacing: 4, color: T.accent, marginBottom: 22, fontWeight: 600 },
  lh1: { fontFamily: serif, fontSize: "clamp(40px,7vw,82px)", lineHeight: 1.02, fontWeight: 600, margin: "0 0 22px", letterSpacing: -1 },
  heroGrad: { background: `linear-gradient(110deg, ${T.accent}, ${T.accent2})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", fontStyle: "italic" },
  lheroSub: { fontSize: "clamp(15px,2vw,18.5px)", color: T.sub, maxWidth: 560, margin: "0 auto 32px", fontWeight: 300, lineHeight: 1.65 },
  lheroCtas: { display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 20 },
  heroVials: { display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6, marginTop: 30, height: 230 },

  btnPrimary: { background: `linear-gradient(110deg, ${T.accent}, ${T.accentDeep})`, color: "#fff", border: "none", padding: "15px 30px", borderRadius: 40, fontFamily: sans, fontSize: 14, letterSpacing: .5, fontWeight: 600, cursor: "pointer", transition: `all .35s ${ease}`, boxShadow: "0 12px 30px -12px rgba(15,125,140,.6)" },
  btnLine: { background: "transparent", color: T.ink, border: `1px solid ${T.line}`, padding: "15px 30px", borderRadius: 40, fontFamily: sans, fontSize: 14, letterSpacing: .5, fontWeight: 500, cursor: "pointer", textDecoration: "none", transition: `all .35s ${ease}` },

  servicesWrap: { position: "relative", zIndex: 4, maxWidth: 1180, margin: "0 auto", padding: "70px 26px 40px" },
  secHead: { textAlign: "center", maxWidth: 600, margin: "0 auto 44px" },
  eyebrow: { fontSize: 11.5, letterSpacing: 3, color: T.accent, fontWeight: 700 },
  secTitle: { fontFamily: serif, fontSize: "clamp(30px,4.5vw,46px)", fontWeight: 600, margin: "12px 0 12px", color: T.ink },
  secSub: { fontSize: 15.5, color: T.sub, fontWeight: 300 },
  tileGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 },
  tile: { position: "relative", textAlign: "left", background: T.card, border: `1px solid ${T.line}`, borderRadius: 16, padding: "30px 28px 26px", cursor: "pointer", transition: `all .4s ${ease}`, overflow: "hidden", fontFamily: sans },
  tileHot: { background: `linear-gradient(160deg, #ffffff, #effbfc)`, border: `1.5px solid ${T.accent}`, boxShadow: "0 20px 50px -28px rgba(15,125,140,.5)" },
  tileIco: { display: "inline-flex", width: 52, height: 52, borderRadius: 14, background: "rgba(15,125,140,.08)", color: T.accent, alignItems: "center", justifyContent: "center", marginBottom: 18 },
  tileIcoHot: { background: T.accent, color: "#fff" },
  tileT: { fontFamily: serif, fontSize: 23, fontWeight: 600, margin: "0 0 8px", color: T.ink },
  tileD: { fontSize: 14, color: T.sub, fontWeight: 300, lineHeight: 1.6, margin: "0 0 18px" },
  tileCta: { fontSize: 13, fontWeight: 600, color: T.ink, letterSpacing: .3 },
  tileCtaHot: { color: T.accent },
  tileFlag: { position: "absolute", top: 16, right: 16, fontSize: 10, letterSpacing: 1.5, fontWeight: 700, color: "#fff", background: T.accent2, padding: "4px 9px", borderRadius: 20 },

  lfooter: { position: "relative", zIndex: 4, textAlign: "center", padding: "50px 26px 60px", marginTop: 30, borderTop: `1px solid ${T.line}` },
  lfootTag: { fontFamily: serif, fontSize: 16, color: T.accent2, fontStyle: "italic", margin: "12px 0 14px" },
  lfootDisc: { maxWidth: 700, margin: "0 auto", fontSize: 11.5, color: "#8a99a0", lineHeight: 1.7, fontWeight: 300 },

  /* ---------- SHOP ---------- */
  shop: { background: T.paper, color: T.ink, minHeight: "100vh" },
  snav: { position: "sticky", top: 0, zIndex: 50, background: "rgba(245,247,248,.85)", backdropFilter: "blur(16px)", borderBottom: `1px solid ${T.line}` },
  snavInner: { maxWidth: 1280, margin: "0 auto", padding: "12px 24px", display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center" },
  backBtn: { justifySelf: "start", background: "none", border: `1px solid ${T.line}`, color: T.ink, padding: "8px 16px", borderRadius: 40, fontFamily: sans, fontSize: 13, cursor: "pointer", fontWeight: 500, transition: `all .3s ${ease}` },
  snavWord: { fontFamily: serif, fontSize: 18, letterSpacing: 2, fontWeight: 600, color: T.ink, whiteSpace: "nowrap" },
  cartBtn: { justifySelf: "end", position: "relative", display: "flex", alignItems: "center", gap: 8, background: T.accent, border: "none", color: "#fff", padding: "9px 18px", borderRadius: 40, fontFamily: sans, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: `all .3s ${ease}` },
  cartCount: { background: "#fff", color: T.accent, fontSize: 11, fontWeight: 700, minWidth: 18, height: 18, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 5px" },

  shero: { maxWidth: 1280, margin: "0 auto", padding: "44px 24px 22px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 30, flexWrap: "wrap" },
  eyebrowT: { fontSize: 11, letterSpacing: 3, color: T.accent, fontWeight: 700 },
  sh1: { fontFamily: serif, fontSize: "clamp(32px,4.6vw,52px)", fontWeight: 600, margin: "10px 0 12px", color: T.ink, letterSpacing: -.5 },
  sheroSub: { fontSize: 15.5, color: T.sub, maxWidth: 540, fontWeight: 300, lineHeight: 1.6 },
  trustStrip: { display: "flex", gap: 8, flexWrap: "wrap" },
  trustChip: { display: "flex", alignItems: "center", gap: 7, fontSize: 12.5, fontWeight: 500, color: T.ink, background: T.card, border: `1px solid ${T.line}`, borderRadius: 40, padding: "8px 14px" },
  trustSym: { color: T.accent, fontWeight: 700 },

  scontrols: { maxWidth: 1280, margin: "0 auto", padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18, flexWrap: "wrap" },
  cats: { display: "flex", gap: 8, flexWrap: "wrap" },
  catBtn: { background: T.card, border: `1px solid ${T.line}`, color: T.sub, padding: "8px 16px", borderRadius: 40, fontFamily: sans, fontSize: 12.5, fontWeight: 500, cursor: "pointer", transition: `all .3s ${ease}`, whiteSpace: "nowrap" },
  catActive: { background: T.ink, borderColor: T.ink, color: "#fff" },
  searchWrap: { display: "flex", alignItems: "center", gap: 8, background: T.card, border: `1px solid ${T.line}`, borderRadius: 40, padding: "8px 16px", minWidth: 210 },
  search: { background: "none", border: "none", outline: "none", color: T.ink, fontFamily: sans, fontSize: 14, width: "100%" },

  grid: { maxWidth: 1280, margin: "0 auto", padding: "10px 24px 30px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(252px, 1fr))", gap: 18 },
  pcard: { position: "relative", display: "flex", flexDirection: "column", background: T.card, border: `1px solid ${T.line}`, borderRadius: 16, padding: "18px 18px 16px", transition: `all .4s ${ease}` },
  pTags: { position: "absolute", top: 14, left: 14, display: "flex", gap: 5, zIndex: 2 },
  pTag: { fontSize: 9.5, letterSpacing: .8, textTransform: "uppercase", color: T.sub, border: `1px solid ${T.line}`, borderRadius: 20, padding: "3px 8px", fontWeight: 700, background: "#fff" },
  pImg: { height: 150, display: "flex", alignItems: "center", justifyContent: "center", background: "radial-gradient(circle at 50% 40%, rgba(15,125,140,.05), transparent 70%)", borderRadius: 12, marginBottom: 10 },
  pCat: { display: "flex", alignItems: "center", gap: 6, fontSize: 10.5, letterSpacing: 1, textTransform: "uppercase", color: T.sub, marginBottom: 6, fontWeight: 600 },
  pDot: { width: 7, height: 7, borderRadius: "50%" },
  pName: { fontFamily: serif, fontSize: 22, color: T.ink, margin: "0 0 8px", fontWeight: 600 },
  pPurity: { display: "flex", alignItems: "center", gap: 8, marginBottom: 10 },
  pTestBadge: { fontSize: 9.5, fontWeight: 700, letterSpacing: .5, color: "#fff", background: "#3a9d6b", borderRadius: 4, padding: "3px 7px" },
  pPurityTxt: { fontSize: 11.5, color: T.sub, fontWeight: 500 },
  pBlurb: { fontSize: 12.5, color: T.sub, fontWeight: 300, lineHeight: 1.55, margin: "0 0 14px", flex: 1 },
  pFoot: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: `1px solid ${T.line}`, paddingTop: 13 },
  pPrice: { fontFamily: serif, fontSize: 25, color: T.ink, fontWeight: 700, lineHeight: 1 },
  pUnit: { fontSize: 11.5, color: T.sub, marginTop: 3 },
  addBtn: { background: T.accent, color: "#fff", border: "none", padding: "10px 18px", borderRadius: 40, fontFamily: sans, fontSize: 12.5, fontWeight: 600, cursor: "pointer", transition: `all .3s ${ease}` },
  qtyRow: { display: "flex", alignItems: "center", gap: 4, background: "rgba(15,125,140,.08)", borderRadius: 40, padding: 3 },
  qBtn: { width: 30, height: 30, border: "none", background: "#fff", color: T.accent, fontSize: 17, borderRadius: "50%", cursor: "pointer", lineHeight: 1, boxShadow: "0 1px 3px rgba(0,0,0,.08)", transition: `all .2s ${ease}` },
  qNum: { minWidth: 22, textAlign: "center", color: T.ink, fontSize: 14, fontWeight: 700 },
  empty: { textAlign: "center", color: T.sub, padding: "50px 0", fontSize: 15 },

  testBand: { background: "linear-gradient(180deg, #ffffff, #eef6f7)", borderTop: `1px solid ${T.line}`, borderBottom: `1px solid ${T.line}`, padding: "56px 24px", marginTop: 20 },
  testHead: { textAlign: "center", marginBottom: 36 },
  testTitle: { fontFamily: serif, fontSize: "clamp(26px,3.6vw,40px)", fontWeight: 600, color: T.ink, margin: "10px 0 0" },
  testGrid: { maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px,1fr))", gap: 16 },
  testCard: { background: T.card, border: `1px solid ${T.line}`, borderRadius: 14, padding: "26px 24px", textAlign: "center" },
  testCheck: { width: 44, height: 44, borderRadius: "50%", background: "rgba(58,157,107,.12)", color: "#3a9d6b", fontSize: 20, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" },
  testCardT: { fontFamily: serif, fontSize: 19, fontWeight: 600, color: T.ink, margin: "0 0 8px" },
  testCardD: { fontSize: 13, color: T.sub, fontWeight: 300, lineHeight: 1.6, margin: 0 },

  sfooter: { textAlign: "center", padding: "48px 24px 60px", background: T.card, borderTop: `1px solid ${T.line}` },

  /* drawer (shared-ish) */
  overlay: { position: "fixed", inset: 0, background: "rgba(19,36,42,.32)", backdropFilter: "blur(3px)", zIndex: 60, animation: "rvfade .3s ease" },
  drawer: { position: "fixed", top: 0, right: 0, bottom: 0, width: "min(420px, 100vw)", background: T.card, borderLeft: `1px solid ${T.line}`, zIndex: 70, display: "flex", flexDirection: "column", transition: `transform .45s ${ease}`, boxShadow: "-30px 0 80px -30px rgba(19,36,42,.3)" },
  drawerHead: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", borderBottom: `1px solid ${T.line}` },
  drawerTitle: { fontFamily: serif, fontSize: 24, color: T.ink, margin: 0, fontWeight: 600 },
  closeBtn: { background: "none", border: "none", color: T.sub, fontSize: 18, cursor: "pointer", padding: 4 },
  drawerBody: { flex: 1, overflowY: "auto", padding: "18px 24px" },
  drawerFoot: { padding: "18px 24px 24px", borderTop: `1px solid ${T.line}`, background: T.paper },
  cartEmpty: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 30, textAlign: "center" },
  lineItem: { display: "flex", gap: 12, alignItems: "flex-start", padding: "15px 0", borderBottom: `1px solid ${T.line}` },
  liName: { fontSize: 14.5, color: T.ink, fontWeight: 600 },
  liUnit: { fontSize: 11.5, color: T.sub, marginBottom: 8 },
  liPrice: { fontSize: 14.5, color: T.accent, fontWeight: 700, flexShrink: 0 },
  qtyRowSm: { display: "flex", alignItems: "center", gap: 4 },
  qBtnSm: { width: 26, height: 26, border: `1px solid ${T.line}`, background: "#fff", color: T.accent, fontSize: 14, borderRadius: "50%", cursor: "pointer", lineHeight: 1 },
  qNumSm: { minWidth: 22, textAlign: "center", color: T.ink, fontSize: 13, fontWeight: 700 },
  totalRow: { display: "flex", justifyContent: "space-between", fontFamily: serif, fontSize: 21, color: T.ink, fontWeight: 700, padding: "10px 0 4px", borderTop: `1px solid ${T.line}`, marginTop: 6 },
  secureNote: { textAlign: "center", fontSize: 11.5, color: T.sub, marginTop: 12, fontWeight: 300 },
  coHead: { fontFamily: serif, fontSize: 18, color: T.accent, margin: "0 0 12px", fontWeight: 600 },
  coLine: { display: "flex", justifyContent: "space-between", fontSize: 13.5, color: T.ink, padding: "5px 0" },
  coDivider: { height: 1, background: T.line, margin: "10px 0" },
  field: { width: "100%", background: T.paper, border: `1px solid ${T.line}`, borderRadius: 8, padding: "12px 14px", color: T.ink, fontFamily: sans, fontSize: 14.5, outline: "none", boxSizing: "border-box", marginBottom: 10 },
  ack: { display: "flex", gap: 10, fontSize: 12.5, color: T.sub, lineHeight: 1.5, marginTop: 6, fontWeight: 300, cursor: "pointer" },
  btnLineDrawer: { background: "transparent", color: T.ink, border: `1px solid ${T.line}`, padding: "12px 24px", borderRadius: 40, fontFamily: sans, fontSize: 13, fontWeight: 500, cursor: "pointer", transition: `all .3s ${ease}` },

  toast: { position: "fixed", bottom: 26, left: "50%", transform: "translateX(-50%)", background: T.ink, color: "#fff", padding: "13px 22px", borderRadius: 40, fontSize: 13.5, zIndex: 90, boxShadow: "0 20px 50px -20px rgba(0,0,0,.5)", animation: "rvslide .35s ease", maxWidth: "90vw", textAlign: "center" },
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500;1,9..144,600&family=Outfit:wght@300;400;500;600;700&display=swap');
* { box-sizing: border-box; }
body { margin: 0; }
::selection { background: ${T.accent}; color: #fff; }

.rv-pill:hover { background: ${T.accent} !important; transform: translateY(-1px); }
.rv-primary:hover { transform: translateY(-2px); box-shadow: 0 18px 40px -14px rgba(15,125,140,.7) !important; }
.rv-line:hover { border-color: ${T.accent} !important; color: ${T.accent} !important; }
.rv-tile:hover { transform: translateY(-6px); border-color: ${T.accent} !important; box-shadow: 0 26px 60px -30px rgba(15,125,140,.45); }
.rv-pcard:hover { transform: translateY(-5px); border-color: ${T.accent} !important; box-shadow: 0 24px 55px -30px rgba(15,125,140,.4); }
.rv-pcard:hover .rv-float, .rv-pcard:hover svg { }
.rv-cat:hover { border-color: ${T.accent} !important; color: ${T.accent} !important; }
.rv-add:hover { background: ${T.accentDeep} !important; transform: translateY(-1px); }
.rv-q:hover { background: ${T.accent} !important; color: #fff !important; }
.rv-cart:hover { background: ${T.accentDeep} !important; }
.rv-back:hover { border-color: ${T.accent} !important; color: ${T.accent} !important; }
.rv-close:hover { color: ${T.accent} !important; }
input:focus { border-color: ${T.accent} !important; }

.rv-float { animation: rvfloat 4s ease-in-out infinite; }
@keyframes rvfloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-9px) } }
@keyframes rvpulse { 0%,100% { transform: scale(1); opacity: .85 } 50% { transform: scale(1.08); opacity: 1 } }
@keyframes rvfade { from { opacity: 0 } to { opacity: 1 } }
@keyframes rvslide { from { opacity:0; transform: translate(-50%,14px) } to { opacity:1; transform: translate(-50%,0) } }

.rv-up { opacity: 0; transform: translateY(26px); animation: rvUp .9s ${ease} forwards; }
.rv-d1 { animation-delay: .12s } .rv-d2 { animation-delay: .22s } .rv-d3 { animation-delay: .34s }
.rv-d4 { animation-delay: .46s } .rv-d5 { animation-delay: .58s }
@keyframes rvUp { to { opacity: 1; transform: none } }
.rv-fadein { animation: rvFadeUp .7s ${ease} both; }
@keyframes rvFadeUp { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: none } }

@media (max-width: 640px) {
  .rv-snav-word { font-size: 15px; }
}
`;

/* ============================================================
   PAGE EXPORT — client-only mount gate
   The app uses browser APIs (window, Math.random, Date) and is
   intended to run only in the browser. We render nothing on the
   server, then render after mount to guarantee client-only
   output and avoid hydration mismatches.
   ============================================================ */
export default function Page() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <RevivalApp />;
}
