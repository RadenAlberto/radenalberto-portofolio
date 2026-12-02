import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Cloud,
  CloudOff,
  Cpu,
  Database,
  Eye,
  FileText,
  Flame,
  Globe,
  Headphones,
  Laptop,
  Layers,
  Lock,
  Monitor,
  Music,
  Play,
  Radio,
  RefreshCw,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Volume2,
  Wifi,
  WifiOff,
  X,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

type ArchTab =
  | 'overview'
  | 'localfirst'
  | 'sync'
  | 'websocket'
  | 'audio'
  | 'resilience';

export const CatatanArchitectureView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ArchTab>('overview');
  const [selectedTier, setSelectedTier] = useState<string | null>('client');

  // Interactive 3-Way Conflict Simulator State
  const [selectedDiffView, setSelectedDiffView] = useState<'local' | 'remote' | 'merged'>('merged');

  // Interactive Panic Revoke Simulator State
  const [panicState, setPanicState] = useState<'idle' | 'broadcasting' | 'revoked'>('idle');
  const [panicLogs, setPanicLogs] = useState<string[]>([
    '[WebSocket Server] Sesi aktif terdaftar: 2 perangkat online.',
    '[Device #1] MacBook Pro (Owner Session) — IP 182.1.24.12 — Jakarta',
    '[Device #2] Perangkat Browser Mencurigakan — IP 103.47.132.88 — Surabaya',
  ]);

  // Interactive AI Fallback Ladder State
  const [geminiStatus, setGeminiStatus] = useState<'online' | 'rate_limited' | 'offline'>('online');

  // Interactive Soundscape Preset Inspector State
  const [selectedSoundscape, setSelectedSoundscape] = useState<'rain' | 'wind' | 'vinyl' | 'cafe'>('rain');

  const triggerPanicRevoke = () => {
    setPanicState('broadcasting');
    const newLogs = [
      ...panicLogs,
      '[Owner Action] 🚨 Panic Revoke tombol ditekan dari panel Pengaturan!',
      '[Express Auth] Token sesi #8f9b... diverifikasi sebagai OWNER.',
      '[WebSocket Hub] Memancarkan sinyal `REVOKE_SESSION` ke perangkat target...',
    ];
    setPanicLogs(newLogs);

    setTimeout(() => {
      setPanicState('revoked');
      setPanicLogs((prev) => [
        ...prev,
        '[Target Device] Sinyal `REVOKE_SESSION` diterima via ws:// dalam 14ms.',
        '[Target Sandbox] LocalStorage & Bearer token seketika dihapus.',
        '[Target UI] Layar target otomatis terkunci ke LockScreen tanpa refresh!',
      ]);
    }, 900);
  };

  const resetPanicSimulator = () => {
    setPanicState('idle');
    setPanicLogs([
      '[WebSocket Server] Sesi aktif terdaftar: 2 perangkat online.',
      '[Device #1] MacBook Pro (Owner Session) — IP 182.1.24.12 — Jakarta',
      '[Device #2] Perangkat Browser Mencurigakan — IP 103.47.132.88 — Surabaya',
    ]);
  };

  const soundscapeSpecs = {
    rain: {
      name: 'Hujan Deras Prosedural',
      generator: 'Math.random() White Noise + BiquadFilter (Lowpass 850 Hz)',
      modulation: 'Gain LFO 0.3 Hz untuk modulasi tetesan air dinamis',
      bandwidth: '0 KB (Kalkulasi matematika runtime Web Audio API murni)',
      description: 'Menghasilkan frekuensi spektrum lebar yang menutupi kebisingan latar (sound masking) untuk fokus belajar mendalam.',
    },
    wind: {
      name: 'Deru Angin Pegunungan',
      generator: 'Pink Noise Generator (1/f filter) + Bandpass 340 Hz (Q=1.8)',
      modulation: 'Automated frequency sweep antara 280 Hz - 520 Hz',
      bandwidth: '0 KB (Bebas unduhan audio loop MP3)',
      description: 'Variasi hembusan udara organik yang menenangkan denyut nadi saat mengerjakan tugas berkonsentrasi tinggi.',
    },
    vinyl: {
      name: 'Derit Piringan Hitam (Vinyl Crackle)',
      generator: 'Impulse Poisson Generator + Highpass Filter (2.4 kHz)',
      modulation: 'Random crackle threshold trigger dengan amplitudo mikro',
      bandwidth: '0 KB (Sintetis prosedural real-time)',
      description: 'Memberikan nuansa hangat analog klasik khas gramofon tanpa desis rekaman berulang.',
    },
    cafe: {
      name: 'Desau Kafe Akustik',
      generator: 'Pink Noise multi-band + Convolver Reverb Filter (1.2 kHz)',
      modulation: 'Dual-deck gain panning kiri-kanan acak',
      bandwidth: '0 KB (Sintesis gelombang browser)',
      description: 'Meniru suasana kedai kopi produktif untuk merangsang kreativitas menulis jurnal dan esai.',
    },
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Banner: Enterprise System Overview */}
      <div className="p-4 sm:p-6 rounded-xl border border-slate-300 dark:border-white/15 bg-gradient-to-br from-slate-900 via-[#0C121E] to-[#0A1628] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-[#10B981]/20 text-[#34D399] font-mono text-xs font-bold border border-[#10B981]/40 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              OFFLINE-FIRST ARCHITECTURE
            </span>
            <span className="px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 font-mono text-xs border border-blue-500/20">
              React 19 • Turso libSQL • Web Audio API
            </span>
          </div>
          <a
            href="https://raln-catatanweb.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#34D399] hover:underline"
          >
            <span>raln-catatanweb.onrender.com</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div>
          <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
            Catatanku Studio: Arsitektur Ruang Kerja Produktivitas Offline-First
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
            Sistem terintegrasi yang dirancang dengan filosofi <strong className="text-white">Local-First</strong>: 
            penulisan dengan latensi 0 ms di browser/desktop native, sinkronisasi otomatis ke Turso Cloud Edge libSQL, 
            mesin audio prosedural sintesis Web Audio API (0 KB kuota), serta pengamanan sesi real-time berbasis WebSocket Panic Revocation.
          </p>
        </div>

        {/* High-Impact Architectural Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
          <div className="p-3 rounded-lg bg-black/40 border border-white/10">
            <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Latensi Tulis Lokal</div>
            <div className="text-lg sm:text-xl font-bold font-mono text-[#34D399]">0 ms</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Optimistic UI React 19</div>
          </div>
          <div className="p-3 rounded-lg bg-black/40 border border-white/10">
            <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Isolasi Mode Guest</div>
            <div className="text-lg sm:text-xl font-bold font-mono text-blue-400">100% Air-Gapped</div>
            <div className="text-[11px] text-slate-400 mt-0.5">catatanku_guest_* sandbox</div>
          </div>
          <div className="p-3 rounded-lg bg-black/40 border border-white/10">
            <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Audio Bandwidth</div>
            <div className="text-lg sm:text-xl font-bold font-mono text-amber-400">0 KB Stream</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Sintesis Derau Web Audio</div>
          </div>
          <div className="p-3 rounded-lg bg-black/40 border border-white/10">
            <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Enkripsi Brankas</div>
            <div className="text-lg sm:text-xl font-bold font-mono text-emerald-400">AES-GCM 256</div>
            <div className="text-[11px] text-slate-400 mt-0.5">PBKDF2 100k Iterations</div>
          </div>
        </div>
      </div>

      {/* Sub-Tab Navigation Bar */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-white/10 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`px-3 py-2 rounded-lg font-mono text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'overview'
              ? 'bg-[#10B981] text-slate-950 font-bold shadow-xs'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>1. Blueprint 3-Tier</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('localfirst')}
          className={`px-3 py-2 rounded-lg font-mono text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'localfirst'
              ? 'bg-[#10B981] text-slate-950 font-bold shadow-xs'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>2. Local-First &amp; Sandboxing</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('sync')}
          className={`px-3 py-2 rounded-lg font-mono text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'sync'
              ? 'bg-[#10B981] text-slate-950 font-bold shadow-xs'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>3. Turso Sync &amp; 3-Way Diff</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('websocket')}
          className={`px-3 py-2 rounded-lg font-mono text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'websocket'
              ? 'bg-[#10B981] text-slate-950 font-bold shadow-xs'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Radio className="w-3.5 h-3.5" />
          <span>4. WebSocket &amp; Panic Revoke</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('audio')}
          className={`px-3 py-2 rounded-lg font-mono text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'audio'
              ? 'bg-[#10B981] text-slate-950 font-bold shadow-xs'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Headphones className="w-3.5 h-3.5" />
          <span>5. Mesin Audio Prosedural</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('resilience')}
          className={`px-3 py-2 rounded-lg font-mono text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'resilience'
              ? 'bg-[#10B981] text-slate-950 font-bold shadow-xs'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>6. AI Ladder &amp; Brankas AES</span>
        </button>
      </div>

      {/* TAB 1: BLUEPRINT 3-TIER SYSTEM OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-slate-950/70 space-y-4">
            <div className="flex items-center justify-between">
              <h5 className="font-mono text-sm font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#34D399]" />
                <span>DIAGRAM ARSITEKTUR 3-TIER (CLIENT • BACKEND • EDGE DATABASE)</span>
              </h5>
              <span className="font-mono text-[11px] text-slate-400">Klik komponen untuk detail teknis</span>
            </div>

            {/* Interactive Tier Architecture Nodes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Tier 1: Client Application */}
              <button
                type="button"
                onClick={() => setSelectedTier('client')}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedTier === 'client'
                    ? 'border-[#10B981] bg-[#10B981]/10 ring-1 ring-[#10B981]/50'
                    : 'border-white/10 bg-slate-900/60 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-[#10B981]/20 text-[#34D399] font-bold">
                    TIER 1 · CLIENT RUNTIME
                  </span>
                  <div className="flex items-center gap-1 text-slate-400">
                    <Laptop className="w-4 h-4" />
                    <Smartphone className="w-4 h-4" />
                  </div>
                </div>
                <div className="font-bold text-white text-base">React 19 &amp; Tauri Native</div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Local-first UI dengan latensi input 0 ms, PWA offline caching via Service Worker, Web Audio API procedural engine, dan Tauri v2 Rust wrapper (&lt;50MB RAM).
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  <span className="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[10px] text-slate-300">Optimistic UI</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[10px] text-slate-300">LocalStorage Scope</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[10px] text-slate-300">Tauri v2 / Rust</span>
                </div>
              </button>

              {/* Tier 2: Backend Proxy & Real-time Server */}
              <button
                type="button"
                onClick={() => setSelectedTier('server')}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedTier === 'server'
                    ? 'border-blue-500 bg-blue-500/10 ring-1 ring-blue-500/50'
                    : 'border-white/10 bg-slate-900/60 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-blue-500/20 text-blue-400 font-bold">
                    TIER 2 · BACKEND API &amp; WS
                  </span>
                  <Server className="w-4 h-4 text-blue-400" />
                </div>
                <div className="font-bold text-white text-base">Node.js Express &amp; WebSocket</div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Menangani autentikasi bcrypt/PBKDF2, sinkronisasi data `/api/turso/sync`, heartbeat geo-tracking, siaran Panic Revoke `REVOKE_SESSION`, dan AI proxy fallback.
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  <span className="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[10px] text-blue-300">WebSocket ws://</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[10px] text-blue-300">Panic Revocation</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[10px] text-blue-300">Geo Heartbeat</span>
                </div>
              </button>

              {/* Tier 3: Turso Cloud Edge Database */}
              <button
                type="button"
                onClick={() => setSelectedTier('database')}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedTier === 'database'
                    ? 'border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/50'
                    : 'border-white/10 bg-slate-900/60 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-amber-500/20 text-amber-400 font-bold">
                    TIER 3 · PERSISTENCE EDGE
                  </span>
                  <Database className="w-4 h-4 text-amber-400" />
                </div>
                <div className="font-bold text-white text-base">Turso Cloud (libSQL)</div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Edge SQLite database terdistribusi global dengan latensi query &lt;15ms. Dilengkapi fallback embedded SQLite lokal saat koneksi internet offline total.
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  <span className="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[10px] text-amber-300">Edge SQLite</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[10px] text-amber-300">Zero-Loss Backup</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[10px] text-amber-300">Diff Engine</span>
                </div>
              </button>
            </div>

            {/* Selected Node Deep-Dive Inspection */}
            <div className="p-4 rounded-xl bg-black/50 border border-white/10">
              {selectedTier === 'client' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#34D399] font-semibold">
                    <Laptop className="w-4 h-4" />
                    <span>DETAIL TEKNIS TIER 1: FRONTEND LOCAL-FIRST SPA &amp; NATIVE DESKTOP</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-bold text-white">1. Optimistic React 19 State</div>
                      <p className="text-slate-400">
                        Setiap goresan teks pada Editor Markdown, ceklis tugas, dan matriks kebiasaan langsung direfleksikan seketika di DOM tanpa menunggu handshake server.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-bold text-white">2. Dual Distribution (PWA + Desktop)</div>
                      <p className="text-slate-400">
                        Distribusi web PWA dengan caching offline Service Worker + aplikasi desktop Tauri v2 native berbasis Rust dengan efisiensi RAM sangat tinggi (&lt;50MB).
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-bold text-white">3. Procedural Audio Synthesizer</div>
                      <p className="text-slate-400">
                        Generator suara fokus (Hujan, Angin, Vinyl, Kafe) disintesis matematis secara langsung oleh Web Audio API tanpa membutuhkan kuota unduh berkas audio berukuran besar.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {selectedTier === 'server' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-blue-400 font-semibold">
                    <Server className="w-4 h-4" />
                    <span>DETAIL TEKNIS TIER 2: NODE.JS EXPRESS REST API &amp; WEBSOCKET REAL-TIME</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-bold text-white">1. Real-Time WebSocket Channel</div>
                      <p className="text-slate-400">
                        Koneksi dua arah berkelanjutan (`ws://` / `wss://`) untuk memantau status heartbeat perangkat dan sinkronisasi instan saat terjadi mutasi data.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-bold text-white">2. Panic Revocation Engine</div>
                      <p className="text-slate-400">
                        Saat Owner mencabut sesi dari dashboard, server memancarkan sinyal `REVOKE_SESSION` yang seketika mengunci layar perangkat target dalam hitungan milidetik.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-bold text-white">3. Secure AI Proxy &amp; Resilient Fallback</div>
                      <p className="text-slate-400">
                        Mengisolasi API key Google Gemini di server, dengan tangga fallback otomatis ke Open-Meteo dan iTunes API jika kuota habis.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {selectedTier === 'database' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-amber-400 font-semibold">
                    <Database className="w-4 h-4" />
                    <span>DETAIL TEKNIS TIER 3: TURSO CLOUD (LIBSQL) &amp; ZERO-LOSS RESILIENCE</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-bold text-white">1. Edge SQLite libSQL Replicas</div>
                      <p className="text-slate-400">
                        Query database dieksekusi di edge node terdekat dari lokasi pengguna, menghasilkan latensi pembacaan data di bawah 15 milidetik.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-bold text-white">2. Embedded Local SQLite Fallback</div>
                      <p className="text-slate-400">
                        Pada runtime desktop native Tauri, jika perangkat tidak terhubung internet, mutasi data dialihkan ke file embedded SQLite lokal secara transparan.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-bold text-white">3. 3-Way Conflict Engine</div>
                      <p className="text-slate-400">
                        Jika dua perangkat mengedit catatan yang sama saat offline, sistem menampilkan modal resolusi diff visual (Lokal vs Remote vs Gabungan).
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LOCAL-FIRST WRITING & MULTI-USER SANDBOXING */}
      {activeTab === 'localfirst' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Guest Sandbox vs Registered Account */}
            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-slate-950/70 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#34D399] font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>ISOLASI MULTI-USER (TAHAP 1)</span>
              </div>
              <h5 className="font-bold text-white text-base">Air-Gapped Guest Sandboxing</h5>
              <p className="text-xs text-slate-300 leading-relaxed">
                Catatanku Studio memisahkan secara ketat penyimpanan data antara pengguna tamu dan pengguna terdaftar untuk menjamin privasi absolut:
              </p>

              <div className="space-y-2.5 pt-2">
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 space-y-1">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-amber-400">Opsi A: Mode Tamu (Guest Mode)</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">100% Air-Gapped</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Data disimpan secara terisolasi ke prefix storage <code className="text-[#34D399]">catatanku_guest_*</code> di LocalStorage browser. Data tidak pernah dikirim ke server Turso Cloud, mencegah tabrakan data antar pengguna di perangkat publik.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 space-y-1">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-blue-400">Opsi B: Akun Terdaftar (Owner / Member)</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">Cloud Sync Active</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Login diverifikasi dengan hash bcrypt + PBKDF2/SHA-512 atau OTP. Sesi menerbitkan Bearer Token aman yang dicatat bersama sidik jari perangkat (Device Fingerprint) dan Geo-Aware Tracking.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 space-y-1">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-purple-400">16-Digit Emergency Backup Codes</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">Zero-Lockout</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Pengguna dibekali kode pemulihan darurat 16 digit yang disimpan lokal untuk membuka brankas catatan saat koneksi internet atau server email mati total.
                  </p>
                </div>
              </div>
            </div>

            {/* Optimistic UI & User-Scoped Storage Pipeline */}
            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-slate-950/70 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#34D399] font-bold">
                <Zap className="w-4 h-4" />
                <span>LOCAL-FIRST WRITING ENGINE (TAHAP 2)</span>
              </div>
              <h5 className="font-bold text-white text-base">Alur Penulisan Catatan Latensi 0 ms</h5>
              <p className="text-xs text-slate-300 leading-relaxed">
                Mekanisme mutasi state di frontend menggunakan arsitektur penulisan bertingkat:
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-black/40 border border-white/10">
                  <div className="w-6 h-6 rounded-full bg-[#10B981]/20 text-[#34D399] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div>
                    <div className="font-bold text-white text-xs">Input Pengguna pada Editor Markdown</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Pengguna mengetik di mode Meja Tulis, Zen, atau Tinta Emas. Setiap karakter ditangkap event handler React 19.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-black/40 border border-white/10">
                  <div className="w-6 h-6 rounded-full bg-[#10B981]/20 text-[#34D399] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    2
                  </div>
                  <div>
                    <div className="font-bold text-white text-xs">Optimistic DOM Rendering (0 ms)</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      State lokal seketika ter-update di layar tanpa menunggu respons jaringan (eliminasi lag mengetik).
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-black/40 border border-white/10">
                  <div className="w-6 h-6 rounded-full bg-[#10B981]/20 text-[#34D399] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    3
                  </div>
                  <div>
                    <div className="font-bold text-white text-xs">User-Scoped Key Local Persistence</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Payload di-serialize ke fungsi <code className="text-[#34D399]">getUserScopedKey(userId, 'notes')</code>. Jika browser crash atau tab tertutup mendadak, data 100% aman tersimpan di disk lokal.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TURSO SYNC & 3-WAY CONFLICT RESOLUTION */}
      {activeTab === 'sync' && (
        <div className="space-y-6">
          <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-slate-950/70 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#34D399] font-bold">
                  <RefreshCw className="w-4 h-4" />
                  <span>SINKRONISASI OTOMATIS &amp; RESOLUSI KONFLIK (TAHAP 3)</span>
                </div>
                <h5 className="font-bold text-white text-base mt-1">
                  Engine Sinkronisasi Turso libSQL dengan Debounce &amp; Exponential Backoff
                </h5>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-300 font-mono text-xs border border-blue-500/30">
                Hook useTursoSync
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Ketika data lokal bermutasi, hook <code className="text-[#34D399] bg-black/40 px-1 py-0.5 rounded">useTursoSync</code> menerapkan jeda anti-spam debounce agar tidak memboroskan bandwidth jaringan saat pengguna sedang mengetik cepat. Payload dikirim ke endpoint <code className="text-blue-400 bg-black/40 px-1 py-0.5 rounded">/api/turso/sync</code> dengan Bearer Token. Jika offline, sistem beralih ke exponential backoff dan mencoba ulang secara berkala saat jaringan pulih.
            </p>

            {/* Interactive 3-Way Conflict Diff Simulator */}
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-400">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>SIMULATOR RESOLUSI KONFLIK 3-WAY (LOCAL VS REMOTE VS MERGED)</span>
                </div>
                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-white/5 border border-white/10 font-mono text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedDiffView('local')}
                    className={`px-2.5 py-1 rounded cursor-pointer transition-colors ${
                      selectedDiffView === 'local'
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Versi Lokal (Laptop)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedDiffView('remote')}
                    className={`px-2.5 py-1 rounded cursor-pointer transition-colors ${
                      selectedDiffView === 'remote'
                        ? 'bg-blue-500 text-white font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Versi Remote (Cloud Turso)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedDiffView('merged')}
                    className={`px-2.5 py-1 rounded cursor-pointer transition-colors ${
                      selectedDiffView === 'merged'
                        ? 'bg-[#10B981] text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    ✨ Resolusi Cerdas (Gabungan)
                  </button>
                </div>
              </div>

              {/* Diff Code Display Box */}
              <div className="p-4 rounded-lg bg-[#090D14] border border-white/10 font-mono text-xs space-y-2">
                <div className="text-slate-500 text-[11px] mb-2">
                  // File target: notes/arsip-skripsi-bab3.md • Diedit bersamaan pada 2 perangkat offline
                </div>

                {selectedDiffView === 'local' && (
                  <div className="space-y-1 text-slate-300">
                    <div className="text-amber-400 font-bold"># Bab 3: Analisis &amp; Desain Sistem (Diubah di Laptop)</div>
                    <div>- Menambahkan diagram alur autentikasi biometric.</div>
                    <div className="text-amber-300 bg-amber-500/10 p-1.5 rounded border border-amber-500/20">
                      + [Tambahan Lokal]: Tabel spesifikasi server PostgreSQL &amp; Redis Cache untuk session store.
                    </div>
                    <div>- Dokumentasi API endpoint v1 selesai diuji.</div>
                  </div>
                )}

                {selectedDiffView === 'remote' && (
                  <div className="space-y-1 text-slate-300">
                    <div className="text-blue-400 font-bold"># Bab 3: Analisis &amp; Desain Sistem (Diubah di Smartphone)</div>
                    <div>- Menambahkan diagram alur autentikasi biometric.</div>
                    <div className="text-blue-300 bg-blue-500/10 p-1.5 rounded border border-blue-500/20">
                      + [Tambahan Remote]: Catatan revisi dari dosen pembimbing mengenai batas toleransi latensi &lt;20ms.
                    </div>
                    <div>- Dokumentasi API endpoint v1 selesai diuji.</div>
                  </div>
                )}

                {selectedDiffView === 'merged' && (
                  <div className="space-y-1 text-slate-300">
                    <div className="text-[#34D399] font-bold"># Bab 3: Analisis &amp; Desain Sistem (Hasil Rekonsiliasi Otomatis)</div>
                    <div>- Menambahkan diagram alur autentikasi biometric.</div>
                    <div className="text-amber-300 bg-amber-500/10 p-1 rounded border-l-2 border-amber-500">
                      + [Lokal]: Tabel spesifikasi server PostgreSQL &amp; Redis Cache untuk session store.
                    </div>
                    <div className="text-blue-300 bg-blue-500/10 p-1 rounded border-l-2 border-blue-500">
                      + [Remote]: Catatan revisi dari dosen pembimbing mengenai batas toleransi latensi &lt;20ms.
                    </div>
                    <div>- Dokumentasi API endpoint v1 selesai diuji.</div>
                    <div className="mt-2 text-emerald-400 text-[11px] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Status: Berhasil digabungkan tanpa data loss via Three-Way Merge Algorithm.</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: WEBSOCKET & PANIC REVOCATION SIMULATOR */}
      {activeTab === 'websocket' && (
        <div className="space-y-6">
          <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-slate-950/70 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-rose-400 font-bold">
                  <Radio className="w-4 h-4" />
                  <span>MANAJEMEN SESI REAL-TIME &amp; PANIC REVOKE (TAHAP 4)</span>
                </div>
                <h5 className="font-bold text-white text-base mt-1">
                  Protokol WebSocket ws:// dengan Siaran REVOKE_SESSION Instan
                </h5>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-rose-500/20 text-rose-300 font-mono text-xs border border-rose-500/30">
                Panic Revoke Engine
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Setiap instance Catatanku Studio membuka koneksi WebSocket dua arah ke server Express. Ketika Owner mendeteksi aktivitas mencurigakan dari perangkat lain, fitur <strong className="text-rose-400">Panic Revoke</strong> memancarkan sinyal pembatalan sesi secara serentak ke seluruh edge node, menghapus token lokal, dan mengunci perangkat target seketika dalam hitungan milidetik.
            </p>

            {/* Interactive Panic Revocation Tester */}
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-bold text-white text-sm flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                    <span>Uji Coba Langsung Panic Revocation</span>
                  </div>
                  <div className="text-xs text-slate-400">
                    Simulasikan Owner mencabut hak akses pada perangkat browser Surabaya yang mencurigakan.
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {panicState === 'revoked' ? (
                    <button
                      type="button"
                      onClick={resetPanicSimulator}
                      className="px-3 py-1.5 rounded-lg border border-white/20 font-mono text-xs text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
                    >
                      Reset Simulator
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={triggerPanicRevoke}
                      disabled={panicState === 'broadcasting'}
                      className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-mono text-xs font-bold transition-all shadow-md cursor-pointer flex items-center gap-2"
                    >
                      <ShieldAlert className="w-4 h-4" />
                      <span>{panicState === 'broadcasting' ? 'Memancarkan Sinyal...' : '🚨 Trigger Panic Revoke'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Status Visual Representation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-lg bg-slate-900/90 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-slate-200">Device #1 (Owner Laptop)</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold">
                      ACTIVE &amp; SECURE
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Sesi terverifikasi • IP: 182.1.24.12 • Kredensial Owner sah • Status WebSocket: Connected
                  </p>
                </div>

                <div className={`p-3 rounded-lg border transition-all space-y-2 ${
                  panicState === 'revoked'
                    ? 'bg-rose-950/40 border-rose-500/60 text-rose-200'
                    : 'bg-slate-900/90 border-white/10 text-slate-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold">Device #2 (Perangkat Target)</span>
                    <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                      panicState === 'revoked'
                        ? 'bg-rose-500 text-white animate-pulse'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {panicState === 'revoked' ? 'LOCKED / REVOKED' : 'SUSPECT DEVICE'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {panicState === 'revoked'
                      ? 'Token dibatalkan seketika • Layar terkunci ke LockScreen (14ms) • Data lokal dihapus'
                      : 'Terdeteksi login baru di lokasi berbeda • Menunggu konfirmasi otorisasi Owner'}
                  </p>
                </div>
              </div>

              {/* Live Terminal Log Stream */}
              <div className="p-3 rounded-lg bg-[#070A0F] border border-white/10 font-mono text-xs space-y-1">
                <div className="flex items-center gap-2 text-slate-500 text-[11px] border-b border-white/10 pb-1.5 mb-1.5">
                  <Terminal className="w-3.5 h-3.5 text-rose-400" />
                  <span>WEBSOCKET LIVE AUDIT TRAIL LOG</span>
                </div>
                {panicLogs.map((log, idx) => (
                  <div
                    key={idx}
                    className={`${
                      log.includes('🚨')
                        ? 'text-rose-400 font-bold'
                        : log.includes('seketika')
                        ? 'text-[#34D399] font-bold'
                        : 'text-slate-300'
                    }`}
                  >
                    {log}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: PROCEDURAL WEB AUDIO SOUNDSCAPE */}
      {activeTab === 'audio' && (
        <div className="space-y-6">
          <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-slate-950/70 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#34D399] font-bold">
                  <Headphones className="w-4 h-4" />
                  <span>MESIN AUDIO PROSEDURAL &amp; DUAL-DECK CROSSFADE (TAHAP 5)</span>
                </div>
                <h5 className="font-bold text-white text-base mt-1">
                  Sintesis Frekuensi Web Audio API (0 KB Kuota Unduh)
                </h5>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-[#10B981]/20 text-[#34D399] font-mono text-xs border border-[#10B981]/30">
                BiquadFilterNode &amp; GainNode
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Alih-alih mengunduh rekaman MP3 berukuran puluhan megabyte, Catatanku Studio memanfaatkan algoritma sintesis matematis langsung di dalam browser via <code className="text-[#34D399] bg-black/40 px-1 py-0.5 rounded">AudioContext</code>. Derau putih (white noise) dan derau merah muda (pink noise) difilter secara parametrik untuk merekayasa atmosfer alam tak terbatas tanpa menggunakan kuota internet sama sekali.
            </p>

            {/* Interactive Soundscape Synthesizer Inspector */}
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-200">
                  PILIH SUASANA FOKUS UNTUK MEMBEDAH FORMULA AUDIO
                </span>
                <span className="text-[11px] font-mono text-slate-400">Efisiensi Bandwidth: 100%</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['rain', 'wind', 'vinyl', 'cafe'] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedSoundscape(key)}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                      selectedSoundscape === key
                        ? 'border-[#10B981] bg-[#10B981]/15 ring-1 ring-[#10B981]'
                        : 'border-white/10 bg-slate-900/60 hover:border-white/20'
                    }`}
                  >
                    <div className="font-bold text-xs text-white capitalize">{soundscapeSpecs[key].name}</div>
                    <div className="font-mono text-[10px] text-[#34D399] mt-1">Procedural DSP</div>
                  </button>
                ))}
              </div>

              {/* Formula & Node Blueprint of Selected Soundscape */}
              <div className="p-4 rounded-lg bg-[#0A0E17] border border-white/10 space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-bold text-white text-sm">
                    {soundscapeSpecs[selectedSoundscape].name}
                  </span>
                  <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-amber-500/20 text-amber-300 font-bold">
                    Bandwidth: {soundscapeSpecs[selectedSoundscape].bandwidth}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <span className="font-mono text-[11px] text-slate-400 uppercase">Generator Gelombang</span>
                    <p className="font-mono text-slate-200 bg-black/40 p-2 rounded border border-white/5">
                      {soundscapeSpecs[selectedSoundscape].generator}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[11px] text-slate-400 uppercase">DSP Filter &amp; Modulasi</span>
                    <p className="font-mono text-slate-200 bg-black/40 p-2 rounded border border-white/5">
                      {soundscapeSpecs[selectedSoundscape].modulation}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 pt-1 leading-relaxed">
                  <strong className="text-white">Dampak Psikologis Fokus:</strong> {soundscapeSpecs[selectedSoundscape].description}
                </p>

                {/* Comparison Callout */}
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
                  <span className="text-slate-400">
                    Perbandingan: Pemutar MP3 tradisional memakai <strong className="text-rose-400">~25 MB per jam</strong>, sedangkan Sintesis Prosedural Catatanweb memakai <strong className="text-[#34D399]">0 KB</strong> dengan durasi tanpa batas.
                  </span>
                  <span className="px-2 py-1 rounded bg-[#10B981]/20 text-[#34D399] font-mono font-bold shrink-0">
                    Dual-Deck Crossfade A/B
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: RESILIENT AI LADDER & ZERO-KNOWLEDGE BACKUP */}
      {activeTab === 'resilience' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Multi-Tier AI Fallback Ladder */}
            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-slate-950/70 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-purple-400 font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>AI RESILIENT PIPELINE (TAHAP 6)</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                  Zero-Crash Policy
                </span>
              </div>

              <h5 className="font-bold text-white text-base">Tangga Cadangan AI Berlapis</h5>
              <p className="text-xs text-slate-300 leading-relaxed">
                Fitur Wawasan AI Kebiasaan &amp; Analisis Catatan terhubung ke Google Gemini API (@google/genai). Jika kuota API habis (429) atau koneksi timeout, sistem otomatis menuruni tangga fallback tanpa pernah membuat UI aplikasi crash:
              </p>

              {/* Interactive Fallback Tester */}
              <div className="space-y-2 pt-1 font-mono text-xs">
                <div className="flex items-center gap-1.5 p-1 rounded-lg bg-black/40 border border-white/10 mb-2">
                  <span className="text-[11px] text-slate-400 px-2">Status Gemini:</span>
                  <button
                    type="button"
                    onClick={() => setGeminiStatus('online')}
                    className={`px-2 py-1 rounded cursor-pointer ${
                      geminiStatus === 'online' ? 'bg-[#10B981] text-slate-950 font-bold' : 'text-slate-400'
                    }`}
                  >
                    Online (200)
                  </button>
                  <button
                    type="button"
                    onClick={() => setGeminiStatus('rate_limited')}
                    className={`px-2 py-1 rounded cursor-pointer ${
                      geminiStatus === 'rate_limited' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
                    }`}
                  >
                    Limit (429)
                  </button>
                  <button
                    type="button"
                    onClick={() => setGeminiStatus('offline')}
                    className={`px-2 py-1 rounded cursor-pointer ${
                      geminiStatus === 'offline' ? 'bg-rose-500 text-white font-bold' : 'text-slate-400'
                    }`}
                  >
                    Offline / Down
                  </button>
                </div>

                <div className={`p-2.5 rounded-lg border transition-all ${
                  geminiStatus === 'online'
                    ? 'border-[#10B981] bg-[#10B981]/15 text-slate-100'
                    : 'border-white/10 bg-slate-900/40 text-slate-500'
                }`}>
                  <div className="flex items-center justify-between font-bold">
                    <span>Tier 1: Google Gemini API (Server Proxy)</span>
                    {geminiStatus === 'online' && <Check className="w-3.5 h-3.5 text-[#34D399]" />}
                  </div>
                  <div className="text-[11px] mt-0.5">Analisis kebiasaan mendalam &amp; kurasi refleksi harian cerdas.</div>
                </div>

                <div className={`p-2.5 rounded-lg border transition-all ${
                  geminiStatus === 'rate_limited'
                    ? 'border-amber-500 bg-amber-500/15 text-slate-100'
                    : 'border-white/10 bg-slate-900/40 text-slate-500'
                }`}>
                  <div className="flex items-center justify-between font-bold">
                    <span>Tier 2: Public API Fallback (Open-Meteo &amp; iTunes)</span>
                    {geminiStatus === 'rate_limited' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                  </div>
                  <div className="text-[11px] mt-0.5">Pengambilan cuaca lokal dan metadata lagu dialihkan ke API publik tanpa kuota.</div>
                </div>

                <div className={`p-2.5 rounded-lg border transition-all ${
                  geminiStatus === 'offline'
                    ? 'border-rose-500 bg-rose-500/15 text-slate-100'
                    : 'border-white/10 bg-slate-900/40 text-slate-500'
                }`}>
                  <div className="flex items-center justify-between font-bold">
                    <span>Tier 3: Local Heuristic Rule-Based Engine</span>
                    {geminiStatus === 'offline' && <Check className="w-3.5 h-3.5 text-rose-400" />}
                  </div>
                  <div className="text-[11px] mt-0.5">Kalkulasi streak konsistensi 30 hari dijalankan dengan algoritma matematika lokal di browser.</div>
                </div>
              </div>
            </div>

            {/* Zero-Knowledge AES-GCM 256 Vault & Cross Platform */}
            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-slate-950/70 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-[#34D399] font-bold">
                  <Lock className="w-4 h-4" />
                  <span>DISTRIBUSI &amp; ENKRIPSI (TAHAP 7)</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#10B981]/20 text-[#34D399]">
                  Zero-Knowledge
                </span>
              </div>

              <h5 className="font-bold text-white text-base">Ekspor Brankas Terenkripsi AES-GCM 256</h5>
              <p className="text-xs text-slate-300 leading-relaxed">
                Menjamin kedaulatan data pengguna secara mutlak tanpa ketergantungan pihak ketiga:
              </p>

              <div className="space-y-2.5 pt-1 text-xs">
                <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1">
                  <div className="font-bold text-white flex items-center justify-between">
                    <span>1. Derivasi Kunci PBKDF2 (100.000 Iterasi)</span>
                    <span className="font-mono text-[10px] text-amber-400">SHA-256 Salt</span>
                  </div>
                  <p className="text-slate-400">
                    Kata sandi brankas diproses melalui 100.000 putaran kalkulasi kriptografi untuk menghasilkan kunci simetris 256-bit yang kebal terhadap serangan brute-force.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1">
                  <div className="font-bold text-white flex items-center justify-between">
                    <span>2. Enkripsi Terotentikasi AES-GCM 256-bit</span>
                    <span className="font-mono text-[10px] text-[#34D399]">Zero-Knowledge</span>
                  </div>
                  <p className="text-slate-400">
                    Seluruh catatan, agenda, dan matriks kebiasaan dienkripsi menjadi berkas snapshot JSON terenkripsi. Server tidak pernah mengetahui isi kunci dekripsi.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1">
                  <div className="font-bold text-white flex items-center justify-between">
                    <span>3. Distribusi Desktop Native Tauri v2</span>
                    <span className="font-mono text-[10px] text-blue-400">&lt;50MB RAM</span>
                  </div>
                  <p className="text-slate-400">
                    Dikemas dengan wrapper webview Rust yang menghasilkan binary desktop ringan berukuran kecil dengan sistem pembaruan otomatis di latar belakang.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Engineer Credit Bar */}
      <div className="p-4 rounded-xl border border-white/10 bg-slate-900/60 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#34D399]" />
          <span>
            Arsitek Sistem &amp; Lead Engineer:{' '}
            <strong className="text-white font-mono">{PROFILE.fullName}</strong> (S1 Sistem Informasi UNTAR)
          </span>
        </div>
        <div className="font-mono text-[11px] text-[#34D399]">
          VERIFIED PRODUCTION SPEC • 2026
        </div>
      </div>
    </div>
  );
};
