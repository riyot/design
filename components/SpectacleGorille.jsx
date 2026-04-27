/* @jsx React.createElement */
/* eslint-disable */

// ============================================================
// Page Spectacle — Le Gorille ou l'impossibilité d'être humain
// Réutilise Header, Marquee, Footer de Sections.jsx
// ============================================================

const GORILLE_SCENES = [
  'uploads/assets/spectacle-gorille-scene-1.jpg',
  'uploads/assets/spectacle-gorille-scene-2.jpg',
  'uploads/assets/spectacle-gorille-scene-3.jpg',
  'uploads/assets/spectacle-gorille-scene-4.jpg',
];

// ---------- Carrousel photo ----------
function GorilleCarousel({ images = GORILLE_SCENES }) {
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
            alt={`Le Gorille — scène ${i + 1}`}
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

      {/* Arrows — outside the photo, on the page background */}
      <button
        type="button" aria-label="Image précédente" onClick={() => go(-1)}
        style={arrowBtn('left')}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth="1.6"
             strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 6 L9 12 L15 18" />
        </svg>
      </button>
      <button
        type="button" aria-label="Image suivante" onClick={() => go(1)}
        style={arrowBtn('right')}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth="1.6"
             strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6 L15 12 L9 18" />
        </svg>
      </button>

      {/* Dots indicator */}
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
function arrowBtn(side) {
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

// ---------- Marquee LE GORILLE ----------
function GorilleMarquee({ speed = 30 }) {
  const text = 'LE GORILLE';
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

// ---------- Bandeau noir : titre principal ----------
function GorilleTitleBar() {
  return (
    <section style={{
      maxWidth: 1280,
      margin: '40px auto 0',
      padding: '0 48px',
    }}>
      <h1 style={{
        background: '#ffffff',
        color: '#0a0a0a',
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        fontSize: 'clamp(24px, 3.6vw, 44px)',
        letterSpacing: '-0.005em',
        textTransform: 'uppercase',
        padding: 0,
        margin: 0,
        lineHeight: 1.1,
        textAlign: 'center',
        textWrap: 'balance',
      }}>
        Quand le rire est le dernier rempart contre l'ombre
      </h1>
    </section>
  );
}

// ---------- Note d'intention (corps) ----------
function GorilleIntention() {
  return (
    <section style={{
      maxWidth: 920,
      margin: '32px auto 0',
      padding: '0 32px',
      fontFamily: "'Cabin', sans-serif",
      fontSize: 15,
      lineHeight: 1.65,
      color: '#0a0a0a',
    }}>
      <p style={{ margin: '0 0 18px' }}>
        Il y a cette jeune fille, Valérie, qui, pour ne pas sombrer après le souvenir de son inceste, se crée un monde fantasmagorique entre déformation du réel et perception grossissante de ce qui l'entoure. Comment voulez-vous que le monde lui paraisse en lieu accueillant, lorsqu'elle a ces souvenirs dans la tête ? Ceux des doigts et des mains de son père sur elle ? Sans le vouloir elle fait naître son alter ego, une créature exubérante avec tout ce que cela comporte, toujours flanquée de son acolyte le seminium chorago. Ce sont eux qui vont la sauver de sa pétite mort, celle qu'elle est en train de subir.
      </p>
      <p style={{ margin: '0 0 18px' }}>
        Ensemble, pour la sauver et pour s'amuser, ils tentent tout ce qu'ils peuvent. Lui montrer le monde dans un microscope peu flatteur, cela la fera rire. Danser pour oublier un père qui rie les fois, cela l'égaiera. L'alter ego et Valéria réussissent à se dresser contre cette figure du père, entre le gorille et le spectre. Elles se heurtent en riant à tous ceux qui n'aiment pas. Et tous ceux qui ne la croient pas, à tous ceux qui ne savent pas l'aider.
      </p>
      <p style={{ margin: 0 }}>
        L'alter ego triomphe, alors elle emporte le souvenir : changeons avec elle, et ils dépassent. Valérie se sent vide sans ceux qui lui permettent de rire de tout et de tout le monde, ceux qu'il lui permettent un instant de voir les choses en grand. Maintenant elle doit apprendre à vivre comme les autres, elle n'a plus à se battre. Mais comment fait-on quand on s'éteint vivant ? Comment exister-t-on ?
      </p>
    </section>
  );
}

// ---------- Acheter le texte + Les dates ----------
function GorilleBookAndDates() {
  const dates = [
    { date: 'Du 15 au 19 janvier 2025', place: 'Lavoir Moderne Parisien' },
    { date: '19 avril 2024',            place: 'LRP (Festival Écart)' },
    { date: '17 & 18 novembre 2023',    place: 'Sortie de résidence à Lilas en Scène' },
  ];

  return (
    <section data-two-col style={{
      maxWidth: 920,
      margin: '64px auto 0',
      padding: '0 32px',
      display: 'grid',
      gridTemplateColumns: '1fr 1.4fr',
      gap: 60,
      alignItems: 'start',
    }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 600, fontSize: 18,
          lineHeight: 1,
          letterSpacing: '0.04em', textTransform: 'uppercase',
          margin: '0 0 24px',
          whiteSpace: 'nowrap',
        }}>Pour acheter le texte</h2>
        <a href="#" style={{ display: 'inline-block' }}>
          <img
            src="uploads/assets/spectacle-gorille-livre.png"
            alt="Le Gorille — couverture du livre"
            style={{
              width: 180, height: 'auto', display: 'block',
              filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.18))',
            }}
          />
        </a>
      </div>
      <DatesBlock dates={dates} title="Les dates" variant="compact" flush />
    </section>
  );
}

