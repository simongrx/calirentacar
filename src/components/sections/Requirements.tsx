import type { PointerEvent } from 'react';
import { Check, MessageCircle, User, Building2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import {
  requirements,
  requirementsHeading,
  requirementsNote,
  type RequirementGroup,
} from '../../data/content';
import { DEFAULT_MESSAGE, getWhatsAppLink } from '../../lib/whatsapp';

const GROUP_ICONS: LucideIcon[] = [User, Building2];

// Cursor spotlight (matches the fleet cards).
const handleSpotlight = (e: PointerEvent<HTMLDivElement>) => {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

function RequirementCard({ group, Icon }: { group: RequirementGroup; Icon: LucideIcon }) {
  return (
    <div
      onPointerMove={handleSpotlight}
      className="card-spotlight group relative flex flex-col rounded-2xl border border-white/50 bg-white/70 p-7 shadow-elevation-2 backdrop-blur-md transition-transform duration-300 motion-safe:hover:-translate-y-1"
    >
      <h3 className="flex items-center gap-3 text-xl font-semibold">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-primary/10 text-red-primary">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        {group.title}
      </h3>

      <ul className="mt-5 space-y-3">
        {group.items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-success" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <a
        href={getWhatsAppLink(DEFAULT_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-1.5 font-semibold text-red-primary hover:text-red-dark"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        {requirementsNote}
      </a>
    </div>
  );
}

export function Requirements() {
  return (
    <section id="requisitos" className="scroll-mt-20 px-4 pb-16 md:pb-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title={requirementsHeading.title}
          subtitle={requirementsHeading.subtitle}
        />
        <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
          {requirements.map((group, i) => (
            <RequirementCard
              key={group.title}
              group={group}
              Icon={GROUP_ICONS[i % GROUP_ICONS.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
