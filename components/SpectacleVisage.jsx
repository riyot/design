/* @jsx React.createElement */
/* eslint-disable */

// ============================================================
// Page Spectacle — Sur mon visage
// Réutilise Header, Marquee (custom), Footer, DatesBlock de Sections.jsx
// ============================================================

const VISAGE_SCENES = [
  'uploads/assets/spectacle-visage-scene-1.jpg',
  'uploads/assets/spectacle-visage-scene-2.jpg',
  'uploads/assets/spectacle-visage-scene-3.jpg',
];

// ---------- Carrousel photo ----------
function VisageCarousel({ images = VISAGE_SCENES }) {
  const [idx, setIdx] = React.useState(0);
  const total = images.length;
  const go = (delta) => setIdx(i => (i + delta + total) % total);

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section style={{
      maxWidth: 1100,
      margin: '0 auto',
      padding: '64px 96px 0',
      position: 'relative',
    }}>
      <div style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16 / 9',
        background: '#0a0a0a',
        overflow: 'hidden',
      }}>
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`Sur mon visage — scène ${i + 1}`}
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              objectFit: 'cover',
              opacity: i === idx ? 1 : 0,
              transition: 'opacity .4s ease-out',
            }}
          />
        ))}
      </div>

      <button
        type="button" aria-label="Image précédente" onClick={() => go(-1)}
        style={visageArrowBtn('left')}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth="1.6"
             strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 6 L9 12 L15 18" />
        </svg>
      </button>
      <button
        type="button" aria-label="Image suivante" onClick={() => go(1)}
        style={visageArrowBtn('right')}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth="1.6"
             strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6 L15 12 L9 18" />
        </svg>
      </button>

      <div style={{
        display: 'flex', justifyContent: 'center', gap: 8,
        marginTop: 18,
      }}>
        {images.map((_, i) => (
          <button
            key={i} aria-label={`Image ${i + 1}`}
            onClick={() => setIdx(i)}
            style={{
              width: 8, height: 8, padding: 0,
              border: '1px solid #0a0a0a',
              borderRadius: '50%',
              background: i === idx ? '#0a0a0a' : 'transparent',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>
    </section>
  );
}
function visageArrowBtn(side) {
  return {
    position: 'absolute',
    top: '50%', transform: 'translateY(-50%)',
    [side]: 30,
    width: 44, height: 44,
    background: 'transparent', border: 0,
    color: '#0a0a0a',
    cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  };
}

// ---------- Marquee SUR MON VISAGE ----------
function VisageMarquee({ speed = 36 }) {
  const text = 'SUR MON VISAGE';
  const items = Array.from({ length: 8 }).map((_, i) => (
    <span key={i} style={{
      paddingRight: 64,
      color: i % 2 === 0 ? '#e5e5e5' : '#0a0a0a',
    }}>{text}</span>
  ));
  return (
    <div style={{
      borderTop: '1px solid #0a0a0a',
      borderBottom: '1px solid #0a0a0a',
      padding: '14px 0',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      background: '#fff',
      marginTop: 36,
    }}>
      <div style={{
        display: 'inline-block',
        animation: `advScroll ${speed}s linear infinite`,
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        fontSize: 36,
        letterSpacing: '0.02em',
        textTransform: 'uppercase',
      }}>
        {items}{items}
      </div>
    </div>
  );
}

// ---------- Titre principal ----------
function VisageTitleBar() {
  return (
    <section style={{
      maxWidth: 920,
      margin: '40px auto 0',
      padding: '0 32px',
    }}>
      <h1 style={{
        background: '#ffffff',
        color: '#0a0a0a',
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        fontSize: 'clamp(24px, 3.4vw, 40px)',
        letterSpacing: '-0.005em',
        textTransform: 'uppercase',
        padding: 0,
        margin: 0,
        lineHeight: 1.1,
        textAlign: 'left',
        textWrap: 'balance',
      }}>
        Naître maintenant sans douleur et sans larme
      </h1>
    </section>
  );
}

// ---------- Note d'intention puis (CTA | Dates) ----------
function VisageIntention() {
  const dates = [
    { date: '5, 6 & 7 mai 2026', place: "L'Atelier du plateau (75)", status: 'Réserver' },
    { date: '7 & 8 novembre 2025', place: 'Lilas en Scène (93)' },
  ];

  return (
    <section style={{
      maxWidth: 920,
      margin: '32px auto 0',
      padding: '0 32px',
    }}>
      {/* Note d'intention pleine largeur */}
      <div style={{
        fontFamily: "'Cabin', sans-serif",
        fontSize: 15,
        lineHeight: 1.65,
        color: '#0a0a0a',
        marginBottom: 36,
      }}>
        <p style={{ margin: '0 0 18px' }}>
          Celui qui n'est pas encore né erre dans la maison vide de ceux qui ont déjà vécu : sa famille. Pour ne pas naître enduit de leur malheur, il doit faire taire ces fantômes qui le hantent. Son idée ? Les jouer pour les comprendre, les écouter pour les faire disparaître. Car bourreaux ou victimes, tous méritent qu'on saisisse leur vérité.
        </p>
        <p style={{ margin: '0 0 18px' }}>
          Pour cela, il faut tenter l'art total. La scène devient un monde grandiose où la musique trace les contours de l'intime : de Verdi à Buscaglione, joués sur scène par une guitare complice. L'acteur mène son corps aux confins de la danse, du théâtre et de l'opéra. Il n'y a plus le temps de s'économiser.
        </p>
        <p style={{ margin: 0 }}>
          En les incarnant tour à tour, il réalise que personne n'avait tort. Tous sont à la fois bourreaux et victimes. Ayant compris cette mascarade du monde, il peut enfin naître sans douleur. Au spectateur désormais de juger ces vies emmurées, à la frontière poreuse entre souffrance imaginaire et douleur invisible.
        </p>
      </div>

      {/* Rangée : Dossier artistique | Les dates */}
      <div data-two-col style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1.4fr',
        gap: 60,
        alignItems: 'start',
      }}>
        <div>
          <a href="#" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 22px',
            border: '1px solid #0a0a0a',
            background: '#fff',
            color: '#0a0a0a',
            fontFamily: "'Cabin', sans-serif",
            fontSize: 15,
            fontWeight: 500,
            textDecoration: 'none',
            transition: 'background .2s, color .2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#0a0a0a'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#0a0a0a'; }}
          >
            Dossier artistique
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="1.6"
                 strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 L17 7" />
              <path d="M9 7 H17 V15" />
            </svg>
          </a>
        </div>

        <div>
          <DatesBlock dates={dates} title="Les dates" variant="compact" flush />
        </div>
      </div>
    </section>
  );
}

// ---------- Vidéo + Crédits (2 colonnes : vidéo | crédits empilés) ----------
function VisageCredits() {
  const credits = [
    { label: 'Texte', value: 'Norma Suzanne', sub: '(publié aux éditions Savon acide)' },
    { label: 'Mise en scène', value: 'Isham Conrath et Norma Suzanne' },
    { label: 'Scénographie', value: 'Norma Suzanne' },
    { label: 'Lumière', value: 'Antoine Dubois' },
    { label: 'Son', value: 'Esteban Serna Fluttaz' },
    { label: 'Avec', value: 'Salya Berraf\nMilla Chauvin\nIsham Conrath\nLou Joubert\nNorma Suzanne' },
  ];

  return (
    <section data-two-col style={{
      maxWidth: 920,
      margin: '64px auto 96px',
      padding: '0 32px',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: 48,
      alignItems: 'start',
    }}>
      {/* Vidéo placeholder */}
      <div style={{
        background: '#262626',
        color: '#fff',
        aspectRatio: '16 / 11',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        fontFamily: "'Cabin', sans-serif",
      }}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth="1.4"
             strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4" />
          <path d="M12 16h.01" />
        </svg>
        <p style={{ margin: 0, fontSize: 15 }}>Vidéo non disponible</p>
        <a href="#" style={{
          color: '#fff',
          fontSize: 13,
          textDecoration: 'underline',
        }}>Regarder sur YouTube</a>
      </div>

      {/* Crédits empilés */}
      <dl style={{
        margin: 0,
        fontFamily: "'Cabin', sans-serif",
      }}>
        {credits.map((c) => (
          <div key={c.label} style={{ marginBottom: 16 }}>
            <dt style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: 11,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#0a0a0a',
              marginBottom: 2,
            }}>{c.label}</dt>
            <dd style={{
              margin: 0,
              fontSize: 14,
              lineHeight: 1.45,
              color: '#0a0a0a',
              whiteSpace: 'pre-line',
            }}>
              {c.value}
              {c.sub && (
                <span style={{
                  display: 'block',
                  fontSize: 12,
                  color: '#737373',
                  fontStyle: 'italic',
                  marginTop: 1,
                }}>{c.sub}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

Object.assign(window, {
  VisageCarousel, VisageMarquee, VisageTitleBar, VisageIntention,
  VisageCredits,
});
