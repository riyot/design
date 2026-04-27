/* @jsx React.createElement */
/* eslint-disable */

// Site header — wordmark left, nav right, always solid white
function Header() {
  const links = ['La compagnie', 'Spectacles', 'Action culturelle', 'Contact'];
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
      <a href="#home" style={{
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
        {links.map(l => (
          <a key={l} href={`#${l.toLowerCase().replace(/\s+/g,'-')}`} style={{
            fontFamily: "'Cabin', sans-serif",
            fontSize: 13, fontWeight: 600,
            letterSpacing: '0.04em',
            color: 'inherit', textDecoration: 'none',
            paddingBottom: 2,
            borderBottom: '1px solid transparent',
            transition: 'border-color .2s',
          }}
          onMouseEnter={e => e.currentTarget.style.borderBottomColor = 'currentColor'}
          onMouseLeave={e => e.currentTarget.style.borderBottomColor = 'transparent'}
          >{l}</a>
        ))}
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
function DatesBlock() {
  const dates = [
    { date: '8 & 9 juillet 2026', show: 'Présentation professionnelle de Fauves', place: 'Grenier à sel, Avignon (84)', status: 'À venir' },
    { date: '5, 6 & 7 mai 2026', show: 'Sur mon visage', place: "L'Atelier du plateau, Paris (75)", status: 'Réserver' },
  ];
  return (
    <section id="dates" style={{
      background: '#ffffff', color: '#0a0a0a',
      padding: '120px 48px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
          <h2 style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 500,
            fontSize: 'clamp(28px, 3.6vw, 52px)',
            lineHeight: 1,
            letterSpacing: '-0.01em',
            textTransform: 'uppercase',
            margin: 0,
            whiteSpace: 'nowrap',
          }}>
            Prochaines représentations
          </h2>
          <p style={{
            fontFamily: "'Cabin', sans-serif",
            fontSize: 12, fontWeight: 600,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            margin: 0, color: '#525252',
          }}>Saison 2025 — 2026</p>
        </div>
        <div style={{ borderTop: '1px solid #0a0a0a' }}>
          {dates.map((d, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '1fr 2fr auto',
              gap: 32, alignItems: 'baseline',
              padding: '28px 0',
              borderBottom: '1px solid #0a0a0a',
              fontFamily: "'Cabin', sans-serif",
              fontSize: 20,
            }}>
              <strong style={{ fontWeight: 600 }}>{d.date}</strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500, fontSize: 26, textTransform: 'uppercase', letterSpacing: '-0.01em' }}>{d.show}</span>
                <span style={{ color: '#525252', fontSize: 16 }}>{d.place}</span>
              </div>
              <a href="#" style={{
                color: d.status === 'Complet' ? '#a3a3a3' : '#0a0a0a',
                textDecoration: d.status === 'Réserver' ? 'underline' : 'none',
                fontSize: 14, fontWeight: 600,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                pointerEvents: d.status === 'Complet' ? 'none' : 'auto',
              }}>{d.status} {d.status === 'Réserver' ? '↗' : ''}</a>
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