// ---------- Vidéo + Crédits ----------
function GorilleVideoAndCredits() {
  const credits = [
    { label: 'Texte', value: 'Norma Suzanne', sub: '(édité aux éditions Solitaires)' },
    { label: 'Mise en scène', value: 'Isham Conrath et Norma Suzanne' },
    { label: 'Scénographie', value: 'Norma Suzanne' },
    { label: 'Lumière', value: 'Antoine Dubois' },
    { label: 'Son', value: 'Esteban Serna-Fluttaz' },
    { label: 'Avec', value: 'Salyia Bonal\nMila Chauvin\nIsham Conrath\nLou Joubert\nNorma Suzanne' },
  ];

  return (
    <section data-two-col style={{
      maxWidth: 920,
      margin: '64px auto 0',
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

      {/* Crédits */}
      <dl style={{
        margin: 0,
        fontFamily: "'Cabin', sans-serif",
      }}>
        {credits.map((c, i) => (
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

// ---------- Note autrice + Dossier artistique ----------
function GorilleAuthorNote() {
  return (
    <section data-two-col style={{
      maxWidth: 920,
      margin: '64px auto 96px',
      padding: '0 32px',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: 48,
      alignItems: 'center',
    }}>
      <div style={{
        fontFamily: "'Cabin', sans-serif",
        fontSize: 14,
        lineHeight: 1.6,
        color: '#0a0a0a',
        maxWidth: 520,
      }}>
        <p style={{
          fontFamily: "'Cabin', sans-serif",
          fontSize: 11, fontWeight: 600,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          margin: '0 0 14px', color: '#525252',
        }}>Extrait de presse</p>
        <h3 style={{
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 600,
          fontSize: 18,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          margin: '0 0 16px',
        }}>
          Comment se construire après avoir été violée par son père ?
        </h3>
        <p style={{ margin: '0 0 14px' }}>
          Tel est le point de départ de <em>Gorille ou l'impossibilité d'être humain</em>, pièce écrite et mise en scène avec la complicité d'Isham Conrath par Norma Suzanne. En plongeant dans la psyché traumatisée de Valéria, l'autrice invente un double monde…
        </p>
        <p style={{
          margin: '0 0 18px',
          fontStyle: 'italic',
          color: '#525252',
          fontSize: 13,
        }}>
          — Par Olivier Frégaville-Gratian d'Amore (L'Œil d'Olivier)
        </p>
        <a href="https://coupsdoeil.fr/2025/01/le-gorille-ou-limpossibilite-detre-humain-dans-la-tete-dune-jeune-fille-abusee/" target="_blank" rel="noopener noreferrer" style={{
          fontFamily: "'Oswald', sans-serif",
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: '#0a0a0a',
          textDecoration: 'none',
          borderBottom: '1px solid #0a0a0a',
          paddingBottom: 2,
          display: 'inline-flex', alignItems: 'center', gap: 6,
        }}>
          Lire la suite
          <span aria-hidden="true">→</span>
        </a>
      </div>

      {/* Dossier artistique CTA */}
      <a href="#" style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '16px 24px',
        border: '1px solid #0a0a0a',
        background: '#fff',
        color: '#0a0a0a',
        fontFamily: "'Cabin', sans-serif",
        fontSize: 16,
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
    </section>
  );
}

// ---------- Logos repeat row (avant le footer) ----------
function GorilleLogoRow() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 22,
      padding: '88px 32px 56px',
    }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <img
          key={i}
          src="uploads/assets/global-logo.png"
          alt=""
          aria-hidden="true"
          style={{ width: 22, height: 22, objectFit: 'contain', opacity: 0.85 }}
        />
      ))}
    </div>
  );
}

Object.assign(window, {
  GorilleCarousel, GorilleMarquee, GorilleTitleBar, GorilleIntention,
  GorilleBookAndDates, GorilleVideoAndCredits, GorilleAuthorNote,
  GorilleLogoRow,
});
