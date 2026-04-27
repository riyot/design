/* @jsx React.createElement */
/* eslint-disable */

// Site header — wordmark left, nav right, always solid white
function Header() {
  const SPECTACLES = [
    { label: 'Fauves', href: 'Fauves.html' },
    { label: 'The Beatification of Area Boy', href: 'The Beatification of Area Boy.html' },
    { label: 'Sur mon visage', href: 'Sur mon visage.html' },
    { label: "Le Gorille ou l'impossibilité d'être humain", href: 'Le Gorille.html' },
  ];
  const [openSpectacles, setOpenSpectacles] = React.useState(false);
  const closeTimer = React.useRef(null);

  const open  = () => { clearTimeout(closeTimer.current); setOpenSpectacles(true); };
  const close = () => { closeTimer.current = setTimeout(() => setOpenSpectacles(false), 140); };

  const linkBase = {
    fontFamily: "'Cabin', sans-serif",
    fontSize: 13, fontWeight: 600,
    letterSpacing: '0.04em',
    color: 'inherit', textDecoration: 'none',
    paddingBottom: 2,
    borderBottom: '1px solid transparent',
    transition: 'border-color .2s',
    cursor: 'pointer',
  };

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: '#ffffff',
      borderBottom: '1px solid #0a0a0a',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '18px 32px',
      color: '#0a0a0a',
    }}>
      <a href="Accueil.html" style={{
        display: 'flex', alignItems: 'center', gap: 14,
        color: 'inherit', textDecoration: 'none',
      }}>
        <img
          src="uploads/assets/global-logo.png"
          alt="À l'ombre des vivants"
          style={{ width: 36, height: 36, objectFit: 'contain' }}
        />
        <span style={{
          fontFamily: "'Oswald', sans-serif", fontWeight: 700,
          fontSize: 13, letterSpacing: '0.04em', textTransform: 'uppercase',
          lineHeight: 1.05,
        }}>
          À l'ombre<br/>des vivants
        </span>
      </a>
      <nav style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
        <a href="La Compagnie.html" style={linkBase}
           onMouseEnter={e => e.currentTarget.style.borderBottomColor = 'currentColor'}
           onMouseLeave={e => e.currentTarget.style.borderBottomColor = 'transparent'}>
          La compagnie
        </a>

        {/* Spectacles — dropdown */}
        <div
          style={{ position: 'relative' }}
          onMouseEnter={open}
          onMouseLeave={close}
          onFocus={open}
          onBlur={close}
        >
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={openSpectacles}
            onClick={() => setOpenSpectacles(v => !v)}
            style={{
              ...linkBase,
              background: 'transparent', border: 0,
              borderBottom: '1px solid transparent',
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '0 0 2px',
            }}
            onMouseEnter={e => e.currentTarget.style.borderBottomColor = 'currentColor'}
            onMouseLeave={e => e.currentTarget.style.borderBottomColor = 'transparent'}
          >
            Spectacles
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"
                 style={{
                   transition: 'transform .2s',
                   transform: openSpectacles ? 'rotate(180deg)' : 'none',
                 }}>
              <path d="M2 4 L5 7 L8 4" fill="none" stroke="currentColor"
                    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {openSpectacles && (
            <div role="menu" style={{
              position: 'absolute', top: 'calc(100% + 14px)', right: 0,
              minWidth: 280,
              background: '#ffffff',
              border: '1px solid #0a0a0a',
              padding: '12px 0',
              fontFamily: "'Cabin', sans-serif",
              fontSize: 14,
              animation: 'advFadeUp .2s ease-out',
            }}>
              {SPECTACLES.map(s => (
                <a key={s.label} href={s.href} role="menuitem"
                   style={{
                     display: 'block',
                     padding: '10px 22px',
                     color: '#0a0a0a',
                     textDecoration: 'none',
                     transition: 'background .15s',
                   }}
                   onMouseEnter={e => e.currentTarget.style.background = '#f2f2f2'}
                   onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <a href="Action Culturelle.html" style={linkBase}
           onMouseEnter={e => e.currentTarget.style.borderBottomColor = 'currentColor'}
           onMouseLeave={e => e.currentTarget.style.borderBottomColor = 'transparent'}>
          Action culturelle
        </a>
        <a href="Contact.html" style={linkBase}
           onMouseEnter={e => e.currentTarget.style.borderBottomColor = 'currentColor'}
           onMouseLeave={e => e.currentTarget.style.borderBottomColor = 'transparent'}>
          Contact
        </a>
      </nav>
    </header>
  );
}

// Vertical list of shows — click to select (swaps image + bolds title),
// click again on the already-active title to navigate to the show page.
function ShowsOverlay({ imageSrc, shows, active: initialActive = 0, showImages }) {
  const [activeIdx, setActiveIdx] = React.useState(initialActive);
  const [hint, setHint] = React.useState(false);

  const handleClick = (i) => {
    if (i === activeIdx) {
      // Second click on active — navigate
      const slug = shows[i].title
        .toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/['']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      window.location.hash = `spectacle/${slug}`;
    } else {
      setActiveIdx(i);
      setHint(true);
      setTimeout(() => setHint(false), 2600);
    }
  };

  return (
    <section
      id="spectacles"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: 640,
        overflow: 'hidden',
        background: '#0a0a0a',
      }}
    >
      {/* Crossfading images — one per show, active one visible */}
      {shows.map((s, i) => {
        const img = (showImages && showImages[i]) || imageSrc;
        return (
          <div key={s.title} style={{
            position: 'absolute', inset: 0,
            opacity: i === activeIdx ? 1 : 0,
            transition: 'opacity .6s ease-out',
            pointerEvents: 'none',
          }}>
            <PhotoFrame src={img} alt={s.title} tone={i % 2 ? 'warm' : 'cool'}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0.05) 100%)',
              }} />
            </PhotoFrame>
          </div>
        );
      })}

      <div style={{
        position: 'relative',
        height: '100%',
        padding: '12vh 5vw',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        maxWidth: 1200,
      }}>
        <ul style={{
          listStyle: 'none', padding: 0, margin: 0,
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 500,
          fontSize: 'clamp(28px, 3.4vw, 48px)',
          lineHeight: 1.25,
          letterSpacing: '-0.01em',
          whiteSpace: 'nowrap',
        }}>
          {shows.map((s, i) => (
            <li
              key={s.title}
              onClick={() => handleClick(i)}
              style={{
                padding: '6px 0',
                color: i === activeIdx ? '#fff' : 'rgba(255,255,255,0.4)',
                cursor: 'pointer',
                transition: 'color .35s',
                userSelect: 'none',
              }}
              onMouseEnter={e => {
                if (i !== activeIdx) e.currentTarget.style.color = 'rgba(255,255,255,0.75)';
              }}
              onMouseLeave={e => {
                if (i !== activeIdx) e.currentTarget.style.color = 'rgba(255,255,255,0.4)';
              }}
            >
              {s.title}
            </li>
          ))}
        </ul>

        {/* Hint toast — shown briefly after selecting a new show */}
        <p style={{
          marginTop: 32,
          fontFamily: "'Cabin', sans-serif",
          fontSize: 12, fontWeight: 600,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.7)',
          opacity: hint ? 1 : 0,
          transition: 'opacity .4s',
          pointerEvents: 'none',
        }}>
          Cliquez à nouveau pour découvrir le spectacle ↗
        </p>
      </div>
    </section>
  );
}

