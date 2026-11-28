import React from 'react';

interface BrandNameProps {
  className?: string;
  sizeClassName?: string;
  as?: 'span' | 'p' | 'div';
  onLight?: boolean;
}

export const BrandName: React.FC<BrandNameProps> = ({
  className = '',
  sizeClassName = '',
  as: Tag = 'span',
  onLight = false,
}) => (
  <Tag className={`font-bodoni font-normal leading-[1.1] tracking-tight ${sizeClassName} ${className}`}>
    <span className={`${onLight ? 'text-[#8A7347]' : 'text-[#C5A059]'} italic lowercase`}>pema&apos;s </span>
    <span className={onLight ? 'text-[#18181B]' : 'text-[#FAF9F6]'}>High Quality Pvt Ltd</span>
  </Tag>
);
