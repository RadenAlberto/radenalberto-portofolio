import React, { useMemo, useState } from 'react';
import { ArrowRight, Github } from 'lucide-react';
import {
  ContributionDay,
  PROFILE,
  getContributionWeeks,
} from '../data/portfolio';

interface GithubActivityLedgerProps {
  title?: string;
  badgeLabel?: string;
  description?: string;
  className?: string;
}

export const GithubActivityLedger: React.FC<GithubActivityLedgerProps> = ({
  title = 'Aktivitas GitHub · 26 Minggu Terakhir',
  badgeLabel = 'KONSISTENSI KODE',
  description,
  className = '',
}) => {
  const weeks = useMemo(() => getContributionWeeks(), []);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const totalContribs = useMemo(
    () => weeks.flat().reduce((acc, day) => acc + day.count, 0),
    [weeks]
  );

  const getCellColorClass = (level: ContributionDay['level']) => {
    switch (level) {
      case 0:
        return 'bg-slate-200/80 dark:bg-white/[0.06]';
      case 1:
        return 'bg-[#3B82F6]/30 dark:bg-[#3B82F6]/35';
      case 2:
        return 'bg-[#3B82F6]/60 dark:bg-[#3B82F6]/60';
      case 3:
        return 'bg-[#06B6D4]/75 dark:bg-[#06B6D4]/80';
      case 4:
        return 'bg-[#06B6D4] dark:bg-[#22D3EE] shadow-[0_0_8px_rgba(6,182,212,0.5)]';
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span className="text-[#3B82F6] dark:text-[#06B6D4] font-semibold">{badgeLabel}</span>
            <span className="w-6 h-px bg-slate-300 dark:bg-white/20" aria-hidden="true" />
            <span>{title}</span>
          </div>
          <div className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-slate-100 leading-none">
            {totalContribs}{' '}
            <span className="text-[#3B82F6] dark:text-[#06B6D4]">Kontribusi Kode</span>
          </div>
          {description && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed pt-0.5">
              {description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500 dark:text-slate-400 self-start sm:self-auto">
          <span>Sedikit</span>
          <span className="w-2.5 h-2.5 rounded-[2px] bg-slate-200/80 dark:bg-white/[0.06]" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#3B82F6]/35" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#3B82F6]/60" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#06B6D4]/80" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#06B6D4]" />
          <span>Banyak</span>
        </div>
      </div>

      <div className="p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-[#11131C]/80 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 min-h-[22px]">
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {hoveredDay
              ? `${hoveredDay.date} — ${hoveredDay.count} kontribusi kode`
              : 'Arahkan kursor ke sel untuk melihat tanggal dan jumlah kontribusi'}
          </span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3B82F6] dark:text-[#06B6D4] hover:underline"
          >
            <Github className="w-3.5 h-3.5" />
            <span>LIHAT PROFIL GITHUB RADENALBERTO</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto pb-1">
          <div
            className="grid grid-flow-col gap-1.5 sm:gap-2 min-w-[640px]"
            role="grid"
            aria-label="Grid aktivitas kontribusi kode 26 minggu terakhir"
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-1.5 sm:gap-2">
                {week.map((day) => (
                  <button
                    key={day.date}
                    type="button"
                    onMouseEnter={() => setHoveredDay(day)}
                    onFocus={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    aria-label={`${day.date}: ${day.count} kontribusi`}
                    className={`w-full aspect-square min-w-[14px] rounded-[3px] transition-transform duration-100 hover:scale-125 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#06B6D4] cursor-pointer ${getCellColorClass(
                      day.level
                    )}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