// Marquee strip
function Marquee({ speed = 30 }) {
  const text = "À L'OMBRE DES VIVANTS";
  const items = Array.from({ length: 6 }).map((_, i) => (
    <span key={i} style={{ paddingRight: 56, color: i % 2 ? '#e5e5e5' : '#0a0a0a' }}>{text}</span>
  ));
  return (
    <div style={{
      borderTop: '1px solid #0a0a0a',
      borderBottom: '1px solid #0a0a0a',
      padding: '20px 0',
      overflow: 'hidden', whiteSpace: 'nowrap',
      background: '#fff',
    }}>
      <div style={{
        display: 'inline-block',
        animation: `advScroll ${speed}s linear infinite`,
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        fontSize: 'clamp(40px, 5.6vw, 72px)',
        letterSpacing: '-0.01em',
        textTransform: 'uppercase',
      }}>
        {items}{items}
      </div>
    </div>
  );
}

// Compagnie editorial block
function CompagnieBlock() {
  return (
    <section id="la-compagnie" style={{
      maxWidth: 1280,
      margin: '0 auto',
      padding: '140px 48px 120px',
      display: 'grid',
      gridTemplateColumns: '1fr 1.4fr',
      gap: 96,
    }}>
      <div>
        <p style={{
          fontFamily: "'Cabin', sans-serif",
          fontSize: 12, fontWeight: 600,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: '#525252', margin: '0 0 24px',
          borderTop: '1px solid #0a0a0a', paddingTop: 22,
        }}>
          La compagnie · Bagnolet (93)
        </p>
        <h2 style={{
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 600,
          fontSize: 'clamp(40px, 5vw, 72px)',
          lineHeight: 0.95,
          letterSpacing: '-0.02em',
          textTransform: 'uppercase',
          margin: 0,
        }}>
          Une dramaturgie qui habite la langue
        </h2>
      </div>
      <div style={{ maxWidth: 640, alignSelf: 'end' }}>
        <p style={{
          fontFamily: "'Cabin', sans-serif",
          fontSize: 22, lineHeight: 1.45,
          margin: '0 0 28px',
          color: '#0a0a0a',
          textWrap: 'pretty',
        }}>
          Nous écrivons pour habiter la langue, pas pour la figer.
          Opéras urbains, traductions inédites, résistance culturelle depuis
          le 93 — nos créations brisent les frontières entre la scène et la rue.
        </p>
        <p style={{
          fontFamily: "'Cabin', sans-serif",
          fontSize: 16, lineHeight: 1.65,
          margin: 0, color: '#525252',
          textWrap: 'pretty',
        }}>
          Fondée en 2020, la compagnie réunit comédien·ne·s, traducteur·rice·s
          et metteur·se·s en scène autour de textes contemporains et de voix
          rarement portées au plateau français. Notre prochaine création —
          <em> The Beatification of Area Boy </em> — sera la première mise en
          scène française d'une œuvre de Wole Soyinka, Prix Nobel de littérature.
        </p>
      </div>
    </section>
  );
}

