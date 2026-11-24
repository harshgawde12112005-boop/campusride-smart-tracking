import React from 'react';

/**
 * Official CDGI Brand Logo (Chameli Devi Group of Institutions, Indore)
 */
export const CdgiLogo = ({ className = '', size = 'normal' }) => {
  const isCompact = size === 'compact';
  const imgHeight = isCompact ? 32 : 40;

  return (
    <div className={`cdgi-brand ${className}`} style={{ display: 'inline-flex', alignItems: 'center' }}>
      <img
        src="/assets/cdgi-official-logo.png"
        alt="CDGI - Chameli Devi Group of Institutions"
        style={{
          height: `${imgHeight}px`,
          width: 'auto',
          objectFit: 'contain',
          display: 'block'
        }}
        onError={(e) => {
          // Fallback if image path fails
          e.currentTarget.style.display = 'none';
        }}
      />
    </div>
  );
};

/**
 * Official CDGI Circular Seal Emblem
 */
export const CdgiEmblem = ({ size = 26 }) => {
  return (
    <img
      src="/assets/cdgi-seal.png"
      alt="CDGI Official Seal"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'contain',
        borderRadius: '50%',
        display: 'inline-block',
        flexShrink: 0
      }}
    />
  );
};

/**
 * Official CampusRide Pin Icon (Teal Bus Interlocking with Orange Pin)
 */
export const CampusRidePinIcon = ({ size = 42 }) => {
  return (
    <img
      src="/assets/campusride-mark.png"
      alt="CampusRide Icon"
      style={{
        width: `${size}px`,
        height: 'auto',
        objectFit: 'contain',
        display: 'inline-block',
        flexShrink: 0,
        filter: 'drop-shadow(0 2px 6px rgba(242, 106, 33, 0.25))'
      }}
    />
  );
};

/**
 * Official CampusRide Logo (Interlocking Mark + Typography)
 */
export const CampusRideLogo = ({ className = '', size = 'normal', showSubtitle = true }) => {
  const isCompact = size === 'compact';
  const isLarge = size === 'large';

  const markSize = isLarge ? 48 : isCompact ? 34 : 40;
  const titleSize = isLarge ? '26px' : isCompact ? '18px' : '22px';
  const subtitleSize = isLarge ? '12px' : isCompact ? '9.5px' : '11px';

  return (
    <div className={`campusride-brand ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
      <CampusRidePinIcon size={markSize} />

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'baseline' }}>
          <span
            style={{
              fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: titleSize,
              color: '#0A233A',
              letterSpacing: '-0.4px',
              lineHeight: 1.1,
            }}
          >
            Campus<span style={{ color: '#008374' }}>Ride</span>
          </span>
        </div>
        {showSubtitle && (
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: subtitleSize,
              color: '#64748B',
              letterSpacing: '0.2px',
              lineHeight: 1.2,
              marginTop: '1px',
            }}
          >
            Connecting CDGI
          </span>
        )}
      </div>
    </div>
  );
};
