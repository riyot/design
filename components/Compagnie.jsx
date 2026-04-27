/* @jsx React.createElement */
/* eslint-disable */

// ============================================================
// Page La Compagnie — L'histoire de la compagnie
// ============================================================

// ---------- Hero photo ----------
function CompagnieHero() {
  return (
    <section style={{
      maxWidth: 1100,
      margin: '0 auto',
      padding: '64px 96px 0',
    }}>
      <div style={{
        width: '100%',
        aspectRatio: '16 / 9',
        background: '#0a0a0a',
        overflow: 'hidden',
      }}>
        <img
          src="uploads/assets/compagnie-hero.webp"
          alt="À l'ombre des vivants — la compagnie"
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>
    </section>
  );
}

// ---------- Marquee LA COMPAGNIE ----------
function CompagnieMarquee({ speed = 50 }) {
  const text = 'LA COMPAGNIE';
  const items = Array.from({ length: 10 }).map((_, i) => (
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
function CompagnieTitleBar() {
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
        À l'ombre des vivants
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
        L'histoire<br/>de la compagnie
      </h1>
    </section>
  );
}

// ---------- Récit (texte long avec rythme) ----------
function CompagnieStory() {
  const bodyStyle = {
    fontFamily: "'Cabin', sans-serif",
    fontSize: 16,
    lineHeight: 1.7,
    color: '#0a0a0a',
  };

  // Petit chapitrage typographique pour structurer la lecture
  // sans toucher au texte (on coupe juste entre paragraphes)
  return (
    <section style={{
      maxWidth: 720,
      margin: '48px auto 0',
      padding: '0 32px',
    }}>
      {/* Paragraphe 1 — avec lettrine */}
      <p style={{ ...bodyStyle, margin: 0 }}>
        <span style={{
          float: 'left',
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 700,
          fontSize: 76,
          lineHeight: 0.85,
          paddingRight: 12,
          paddingTop: 6,
          color: '#0a0a0a',
        }}>M</span>
        onter sur scène en quête de sens, recréer l'unité familiale disparue, se réapproprier les vies qu'ils n'ont jamais vécues et qu'ils envient. Alors tout recréer, tout refabriquer : fonder une compagnie entre frère et sœur, affronter le néant. Il y a celui qui n'aime pas ça, le vide, parce qu'il voudrait pouvoir jouer tout de suite. Et il y a celle qui veut ça, partir de rien. Il y a le comédien et il y a l'écrivaine. Celui qui pleure sur les textes, s'empare des mots, les détourne, chante, joue de la flûte. Et celle qui affronte les mots sans broncher. Et finalement, au-delà des mots, la nécessité de mettre ça sur scène : la totalité d'un monde vu par deux entités différentes nées dans la même famille.
      </p>

      <SectionRule label="I. Premières scènes" />

      <p style={{ ...bodyStyle, margin: 0 }}>
        Ils ont d'abord joué ensemble dans une pièce, ailleurs. Ils y étaient comédiens et musiciens. Mais il leur fallait réaliser tous les deux ce dont ils avaient eu l'intuition séparément : cette vision commune du théâtre qu'ils n'avaient jamais vraiment trouvée. Ils ont monté <em>Le Gorille ou l'impossibilité d'être humain</em> avec le soutien de Lilas en Scène (Les Lilas, Seine Saint-Denis), l'ont joué au festival Écart, au Lavoir Moderne Parisien (Paris). Mais cela ne devait pas s'arrêter là. Ils avaient d'autres idées.
      </p>

      <SectionRule label="II. Le texte et la musique" />

      <p style={{ ...bodyStyle, margin: 0 }}>
        Puis il y a eu cette nécessité : la co-existence du texte et de la musique au plateau. Cette volonté est née de leur formation musicale respective, lui est flûtiste, elle est contrebassiste. Alors, il y a eu la Bretagne, La Barge (Morlaix, Finistère). C'est là qu'est né <em>Sur mon visage la fin de tout</em>. Ce projet théâtral et musical a été accueilli en résidence de création en 2025 à Lilas en Scène (dans le cadre du fond de soutien à la résidence — DRAC Île-de-France), puis présenté pour la première fois les 7 et 8 novembre 2025. Aujourd'hui ce projet est en lice pour l'obtention du Tremplin Drama Queen proposé par le théâtre La Factory à Avignon. Il sera joué à l'Atelier du plateau (Paris) en mai 26.
      </p>

      <SectionRule label="III. Une autre famille" />

      <p style={{ ...bodyStyle, margin: 0 }}>
        Mais en eux bruisse cette autre famille : le grand-père et l'arrière-grand-père qui leur parlent de l'Afrique, de leur travail là-bas, de ce qu'ils y ont fait. Ces récits qui troublent, laissent un malaise, une question ouverte. Pour répondre à cela, la mère leur fait découvrir une pièce : <em>The Beatification of Area Boy</em>, de Wole Soyinka, prix Nobel de littérature. La sœur se dit alors qu'elle veut la traduire. Un an plus tard, la première traduction française de cette pièce est bien avancée. Et, cerise sur le gâteau, Soyinka lui confie les droits du texte et de la musique.
      </p>

      <PullQuote>
        Il faut constituer un groupe d'altérité fertile.
      </PullQuote>

      <p style={{ ...bodyStyle, margin: 0 }}>
        À partir de là, ils pensent : « il faut constituer un groupe d'altérité fertile ». La rencontre a lieu en une semaine avec des acteurs venus du CNSAD, d'anciennes amitiés, du hasard. Il y a la sœur, le frère et la mère à la mise en scène, et les acteurs sur le plateau qui s'emparent du texte en une seconde, qui redéfinissent la traduction. Un début de troupe émerge.
      </p>

      <p style={{ ...bodyStyle, margin: '20px 0 0' }}>
        Tout coïncide : le propos de la pièce et le dessein de la compagnie : redonner au théâtre sa vocation première d'art populaire et de catharsis sociale, de confrontation et d'action. Le geste créateur et la force vitale de Soyinka redonne cet élan que notre théâtre français a trop souvent oublié dans ses tentatives d'innovation stériles ou ses réactualisations prudentes. Lilas en Scène, en partenariat avec la Loge, leur offre l'occasion parfaite de donner une première lecture de la traduction dans le cadre de 4 × 45 minutes de lecture.
      </p>

      <SectionRule label="IV. Et après" />

      <p style={{ ...bodyStyle, margin: 0 }}>
        Mais ils ne s'arrêtent pas là. Et comme par un fait exprès, voilà que la sœur et la mère — la mère de la sœur et du frère — tombent sur une pièce : <em>The Veldt</em> de Ray Bradbury, où les enfants finissent, littéralement, par dévorer leurs parents. Heureux hasard. Le projet est lancé. Ils sont maintenant lauréats de la bourse Création en cours des Ateliers Médicis (2026) et du dispositif le Vivier 2026, nouveau dispositif de soutien aux formes intégrant du numérique en partenariat avec le LUX, scène nationale de Valence, Chroniques, la Chartreuse, le Grenier à Sel et le Pôle Pixel (Villeurbanne).
      </p>
    </section>
  );
}

// ---------- Petit séparateur de section avec libellé ----------
function SectionRule({ label }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 18,
      margin: '40px 0',
    }}>
      <span style={{
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        fontSize: 11,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: '#737373',
        whiteSpace: 'nowrap',
      }}>{label}</span>
      <span style={{
        flex: 1, height: 1, background: '#0a0a0a',
      }} />
    </div>
  );
}

