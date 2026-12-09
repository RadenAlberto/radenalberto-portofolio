import React, { useMemo, useState } from 'react';
import { ArrowRight, FileDown } from 'lucide-react';
import { FocusArchitectureIllustration } from './FocusSection';
import { HeroSection } from './HeroSection';
import { ProjectDetailModal, ProjectSpecCard } from './ProjectSpecCard';
import { RevealOnScroll } from './RevealOnScroll';
import { UntarBuilding3D } from './UntarBuilding3D';
import { downloadFileFromUrl } from '../utils/downloadFile';
import {
  FOCUS_ITEMS,
  PROFILE,
  PROJECT_SECTION_CONFIG,
  PROJECTS,
  ProjectItem,
  SKILL_GROUPS,
  getContributionWeeks,
} from '../data/portfolio';

export type PageId =
  | 'beranda'
  | 'tentang'
  | 'fokus'
  | 'proyek'
  | 'keahlian'
  | 'sertifikat';

interface HomeHighlightsProps {
  copied: boolean;
  onCopyEmail: () => void;
  onNavigate: (page: PageId) => void;
  theme?: 'dark' | 'light';
}

export const HomeHighlights: React.FC<HomeHighlightsProps> = ({
  copied,
  onCopyEmail,
  onNavigate,
  theme = 'dark',
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const showcaseProjects = useMemo(() => {
    const prioritized = [
      ...PROJECTS.filter((p) => p.featured),
      ...PROJECTS.filter((p) => !p.featured),
    ];
    return prioritized.slice(0, PROJECT_SECTION_CONFIG.homeShowcaseCount);
  }, []);
  const weeks = useMemo(() => getContributionWeeks(), []);
  const totalContribs = useMemo(
    () => weeks.flat().reduce((acc, day) => acc + day.count, 0),
    [weeks]
  );

  return (
    <div className="space-y-14 sm:space-y-20 pb-8">
      {/* 01 — Clean Editorial Hero */}
      <HeroSection
        copied={copied}
        onCopyEmail={onCopyEmail}
        onExploreProjects={() => onNavigate('proyek')}
        onExploreAbout={() => onNavigate('tentang')}
        theme={theme}
      />

      {/* 02 — Blueprint Snapshot: Tentang & 3D Gedung II UNTAR */}
      <section aria-label="Ringkasan profil dan model 3D UNTAR">
        <RevealOnScroll>
          <div className="relative p-1.5 border border-slate-300 dark:border-white/20 bg-white/40 dark:bg-[#0D0F17]/45 backdrop-blur-[2px]">
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#3B82F6] dark:border-[#06B6D4]"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#3B82F6] dark:border-[#06B6D4]"
            />

            <div className="border border-slate-300/80 dark:border-white/15 p-4 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Info */}
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <div className="flex items-center gap-3 font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      <span className="text-[#3B82F6] dark:text-[#06B6D4] font-semibold">02</span>
                      <span className="w-8 h-px bg-slate-300 dark:bg-white/20" aria-hidden="true" />
                      <span>PROFIL &amp; AKADEMIK</span>
                    </div>
                    <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-slate-100 leading-none">
                      Tentang Saya
                    </h2>
                  </div>

                  <dl className="divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10">
                    <div className="py-2.5 grid grid-cols-12 gap-2 items-baseline">
                      <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        Nama
                      </dt>
                      <dd className="col-span-8 text-sm font-medium text-slate-900 dark:text-slate-100">
                        {PROFILE.fullName}
                      </dd>
                    </div>
                    <div className="py-2.5 grid grid-cols-12 gap-2 items-baseline">
                      <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        Universitas
                      </dt>
                      <dd className="col-span-8 text-sm text-slate-700 dark:text-slate-200">
                        Universitas Tarumanagara
                      </dd>
                    </div>
                    <div className="py-2.5 grid grid-cols-12 gap-2 items-center">
                      <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        Program Studi
                      </dt>
                      <dd className="col-span-8 flex flex-wrap items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                        <span>S1 Sistem Informasi</span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-white/25">·</span>
                        <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#22D3EE]">
                          Semester {PROFILE.semesterCurrent}
                        </span>
                      </dd>
                    </div>
                  </dl>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {PROFILE.aboutParagraphs[0]}
                  </p>

                  {/* Compact Semester + IPK Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-[#11131C]/80 space-y-2.5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Semester
                      </div>
                      <div className="font-display text-3xl font-extrabold text-[#3B82F6] dark:text-[#06B6D4] tabular-nums leading-none">
                        05<span className="text-base text-slate-400 font-semibold">/08</span>
                      </div>
                      <div className="grid grid-cols-8 gap-1">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <span
                            key={i}
                            className={`h-1.5 rounded-full ${
                              i < 4
                                ? 'bg-[#3B82F6]'
                                : i === 4
                                ? 'bg-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.8)]'
                                : 'bg-slate-200 dark:bg-white/10'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-lg border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-[#11131C]/80 space-y-2.5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        IPK Saat Ini
                      </div>
                      <div className="font-display text-3xl font-extrabold text-[#3B82F6] dark:text-[#06B6D4] tabular-nums leading-none">
                        3.23<span className="text-base text-slate-400 font-semibold">/4.00</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]"
                          style={{ width: '80.75%' }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-1 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('tentang')}
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#3B82F6] dark:text-[#06B6D4] hover:underline cursor-pointer"
                    >
                      <span>Buka Halaman Tentang Lengkap</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right Transparent 3D Gedung Utama UNTAR */}
                <div className="lg:col-span-6 pt-6 border-t border-slate-200/80 dark:border-white/10 lg:pt-0 lg:border-t-0">
                  <UntarBuilding3D theme={theme} />
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 03 — Alternating Editorial Highlights: Sedang Dipelajari */}
      <section aria-label="Fokus belajar saat ini" className="space-y-10">
        <RevealOnScroll>
          <div className="pb-5 border-b border-slate-200 dark:border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                <span className="text-[#3B82F6] dark:text-[#06B6D4] font-semibold">03</span>
                <span className="w-8 h-px bg-slate-300 dark:bg-white/20" aria-hidden="true" />
                <span>FOKUS SAAT INI</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-slate-100 leading-none">
                Sedang Dipelajari
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('fokus')}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#3B82F6] dark:text-[#06B6D4] hover:underline self-start sm:self-auto cursor-pointer"
            >
              <span>Buka Halaman Fokus</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </RevealOnScroll>

        <div className="space-y-14">
          {FOCUS_ITEMS.map((item, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <RevealOnScroll key={item.filename} delayMs={idx * 70}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    idx > 0 ? 'pt-10 border-t border-slate-200/80 dark:border-white/10' : ''
                  }`}
                >
                  <div
                    className={`lg:col-span-6 flex items-center justify-center ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <FocusArchitectureIllustration
                      variant={idx === 0 ? 'fullstack' : 'datamobile'}
                    />
                  </div>
                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="font-mono text-xs text-[#3B82F6] dark:text-[#06B6D4]">
                      {item.indexLabel} · <span className="text-slate-500 dark:text-slate-400">{item.filename}</span>
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-slate-100 leading-[1.04]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* 04 — Showcase Karya & Eksperimen */}
      <section aria-label="Proyek pilihan karya dan eksperimen" className="space-y-10">
        <RevealOnScroll>
          <div className="pb-5 border-b border-slate-200 dark:border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                <span className="text-[#3B82F6] dark:text-[#06B6D4] font-semibold">04</span>
                <span className="w-8 h-px bg-slate-300 dark:bg-white/20" aria-hidden="true" />
                <span>PORTOFOLIO PILIHAN</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-slate-100 leading-none">
                Karya &amp; Eksperimen
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('proyek')}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#3B82F6] dark:text-[#06B6D4] hover:underline self-start sm:self-auto cursor-pointer"
            >
              <span>Lihat Semua {PROJECTS.length} Proyek</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </RevealOnScroll>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            showcaseProjects.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          } gap-6 items-stretch pt-2 pb-2`}
        >
          {showcaseProjects.map((project, idx) => {
            const originalIdx = PROJECTS.findIndex((p) => p.id === project.id);
            return (
              <RevealOnScroll key={project.id} delayMs={idx * 70} className="flex">
                <ProjectSpecCard
                  project={project}
                  index={originalIdx}
                  onSelect={setSelectedProject}
                />
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* 05 — Technical Competency & Activity Ledger Snapshot */}
      <section aria-label="Ringkasan keahlian teknis, CV, dan aktivitas GitHub">
        <RevealOnScroll>
          <div className="pt-10 border-t border-slate-200 dark:border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Heading + CV */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400">
                <span className="text-[#3B82F6] dark:text-[#06B6D4] font-semibold">05</span>
                <span className="w-8 h-px bg-slate-300 dark:bg-white/20" aria-hidden="true" />
                <span>KOMPETENSI &amp; AKTIVITAS</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-slate-100 leading-[0.95]">
                Keahlian &amp;
                <span className="block text-[#3B82F6] dark:text-[#06B6D4]">Rekam Jejak</span>
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Pengembangan aplikasi web &amp; seluler modern, administrasi basis data Oracle &amp; Turso DB, rekayasa data ETL/OLAP, serta{' '}
                <span className="font-mono font-semibold text-[#3B82F6] dark:text-[#06B6D4]">
                  {totalContribs}
                </span>{' '}
                kontribusi kode aktif dalam 26 minggu terakhir.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('keahlian')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Lihat Seluruh Keahlian &amp; Grid GitHub</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {PROFILE.cvUrl && (
                  <a
                    href={PROFILE.cvUrl}
                    download={PROFILE.cvDownloadName}
                    onClick={(e) => {
                      e.preventDefault();
                      void downloadFileFromUrl(PROFILE.cvUrl, PROFILE.cvDownloadName);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-white/85 dark:bg-[#0D0F17]/90 hover:border-[#3B82F6] dark:hover:border-[#06B6D4] text-slate-800 dark:text-slate-100 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileDown className="w-4 h-4 text-[#3B82F6] dark:text-[#06B6D4]" />
                    <span>Unduh CV (PDF)</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right: Technical Competency Preview Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.filename}
                  className="p-4 sm:p-5 rounded-lg border border-slate-300 dark:border-white/15 bg-white/95 dark:bg-[#11131C]/95 space-y-2 hover:border-[#3B82F6]/60 dark:hover:border-[#06B6D4]/60 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#3B82F6] dark:text-[#06B6D4]">
                    <span>{group.filename}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white uppercase tracking-tight">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {group.items.slice(0, 5).map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded text-[11px] font-mono border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                    {group.items.length > 5 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-400">
                        +{group.items.length - 5} lainnya
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Direct Modal when clicking a card in showcase */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};
