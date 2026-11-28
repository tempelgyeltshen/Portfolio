import React from 'react';

const BRAND_NAME_HEADING =
  'font-bodoni font-normal text-[clamp(34px,7vw,52px)] sm:text-[56px] md:text-[60px] lg:text-[64px] xl:text-[68px] leading-[1.1] tracking-tight text-[#FAF9F6] whitespace-nowrap';

interface BrandMarqueeProps {
  className?: string;
}

export const BrandMarquee: React.FC<BrandMarqueeProps> = ({ className = '' }) => (
  <div className={`overflow-hidden ${className}`}>
    <div className="animate-marquee whitespace-nowrap">
      {[0, 1, 2, 3].map((i) => (
        <h1 key={i} className={BRAND_NAME_HEADING}>
          <span className="text-[#C5A059] italic lowercase">pema&apos;s </span>High Quality Pvt Ltd
        </h1>
      ))}
    </div>
  </div>
);
