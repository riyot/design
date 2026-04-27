/* @jsx React.createElement */
/* eslint-disable */

// ============================================================
// Page Spectacle — FAUVES
// ============================================================

const FAUVES_SCENES = [
  { placeholder: true, label: 'Photo de scène — à venir' },
  { placeholder: true, label: 'Photo de scène — à venir' },
  { placeholder: true, label: 'Photo de scène — à venir' },
  { placeholder: true, label: 'Photo de scène — à venir' },
];

// ---------- Carrousel photo ----------
function FauvesCarousel({ images = FAUVES_SCENES }) {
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
              alt={`Fauves — scène ${i + 1}`}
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
            style={fauvesArrowBtn('left')}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="1.6"
                 strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6 L9 12 L15 18" />
            </svg>
          </button>
          <button
            type="button" aria-label="Image suivante" onClick={() => go(1)}
            style={fauvesArrowBtn('right')}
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
function fauvesArrowBtn(side) {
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

// ---------- Marquee FAUVES ----------
function FauvesMarquee({ speed = 40 }) {
  const text = 'FAUVES';
  const items = Array.from({ length: 12 }).map((_, i) => (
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
function FauvesTitleBar() {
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
        De la déshumanisation à la dé-perception
      </h1>
      <p style={{
        margin: '12px 0 0',
        fontFamily: "'Cabin', sans-serif",
        fontSize: 13,
        fontStyle: 'italic',
        color: '#525252',
      }}>
        D'après Bradbury
      </p>
    </section>
  );
}

// ---------- Synopsis ----------
function FauvesSynopsis() {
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
      }}>
        <p style={{ margin: 0 }}>
          Les parents Hadley, très occupés par leur travail, vivent dans une maison entièrement automatisée qui s'enrichit d'une nouvelle pièce virtuelle de jeu pour leurs enfants, Peter et Wendy. Dans cette « nursery » les enfants peuvent projeter tout leur imaginaire et y donner vie. Quelques semaines après l'installation de cette machine à rêves, la mère s'inquiète : les enfants projettent constamment cette savane peuplée de lions inquiétants, qui lui semble-t-il la regarde. Les parents consultent le créateur de la machine qui leur conseille de quitter la maison et de retrouver la vraie vie, il lui semble que leurs enfants les haïssent. Et en effet, l'issue de la pièce lui donne raison…
        </p>
      </div>
    </section>
  );
}

// ---------- Pourquoi aujourd'hui ----------
function FauvesIntention() {
  return (
    <section style={{
      maxWidth: 920,
      margin: '40px auto 0',
      padding: '0 32px',
    }}>
      <h2 style={{
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        fontSize: 'clamp(18px, 2.2vw, 24px)',
        letterSpacing: '-0.005em',
        textTransform: 'uppercase',
        margin: '0 0 18px',
        color: '#0a0a0a',
      }}>
        Pourquoi aujourd'hui
      </h2>

      <div style={{
        fontFamily: "'Cabin', sans-serif",
        fontSize: 15,
        lineHeight: 1.65,
        color: '#0a0a0a',
      }}>
        <p style={{ margin: '0 0 18px' }}>
          Adapter Bradbury, c'est d'abord comprendre la science-fiction : un art de projection. L'auteur pressent la réalité virtuelle et s'interroge sur ce qu'il reste d'humain quand les tâches quotidiennes disparaissent. Si son inquiétude technologique a perdu de son étrangeté, elle demeure pertinente. Nous déplaçons donc la question de la déshumanisation vers celle de la dé-perception. À l'ère des intelligences artificielles et des réalités immersives, c'est notre rapport même à la réalité qui vacille : comment distinguer l'authentique du généré ?
        </p>
        <p style={{ margin: '0 0 18px' }}>
          Pour réfléchir à ce changement profond de paradigme nous travaillons avec les premiers concernés : les jeunes d'aujourd'hui, véritables spécialistes de leur monde technologique. Nous menons des ateliers de théâtre autour de cette œuvre, à Lilas en Scène, à Saint-Féliu d'Amont, avec des jeunes entre 6 et 18 ans. Ils contribuent à la création du langage scénique et à la réflexion sur nos rapports au réel et au virtuel.
        </p>
        <p style={{ margin: '0 0 18px' }}>
          La « salle de jeu » de Bradbury, où les enfants matérialisent leurs rêves, devient une métaphore puissante : celle de la projection du psychisme dans la matière. En actualisant ce récit, nous ne cherchons pas à condamner la technologie mais à explorer ce qu'elle révèle. Bradbury ne dénonce pas tant la violence virtuelle que le manque d'attention parentale qui la nourrit. Le virtuel ne crée pas la violence : il expose nos désirs et pulsions enfouis, nous permettant de nous confronter à nous-mêmes. Avec ce projet, nous souhaitons faire du théâtre un « espace de virtualité concrète », une salle de jeu obsédante pour la pensée où le spectateur devient acteur de sa propre fascination et de sa propre inquiétude face au monde technologique. Sur scène, la salle de jeu est représentée par un hexagone constitué de huit panneaux motorisés et indépendants qui serviront de surface de projection pour le mapping de l'univers visuel pensé comme une véritable carte de jeu vidéo tridimensionnelle. Cet univers 3D sera entièrement créé par Marion Suzanne. En tant qu'objet numérique complet, cette map pourra également être rendue accessible au public en dehors du spectacle, comme une extension explorable de l'œuvre.
        </p>
        <p style={{ margin: 0 }}>
          Pour éviter l'écueil d'un traitement erroné et condescendant de la technologie, notre projet s'appuie sur une collaboration étroite avec des experts du monde numérique. C'est aussi une manière de penser un nouveau public pour le théâtre, dépasser le théâtre blanc, bourgeois, intellectuel. Cette approche nous permettra d'intégrer à notre réflexion artistique des références et des pratiques issues de la culture numérique alternative, souvent méconnue du monde théâtral mais infiniment riche en propositions esthétiques et conceptuelles. Nous nous inspirerons notamment du travail d'artistes comme Allan Resnick qui créent des contenus délibérément troublants, conçus pour déclencher des obsessions interprétatives sur les forums en ligne.
        </p>
      </div>
    </section>
  );
}

// ---------- Soutiens & Dates (deux colonnes) ----------
function FauvesPartnersAndDates() {
  const supports = [
    {
      label: 'Création en cours 2026',
      detail: 'Ateliers Médicis',
      sub: 'Lauréat de la subvention',
    },
    {
      label: 'Le Vivier 2026',
      detail: 'Chroniques, LUX scène nationale de Valence,\nLa Chartreuse, Le Grenier à Sel',
      sub: 'Lauréat du dispositif — Pôle ressource\npour la création en environnement numérique PACA',
    },
  ];

  const dates = [
    {
      date: 'Janvier — Juin 2026',
      place: "Saint-Féliu d'Amont",
      detail: 'Cinq semaines de création et de transmission\nvia la subvention Création en cours\ndes Ateliers Médicis',
    },
    {
      date: 'Mars 2026',
      place: 'Pôle Pixel',
      detail: 'Workshop dramaturgique',
    },
    {
      date: '12 — 23 mai 2026',
      place: 'La Chartreuse',
      detail: 'Résidence',
    },
    {
      date: 'Juin 2026',
      place: 'Lilas en Scène (93)',
      detail: 'Résidence',
    },
    {
      date: '8 & 9 juillet 2026',
      place: 'Le Grenier à Sel',
      detail: 'Présentation professionnelle du projet',
    },
  ];

  return (
    <section data-two-col style={{
      maxWidth: 1000,
      margin: '64px auto 0',
      padding: '0 32px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 64,
      alignItems: 'start',
    }}>
      {/* Soutiens */}
      <div>
        <h3 style={{
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 600,
          fontSize: 13,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          margin: '0 0 28px',
          textAlign: 'center',
          color: '#0a0a0a',
        }}>
          Soutiens & partenaires
        </h3>

        <dl style={{ margin: 0, fontFamily: "'Cabin', sans-serif" }}>
          {supports.map((s, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.6fr',
              gap: 20,
              padding: '14px 0',
              borderTop: i === 0 ? 'none' : '1px solid #e5e5e5',
            }}>
              <dt style={{
                fontSize: 13,
                fontWeight: 500,
                color: '#0a0a0a',
                lineHeight: 1.4,
              }}>{s.label}</dt>
              <dd style={{
                margin: 0,
                fontSize: 13,
                color: '#0a0a0a',
                lineHeight: 1.5,
                whiteSpace: 'pre-line',
              }}>
                <span>{s.detail}</span>
                {s.sub && (
                  <span style={{
                    display: 'block',
                    marginTop: 4,
                    fontSize: 11,
                    color: '#737373',
                    fontStyle: 'italic',
                  }}>{s.sub}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div style={{ marginTop: 32 }}>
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
      </div>

      {/* Dates */}
      <div>
        <h3 style={{
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 600,
          fontSize: 13,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          margin: '0 0 28px',
          textAlign: 'center',
          color: '#0a0a0a',
        }}>
          Les dates
        </h3>

        <dl style={{ margin: 0, fontFamily: "'Cabin', sans-serif" }}>
          {dates.map((d, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.4fr',
              gap: 20,
              padding: '14px 0',
              borderTop: i === 0 ? 'none' : '1px solid #e5e5e5',
            }}>
              <dt style={{
                fontSize: 13,
                fontWeight: 500,
                color: '#0a0a0a',
                lineHeight: 1.4,
              }}>{d.date}</dt>
              <dd style={{
                margin: 0,
                fontSize: 13,
                color: '#0a0a0a',
                lineHeight: 1.5,
              }}>
                <span style={{ display: 'block' }}>{d.place}</span>
                {d.detail && (
                  <span style={{
                    display: 'block',
                    marginTop: 4,
                    fontSize: 11,
                    color: '#737373',
                    fontStyle: 'italic',
                    whiteSpace: 'pre-line',
                  }}>{d.detail}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// ---------- Vidéo + Crédits + CTA ----------
function FauvesCredits() {
  const credits = [
    { label: 'Traduction & mise en scène', value: 'Marion Suzanne\nNorma Suzanne' },
    { label: 'Artisan du monde de demain', value: 'Corentin Pereira' },
    { label: 'Lumière', value: 'Antoine Dubois' },
    { label: 'Son', value: 'Esteban Serna-Fluttaz' },
    { label: 'Comédiens', value: 'Elsa Agnès\nIsham Conrath\nMarion Suzanne / Fabien Joubert\n2 enfants (en cours)' },
  ];

  return (
    <React.Fragment>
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
    </React.Fragment>
  );
}

Object.assign(window, {
  FauvesCarousel, FauvesMarquee, FauvesTitleBar, FauvesSynopsis,
  FauvesIntention, FauvesPartnersAndDates, FauvesCredits,
});