// Dates to come
function DatesBlock({
  dates,
  title = 'Prochaines représentations',
  eyebrow = 'Saison 2025 — 2026',
  variant = 'full',  // 'full' | 'compact'
  showColumn = true,
  flush = false,  // when true: no outer margin (for placement inside grids)
}) {
  const defaultDates = [
    { date: '8 & 9 juillet 2026', show: 'Présentation professionnelle de Fauves', place: 'Grenier à sel, Avignon (84)', status: 'À venir' },
    { date: '5, 6 & 7 mai 2026', show: 'Sur mon visage', place: "L'Atelier du plateau, Paris (75)", status: 'Réserver' },
  ];
  const rows = dates || defaultDates;
  const compact = variant === 'compact';
  return (
    <section id="dates" style={{
      background: '#ffffff', color: '#0a0a0a',
      padding: compact ? '0 32px' : '120px 48px',
      maxWidth: compact ? 920 : 'none',
      margin: compact ? (flush ? 0 : '64px auto 0') : 0,
    }}>
      <div style={{ maxWidth: compact ? 'none' : 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: compact ? 24 : 64, flexWrap: 'wrap', gap: 24 }}>
          <h2 style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: compact ? 600 : 500,
            fontSize: compact ? 18 : 'clamp(28px, 3.6vw, 52px)',
            lineHeight: 1,
            letterSpacing: compact ? '0.04em' : '-0.01em',
            textTransform: 'uppercase',
            margin: 0,
            whiteSpace: 'nowrap',
          }}>{title}</h2>
          {!compact && eyebrow && (
            <p style={{
              fontFamily: "'Cabin', sans-serif",
              fontSize: 12, fontWeight: 600,
              letterSpacing: '0.22em', textTransform: 'uppercase',
              margin: 0, color: '#525252',
            }}>{eyebrow}</p>
          )}
        </div>
        <div style={{ borderTop: '1px solid #0a0a0a' }}>
          {rows.map((d, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: showColumn ? (compact ? '1fr 1.4fr' : '1fr 2fr auto') : (compact ? '1fr 1.4fr' : '1fr 2fr auto'),
              gap: compact ? 16 : 32, alignItems: 'baseline',
              padding: compact ? '14px 0' : '28px 0',
              borderBottom: '1px solid #0a0a0a',
              fontFamily: "'Cabin', sans-serif",
              fontSize: compact ? 14 : 20,
            }}>
              <strong style={{ fontWeight: 600 }}>{d.date}</strong>
              {compact ? (
                <span style={{ color: '#525252' }}>{d.place || d.show}</span>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500, fontSize: 26, textTransform: 'uppercase', letterSpacing: '-0.01em' }}>{d.show}</span>
                  <span style={{ color: '#525252', fontSize: 16 }}>{d.place}</span>
                </div>
              )}
              {!compact && (
                <a href="#" style={{
                  color: d.status === 'Complet' ? '#a3a3a3' : '#0a0a0a',
                  textDecoration: d.status === 'Réserver' ? 'underline' : 'none',
                  fontSize: 14, fontWeight: 600,
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  pointerEvents: d.status === 'Complet' ? 'none' : 'auto',
                }}>{d.status} {d.status === 'Réserver' ? '↗' : ''}</a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer id="contact" style={{
      borderTop: '1px solid #0a0a0a',
      padding: '80px 48px 48px',
      background: '#fff',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, alignItems: 'start' }}>
        <div>
          <p style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 600,
            fontSize: 40, lineHeight: 0.95,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            margin: '0 0 20px',
          }}>À L'ombre<br/>des vivants</p>
          <p style={{
            display: 'flex', alignItems: 'center', gap: 10,
            margin: 0,
            fontFamily: "'Cabin', sans-serif", fontSize: 13, fontWeight: 600,
            letterSpacing: '0.22em', textTransform: 'uppercase',
          }}>
            <span style={{
              width: 10, height: 10, borderRadius: '50%', background: '#22c55e',
              animation: 'advPulse 2.4s cubic-bezier(.4,0,.2,1) infinite',
            }} />
            Disponible
          </p>
        </div>
        {[
          { label: 'Contact', lines: ['cieaodv@gmail.com'] },
          { label: 'Adresse', lines: ['105 rue Jules Ferry', '93170 Bagnolet'] },
          { label: 'Suivre', lines: ['Instagram ↗', 'Newsletter ↗'] },
        ].map(col => (
          <div key={col.label}>
            <p style={{
              fontFamily: "'Cabin', sans-serif", fontSize: 11, fontWeight: 600,
              letterSpacing: '0.22em', textTransform: 'uppercase',
              margin: '0 0 14px', color: '#525252',
            }}>{col.label}</p>
            {col.lines.map(l => (
              <p key={l} style={{
                fontFamily: "'Cabin', sans-serif", fontSize: 15,
                margin: '0 0 4px', color: '#0a0a0a',
              }}>{l}</p>
            ))}
          </div>
        ))}
      </div>
      <div style={{
        maxWidth: 1280, margin: '64px auto 0',
        paddingTop: 24,
        borderTop: '1px solid #e5e5e5',
        display: 'flex', justifyContent: 'space-between',
        fontFamily: "'Cabin', sans-serif", fontSize: 11,
        color: '#a3a3a3',
        letterSpacing: '0.12em', textTransform: 'uppercase',
      }}>
        <span>© 2026 — Cie À l'ombre des vivants</span>
        <span>Mentions légales</span>
      </div>
    </footer>
  );
}

Object.assign(window, { Header, ShowsOverlay, Marquee, CompagnieBlock, DatesBlock, Footer });
