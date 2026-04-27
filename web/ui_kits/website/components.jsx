/* @jsx React.createElement */
/* eslint-disable */

// ===== Header =====
function SiteHeader({ route, setRoute }) {
  const items = [
    { k: 'home', label: 'Accueil' },
    { k: 'show', label: 'Spectacle' },
    { k: 'contact', label: 'Contact' },
  ];
  return (
    <header style={hdr.wrap}>
      <a style={hdr.brand} onClick={() => setRoute('home')}>
        À L'ombre<br/>des vivants
      </a>
      <nav style={hdr.nav}>
        {items.map(i => (
          <a key={i.k} onClick={() => setRoute(i.k)} style={{
            ...hdr.link,
            ...(route === i.k ? hdr.linkActive : null),
          }}>{i.label}</a>
        ))}
      </nav>
    </header>
  );
}
const hdr = {
  wrap: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '28px 48px', borderBottom: '1px solid #0a0a0a', background: '#fff' },
  brand: { fontFamily: "'Oswald',sans-serif", fontWeight: 700, fontSize: 20, lineHeight: 0.95, textTransform: 'uppercase', letterSpacing: '-0.02em', color: '#0a0a0a', cursor: 'pointer', textDecoration: 'none' },
  nav: { display: 'flex', gap: 28 },
  link: { fontFamily: "'Cabin',sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#0a0a0a', cursor: 'pointer', textDecoration: 'none', paddingBottom: 4, borderBottom: '1px solid transparent' },
  linkActive: { borderBottomColor: '#0a0a0a' },
};

// ===== Marquee =====
function Marquee({ text = "À L'ombre des vivants" }) {
  const items = Array.from({ length: 8 }).map((_, i) => <span key={i} style={{ paddingRight: 56, color: i % 2 ? '#e5e5e5' : '#0a0a0a' }}>{text}</span>);
  return (
    <div style={{ borderTop: '1px solid #0a0a0a', borderBottom: '1px solid #0a0a0a', padding: '22px 0', overflow: 'hidden', whiteSpace: 'nowrap', background: '#fff' }}>
      <div style={{ display: 'inline-block', animation: 'advScroll 30s linear infinite', fontFamily: "'Oswald',sans-serif", fontWeight: 600, fontSize: 56, letterSpacing: '-0.01em', textTransform: 'uppercase' }}>
        {items}{items}
      </div>
    </div>
  );
}

// ===== Status dot =====
function StatusDot({ label = 'Disponible' }) {
  return (
    <p style={{ display: 'flex', alignItems: 'center', gap: 12, margin: 0, fontFamily: "'Cabin',sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#0a0a0a' }}>
      <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e', animation: 'advPulse 2.4s cubic-bezier(.4,0,.2,1) infinite', display: 'inline-block' }} />
      {label}
    </p>
  );
}

// ===== Button =====
function Button({ children, variant = 'primary', as = 'button', href, onClick }) {
  const base = { display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: "'Cabin',sans-serif", fontSize: 15, fontWeight: 600, padding: '12px 22px', borderRadius: 4, cursor: 'pointer', textDecoration: 'none', transition: 'background .2s, color .2s, border-color .2s', border: '1px solid transparent' };
  const variants = {
    primary: { background: '#0a0a0a', color: '#fff', borderColor: '#0a0a0a' },
    secondary: { background: 'transparent', color: '#0a0a0a', borderColor: '#0a0a0a' },
    ghost: { background: 'transparent', color: '#0a0a0a' },
  };
  const Tag = as;
  return <Tag href={href} onClick={onClick} style={{ ...base, ...variants[variant] }}>{children}</Tag>;
}

// ===== Show Card =====
function ShowCard({ eyebrow, title, subtitle, tone = 1, onClick }) {
  const tones = [
    'linear-gradient(135deg,#0a0a0a 0%,#262626 60%,#525252 100%)',
    'linear-gradient(135deg,#171717 0%,#404040 60%,#737373 100%)',
    'linear-gradient(135deg,#262626 0%,#525252 60%,#a3a3a3 100%)',
  ];
  return (
    <a onClick={onClick} style={{ display: 'block', textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}>
      <div style={{ aspectRatio: '3/4', background: tones[tone % tones.length], marginBottom: 18 }} />
      <p style={{ fontFamily: "'Cabin',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#525252', margin: '0 0 8px' }}>{eyebrow}</p>
      <h3 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 600, fontSize: 30, textTransform: 'uppercase', letterSpacing: '-0.01em', margin: '0 0 8px', lineHeight: 0.95 }} dangerouslySetInnerHTML={{ __html: title }} />
      <p style={{ fontFamily: "'Cabin',sans-serif", fontSize: 15, color: '#525252', margin: 0 }}>{subtitle}</p>
    </a>
  );
}

// ===== Date row =====
function DateRow({ date, venue, link }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '16px 32px', padding: '18px 0', borderBottom: '1px solid #0a0a0a', fontFamily: "'Cabin',sans-serif", fontSize: 16, alignItems: 'baseline' }}>
      <strong style={{ fontWeight: 600 }}>{date}</strong>
      <span style={{ color: '#525252' }}>{venue}</span>
      {link ? <a href="#" style={{ color: '#0a0a0a', textDecoration: 'underline' }}>Réserver</a> : <span style={{ color: '#a3a3a3' }}>—</span>}
    </div>
  );
}

// ===== Credits =====
function Credit({ label, names }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <p style={{ fontFamily: "'Cabin',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', margin: '0 0 4px' }}>{label}</p>
      <p style={{ fontFamily: "'Cabin',sans-serif", fontSize: 16, margin: 0, lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: names }} />
    </div>
  );
}

// ===== Footer =====
function SiteFooter() {
  return (
    <footer style={{ borderTop: '1px solid #0a0a0a', padding: '40px 48px', marginTop: 80, background: '#fff', display: 'grid', gridTemplateColumns: '1fr auto', gap: 24, alignItems: 'end' }}>
      <div>
        <p style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 600, fontSize: 18, textTransform: 'uppercase', letterSpacing: '-0.01em', margin: '0 0 6px' }}>À L'ombre des vivants</p>
        <p style={{ fontFamily: "'Cabin',sans-serif", fontSize: 13, color: '#525252', margin: 0 }}>cieaodv@gmail.com · 105 rue Jules Ferry, 93170 Bagnolet</p>
      </div>
      <p style={{ fontFamily: "'Cabin',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#525252', margin: 0 }}>@a_lombre_des_vivants</p>
    </footer>
  );
}

Object.assign(window, { SiteHeader, Marquee, StatusDot, Button, ShowCard, DateRow, Credit, SiteFooter });
