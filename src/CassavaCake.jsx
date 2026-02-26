import { useState, useEffect, useRef } from "react";

/* ── STYLES ── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=DM+Sans:wght@200;300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream: #faf5ec; --cream-warm: #f5ede0;
    --brown-deep: #2c1a0e; --brown-mid: #6b3a22;
    --brown-light: #a0623e; --gold: #c9963a;
    --gold-light: #e8c47a; --gold-pale: #f7e9c5;
    --text: #3a2010; --text-muted: #8c6040; --white: #ffffff;
    --font-display: 'Cormorant Garamond', Georgia, serif;
    --font-body: 'DM Sans', system-ui, sans-serif;
    --shadow-sm: 0 2px 12px rgba(44,26,14,0.08);
    --shadow-md: 0 8px 30px rgba(44,26,14,0.12);
    --shadow-lg: 0 20px 60px rgba(44,26,14,0.16);
    --transition: 0.35s cubic-bezier(0.25,0.46,0.45,0.94);
  }

  html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }

  body {
    background-color: var(--cream); color: var(--text);
    font-family: var(--font-body); font-weight: 300;
    font-size: 1rem; line-height: 1.7; overflow-x: hidden;
  }

  img { display: block; max-width: 100%; }
  a { color: inherit; }

  body::after {
    content: ''; position: fixed; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
    pointer-events: none; z-index: 9999;
  }

  /* TYPOGRAPHY */
  .section-eyebrow {
    display: block; font-size: 0.68rem; font-weight: 500;
    letter-spacing: 0.28em; text-transform: uppercase;
    color: var(--gold); margin-bottom: 0.75rem;
  }
  .section-eyebrow.light { color: var(--gold-light); opacity: 0.8; }
  .section-title {
    font-family: var(--font-display); font-size: clamp(2rem,4vw,3rem);
    font-weight: 400; font-style: italic; color: var(--brown-deep); line-height: 1.15;
  }
  .section-title.light { color: var(--gold-light); }
  .section-rule {
    width: 48px; height: 1.5px;
    background: linear-gradient(to right, var(--gold), transparent);
    margin: 1.5rem 0 2.5rem;
  }
  .section-rule.light {
    background: linear-gradient(to right, var(--gold-light), transparent);
    margin: 1.5rem auto 2.5rem;
  }

  /* HEADER */
  .main-header {
    position: fixed; top: 0; left: 0; right: 0; z-index: 500;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1rem 3.5rem;
    background: rgba(250,245,236,0.9); backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(201,150,58,0.2);
    transition: box-shadow var(--transition), padding var(--transition);
  }
  .main-header.scrolled {
    padding-top: 0.75rem; padding-bottom: 0.75rem;
    box-shadow: var(--shadow-sm);
  }
  .logo { display: flex; align-items: center; gap: 0.85rem; text-decoration: none; }
  .logo-emblem {
    width: 42px; height: 42px; border-radius: 50%; overflow: hidden;
    border: 2px solid var(--gold); background: var(--gold-pale);
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .logo-emblem img { width: 100%; height: 100%; object-fit: cover; }
  .logo-text { display: flex; flex-direction: column; line-height: 1.1; }
  .logo-name {
    font-family: var(--font-display); font-size: 1.15rem;
    font-weight: 600; font-style: italic; color: var(--brown-deep);
  }
  .logo-tagline {
    font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase;
    color: var(--text-muted); font-weight: 400;
  }
  nav { display: flex; gap: 2rem; }
  nav a {
    text-decoration: none; font-size: 0.75rem; font-weight: 400;
    letter-spacing: 0.15em; text-transform: uppercase; color: var(--text-muted);
    position: relative; padding-bottom: 3px; transition: color var(--transition);
  }
  nav a::after {
    content: ''; position: absolute; bottom: 0; left: 0;
    width: 0; height: 1px; background: var(--gold); transition: width var(--transition);
  }
  nav a:hover { color: var(--brown-deep); }
  nav a:hover::after { width: 100%; }
  .nav-active { color: var(--brown-deep) !important; }
  .nav-toggle {
    display: none; flex-direction: column; gap: 5px;
    background: none; border: none; cursor: pointer; padding: 4px;
  }
  .nav-toggle span {
    display: block; width: 24px; height: 1.5px; background: var(--brown-deep);
    transition: transform var(--transition), opacity var(--transition);
  }
  .nav-toggle.open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
  .nav-toggle.open span:nth-child(2) { opacity: 0; }
  .nav-toggle.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

  /* HERO */
  .hero {
    min-height: 100vh; display: flex; flex-direction: column;
    justify-content: center; align-items: center; text-align: center;
    padding: 9rem 2rem 6rem; position: relative; overflow: hidden;
    background:
      radial-gradient(ellipse 65% 55% at 50% 65%, rgba(201,150,58,0.13) 0%, transparent 70%),
      radial-gradient(ellipse 40% 40% at 80% 20%, rgba(160,98,62,0.07) 0%, transparent 60%),
      var(--cream);
  }
  .hero-bg-rings { position: absolute; inset: 0; pointer-events: none; }
  .ring { position: absolute; border-radius: 50%; border: 1px solid rgba(201,150,58,0.15); }
  .ring-1 { width: 500px; height: 500px; top: -100px; right: -120px; animation: slowSpin 60s linear infinite; }
  .ring-2 { width: 280px; height: 280px; bottom: 80px; left: -80px; animation: slowSpin 40s linear infinite reverse; }
  .ring-3 { width: 160px; height: 160px; top: 30%; right: 12%; border-style: dashed; animation: slowSpin 30s linear infinite; }
  @keyframes slowSpin { to { transform: rotate(360deg); } }
  .hero-content { position: relative; z-index: 1; max-width: 680px; }
  .hero-eyebrow {
    display: block; font-size: 0.7rem; letter-spacing: 0.28em; text-transform: uppercase;
    color: var(--gold); margin-bottom: 1.8rem;
  }
  .hero-headline {
    font-family: var(--font-display); font-size: clamp(3rem,7.5vw,6.5rem);
    font-weight: 300; font-style: italic; line-height: 1.05;
    color: var(--brown-deep); letter-spacing: -0.01em;
  }
  .hero-headline em { font-style: italic; color: var(--brown-light); }
  .hero-rule {
    width: 56px; height: 1px;
    background: linear-gradient(to right, transparent, var(--gold), transparent);
    margin: 2rem auto;
  }
  .hero-sub {
    font-size: 1rem; color: var(--text-muted);
    max-width: 420px; margin: 0 auto; line-height: 1.85;
  }
  .hero-actions {
    margin-top: 2.8rem; display: flex; gap: 1rem;
    justify-content: center; flex-wrap: wrap;
  }
  .hero-scroll-hint {
    position: absolute; bottom: 2.5rem; left: 50%; transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
    color: var(--text-muted); font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase;
  }
  .scroll-line {
    width: 1px; height: 40px;
    background: linear-gradient(to bottom, var(--gold), transparent);
    animation: scrollPulse 2s ease infinite;
  }
  @keyframes scrollPulse {
    0%, 100% { opacity: 0.4; transform: scaleY(1); }
    50% { opacity: 1; transform: scaleY(1.15); }
  }

  /* BUTTONS */
  .btn-primary {
    display: inline-block; padding: 0.85rem 2.4rem;
    background: var(--brown-deep); color: var(--gold-light);
    text-decoration: none; font-size: 0.75rem; font-weight: 500;
    letter-spacing: 0.18em; text-transform: uppercase;
    transition: background var(--transition), color var(--transition), transform var(--transition);
    border: 1px solid var(--brown-deep);
  }
  .btn-primary:hover { background: var(--gold); border-color: var(--gold); color: var(--brown-deep); transform: translateY(-2px); }
  .btn-ghost {
    display: inline-block; padding: 0.85rem 2.4rem;
    background: transparent; color: var(--brown-deep);
    text-decoration: none; font-size: 0.75rem; font-weight: 500;
    letter-spacing: 0.18em; text-transform: uppercase;
    border: 1px solid rgba(44,26,14,0.3);
    transition: border-color var(--transition), color var(--transition), transform var(--transition);
  }
  .btn-ghost:hover { border-color: var(--gold); color: var(--gold); transform: translateY(-2px); }

  /* REVEAL ANIMATIONS */
  .reveal-fade { opacity: 0; transition: opacity 0.8s ease 0.1s; }
  .reveal-up { opacity: 0; transform: translateY(24px); transition: opacity 0.8s ease, transform 0.8s ease; }
  .reveal-fade.loaded, .reveal-up.loaded { opacity: 1; transform: translateY(0); }
  .hero-eyebrow { transition-delay: 0.05s; }
  .hero-headline { transition-delay: 0.18s; }
  .hero-rule { transition-delay: 0.3s; }
  .hero-sub { transition-delay: 0.38s; }
  .hero-actions { transition-delay: 0.48s; }

  [data-reveal] { opacity: 0; transform: translateY(30px); transition: opacity 0.75s ease, transform 0.75s ease; }
  [data-reveal].in-view { opacity: 1; transform: translateY(0); }

  /* PRODUCTS */
  .products { padding: 7rem 4rem; background: var(--cream-warm); }
  .section-header { text-align: center; margin-bottom: 4rem; }
  .section-header .section-rule { margin: 1.5rem auto 0; }
  .product-container {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2.5rem; max-width: 860px; margin: 0 auto;
  }
  .product-card {
    background: var(--cream); border: 1px solid rgba(201,150,58,0.18);
    overflow: hidden; transition: transform var(--transition), box-shadow var(--transition);
    box-shadow: var(--shadow-sm);
  }
  .product-card:hover { transform: translateY(-8px); box-shadow: var(--shadow-lg); }
  .product-img-wrap { position: relative; overflow: hidden; height: 270px; }
  .product-img-wrap img {
    width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease;
  }
  .product-card:hover .product-img-wrap img { transform: scale(1.06); }
  .product-badge {
    position: absolute; top: 1rem; left: 1rem;
    background: var(--brown-deep); color: var(--gold-light);
    font-size: 0.62rem; font-weight: 500; letter-spacing: 0.16em;
    text-transform: uppercase; padding: 0.3rem 0.75rem;
  }
  .product-body { padding: 1.8rem 2rem 2rem; border-top: 1px solid rgba(201,150,58,0.2); }
  .product-meta { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 0.6rem; }
  .product-meta h3 {
    font-family: var(--font-display); font-size: 1.6rem;
    font-weight: 400; font-style: italic; color: var(--brown-deep);
  }
  .product-volume { font-size: 0.72rem; letter-spacing: 0.1em; color: var(--text-muted); }
  .product-desc { font-size: 0.88rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 1.4rem; }
  .product-footer { display: flex; align-items: center; justify-content: space-between; }
  .price { font-family: var(--font-display); font-size: 1.6rem; font-weight: 600; color: var(--gold); }
  .btn-card {
    display: inline-block; padding: 0.55rem 1.4rem;
    background: transparent; border: 1px solid var(--brown-deep); color: var(--brown-deep);
    text-decoration: none; font-size: 0.7rem; font-weight: 500;
    letter-spacing: 0.16em; text-transform: uppercase;
    transition: background var(--transition), color var(--transition); cursor: pointer;
  }
  .btn-card:hover { background: var(--brown-deep); color: var(--gold-light); }

  /* ORDER SECTION */
  .order-section { padding: 7rem 4rem; }
  .order-inner {
    max-width: 1060px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1.2fr; gap: 5rem; align-items: start;
  }
  .order-info p { color: var(--text-muted); line-height: 1.8; font-size: 0.95rem; margin-bottom: 2rem; }
  .order-perks { list-style: none; display: flex; flex-direction: column; gap: 0.75rem; }
  .order-perks li { display: flex; align-items: center; gap: 0.75rem; font-size: 0.88rem; color: var(--text-muted); }
  .perk-icon { font-size: 1.1rem; flex-shrink: 0; }
  .order-form-wrap {
    background: var(--cream-warm); border: 1px solid rgba(201,150,58,0.18);
    padding: 2.8rem; box-shadow: var(--shadow-sm);
  }
  .order-form { display: flex; flex-direction: column; gap: 1.5rem; }
  .form-row { display: grid; grid-template-columns: 1.4fr 1fr; gap: 1.2rem; }
  .form-group { display: flex; flex-direction: column; gap: 0.4rem; }
  .form-group label {
    font-size: 0.68rem; font-weight: 500; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--text-muted);
  }
  .req { color: var(--gold); }
  .form-group input, .form-group select, .form-group textarea {
    background: transparent; border: none;
    border-bottom: 1px solid rgba(107,58,34,0.25);
    padding: 0.65rem 0; font-family: var(--font-body); font-size: 0.95rem;
    font-weight: 300; color: var(--brown-deep); outline: none;
    transition: border-color var(--transition);
    -webkit-appearance: none; appearance: none; width: 100%;
  }
  .form-group select {
    cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23c9963a' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 2px center; padding-right: 1.5rem;
  }
  .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-bottom-color: var(--gold); }
  .form-group input::placeholder, .form-group textarea::placeholder { color: rgba(140,96,64,0.4); font-size: 0.88rem; }
  .form-group textarea { resize: vertical; min-height: 80px; line-height: 1.6; }
  .btn-submit {
    display: flex; align-items: center; justify-content: space-between; gap: 1rem;
    padding: 1rem 1.6rem; background: var(--brown-deep); color: var(--gold-light);
    border: none; font-family: var(--font-body); font-size: 0.75rem; font-weight: 500;
    letter-spacing: 0.18em; text-transform: uppercase; cursor: pointer;
    transition: background var(--transition), transform var(--transition); margin-top: 0.5rem;
  }
  .btn-submit:hover { background: var(--gold); color: var(--brown-deep); transform: translateY(-2px); }
  .btn-submit:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }
  .btn-icon { font-size: 1rem; transition: transform var(--transition); }
  .btn-submit:hover .btn-icon { transform: translateX(4px); }
  .form-status { font-size: 0.82rem; letter-spacing: 0.05em; min-height: 1.4em; padding: 0.2rem 0; white-space: pre-line; }
  .form-status.success { color: #4a7c59; }
  .form-status.error { color: #b94040; }

  /* CONTACT */
  .contact { background: var(--brown-deep); padding: 7rem 4rem; text-align: center; }
  .contact-inner { max-width: 600px; margin: 0 auto; }
  .contact p { color: rgba(232,196,122,0.65); font-size: 0.95rem; line-height: 1.8; max-width: 380px; margin: 0 auto 3rem; }
  .social-links { display: flex; gap: 1.5rem; justify-content: center; flex-wrap: wrap; }
  .social-link {
    display: flex; align-items: center; gap: 0.5rem;
    text-decoration: none; color: var(--gold-light); font-size: 0.75rem; font-weight: 400;
    letter-spacing: 0.15em; text-transform: uppercase; padding: 0.75rem 1.5rem;
    border: 1px solid rgba(201,150,58,0.25);
    transition: background var(--transition), border-color var(--transition), color var(--transition);
  }
  .social-link svg { width: 15px; height: 15px; flex-shrink: 0; }
  .social-link:hover { background: rgba(201,150,58,0.12); border-color: var(--gold); color: var(--white); }

  /* FOOTER */
  footer { background: #1a0f07; text-align: center; padding: 1.8rem 2rem; }
  footer p { font-size: 0.7rem; letter-spacing: 0.1em; color: rgba(232,196,122,0.3); }
  .footer-love { margin-top: 0.3rem; font-size: 0.65rem; }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    .order-inner { grid-template-columns: 1fr; gap: 3rem; }
    .order-form-wrap { padding: 2rem; }
  }
  @media (max-width: 720px) {
    .main-header { padding: 1rem 1.5rem; }
    nav {
      display: none; flex-direction: column; gap: 1.2rem;
      position: absolute; top: 100%; left: 0; right: 0;
      background: rgba(250,245,236,0.97); padding: 2rem 1.5rem;
      border-bottom: 1px solid rgba(201,150,58,0.2);
    }
    nav.open { display: flex; }
    .nav-toggle { display: flex; }
    .hero, .products, .order-section, .contact { padding: 5rem 1.5rem; }
    .form-row { grid-template-columns: 1fr; }
    .ring-1 { width: 300px; height: 300px; }
    .ring-2 { width: 160px; height: 160px; }
  }
  @media (max-width: 480px) {
    .hero-headline { font-size: 2.8rem; }
    .social-links { flex-direction: column; align-items: center; }
  }
`;

/* ── LOGO (base64 helper – we'll use the URL directly) ── */
const LOGO_URL = "https://upload.wikimedia.org/wikipedia/commons/1/14/Cassava_cake.jpg"; // fallback

/* ── REVEAL HOOK ── */
function useReveal(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("in-view"); obs.unobserve(el); } },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
}

function RevealDiv({ children, delay = 0, className = "", style = {} }) {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <div
      ref={ref}
      data-reveal
      className={className}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }}
    >
      {children}
    </div>
  );
}

/* ── MAIN COMPONENT ── */
export default function CassavaCakeApp() {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [heroLoaded, setHeroLoaded] = useState(false);

  // Form state
  const [form, setForm] = useState({ name: "", product: "", quantity: "", contact: "", message: "" });
  const [formStatus, setFormStatus] = useState({ msg: "", type: "" });
  const [submitting, setSubmitting] = useState(false);

  // Estimated total preview
  const prices = { "Loaf Pan (₱130)": 130, "Circle Pan (₱260)": 260 };
  const estimatedTotal = (prices[form.product] || 0) * (parseInt(form.quantity) || 0);

  useEffect(() => {
    // Inject CSS
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 80);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy
  useEffect(() => {
    const sections = ["home", "products", "order", "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.4 }
    );
    sections.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const header = document.querySelector(".main-header");
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight || 0);
    window.scrollTo({ top, behavior: "smooth" });
    setNavOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) { setFormStatus({ msg: "Please enter your name.", type: "error" }); return; }
    if (!form.product) { setFormStatus({ msg: "Please select a product.", type: "error" }); return; }
    if (!form.quantity || parseInt(form.quantity) < 1) { setFormStatus({ msg: "Please enter a valid quantity.", type: "error" }); return; }

    const qty = parseInt(form.quantity);
    const total = (prices[form.product] || 0) * qty;
    const summary = [
      `Name: ${form.name}`,
      `Product: ${form.product}`,
      `Quantity: ${qty}`,
      `Estimated Total: ₱${total.toLocaleString()}`,
      form.contact ? `Contact: ${form.contact}` : null,
      form.message ? `Note: ${form.message}` : null,
    ].filter(Boolean).join("\n");

    setSubmitting(true);
    setTimeout(() => {
      setFormStatus({ msg: `✓ Order received! We'll contact you soon.\n\n${summary}`, type: "success" });
      setForm({ name: "", product: "", quantity: "", contact: "", message: "" });
      setSubmitting(false);
    }, 1400);
  };

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "products", label: "Products" },
    { id: "order", label: "Order" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <>
      {/* HEADER */}
      <header className={`main-header${scrolled ? " scrolled" : ""}`}>
        <div className="logo">
          <div className="logo-emblem">
            <img
              src="/Logo.jpg"
              alt="3R's Logo"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>
          <div className="logo-text">
            <span className="logo-name">3R's</span>
            <span className="logo-tagline">Creamy Cassava Cake</span>
          </div>
        </div>

        <nav className={navOpen ? "open" : ""}>
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={activeSection === l.id ? "nav-active" : ""}
              onClick={(e) => { e.preventDefault(); scrollTo(l.id); }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          className={`nav-toggle${navOpen ? " open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={navOpen}
          onClick={() => setNavOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-bg-rings">
          <div className="ring-1" />
          <div className="ring-2" />
          <div className="ring-3" />
        </div>
        <div className="hero-content">
          <p className={`hero-eyebrow reveal-fade${heroLoaded ? " loaded" : ""}`}>
            Homemade · Artisan · Filipino
          </p>
          <h2 className={`hero-headline reveal-up${heroLoaded ? " loaded" : ""}`}>
            Lightly sweetened,<br /><em>purely delicious</em>
          </h2>
          <div className={`hero-rule reveal-fade${heroLoaded ? " loaded" : ""}`} />
          <p className={`hero-sub reveal-up${heroLoaded ? " loaded" : ""}`}>
            Experience the rich, creamy taste of our homemade Cassava Cake — crafted with love, one pan at a time.
          </p>
          <div className={`hero-actions reveal-up${heroLoaded ? " loaded" : ""}`}>
            <a href="#order" className="btn-primary" onClick={(e) => { e.preventDefault(); scrollTo("order"); }}>
              Order Now
            </a>
            <a href="#products" className="btn-ghost" onClick={(e) => { e.preventDefault(); scrollTo("products"); }}>
              View Products
            </a>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="products">
        <div className="section-header">
          <span className="section-eyebrow">What We Offer</span>
          <h2 className="section-title">Our Main Products</h2>
          <div className="section-rule" style={{ margin: "1.5rem auto 0" }} />
        </div>
        <div className="product-container">
          {[
            {
              img: "cassava-cake.jpg",
              fallback: "https://placehold.co/600x420/c9963a/faf5ec?text=Loaf+Pan",
              badge: "Bestseller",
              name: "Loaf Pan",
              volume: "670 ml",
              desc: "Perfect for small gatherings — soft, golden, and irresistibly creamy.",
              price: "₱130.00",
              delay: 0,
            },
            {
              img: "cassava-cake2.jpg",
              fallback: "https://placehold.co/600x420/8b4f2e/faf5ec?text=Circle+Pan",
              badge: "Family Size",
              name: "Circle Pan",
              volume: "1200 ml",
              desc: "Ideal for celebrations — a full round of warmth and rich cassava flavor.",
              price: "₱260.00",
              delay: 150,
            },
          ].map((p) => (
            <RevealDiv key={p.name} delay={p.delay} className="product-card">
              <div className="product-img-wrap">
                <img
                  src={p.img}
                  alt={p.name}
                  onError={(e) => { e.currentTarget.src = p.fallback; }}
                />
                <div className="product-badge">{p.badge}</div>
              </div>
              <div className="product-body">
                <div className="product-meta">
                  <h3>{p.name}</h3>
                  <span className="product-volume">{p.volume}</span>
                </div>
                <p className="product-desc">{p.desc}</p>
                <div className="product-footer">
                  <span className="price">{p.price}</span>
                  <a
                    href="#order"
                    className="btn-card"
                    onClick={(e) => { e.preventDefault(); scrollTo("order"); }}
                  >
                    Order
                  </a>
                </div>
              </div>
            </RevealDiv>
          ))}
        </div>
      </section>

      {/* ORDER SECTION */}
      <section id="order" className="order-section">
        <div className="order-inner">
          <RevealDiv className="order-info">
            <span className="section-eyebrow">Ready to taste?</span>
            <h2 className="section-title">Place an Order</h2>
            <div className="section-rule" />
            <p>Fill out the form and we'll get back to you as soon as possible. We bake fresh — so every order is made with care.</p>
            <ul className="order-perks">
              <li><span className="perk-icon">🍰</span> Freshly baked per order</li>
              <li><span className="perk-icon">📦</span> Carefully packaged</li>
              <li><span className="perk-icon">💬</span> We reply within 24 hours</li>
            </ul>
          </RevealDiv>

          <RevealDiv delay={100} className="order-form-wrap">
            <form className="order-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label>Your Name <span className="req">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. Maria Santos"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Product <span className="req">*</span></label>
                  <select
                    value={form.product}
                    onChange={(e) => setForm((f) => ({ ...f, product: e.target.value }))}
                  >
                    <option value="">— Select a product —</option>
                    <option value="Loaf Pan (₱130)">Loaf Pan — ₱130</option>
                    <option value="Circle Pan (₱260)">Circle Pan — ₱260</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Quantity <span className="req">*</span></label>
                  <input
                    type="number"
                    min="1"
                    max="99"
                    placeholder="1"
                    value={form.quantity}
                    onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Contact Number</label>
                <input
                  type="tel"
                  placeholder="e.g. 09XX XXX XXXX"
                  value={form.contact}
                  onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Special Requests</label>
                <textarea
                  rows="3"
                  placeholder="Any special instructions? (optional)"
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </div>

              {/* Live total preview */}
              {estimatedTotal > 0 && !formStatus.msg && (
                <div className="form-status success">
                  Estimated total: ₱{estimatedTotal.toLocaleString()}
                </div>
              )}

              <button type="submit" className="btn-submit" disabled={submitting}>
                <span>{submitting ? "Sending…" : "Send My Order"}</span>
                <span className="btn-icon">→</span>
              </button>

              {formStatus.msg && (
                <div className={`form-status ${formStatus.type}`} role="alert">
                  {formStatus.msg}
                </div>
              )}
            </form>
          </RevealDiv>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="contact-inner">
          <span className="section-eyebrow light">Get in Touch</span>
          <h2 className="section-title light">Contact Us</h2>
          <div className="section-rule light" />
          <p>Order now or message us on social media. We'd love to hear from you!</p>
          <div className="social-links">
            <a href="https://facebook.com/daniel.torres.959682" target="_blank" rel="noopener" className="social-link">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
              Facebook
            </a>
            <a href="https://instagram.com/yourpage" target="_blank" rel="noopener" className="social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener" className="social-link">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.089.538 4.05 1.476 5.757L0 24l6.42-1.449C8.091 23.48 10.012 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.869 0-3.62-.498-5.13-1.37l-.369-.218-3.813.861.876-3.726-.24-.383C2.508 15.626 2 13.873 2 12 2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 3R's Creamy Cassava Cake &nbsp;|&nbsp; All Rights Reserved</p>
        <p className="footer-love">Made with 🍰 in the Philippines</p>
      </footer>
    </>
  );
}
