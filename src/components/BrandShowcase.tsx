import React from 'react';
import './BrandShowcase.css';

type Brand = {
  /** Display name, also used as the image alt text. */
  name: string;
  /** Optional logo file. When omitted, a typographic wordmark is rendered. */
  logo?: string;
  /** Optional wordmark styling tweaks for partner brands without a logo file. */
  wordmarkClassName?: string;
  /** Optional logo styling tweaks for brands with a logo file. */
  logoClassName?: string;
};

/**
 * Partner & collaborator brands.
 * Drop a logo file into public/assets and set `logo: '/assets/<file>'` to use it;
 * every logo is fitted into the same fixed box so the row stays evenly weighted.
 */
const BRANDS: Brand[] = [
  { name: 'Amankora', logo: '/assets/amankora.png', logoClassName: 'hq-brand-logo-large' },
  { name: 'Bosch', logo: '/assets/Bosch-Logo.png' },
  { name: 'KSEIBI', logo: '/assets/KSEIBI-LOGO-1920x666-1-1024x355.png' },
  { name: 'YATO', logo: '/assets/yato-tools.svg' },
];

const BrandMark: React.FC<{ brand: Brand }> = ({ brand }) => {
  if (brand.logo) {
    return <img className={`hq-brand-logo ${brand.logoClassName ?? ''}`.trim()} src={brand.logo} alt={brand.name} loading="lazy" draggable={false} />;
  }

  return (
    <span className={`hq-brand-wordmark ${brand.wordmarkClassName ?? ''}`.trim()}>
      <span className="hq-brand-wordmark-mark" aria-hidden="true" />
      {brand.name}
    </span>
  );
};

export const BrandShowcase: React.FC = () => {
  return (
    <section id="brands" className="hq-brand-section" aria-labelledby="brand-showcase-title">
      <div className="hq-brand-inner">
        <div className="hq-brand-heading">
          <span className="hq-brand-heading-label" id="brand-showcase-title">
            Partners &amp; Collaborators
          </span>
          <span className="hq-brand-heading-rule" aria-hidden="true" />
        </div>
      </div>

      <div className="hq-brand-viewport">
        <div className="hq-brand-track">
          <ul className="hq-brand-group">
            {BRANDS.map((brand) => (
              <li className="hq-brand-item" key={brand.name}>
                <BrandMark brand={brand} />
              </li>
            ))}
          </ul>

          <ul className="hq-brand-group" aria-hidden="true">
            {BRANDS.map((brand) => (
              <li className="hq-brand-item" key={`${brand.name}-duplicate`}>
                <BrandMark brand={brand} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hq-brand-inner">
        <p className="hq-brand-caption">Trusted partnerships across Bhutan and beyond</p>
      </div>
    </section>
  );
};

export default BrandShowcase;
