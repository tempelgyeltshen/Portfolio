import React from 'react';
import { CHAIRMAN_INFO } from '../data/groupData';
import { BhutaneseTextileBackground } from './BhutaneseMotifs';
import { BrandName } from './BrandName';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative bg-[#FAF9F6] text-[#18181B] py-20 sm:py-28 overflow-hidden">
      <BhutaneseTextileBackground variant="light" opacity={0.10} />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* Left: Header */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#6E5A34]">ABOUT</span>
              <span className="h-px w-12 bg-[#8A7347]/40" />
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-normal tracking-tight text-[#18181B] leading-[1.1]">
              Driven by Purpose.<br />Grounded in Values.
            </h2>

            <div className="pt-6 border-t border-[#E4E4E7] max-w-sm">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#52525B] mb-3">Core Focus</p>
              <p className="text-sm text-[#3F3F46] leading-relaxed">
                Tourism and transportation, traditional Bhutanese arts, enterprise development, food and hospitality, commercial trading, and entertainment.
              </p>
            </div>
          </div>

          {/* Right: Story */}
          <div className="lg:col-span-7 space-y-6 lg:pt-4">
            <p className="text-lg sm:text-xl text-[#3F3F46] leading-relaxed font-light">
              {CHAIRMAN_INFO.fullMessage[0]}
            </p>

            <p className="text-lg sm:text-xl text-[#3F3F46] leading-relaxed font-light">
              {CHAIRMAN_INFO.fullMessage[1]}
            </p>

            <p className="text-lg sm:text-xl text-[#3F3F46] leading-relaxed font-light">
              Today the group turns over more than Nu. 100 crore a year, and we have been serving our customers in Bhutan for over twenty years &mdash; a record built on consistency, trusted partnerships, and steady reinvestment in Bhutanese enterprise.
            </p>

            <div className="pt-8">
              <p className="text-sm font-medium text-[#18181B]">{CHAIRMAN_INFO.name}</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#52525B] mt-1">{CHAIRMAN_INFO.title} &bull; <BrandName sizeClassName="text-[11px] uppercase tracking-[0.2em]" onLight /></p>
            </div>
          </div>

        </div>

        {/* Milestones */}
        <div className="mt-16 pt-10 border-t border-[#E4E4E7] grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-12">
          <div>
            <span className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#8A7347]">20+</span>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#52525B] mt-3">Years in business</p>
          </div>
          <div>
            <span className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#8A7347]">Nu. 100 Cr</span>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#52525B] mt-3">Annual turnover</p>
          </div>
        </div>

        {/* Values Row */}
        <div className="mt-16 pt-12 border-t border-[#E4E4E7] grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          <div>
            <span className="font-serif-luxury text-3xl font-light text-[#8A7347]">01</span>
            <h3 className="font-serif-luxury text-xl font-medium text-[#18181B] mt-4 mb-3">National Self-Reliance</h3>
            <p className="text-sm text-[#3F3F46] leading-relaxed">Developing enterprises that retain capital within Bhutan.</p>
          </div>
          <div>
            <span className="font-serif-luxury text-3xl font-light text-[#8A7347]">02</span>
            <h3 className="font-serif-luxury text-xl font-medium text-[#18181B] mt-4 mb-3">Gross National Happiness</h3>
            <p className="text-sm text-[#3F3F46] leading-relaxed">Commercial success and ecological balance, mutually reinforcing.</p>
          </div>
          <div>
            <span className="font-serif-luxury text-3xl font-light text-[#8A7347]">03</span>
            <h3 className="font-serif-luxury text-xl font-medium text-[#18181B] mt-4 mb-3">Global Integration</h3>
            <p className="text-sm text-[#3F3F46] leading-relaxed">Bridging international markets with Bhutan&apos;s heritage.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
