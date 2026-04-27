/* @jsx React.createElement */
/* eslint-disable */

// Photo placeholder component — documentary B&W look, built with CSS.
// Replace the `src` prop later with a real photograph.
function PhotoFrame({ children, src, alt, tone = 'cool', style }) {
  const tones = {
    // Desaturated blue-grey (statue of liberty / sea / winter sky)
    cool: `linear-gradient(180deg, rgba(200,210,215,0.95) 0%, rgba(170,180,185,0.9) 40%, rgba(140,155,160,0.9) 70%, rgba(110,125,130,1) 100%)`,
    // Warm concrete / brick
    warm: `linear-gradient(180deg, rgba(190,180,170,0.9) 0%, rgba(160,145,130,0.95) 50%, rgba(120,100,85,1) 100%)`,
    // Near-black stage
    ink: `linear-gradient(180deg, #2a2a2a 0%, #0f0f0f 100%)`,
  };
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: tones[tone] || tones.cool,
      backgroundImage: src ? `url(${src})` : tones[tone],
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      ...style,
    }} aria-label={alt}>
      {children}
    </div>
  );
}

function HeroOverlay({ imageSrc }) {
  // Header + hero = 100% de la hauteur de l'écran
  return (
    <section style={{
      position: 'relative',
      width: '100%',
      height: 'calc(100vh - 73px)',
      minHeight: 520,
      overflow: 'hidden',
      background: '#0a0a0a',
    }}>
      {/* Background photo */}
      <PhotoFrame src={imageSrc} alt="Photo documentaire" tone="cool" style={{
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>
        {/* Subtle top-to-bottom darkening for legibility — kept minimal per DS */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.35) 100%)',
        }} />
      </PhotoFrame>

      {/* Giant typographic overlay — "À L'OMBRE / DES VIVANTS" */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridTemplateRows: '1fr 1fr',
        padding: '4vh 5vw',
        color: '#fff',
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '-0.02em',
        lineHeight: 0.92,
      }}>
        <div style={{
          gridColumn: '1', gridRow: '1',
          fontSize: 'clamp(56px, min(11vw, 18vh), 180px)',
          alignSelf: 'start',
        }}>
          À<br/>l'ombre
        </div>
        <div style={{
          gridColumn: '2', gridRow: '2',
          fontSize: 'clamp(56px, min(11vw, 18vh), 180px)',
          alignSelf: 'end',
          justifySelf: 'end',
          textAlign: 'right',
        }}>
          des<br/>vivants
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{
        position: 'absolute',
        bottom: 24, left: '50%',
        transform: 'translateX(-50%)',
        color: 'rgba(255,255,255,0.85)',
        fontFamily: "'Cabin', sans-serif",
        fontSize: 11, fontWeight: 600,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      }}>
        <span>Descendre</span>
        <span style={{ width: 1, height: 36, background: 'rgba(255,255,255,0.85)' }} />
      </div>
    </section>
  );
}

Object.assign(window, { PhotoFrame, HeroOverlay });
