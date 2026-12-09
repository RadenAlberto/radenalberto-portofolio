import React from 'react';
import { CheckCircle2, FileDown, Github, GraduationCap, Mail, MapPin, Phone, Terminal } from 'lucide-react';
import { GithubActivityLedger } from './GithubActivityLedger';
import { RevealOnScroll } from './RevealOnScroll';
import { downloadFileFromUrl } from '../utils/downloadFile';
import { PROFILE, SKILL_GROUPS } from '../data/portfolio';

export const SkillsCertsSection: React.FC = () => {
  return (
    <section id="keahlian" className="py-8 sm:py-12 space-y-16">
      {/* Top 2-Column Editorial Split: Headline + CV on Left, Academic & Technical Ledger on Right */}
      <RevealOnScroll>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3 font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400">
              <span className="text-[#3B82F6] dark:text-[#06B6D4] font-semibold">05</span>
              <span className="w-8 h-px bg-slate-300 dark:bg-white/20" aria-hidden="true" />
              <span>KOMPETENSI &amp; KEAHLIAN TEKNIS</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold uppercase tracking-tight text-slate-900 dark:text-slate-100 leading-[0.95]">
              Keahlian
              <span className="block text-[#3B82F6] dark:text-[#06B6D4]">&amp; Rekam Jejak</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Fondasi teknis perkuliahan Sistem Informasi Universitas Tarumanagara, keahlian pengembangan aplikasi web &amp; seluler full-stack, administrasi basis data Oracle &amp; Turso DB, serta rekayasa data ETL/OLAP.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              {PROFILE.cvUrl && (
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvDownloadName}
                  onClick={(e) => {
                    e.preventDefault();
                    void downloadFileFromUrl(PROFILE.cvUrl, PROFILE.cvDownloadName);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-medium shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Unduh CV (PDF)</span>
                </a>
              )}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-white/85 dark:bg-[#0D0F17]/90 hover:border-[#3B82F6] dark:hover:border-[#06B6D4] text-slate-800 dark:text-slate-100 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4 text-[#3B82F6] dark:text-[#06B6D4]" />
                <span>Buka GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Architectural Qualification & Student Ledger Card */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-7 rounded-xl border border-slate-300 dark:border-white/15 bg-white/95 dark:bg-[#11131C]/95 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-4">
                <div className="flex items-center gap-2.5 font-mono text-xs font-bold text-[#3B82F6] dark:text-[#06B6D4]">
                  <span className="w-5 h-5 rounded border border-slate-300 dark:border-white/20 bg-slate-950 overflow-hidden shrink-0 flex items-center justify-center ring-1 ring-[#3B82F6]/30 dark:ring-[#06B6D4]/30">
                    <img
                      src={PROFILE.logoUrl}
                      alt="Logo RALN"
                      className="w-full h-full object-cover"
                    />
                  </span>
                  <span>STATUS &amp; KUALIFIKASI AKADEMIK (RALN)</span>
                </div>
                <span className="px-2.5 py-0.5 rounded font-mono text-[11px] font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                  IPK {PROFILE.ipkCurrent} / {PROFILE.ipkMax}
                </span>
              </div>

              <div className="space-y-3 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300">
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-4 h-4 text-[#3B82F6] dark:text-[#06B6D4] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 dark:text-white">Universitas Tarumanagara (UNTAR)</strong>
                    <div className="text-slate-500 dark:text-slate-400">
                      S1 Sistem Informasi — Semester {PROFILE.semesterCurrent} (Sept 2024 – Sekarang)
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 dark:text-white">Kesiapan Magang Industri:</strong>
                    <div className="text-slate-500 dark:text-slate-400">
                      {PROFILE.availability}
                    </div>
                  </div>
                </div>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-[11px]">
                  <div className="p-2.5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#3B82F6] dark:text-[#06B6D4] shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </div>
                  <div className="p-2.5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#3B82F6] dark:text-[#06B6D4] shrink-0" />
                    <span className="truncate">{PROFILE.phone}</span>
                  </div>
                  <div className="p-2.5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#3B82F6] dark:text-[#06B6D4] shrink-0" />
                    <span className="truncate">{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-blue-50/70 dark:bg-[#0B101E] border border-blue-200/80 dark:border-blue-500/20 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="font-semibold text-slate-900 dark:text-white">Mata Kuliah Unggulan:</span>{' '}
                Administrasi Basis Data Oracle, Analisis &amp; Perancangan Sistem Informasi, Pemrograman Web &amp; Seluler, Analisis Big Data, Sistem Penunjang Keputusan, dan Lean Six Sigma.
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>

      {/* Clean Unboxed 4-Column Architectural Skill Ledger */}
      <RevealOnScroll delayMs={60}>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="font-mono text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">
              Inventaris Kompetensi Teknis (Berdasarkan CV Terbaru)
            </div>
            <span className="font-mono text-[11px] text-[#3B82F6] dark:text-[#06B6D4]">
              4 Pilar Utama
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.filename}
                className="pt-4 border-t border-slate-300 dark:border-white/20 space-y-3"
              >
                <div className="font-mono text-[11px] text-[#3B82F6] dark:text-[#06B6D4]">
                  {group.filename}
                </div>
                <h3 className="font-display text-xl font-bold uppercase tracking-tight text-slate-900 dark:text-white">
                  {group.title}
                </h3>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2 leading-snug"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-xs bg-[#3B82F6] dark:bg-[#06B6D4] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>

      {/* Full-Width GitHub Activity Ledger */}
      <RevealOnScroll delayMs={100}>
        <div className="pt-10 border-t border-slate-200 dark:border-white/15">
          <GithubActivityLedger
            badgeLabel="REKAM JEJAK KODE"
            title="Aktivitas GitHub · 26 Minggu Terakhir"
            description="Konsistensi penulisan kode aktif mencakup pengerjaan proyek web full-stack, aplikasi mobile Flutter, eksplorasi basis data Turso & Oracle, serta algoritma Python."
          />
        </div>
      </RevealOnScroll>
    </section>
  );
};
