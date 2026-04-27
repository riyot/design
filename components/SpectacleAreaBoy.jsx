/* @jsx React.createElement */
/* eslint-disable */

// ============================================================
// Page Spectacle — The Beatification of Area Boy
// Réutilise Header, Footer, DatesBlock de Sections.jsx
// ============================================================

const AREABOY_SCENES = [
  { src: 'uploads/assets/accueil-area-boy.jpg' },
  { placeholder: true, label: 'Photo de scène — à venir' },
  { placeholder: true, label: 'Photo de scène — à venir' },
  { placeholder: true, label: 'Photo de scène — à venir' },
];

// ---------- Carrousel photo ----------
function AreaBoyCarousel({ images = AREABOY_SCENES }) {
  const [idx, setIdx] = React.useState(0);
  const total = images.length;
  const go = (delta) => setIdx(i => (i + delta + total) % total);

  React.useEffect(() => {
    if (total <= 1) return;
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
        {images.map((img, i) => (
          img.placeholder ? (
            <div key={i} style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: 14,
              background: '#1a1a1a',
              color: '#737373',
              fontFamily: "'Cabin', sans-serif",
              opacity: i === idx ? 1 : 0,
              transition: 'opacity .4s ease-out',
              backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 12px, rgba(255,255,255,0.025) 12px, rgba(255,255,255,0.025) 24px)',
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="1.4"
                   strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="1" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15 L16 10 L5 21" />
              </svg>
              <p style={{
                margin: 0, fontSize: 12,
                letterSpacing: '0.16em', textTransform: 'uppercase',
              }}>{img.label}</p>
            </div>
          ) : (
            <img
              key={i}
              src={img.src}
              alt={`The Beatification of Area Boy — scène ${i + 1}`}
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%',
                objectFit: 'cover',
                opacity: i === idx ? 1 : 0,
                transition: 'opacity .4s ease-out',
              }}
            />
          )
        ))}
      </div>

      {total > 1 && (
        <React.Fragment>
          <button
            type="button" aria-label="Image précédente" onClick={() => go(-1)}
            style={areaBoyArrowBtn('left')}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="1.6"
                 strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6 L9 12 L15 18" />
            </svg>
          </button>
          <button
            type="button" aria-label="Image suivante" onClick={() => go(1)}
            style={areaBoyArrowBtn('right')}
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
        </React.Fragment>
      )}
    </section>
  );
}
function areaBoyArrowBtn(side) {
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

// ---------- Marquee THE BEATIFICATION ----------
function AreaBoyMarquee({ speed = 40 }) {
  const text = 'THE BEATIFICATION';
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

// ---------- Titre principal (citation) ----------
function AreaBoyTitleBar() {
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
        fontSize: 'clamp(20px, 2.6vw, 30px)',
        letterSpacing: '-0.005em',
        textTransform: 'uppercase',
        padding: 0,
        margin: 0,
        lineHeight: 1.2,
        textAlign: 'left',
        textWrap: 'balance',
      }}>
        « Une humanité, c'est le monde en entier, toutes les cultures ont besoin les unes des autres pour ne pas s'essouffler. »
      </h1>
      <p style={{
        margin: '12px 0 0',
        fontFamily: "'Cabin', sans-serif",
        fontSize: 13,
        fontStyle: 'italic',
        color: '#525252',
      }}>
        — Philippe Descola
      </p>
    </section>
  );
}

// ---------- Note d'intention puis (CTA | Dates) ----------
function AreaBoyIntention() {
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
      <div style={{
        fontFamily: "'Cabin', sans-serif",
        fontSize: 15,
        lineHeight: 1.65,
        color: '#0a0a0a',
        marginBottom: 36,
      }}>
        <p style={{ margin: '0 0 18px' }}>
          Ce projet porte la première traduction et mise en scène en français de l'œuvre de Wole Soyinka, Prix Nobel de littérature : <em>The Beatification of Area Boy</em>. Pensé comme un opéra urbain, ce spectacle brise les frontières entre la scène et l'espace public pour faire résonner la vitalité des rues de Lagos avec celle des quartiers populaires français.
        </p>
        <p style={{ margin: '0 0 18px' }}>
          La traduction et le désir de mise en scène de cette œuvre naissent d'un constat précis : l'imperméabilité de l'institution française face aux dramaturgies extra-européennes. Issue d'un parcours de recherche en philosophie politique autour de la pensée de Frantz Fanon, cette création s'affirme comme un acte de résistance culturelle. Il s'agit ici de retrouver l'essence du théâtre en tant qu'espace populaire d'action, de confrontation et de vie.
        </p>
        <p style={{ margin: '0 0 18px' }}>
          La question de la traduction de cette langue originale complexe — un entrelacs d'anglais, de pidgin nigérian et de Yoruba — a ouvert de longues tribulations philosophiques. L'ambition est de sortir d'une langue théâtrale figée pour embrasser une oralité contemporaine et percutante. C'est ainsi que le choix s'est porté sur l'argot du 93 pour traduire les passages en pidgin, créant un pont direct entre les géographies.
        </p>
        <p style={{ margin: '0 0 18px' }}>
          Cette démarche innerve également le terrain social à travers le projet « Culture et Art au collège » mené au Collège Lavoisier de Pantin. En travaillant ces enjeux de langue vivante avec les élèves, le projet ne se déploie pas <em>pour</em> les jeunes des quartiers populaires, mais bien <em>avec</em> eux. Leur expertise et leur légitimité sont ainsi placées au cœur du processus créatif pour réinvestir le théâtre.
        </p>
        <p style={{ margin: 0 }}>
          Fidèle à la vision de l'art comme une « irruption », le spectacle privilégie une immersion musicale totale. La partition, élaborée avec des musiciens, mêle les influences maliennes et yorubas afin de bâtir une passerelle sonore entre les cultures africaines et l'univers urbain hexagonal. Cette création propose une expérience où la musique et le texte fusionnent pour offrir une vision du monde décloisonnée et vibrante.
        </p>
      </div>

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

// ---------- Vidéo + Crédits ----------
function AreaBoyCredits() {
  const credits = [
    { label: 'Traduction', value: 'Norma Suzanne' },
    { label: 'Mise en scène', value: 'Norma Suzanne\nMarion Suzanne\nIsham Conrath' },
    { label: 'Scénographie', value: 'Marion Suzanne' },
    { label: 'Lumière', value: 'Antoine Dubois' },
    { label: 'Son', value: 'Esteban Serna-Fluttaz' },
    { label: 'Comédien.ne.s', value: 'Antoine Cailloux\nIsham Conrath\nMandiaba Doumbia\nChloé Lecerf\nBless Lukombo\nMarina Mouniapin\nMeledeen Yacoubi' },
    { label: 'Musiciens', value: 'En cours' },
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
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

Object.assign(window, {
  AreaBoyCarousel, AreaBoyMarquee, AreaBoyTitleBar, AreaBoyIntention,
  AreaBoyCredits,
});
