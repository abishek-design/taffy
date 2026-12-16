import { Snowflake, Star } from 'lucide-react';
import { ANNOUNCEMENTS } from '../../data/navigation';

export function AnnouncementBar() {
  const repeated = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <div
      className="relative bg-black text-white text-[11px] font-medium h-8 flex items-center overflow-hidden"
      role="region"
      aria-label="Promotional offers"
    >
      <div className="w-full overflow-hidden">
        <div className="announcement-track items-center gap-12">
          {repeated.map((text, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 whitespace-nowrap tracking-wide px-3"
            >
              {idx % 2 === 0 ? (
                <Snowflake className="w-3.5 h-3.5 text-white/90 shrink-0" aria-hidden="true" />
              ) : (
                <Star className="w-3.5 h-3.5 text-white/90 shrink-0" aria-hidden="true" />
              )}
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
