import React, { useState, useEffect, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import artisanVideo from "./assets/artisan.mp4";

/* ---------- SECTION ---------- */
const Section = memo(({ id, active, children }) => (
  <AnimatePresence mode="wait">
    {active && (
      <motion.section
        key={id}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -40 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="section"
      >
        {children}
      </motion.section>
    )}
  </AnimatePresence>
));

/* ---------- CARD ---------- */
const Card = ({ img, title, text }) => (
  <motion.div
    className="card"
    whileHover={{ y: -8, scale: 1.02 }}
    transition={{ duration: 0.3 }}
  >
    {img && <img src={img} alt={title} />}
    <h3>{title}</h3>
    <p>{text}</p>
  </motion.div>
);

export default function App() {
  const [section, setSection] = useState("home");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  const navItems = ["home", "intro", "products", "process", "about", "why"];

  return (
    <>
      {/* ---------- STYLES ---------- */}
      <style>{`
        * { box-sizing: border-box; }

        body {
          margin: 0;
          font-family: system-ui, sans-serif;
          background: #f3efe9;
          color: #2c2c2c;
        }

        body.dark {
          background: #121212;
          color: white;
        }

        nav {
          position: fixed;
          top: 0;
          width: 100%;
          height: 70px;
          background: #4e342e;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 40px;
          z-index: 1000;
        }

        .brand {
          color: white;
          font-weight: 800;
          letter-spacing: 2px;
          border: 2px dashed white;
          padding: 6px 14px;
        }

        .menu {
          display: flex;
          gap: 16px;
          list-style: none;
        }

        .menu li {
          color: white;
          padding: 6px 14px;
          border-radius: 999px;
          cursor: pointer;
          font-size: 0.9rem;
        }

        .menu li.active {
          background: white;
          color: #4e342e;
        }

        .toggle {
          background: transparent;
          border: 1px solid white;
          color: white;
          padding: 6px 10px;
          border-radius: 6px;
          cursor: pointer;
        }

        .section {
          min-height: 100vh;
          padding: 110px 60px 80px;
        }

        /* ---------- HERO ---------- */
        .hero {
          position: relative;
          height: calc(100vh - 70px);
          border-radius: 28px;
          overflow: hidden;
        }

        .hero video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
          padding: 40px;
        }

        .overlay h1 {
          font-size: clamp(3rem, 5vw, 4.5rem);
          margin-bottom: 20px;
        }

        .overlay p {
          max-width: 760px;
          font-size: 1.25rem;
          line-height: 1.7;
        }

        h1 {
          font-size: 2.7rem;
          margin-bottom: 16px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 36px;
          margin-top: 40px;
        }

        .card {
          background: white;
          border-radius: 26px;
          overflow: hidden;
          box-shadow: 0 25px 60px rgba(0,0,0,0.18);
          padding-bottom: 20px;
        }

        body.dark .card {
          background: #1e1e1e;
        }

        .card img {
          width: 100%;
          height: 220px;
          object-fit: cover;
        }

        .card h3 {
          padding: 20px 24px 8px;
          margin: 0;
        }

        .card p {
          padding: 0 24px;
          line-height: 1.7;
        }

        footer {
          background: #4e342e;
          color: white;
          padding: 30px;
          text-align: center;
        }

        @media (max-width: 768px) {
          .section { padding: 100px 24px; }
          .menu { display: none; }
        }
      `}</style>

      {/* ---------- NAV ---------- */}
      <nav>
        <div className="brand">STONECRAFT</div>
        <ul className="menu">
          {navItems.map(item => (
            <li
              key={item}
              className={section === item ? "active" : ""}
              onClick={() => setSection(item)}
            >
              {item.toUpperCase()}
            </li>
          ))}
        </ul>
        <button className="toggle" onClick={() => setDark(!dark)}>
          {dark ? "☀" : "🌙"}
        </button>
      </nav>

      {/* ---------- HOME ---------- */}
      <Section id="home" active={section === "home"}>
        <div className="hero">
          <video src={artisanVideo} autoPlay muted loop playsInline />
          <div className="overlay">
            <div>
              <h1>Crafted by Human Hands</h1>
              <p>
                Premium stone cookware shaped by master artisans using
                centuries-old traditions. No factories. No shortcuts.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- INTRO ---------- */}
      <Section id="intro" active={section === "intro"}>
        <h1>A Legacy Carved in Stone</h1>
        <div className="grid">
          <Card
            img="https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2"
            title="Ancient Origins"
            text="Stone cookware formed the heart of traditional Indian kitchens for centuries."
          />
          <Card
            img="https://images.unsplash.com/photo-1615874959474-d609969a20ed"
            title="Passed Through Generations"
            text="Skills transferred through observation, patience, and repetition."
          />
          <Card
            img="https://images.unsplash.com/photo-1598514983318-2f64f8f4796c"
            title="Living Craft"
            text="A tradition preserved for modern kitchens."
          />
        </div>
      </Section>

      {/* ---------- PRODUCTS ---------- */}
      <Section id="products" active={section === "products"}>
        <h1>Our Collection</h1>
        <div className="grid">
          <Card
            img="https://images.unsplash.com/photo-1601050690597-df0568f70950"
            title="Stone Cooking Pots"
            text="Slow simmering for deep flavor and nutrition."
          />
          <Card
            img="https://images.unsplash.com/photo-1625941108774-1e2f0f6f8c6b"
            title="Traditional Tawas"
            text="Perfect for rotis, dosas, and flatbreads."
          />
          <Card
            img="https://images.unsplash.com/photo-1600180758890-6b94519a8ba6"
            title="Mortar & Pestle"
            text="Unlock natural oils and aromas."
          />
        </div>
      </Section>

      {/* ---------- PROCESS ---------- */}
      <Section id="process" active={section === "process"}>
        <h1>The Making Process</h1>
        <div className="grid">
          <Card img="https://images.unsplash.com/photo-1601071909512-f1e9a6c81b77" title="Stone Selection" text="Chosen by density and sound." />
          <Card img="https://images.unsplash.com/photo-1581092919535-7146f9fa8f12" title="Hand Shaping" text="Each piece carved manually." />
          <Card img="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d" title="Fire Curing" text="Extended heat treatment for strength." />
        </div>
      </Section>

      {/* ---------- ABOUT ---------- */}
      <Section id="about" active={section === "about"}>
        <h1>About StoneCraft</h1>
        <div className="grid">
          <Card
            img="https://images.unsplash.com/photo-1600181958618-74d7b1d9f12b"
            title="Artisan Communities"
            text="We work directly with rural artisan clusters across India."
          />
          <Card
            img="https://images.unsplash.com/photo-1529156069898-49953e39b3ac"
            title="Fair & Sustainable"
            text="Fair wages, safe working conditions, and continuity."
          />
        </div>
      </Section>

      {/* ---------- WHY ---------- */}
      <Section id="why" active={section === "why"}>
        <h1>Why Choose StoneCraft?</h1>
        <div className="grid">
          <Card title="Natural & Safe" text="No chemicals. No coatings." />
          <Card title="Superior Cooking" text="Even heat and rich flavor." />
          <Card title="Long-Term Value" text="Built to last generations." />
          <Card title="Cultural Respect" text="Preserving endangered skills." />
        </div>
      </Section>

      <footer>© 2025 StoneCraft — Handmade. Honest. Timeless.</footer>
    </>
  );
}
