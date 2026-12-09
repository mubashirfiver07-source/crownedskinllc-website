import { useEffect, useRef, useState } from "react";
import { COMPANY, MARKETS, STEPS, PACKAGES, FAQ, BOT } from "./config.js";
import Logo from "./Logo.jsx";
import PolicyPage, { POLICIES } from "./Policies.jsx";

/* Hero picture: a seller dashboard with four marketplace channels */
function Dashboard() {
  const bars = [38, 52, 47, 64, 58, 76, 71, 88, 84, 97];
  return (
    <div className="dash" aria-hidden="true">
      <div className="dash-top"><span /><span /><span /><b>Seller overview</b></div>
      <div className="dash-chs">
        {MARKETS.map((m) => (
          <div key={m.key} className={`ch ${m.key === "tiktok" ? "hot" : ""}`}>
            <small>{m.name}</small><i />
          </div>
        ))}
      </div>
      <div className="dash-chart">
        {bars.map((h, i) => <div key={i} style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }} />)}
      </div>
      <div className="dash-rows">
        {["Listings optimized", "Ads running", "Orders synced"].map((t) => (
          <div key={t}><span className="dot" />{t}<em>✓</em></div>
        ))}
      </div>
    </div>
  );
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ me: false, t: `Hi! I'm the ${COMPANY.short} assistant. Ask about services, pricing or setup time.` }]);
  const [val, setVal] = useState("");
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);

  const reply = (q) => {
    const s = q.toLowerCase();
    const hit = BOT.find((b) => b.k.some((k) => s.includes(k)));
    return hit ? hit.a : "Good question. Leave your details in the contact form and our team will get back to you within one business day.";
  };
  const send = (text) => {
    const q = (text ?? val).trim();
    if (!q) return;
    setMsgs((m) => [...m, { me: true, t: q }]);
    setVal("");
    setTimeout(() => setMsgs((m) => [...m, { me: false, t: reply(q) }]), 450);
  };

  return (
    <>
      <button className="bot-fab" onClick={() => setOpen(!open)} aria-label="Open chat">
        {open ? "×" : "Chat"}
      </button>
      {open && (
        <div className="bot">
          <div className="bot-head"><b>{COMPANY.short}</b><small>Usually replies instantly</small></div>
          <div className="bot-body">
            {msgs.map((m, i) => <p key={i} className={m.me ? "me" : ""}>{m.t}</p>)}
            <div ref={end} />
          </div>
          <div className="bot-quick">
            {["Pricing", "TikTok Shop", "Amazon", "Setup time"].map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}
          </div>
          <form className="bot-in" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Type a message" />
            <button>Send</button>
          </form>
        </div>
      )}
    </>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", market: "TikTok Shop", msg: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  if (sent) return (
    <div className="sent">
      <h3>Thanks, {form.name.split(" ")[0] || "there"}.</h3>
      <p>Your enquiry is ready. To make sure it reaches us, also email <b>{COMPANY.email}</b>. The form isn't connected to an inbox yet.</p>
      <button className="btn" onClick={() => setSent(false)}>Send another</button>
    </div>
  );
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <label>Name<input required value={form.name} onChange={set("name")} /></label>
      <label>Email<input required type="email" value={form.email} onChange={set("email")} /></label>
      <label>Marketplace
        <select value={form.market} onChange={set("market")}>
          {MARKETS.map((m) => <option key={m.key}>{m.name}</option>)}
          <option>More than one</option>
        </select>
      </label>
      <label className="full">What do you sell, and what do you need?<textarea rows="4" value={form.msg} onChange={set("msg")} /></label>
      <button className="btn full">Request a free audit</button>
    </form>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [hash, setHash] = useState(() => location.hash.slice(1));
  useEffect(() => {
    const on = () => {
      const h = location.hash.slice(1);
      setHash(h);
      if (POLICIES[h]) window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  const policy = POLICIES[hash] ? hash : null;
  const home = (h) => (policy ? `#top` : h);
  const links = [["About", "#about"], ["Services", "#services"], ["Process", "#process"], ["Pricing", "#pricing"], ["FAQ", "#faq"], ["Contact", "#contact"]];

  return (
    <>
      <header className="header">
        <Logo />
        <nav className={menu ? "open" : ""}>
          {links.map(([t, h]) => <a key={h} href={policy ? "#top" : h} onClick={() => { setMenu(false); if (policy) setTimeout(() => document.querySelector(h)?.scrollIntoView(), 50); }}>{t}</a>)}
        </nav>
        <a href="#contact" className="btn sm hide-sm">Free audit</a>
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
      </header>

      {policy ? <PolicyPage id={policy} /> : <main id="top">
        <section className="hero band">
          <div>
            <p className="kicker">{COMPANY.tagline}</p>
            <h1>We launch and run your store on <mark>TikTok Shop</mark>, Amazon, Walmart and eBay.</h1>
            <p className="lead">Account setup, listings, ads and day-to-day management. One team for every marketplace you sell on.</p>
            <div className="cta">
              <a href="#contact" className="btn">Get a free audit</a>
              <a href="#pricing" className="btn ghost">See pricing</a>
            </div>
          </div>
          <Dashboard />
        </section>

        <section className="strip">
          {MARKETS.map((m) => <span key={m.key}>{m.name}</span>)}
        </section>

        <section className="band" id="services">
          <h2>Services by marketplace</h2>
          <div className="svc">
            {MARKETS.map((m) => (
              <article key={m.key} className={m.key === "tiktok" ? "feat" : ""}>
                <h3>{m.name}</h3>
                <p>{m.blurb}</p>
                <ul>{m.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="band about" id="about">
          <div className="about-copy">
            <p className="kicker dark-k">About us</p>
            <h2>A US e-commerce company that runs marketplace stores for sellers</h2>
            <p>{COMPANY.name} is a {COMPANY.state} limited liability company that helps brands and sellers launch and grow on TikTok Shop, Amazon, Walmart and eBay. We set up seller accounts, build listings that convert, run ads and handle the day-to-day work, so you can focus on your products.</p>
            <p>We work with new sellers getting their first store approved and with existing sellers who want to expand to more marketplaces. Every client gets a clear plan, honest advice about what each marketplace requires, and a weekly report on how the store is doing.</p>
            <div className="values">
              <div><h3>Honest</h3><p>We tell you what each marketplace requires and never promise results we can't control.</p></div>
              <div><h3>Hands-on</h3><p>We do the work ourselves: listings, ads, catalogue and orders.</p></div>
              <div><h3>Compliant</h3><p>We follow each platform's policies, so your accounts stay healthy.</p></div>
            </div>
          </div>
          <aside className="facts" aria-label="Company details">
            <h3>Company details</h3>
            <dl>
              <div><dt>Legal name</dt><dd>{COMPANY.name}</dd></div>
              <div><dt>Entity type</dt><dd>{COMPANY.entity}</dd></div>
              <div><dt>State of formation</dt><dd>{COMPANY.state}, USA</dd></div>
              <div><dt>Formed</dt><dd>{COMPANY.formed}</dd></div>
              <div><dt>NM SOS file number</dt><dd>{COMPANY.fileNumber}</dd></div>
              <div><dt>Founder &amp; member</dt><dd>{COMPANY.founder}</dd></div>
              <div><dt>Business</dt><dd>E-commerce marketplace services</dd></div>
              <div><dt>Address</dt><dd>{COMPANY.address}</dd></div>
              <div><dt>Phone</dt><dd><a href="tel:+16592290420">{COMPANY.phone}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></dd></div>
            </dl>
          </aside>
        </section>

        <section className="band dark" id="process">
          <h2>How we work</h2>
          <ol className="steps">
            {STEPS.map(([t, d], i) => (
              <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </section>

        <section className="band" id="pricing">
          <h2>Pricing</h2>
          <p className="sub">Starting prices. Your final quote depends on how many products and channels you have.</p>
          <div className="plans">
            {PACKAGES.map((p) => (
              <article key={p.name} className={p.featured ? "plan feat" : "plan"}>
                <small>{p.note}</small>
                <h3>{p.name}</h3>
                <div className="amt">{p.price}<span>{p.period}</span></div>
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <a href="#contact" className={p.featured ? "btn" : "btn ghost"}>Choose {p.name}</a>
              </article>
            ))}
          </div>
        </section>

        <section className="band soft" id="faq">
          <h2>Questions</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>

        <section className="band contact" id="contact">
          <div>
            <h2>Tell us about your store</h2>
            <p className="sub">We reply within one business day with a short audit and a recommended plan.</p>
            <p className="info"><b>Email</b><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
            <p className="info"><b>Phone</b><a href="tel:+16592290420">{COMPANY.phone}</a></p>
            <p className="info"><b>Address</b>{COMPANY.address}</p>
          </div>
          <Contact />
        </section>
      </main>}

      <footer className="footer band">
        <div>
          <Logo />
          <p>A {COMPANY.state} limited liability company providing e-commerce marketplace services.</p>
        </div>
        <div className="fcol">
          <h4>Company</h4>
          {links.map(([t, h]) => <a key={h} href={home(h)}>{t}</a>)}
        </div>
        <div className="fcol">
          <h4>Legal</h4>
          {Object.entries(POLICIES).map(([k, v]) => <a key={k} href={`#${k}`}>{v.title}</a>)}
        </div>
        <address className="fcol fcontact">
          <h4>Contact</h4>
          <a href="tel:+16592290420"><span>Phone</span>{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`}><span>Email</span>{COMPANY.email}</a>
          <p><span>Address</span>{COMPANY.address}</p>
          <a href={`https://${COMPANY.domain}`}><span>Website</span>{COMPANY.domain}</a>
        </address>
        <div className="legal">
          © {new Date().getFullYear()} {COMPANY.name} · {COMPANY.domain}
          <br />TikTok, Amazon, Walmart and eBay are trademarks of their respective owners. {COMPANY.name} is an independent service provider and is not affiliated with them.
        </div>
      </footer>

      <Chatbot />
    </>
  );
}
