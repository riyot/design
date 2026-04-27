/* @jsx React.createElement */
/* eslint-disable */

// ============================================================
// Page Contact
// ============================================================

function ContactPage() {
  const [toast, setToast] = React.useState('');
  const toastTimer = React.useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2000);
  };

  const copy = (text, msg) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => showToast(msg));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(msg);
    }
  };

  const colTitle = {
    fontFamily: "'Oswald', sans-serif",
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    margin: '0 0 22px',
    color: '#0a0a0a',
  };

  const socialBtn = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 56, height: 56,
    border: '1px solid #0a0a0a',
    background: 'transparent',
    color: '#0a0a0a',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'background .2s, color .2s',
  };

  return (
    <React.Fragment>
      <section style={{
        maxWidth: 1100,
        margin: '64px auto 96px',
        padding: '0 32px',
        fontFamily: "'Cabin', sans-serif",
        color: '#0a0a0a',
      }}>
        {/* Disponible label */}
        <p style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          margin: '0 0 28px',
          fontFamily: "'Oswald', sans-serif",
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
        }}>
          <span style={{
            width: 9, height: 9,
            background: '#22c55e',
            borderRadius: '50%',
            display: 'inline-block',
            boxShadow: '0 0 0 0 rgba(34,197,94,0.6)',
            animation: 'contactPulse 2.4s ease-out infinite',
          }} aria-hidden="true" />
          Disponible
        </p>
        <hr style={{
          border: 0,
          borderTop: '1px solid #0a0a0a',
          margin: '0 0 56px',
        }} />

        <div data-contact-grid style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: 80,
          alignItems: 'start',
        }}>
          {/* Contact */}
          <div>
            <p style={colTitle}>Contact</p>
            <div style={{ display: 'flex', gap: 18 }}>
              <button
                type="button"
                onClick={() => copy('cieaodv@gmail.com', 'Email copié')}
                aria-label="Copier l'email"
                style={socialBtn}
                onMouseEnter={e => { e.currentTarget.style.background = '#0a0a0a'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0a0a0a'; }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="5" width="18" height="14" rx="1"/>
                  <path d="M3.5 6 L12 13 L20.5 6" strokeLinecap="round"/>
                </svg>
              </button>
              <a
                href="https://www.instagram.com/a_lombre_des_vivants/"
                target="_blank" rel="noopener noreferrer"
                aria-label="Instagram"
                style={socialBtn}
                onMouseEnter={e => { e.currentTarget.style.background = '#0a0a0a'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0a0a0a'; }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="3" width="18" height="18" rx="4.5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor"/>
                </svg>
              </a>
            </div>

            <div style={{ marginTop: 36 }}>
              <p style={{ margin: 0, fontSize: 13, color: '#525252', lineHeight: 1.6 }}>
                Pour toute demande professionnelle, programmation, presse ou collaboration.
              </p>
            </div>
          </div>

          {/* Adresse + carte */}
          <div>
            <p style={colTitle}>Nous trouver</p>
            <button
              type="button"
              onClick={() => copy('105 rue Jules Ferry, 93170 Bagnolet', 'Adresse copiée')}
              style={{
                fontFamily: "'Cabin', sans-serif",
                fontSize: 16,
                lineHeight: 1.6,
                color: '#0a0a0a',
                background: 'none',
                border: 0,
                padding: 0,
                cursor: 'pointer',
                textAlign: 'left',
              }}>
              105 rue Jules Ferry<br/>93170 Bagnolet
            </button>
            <a
              href="https://www.openstreetmap.org/?mlat=48.866&mlon=2.417#map=17/48.866/2.417"
              target="_blank" rel="noopener noreferrer"
              style={{
                display: 'block',
                width: '100%',
                aspectRatio: '16 / 9',
                border: '1px solid #0a0a0a',
                overflow: 'hidden',
                marginTop: 18,
              }}>
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=2.4100%2C48.8630%2C2.4240%2C48.8690&layer=mapnik&marker=48.866%2C2.417"
                loading="lazy"
                tabIndex="-1"
                title="Carte"
                style={{
                  width: '100%', height: '100%', border: 0,
                  filter: 'grayscale(100%) contrast(1.1)',
                }}
              />
            </a>
          </div>
        </div>
      </section>

      {/* Toast */}
      <div role="status" aria-live="polite" style={{
        position: 'fixed',
        top: 110,
        right: 32,
        background: '#0a0a0a',
        color: '#fff',
        fontFamily: "'Oswald', sans-serif",
        fontSize: 13,
        fontWeight: 500,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        padding: '14px 20px',
        opacity: toast ? 1 : 0,
        transform: toast ? 'translateY(0)' : 'translateY(-8px)',
        transition: 'opacity .25s, transform .25s',
        pointerEvents: 'none',
        zIndex: 100,
      }}>
        {toast || 'Copié'}
      </div>
    </React.Fragment>
  );
}

Object.assign(window, { ContactPage });
