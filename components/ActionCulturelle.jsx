/* @jsx React.createElement */
/* eslint-disable */

// ============================================================
// Page Action culturelle
// ============================================================

// ---------- Hero photo ----------
function ActionHero() {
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
        background: '#1a1a1a',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 14,
        color: '#737373',
        fontFamily: "'Cabin', sans-serif",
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
        }}>Image — à venir</p>
      </div>
    </section>
  );
}

// ---------- Marquee ACTION CULTURELLE ----------
function ActionMarquee({ speed = 50 }) {
  const text = 'ACTION CULTURELLE';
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

// ---------- Intro ----------
function ActionIntro() {
  return (
    <section style={{
      maxWidth: 920,
      margin: '56px auto 0',
      padding: '0 32px',
    }}>
      <p style={{
        margin: 0,
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        fontSize: 11,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: '#737373',
      }}>
        Transmission &amp; ateliers
      </p>
      <h1 style={{
        margin: '14px 0 0',
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        fontSize: 'clamp(28px, 4vw, 48px)',
        letterSpacing: '-0.01em',
        textTransform: 'uppercase',
        lineHeight: 1.05,
        color: '#0a0a0a',
        textWrap: 'balance',
      }}>
        Le théâtre, avec eux.
      </h1>
      <p style={{
        margin: '20px 0 0',
        fontFamily: "'Cabin', sans-serif",
        fontSize: 16,
        lineHeight: 1.65,
        color: '#0a0a0a',
        maxWidth: 700,
      }}>
        Trois projets de transmission qui prolongent nos créations sur le terrain :
        traduction vivante avec des collégien·nes, ateliers de scénographie avec des
        enfants, semaine intensive autour de Shakespeare et des grands textes.
      </p>
    </section>
  );
}

// ---------- Bloc « Autour de » réutilisable ----------
function ActionBlock({
  index,
  kicker,
  title,
  subtitle,
  paragraphs = [],
  dates = null,
  mediaKind = 'video', // 'video' | 'image'
}) {
  return (
    <section style={{
      maxWidth: 1000,
      margin: '80px auto 0',
      padding: '0 32px',
    }}>
      {/* Numéro + kicker */}
      <div style={{
        display: 'flex', alignItems: 'baseline', gap: 14,
        marginBottom: 18,
      }}>
        <span style={{
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 600,
          fontSize: 11,
          letterSpacing: '0.22em',
          color: '#737373',
        }}>{String(index).padStart(2, '0')}</span>
        <span style={{
          flex: 1, height: 1, background: '#0a0a0a',
        }} />
      </div>

      <h2 style={{
        margin: 0,
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        fontSize: 'clamp(22px, 3vw, 34px)',
        letterSpacing: '-0.005em',
        textTransform: 'uppercase',
        lineHeight: 1.1,
        color: '#0a0a0a',
        textWrap: 'balance',
      }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{
          margin: '10px 0 0',
          fontFamily: "'Cabin', sans-serif",
          fontSize: 13,
          fontStyle: 'italic',
          color: '#525252',
        }}>{subtitle}</p>
      )}

      <div data-two-col style={{
        marginTop: 32,
        display: 'grid',
        gridTemplateColumns: '1.15fr 1fr',
        gap: 56,
        alignItems: 'start',
      }}>
        {/* Texte */}
        <div style={{
          fontFamily: "'Cabin', sans-serif",
          fontSize: 15,
          lineHeight: 1.65,
          color: '#0a0a0a',
        }}>
          {paragraphs.map((p, i) => (
            <p key={i} style={{
              margin: i === paragraphs.length - 1 ? 0 : '0 0 18px',
            }}>{p}</p>
          ))}
        </div>

        {/* Média + dates */}
        <div>
          <div style={{
            background: mediaKind === 'video' ? '#262626' : '#1a1a1a',
            color: mediaKind === 'video' ? '#fff' : '#737373',
            aspectRatio: '16 / 11',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            fontFamily: "'Cabin', sans-serif",
            backgroundImage: mediaKind === 'image'
              ? 'repeating-linear-gradient(45deg, transparent, transparent 12px, rgba(255,255,255,0.025) 12px, rgba(255,255,255,0.025) 24px)'
              : 'none',
          }}>
            {mediaKind === 'video' ? (
              <React.Fragment>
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
              </React.Fragment>
            ) : (
              <React.Fragment>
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
                }}>Image — à venir</p>
              </React.Fragment>
            )}
          </div>

          {dates && dates.length > 0 && (
            <div style={{ marginTop: 28 }}>
              <h3 style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 600,
                fontSize: 11,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                margin: '0 0 14px',
                textAlign: 'center',
                color: '#0a0a0a',
              }}>
                Les dates
              </h3>
              <dl style={{ margin: 0, fontFamily: "'Cabin', sans-serif" }}>
                {dates.map((d, i) => (
                  <div key={i} style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 16,
                    padding: '12px 0',
                    borderTop: i === 0 ? 'none' : '1px solid #e5e5e5',
                    alignItems: 'baseline',
                  }}>
                    <dt style={{
                      fontSize: 13, fontWeight: 500,
                      color: '#0a0a0a',
                    }}>{d.date}</dt>
                    <dd style={{
                      margin: 0, fontSize: 13,
                      color: '#0a0a0a',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: 12,
                    }}>
                      <span>{d.place}</span>
                      {d.cta && (
                        <a href="#" style={{
                          fontSize: 12,
                          color: '#0a0a0a',
                          textDecoration: 'underline',
                          textUnderlineOffset: 3,
                          whiteSpace: 'nowrap',
                        }}>{d.cta}</a>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ---------- Section 1 : Area Boy ----------
function ActionAreaBoy() {
  return (
    <ActionBlock
      index={1}
      title="Autour de The Beatification of Area Boy"
      subtitle="Dispositif Culture et Art au Collège — Collège Lavoisier, Pantin (saison 25-26)"
      paragraphs={[
        "Soutenu par Lilas en Scène, ce parcours CAC propose aux élèves de découvrir la réflexion sur la traduction de cette œuvre écrite dans une langue plurielle allant du pidgin nigérian à l'anglais littéraire en passant par le yoruba. Cette pièce n'est pas encore traduite en français. Cette traduction se veut vivante, parfois lyrique et poétique, parfois très ancrée dans l'argot contemporain. Ce qui permettrait aux élèves d'user à la fois de leur langue, tout en la théorisant (définition, choix d'un mot plutôt qu'un autre) mais aussi de travailler sur des niveaux de langues très différents. Qu'ils aient un aperçu et une conception précise de la richesse de chacun des niveaux de langue. Le parcours propose également un travail d'improvisation théâtrale autour des thèmes qui traversent l'œuvre : problèmes très concrets, sociétaux et économiques. Il propose aussi aux élèves de découvrir la musique traditionnelle d'Afrique de l'Ouest. Il vise à initier les élèves à un processus de création artistique pluridisciplinaire tout en les sensibilisant aux enjeux politiques et culturels soulevés par l'œuvre de Soyinka.",
        "Au-delà de l'adaptation, cette traduction vivante devient un acte politique qui permet aux jeunes de se réapproprier la langue théâtrale et de démontrer que le théâtre peut parler leur langue et parler d'eux.",
        "Ce parcours donnera lieu à une pièce de théâtre radiophonique écrite avec eux et interprétée par eux. Ce podcast est enregistré dans les salles de répétitions de Lilas en Scène.",
      ]}
      dates={[
        { date: '5, 6 & 7 mai 2026', place: "L'Atelier du plateau (75)", cta: 'Réserver' },
        { date: '7 & 8 novembre 2025', place: 'Lilas en Scène (93)' },
      ]}
      mediaKind="image"
    />
  );
}

// ---------- Section 2 : Fauves ----------
function ActionFauves() {
  return (
    <ActionBlock
      index={2}
      title="Autour de Fauves"
      subtitle="Création en cours — Ateliers Médicis (saison 25-26)"
      paragraphs={[
        "Plutôt que d'adopter une posture surplombante, nous proposons de développer le projet Fauves en dialogue avec ceux qu'il concerne au premier chef : les enfants d'aujourd'hui. Une approche basée sur des ateliers avec de jeunes participants nous permet de confronter nos intuitions à leur expérience vécue de la technologie.",
        "Ces ateliers se déroulent dans l'école primaire de Saint-Féliu d'Amont. Durant cinq semaines de janvier à juin 2026, nous avons exploré avec la classe de CM1-CM2 de Noélie Torralba les enjeux dramaturgiques de la pièce, la conception scénographique des projections de la salle de jeu à partir de leurs dessins et la mise en scène d'une version abrégée de la pièce.",
        "Le 5 juin 2026 les élèves donneront une petite représentation dans la salle polyvalente de la mairie de Saint-Féliu d'Amont devant l'école, les parents et la DRAC Occitanie.",
      ]}
      mediaKind="video"
    />
  );
}

// ---------- Section 3 : Shakespeare ----------
function ActionShakespeare() {
  return (
    <ActionBlock
      index={3}
      title="Autour de Shakespeare"
      subtitle="Depuis 2023 à Lilas en Scène"
      paragraphs={[
        "Initiée par Isham Conrath — diplômé d'un master en Fine Arts de l'Université USC à Los Angeles — avec Lilas en Scène, la Shaky Week est une semaine intensive de théâtre à destination des enfants et des adolescents. D'abord pensée pour explorer le théâtre de Shakespeare, elle s'est progressivement ouverte à d'autres univers : Virginia Woolf, Gertrude Stein…",
        "Aujourd'hui, Isham et Norma co-dirigent la Shaky Week, portés par le désir de faire entendre les textes canoniques à des enfants dès six ans. Mais sans la prétention de former des érudits : l'enjeu est plutôt d'apprendre à comprendre avec ses propres mots, à s'approprier les récits et à en inventer d'autres.",
        "À partir de quelques extraits choisis, les participant·es explorent les intrigues, les racontent, puis improvisent. Et dans cet imaginaire joyeusement débridé, Puck joue des tours à Hamlet, Thisbé devient l'amie des sorcières, et Pyrame ne supporte décidément pas Quince…",
      ]}
      dates={[
        { date: '30 octobre — 3 novembre 2023', place: 'Lilas en Scène (93)' },
        { date: '14 — 18 avril 2025', place: 'Lilas en Scène (93)' },
        { date: '20 — 24 octobre 2025', place: 'Lilas en Scène (93)' },
      ]}
      mediaKind="video"
    />
  );
}

Object.assign(window, {
  ActionHero, ActionMarquee, ActionIntro,
  ActionAreaBoy, ActionFauves, ActionShakespeare,
});