// ---------- Citation isolée ----------
function PullQuote({ children }) {
  return (
    <blockquote style={{
      margin: '40px 0',
      padding: '0 0 0 24px',
      borderLeft: '2px solid #0a0a0a',
      fontFamily: "'Oswald', sans-serif",
      fontWeight: 600,
      fontSize: 'clamp(20px, 2.4vw, 28px)',
      lineHeight: 1.25,
      letterSpacing: '-0.005em',
      textTransform: 'uppercase',
      color: '#0a0a0a',
      textWrap: 'balance',
    }}>
      « {children} »
    </blockquote>
  );
}

// ---------- Vers les spectacles ----------
function CompagnieEnding() {
  const links = [
    { title: 'Fauves',
      sub: "D'après Bradbury — création 2026",
      href: 'Fauves.html' },
    { title: 'The Beatification of Area Boy',
      sub: "D'après Wole Soyinka",
      href: 'The Beatification of Area Boy.html' },
    { title: 'Sur mon visage la fin de tout',
      sub: 'Création musicale et théâtrale',
      href: 'Sur mon visage.html' },
    { title: "Le Gorille ou l'impossibilité d'être humain",
      sub: 'Première création',
      href: 'Le Gorille.html' },
  ];

  return (
    <section style={{
      maxWidth: 1100,
      margin: '96px auto 0',
      padding: '64px 32px 0',
      borderTop: '1px solid #0a0a0a',
    }}>
      <h2 style={{
        margin: '0 0 36px',
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        fontSize: 11,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: '#0a0a0a',
        textAlign: 'center',
      }}>
        Les spectacles
      </h2>

      <ul data-compagnie-list style={{
        listStyle: 'none', margin: 0, padding: 0,
      }}>
        {links.map((l, i) => (
          <li key={i}>
            <a href={l.href} style={{
              display: 'grid',
              gridTemplateColumns: 'auto 1fr auto',
              alignItems: 'baseline',
              gap: 32,
              padding: '24px 0',
              borderTop: '1px solid #e5e5e5',
              borderBottom: i === links.length - 1 ? '1px solid #e5e5e5' : 'none',
              textDecoration: 'none',
              color: '#0a0a0a',
              transition: 'padding-left .25s ease, color .2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.paddingLeft = '12px';
              e.currentTarget.querySelector('[data-arrow]').style.transform = 'translateX(6px)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.paddingLeft = '0';
              e.currentTarget.querySelector('[data-arrow]').style.transform = 'none';
            }}>
              <span style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.18em',
                color: '#737373',
              }}>{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span style={{
                  display: 'block',
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 600,
                  fontSize: 'clamp(18px, 2.2vw, 26px)',
                  letterSpacing: '-0.005em',
                  textTransform: 'uppercase',
                  lineHeight: 1.15,
                }}>{l.title}</span>
                <span style={{
                  display: 'block',
                  marginTop: 4,
                  fontFamily: "'Cabin', sans-serif",
                  fontSize: 13,
                  fontStyle: 'italic',
                  color: '#525252',
                }}>{l.sub}</span>
              </span>
              <span data-arrow style={{
                display: 'inline-flex',
                transition: 'transform .25s ease',
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="1.6"
                     strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12 H19" />
                  <path d="M13 6 L19 12 L13 18" />
                </svg>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

Object.assign(window, {
  CompagnieHero, CompagnieMarquee, CompagnieTitleBar, CompagnieStory,
  CompagnieEnding,
});
