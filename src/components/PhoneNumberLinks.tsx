import React from 'react';
import { Phone, MessageCircle, MessageSquare } from 'lucide-react';

interface PhoneNumberLinksProps {
  display: string;
  telNumber: string;
  intlNumber: string;
  className?: string;
}

export const PhoneNumberLinks: React.FC<PhoneNumberLinksProps> = ({
  display,
  telNumber,
  intlNumber,
  className = '',
}) => (
  <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${className}`}>
    <a
      href={`tel:${telNumber}`}
      className="inline-flex items-center gap-1.5 text-inherit transition-colors hover:text-[#C5A059]"
    >
      <Phone className="h-3 w-3 shrink-0 text-[#C5A059]" />
      {display}
    </a>
    <span className="inline-flex items-center gap-2">
      <a
        href={`https://wa.me/${intlNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-[#A1A1AA] transition-colors hover:text-[#25D366]"
        aria-label={`WhatsApp ${display}`}
      >
        <MessageCircle className="h-3 w-3 text-[#25D366]" />
        WhatsApp
      </a>
      <a
        href={`sms:${telNumber}`}
        className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-[#A1A1AA] transition-colors hover:text-[#C5A059]"
        aria-label={`SMS ${display}`}
      >
        <MessageSquare className="h-3 w-3 text-[#C5A059]" />
        SMS
      </a>
    </span>
  </div>
);

export const PHONE_NUMBERS = [
  { display: '+975 17377777', telNumber: '+97517377777', intlNumber: '97517377777' },
] as const;
