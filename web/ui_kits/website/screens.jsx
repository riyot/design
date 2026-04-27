/* @jsx React.createElement */
/* eslint-disable */

function HomeScreen({ setRoute }) {
  return (
    <div>
      <Marquee text="À L'ombre des vivants" />
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 48px 24px' }}>
        <p style={{ fontFamily: "'Cabin',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#525252', margin: '0 0 12px' }}>Compagnie · Bagnolet</p>
        <h1 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 600, fontSize: 72, lineHeight: 1, letterSpacing: '-0.03em', textTransform: 'uppercase', margin: '0 0 28px', maxWidth: 900 }}>
          Une dramaturgie qui habite la langue<br/>et brise les frontières
        </h1>
        <p style={{ fontFamily: "'Cabin',sans-serif", fontSize: 20, lineHeight: 1.4, maxWidth: 640, margin: 0, color: '#0a0a0a' }}>
          Nous écrivons pour habiter la langue, pas pour la figer. Opéras urbains, traductions inédites, résistance culturelle depuis le 93.
        </p>
      </section>
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 48px 32px' }}>
        <p style={{ fontFamily: "'Cabin',sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', margin: '0 0 32px', borderTop: '1px solid #0a0a0a', paddingTop: 22 }}>Nos créations</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 36 }}>
          <ShowCard onClick={() => setRoute('show')} eyebrow="Création · 2026" title="The Beatification<br/>of Area Boy" subtitle="Opéra urbain d'après Wole Soyinka" tone={0} />
          <ShowCard eyebrow="En tournée · 2025" title="Fragments<br/>de Fanon" subtitle="Lecture-performance sur Frantz Fanon" tone={1} />
          <ShowCard eyebrow="Archive · 2023" title="Les Rues<br/>qui parlent" subtitle="Dérive théâtrale, quartiers populaires" tone={2} />
        </div>
      </section>
    </div>
  );
}

function ShowScreen({ setRoute }) {
  return (
    <div>
      <div style={{ height: '55vh', minHeight: 380, background: 'linear-gradient(135deg,#0a0a0a 0%,#262626 60%,#525252 100%)', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', pointerEvents: 'none' }}>
          <button style={{ pointerEvents: 'auto', background: 'transparent', border: 0, color: '#fff', fontSize: 40, cursor: 'pointer', opacity: 0.7 }}>‹</button>
          <button style={{ pointerEvents: 'auto', background: 'transparent', border: 0, color: '#fff', fontSize: 40, cursor: 'pointer', opacity: 0.7 }}>›</button>
        </div>
      </div>
      <Marquee text="The Beatification" />
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 48px' }}>
        <blockquote style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 500, fontSize: 40, lineHeight: 1.15, textTransform: 'uppercase', letterSpacing: '-0.01em', maxWidth: 900, margin: '0 0 64px' }}>
          « Une humanité, c'est le monde en entier, toutes les cultures ont besoin les unes des autres pour ne pas s'essouffler. »
          <cite style={{ display: 'block', marginTop: 16, fontFamily: "'Cabin',sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#525252', fontStyle: 'normal' }}>Philippe Descola</cite>
        </blockquote>

        <div style={{ fontFamily: "'Cabin',sans-serif", fontSize: 18, lineHeight: 1.65, maxWidth: 640, margin: '0 0 48px' }}>
          <p style={{ margin: '0 0 16px' }}>Ce projet porte la <strong>première traduction et mise en scène en français</strong> de l'œuvre de Wole Soyinka, Prix Nobel de littérature : <em>The Beatification of Area Boy</em>. Pensé comme un <strong>opéra urbain</strong>, ce spectacle brise les frontières entre la scène et l'espace public pour faire résonner la vitalité des rues de Lagos avec celle des quartiers populaires français.</p>
          <p style={{ margin: 0 }}>La question de la traduction de cette langue originale — un entrelacs d'anglais, de pidgin nigérian et de Yoruba — a ouvert de longues tribulations philosophiques. L'ambition est de sortir d'une langue théâtrale figée pour embrasser une oralité contemporaine et percutante.</p>
        </div>

        <Button variant="secondary">Dossier artistique <span>↗</span></Button>

        <div style={{ maxWidth: 640, margin: '72px auto 64px' }}>
          <p style={{ textAlign: 'center', fontFamily: "'Cabin',sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', margin: '0 0 18px' }}>Les dates</p>
          <div style={{ borderTop: '1px solid #0a0a0a' }}>
            <DateRow date="5, 6 & 7 mai 2026" venue="L'Atelier du plateau (75)" link />
            <DateRow date="7 & 8 novembre 2025" venue="Lilas en Scène (93)" />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 64, marginTop: 64 }}>
          <div style={{ aspectRatio: '16/9', background: '#171717', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: "'Cabin',sans-serif", fontSize: 14, letterSpacing: '0.12em' }}>▶ VIDÉO TEASER</div>
          <div>
            <Credit label="Traduction" names="Norma Suzanne" />
            <Credit label="Mise en scène" names="Norma Suzanne<br/>Marion Suzanne<br/>Isham Conrath" />
            <Credit label="Scénographie" names="Marion Suzanne" />
            <Credit label="Comédien·ne·s" names="Antoine Cailloux<br/>Isham Conrath<br/>Mandiaba Doumbia<br/>Chloé Lecerf<br/>Bless Lukombo" />
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactScreen() {
  const [toast, setToast] = React.useState('');
  const copy = (txt, msg) => {
    if (navigator.clipboard) navigator.clipboard.writeText(txt);
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  };
  return (
    <section style={{ maxWidth: 900, margin: '80px auto', padding: '0 48px', fontFamily: "'Cabin',sans-serif" }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <StatusDot />
      </div>
      <hr style={{ border: 0, borderTop: '1px solid #0a0a0a', margin: '0 0 56px' }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64 }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', margin: '0 0 24px' }}>Contact</p>
          <div style={{ display: 'flex', gap: 16 }}>
            <button onClick={() => copy('cieaodv@gmail.com', 'Email copié')} style={iconBtn}>
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3.5 6L12 13L20.5 6" strokeLinecap="round"/></svg>
            </button>
            <a href="https://www.instagram.com/a_lombre_des_vivants/" target="_blank" rel="noopener" style={iconBtn}>
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor"/></svg>
            </a>
          </div>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', margin: '0 0 20px' }}>Nous trouver</p>
          <button onClick={() => copy('105 rue Jules Ferry, 93170 Bagnolet', 'Adresse copiée')} style={{ background: 'none', border: 0, padding: 0, font: 'inherit', fontSize: 18, lineHeight: 1.65, cursor: 'pointer', textAlign: 'left', color: '#0a0a0a' }}>
            105 rue Jules Ferry<br/>93170 Bagnolet
          </button>
          <div style={{ marginTop: 20, border: '1px solid #0a0a0a', aspectRatio: '16/9', overflow: 'hidden' }}>
            <iframe title="Carte" src="https://www.openstreetmap.org/export/embed.html?bbox=2.4100%2C48.8630%2C2.4240%2C48.8690&layer=mapnik&marker=48.866%2C2.417" style={{ width: '100%', height: '100%', border: 0, filter: 'grayscale(100%) contrast(1.1)' }} />
          </div>
        </div>
      </div>
      {toast && <div style={{ position: 'fixed', top: 110, right: 40, background: '#0a0a0a', color: '#fff', fontSize: 13, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '14px 20px', zIndex: 9999 }}>{toast}</div>}
    </section>
  );
}
const iconBtn = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 56, border: '1px solid #0a0a0a', borderRadius: 4, background: 'transparent', color: '#0a0a0a', cursor: 'pointer', textDecoration: 'none', transition: 'background .2s, color .2s' };

Object.assign(window, { HomeScreen, ShowScreen, ContactScreen });
