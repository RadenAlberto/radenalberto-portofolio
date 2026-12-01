import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  Bot,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Database,
  ExternalLink,
  Flame,
  Globe,
  Headphones,
  Laptop,
  Layers,
  Lock,
  Music,
  Radio,
  RefreshCw,
  Repeat,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Volume2,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

type ArchTab = 'overview' | 'audio' | 'ai' | 'firestore' | 'admin' | 'lifecycle';

export const RalnfyArchitectureView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ArchTab>('overview');
  const [selectedNode, setSelectedNode] = useState<string | null>('frontend');

  // Interactive Guardrail Test Simulator State
  const [testPrompt, setTestPrompt] = useState('Rekomendasikan lagu jazz santai untuk belajar');
  const [guardrailResult, setGuardrailResult] = useState<{
    status: 'pass' | 'block';
    reply: string;
  }>({
    status: 'pass',
    reply:
      'Tentu! Coba dengarkan "Autumn Leaves" oleh Chet Baker atau "Blue in Green" oleh Miles Davis. Tempo tenang dengan progresi nada halus sangat cocok untuk menemani fokus belajar.',
  });

  // Track-End State Machine Simulator
  const [repeatMode, setRepeatMode] = useState<'off' | 'one' | 'all'>('off');
  const [smartNext, setSmartNext] = useState(true);
  const [hasManualQueue, setHasManualQueue] = useState(false);

  const simulateGuardrail = (query: string) => {
    setTestPrompt(query);
    const lower = query.toLowerCase();
    const isNonMusic =
      lower.includes('politik') ||
      lower.includes('presiden') ||
      lower.includes('pemilu') ||
      lower.includes('sains') ||
      lower.includes('fisika') ||
      lower.includes('coding') ||
      lower.includes('buatkan kode');

    if (isNonMusic) {
      setGuardrailResult({
        status: 'block',
        reply:
          'Maaf, saya adalah asisten musik Ralnfy. Saya hanya dapat menjawab pertanyaan seputar lagu, musisi, genre, audio, dan industri musik.',
      });
    } else {
      setGuardrailResult({
        status: 'pass',
        reply: `Kueri "${query}" valid dalam domain musik! Nelson AI DJ menganalisis mood lagu dan mencari metadata lagu asli di YouTube Music.`,
      });
    }
  };

  const getNextTrackDecision = () => {
    if (repeatMode === 'one') {
      return {
        action: 'Putar Ulang Lagu Sama (0:00)',
        source: 'Track Loop (Repeat One)',
        color: 'text-amber-400',
      };
    }
    if (hasManualQueue) {
      return {
        action: 'Ambil Lagu Teratas Antrean Manual',
        source: 'Priority manualQueue[]',
        color: 'text-purple-400',
      };
    }
    if (smartNext) {
      return {
        action: 'Analisis Kemiripan Artis & Genre via AI',
        source: 'Server /api/youtube/smart-next',
        color: 'text-[#06B6D4]',
      };
    }
    if (repeatMode === 'all') {
      return {
        action: 'Putar Ulang Playlist dari Track #1',
        source: 'Playlist Loop (Repeat All)',
        color: 'text-emerald-400',
      };
    }
    return {
      action: 'Lanjutkan ke Lagu Berikutnya di Playlist',
      source: 'Playlist Sequential Index',
      color: 'text-blue-400',
    };
  };

  const decision = getNextTrackDecision();

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Banner: Enterprise System Overview */}
      <div className="p-4 sm:p-6 rounded-xl border border-slate-300 dark:border-white/15 bg-gradient-to-br from-slate-900 via-[#0B0F1A] to-[#0A1020] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs text-[#06B6D4]">
            <Sparkles className="w-4 h-4" />
            <span className="font-bold uppercase tracking-wider">
              DOKUMEN KONSEP &amp; ARSITEKTUR LENGKAP
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded font-mono text-[11px] font-semibold bg-[#06B6D4]/15 text-[#22D3EE] border border-[#06B6D4]/30">
            Progressive Web App · Cloud Native
          </span>
        </div>

        <div className="space-y-1.5">
          <h4 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
            Ralnfy Music &amp; AI DJ Ecosystem
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
            Aplikasi pemutar musik modern berbasis web yang mengintegrasikan streaming katalog resmi
            YouTube Music, mesin audio synthesizer Web Audio API, kurasi asisten musik Google
            Gemini AI berpagar ketat (*guardrail*), sinkronisasi real-time Firebase Firestore
            antar-perangkat, serta konsol pemantauan telemetri hening (*Admin Console*).
          </p>
        </div>

        {/* Tech Stack Matrix Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-2">
          <div className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] space-y-1">
            <span className="font-mono text-[10px] text-slate-400 uppercase">Front-End</span>
            <div className="text-xs font-semibold text-white">React 19 &amp; TS</div>
          </div>
          <div className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] space-y-1">
            <span className="font-mono text-[10px] text-[#06B6D4] uppercase">Dual Audio</span>
            <div className="text-xs font-semibold text-white">YT IFrame + WebAudio</div>
          </div>
          <div className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] space-y-1">
            <span className="font-mono text-[10px] text-amber-400 uppercase">AI Engine</span>
            <div className="text-xs font-semibold text-white">Gemini (@google/genai)</div>
          </div>
          <div className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] space-y-1">
            <span className="font-mono text-[10px] text-blue-400 uppercase">Backend Proxy</span>
            <div className="text-xs font-semibold text-white">Node.js Express</div>
          </div>
          <div className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] space-y-1">
            <span className="font-mono text-[10px] text-orange-400 uppercase">Database &amp; Auth</span>
            <div className="text-xs font-semibold text-white">Firebase Firestore</div>
          </div>
          <div className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] space-y-1">
            <span className="font-mono text-[10px] text-emerald-400 uppercase">Deployment</span>
            <div className="text-xs font-semibold text-white">PWA Offline-Ready</div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200 dark:border-white/15">
        {[
          { id: 'overview' as const, label: 'Diagram Arsitektur', icon: Layers },
          { id: 'audio' as const, label: 'Dual Audio Engine', icon: Radio },
          { id: 'ai' as const, label: 'Gemini AI & Guardrail', icon: Bot },
          { id: 'firestore' as const, label: 'Firestore Zero-Trust', icon: Database },
          { id: 'admin' as const, label: 'Konsol Admin & Telemetri', icon: Activity },
          { id: 'lifecycle' as const, label: 'Alur Data End-to-End', icon: Zap },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#3B82F6] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Interactive System Flow Diagram */}
      {activeTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-4 sm:p-6 rounded-xl border border-white/10 bg-[#0B0D17] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-slate-400">
                KLIK KOTAK SUBSISTEM UNTUK MELIHAT PERAN SPESIFIK:
              </span>
              <span className="font-mono text-[11px] text-[#06B6D4]">
                Arsitektur 3-Tier Multi-Cloud
              </span>
            </div>

            {/* Interactive Visual Blueprint Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
              {/* Node 1: Client Front-End */}
              <button
                type="button"
                onClick={() => setSelectedNode('frontend')}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedNode === 'frontend'
                    ? 'border-[#06B6D4] bg-[#06B6D4]/10 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-blue-500/20 text-blue-300">
                    TIER 1 · CLIENT
                  </span>
                  <Laptop className="w-4 h-4 text-blue-400" />
                </div>
                <div className="font-display text-base font-bold text-white mb-1">
                  React 19 SPA &amp; PWA
                </div>
                <p className="text-slate-400 text-[11px] font-sans">
                  Sidebar resizable (74px - 340px), Turntable vinyl 3D, lirik sinkron, mode Spotify
                  3-kolom, Wake Lock API.
                </p>
              </button>

              {/* Node 2: Middle-Tier Node.js Proxy & AI */}
              <button
                type="button"
                onClick={() => setSelectedNode('backend')}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedNode === 'backend'
                    ? 'border-[#06B6D4] bg-[#06B6D4]/10 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-purple-500/20 text-purple-300">
                    TIER 2 · PROXY &amp; AI
                  </span>
                  <Cpu className="w-4 h-4 text-purple-400" />
                </div>
                <div className="font-display text-base font-bold text-white mb-1">
                  Express + Gemini API
                </div>
                <p className="text-slate-400 text-[11px] font-sans">
                  Reverse proxy metadata YouTube, AI DJ Nelson dengan guardrail musik, endpoint
                  Smart Next audio matching.
                </p>
              </button>

              {/* Node 3: Cloud Database & Real-Time Sync */}
              <button
                type="button"
                onClick={() => setSelectedNode('cloud')}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedNode === 'cloud'
                    ? 'border-[#06B6D4] bg-[#06B6D4]/10 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300">
                    TIER 3 · CLOUD DATA
                  </span>
                  <Database className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="font-display text-base font-bold text-white mb-1">
                  Firestore &amp; Zero-Trust
                </div>
                <p className="text-slate-400 text-[11px] font-sans">
                  Auto-sync playback lintas perangkat, telemetri hening 45s, 8 pilar security rules,
                  konsol monitoring admin.
                </p>
              </button>
            </div>

            {/* Dynamic Inspector Panel for Selected Node */}
            <div className="p-4 rounded-lg border border-white/10 bg-black/40 space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#06B6D4]">
                <Terminal className="w-3.5 h-3.5" />
                <span className="uppercase font-semibold">
                  Spesifikasi Komponen Terpilih: {selectedNode?.toUpperCase()}
                </span>
              </div>
              {selectedNode === 'frontend' && (
                <div className="text-xs sm:text-sm text-slate-300 space-y-1.5 font-sans leading-relaxed">
                  <p>
                    <strong>Arsitektur Tampilan:</strong> Single-Page Application responsif dengan
                    sidebar fleksibel (dapat di-drag antara 200px hingga 340px atau diperkecil jadi
                    74px). Dilengkapi fitur <em>Auto-minimize Trigger</em>: saat pengguna berada di
                    tampilan layar penuh vinyl lalu mengklik menu/playlist, layar penuh otomatis
                    mengecil agar halaman tujuan langsung tampak.
                  </p>
                  <p>
                    <strong>Pengalaman Audio:</strong> Bottom sticky player dengan slider durasi
                    presisi, live synced lyrics dengan penanda bait aktif, mode Spotify 3-kolom,
                    serta integrasi Wake Lock API agar layar tidak mati saat lagu diputar.
                  </p>
                </div>
              )}
              {selectedNode === 'backend' && (
                <div className="text-xs sm:text-sm text-slate-300 space-y-1.5 font-sans leading-relaxed">
                  <p>
                    <strong>Keamanan Kunci API:</strong> Seluruh panggilan ke Google Gemini API dan
                    pencarian YouTube diisolasi di sisi server (Node.js Express) sehingga API keys
                    tidak pernah bocor ke browser publik.
                  </p>
                  <p>
                    <strong>Pilar AI DJ:</strong> Menggunakan SDK modern{' '}
                    <code>@google/genai</code> untuk percakapan interaktif Nelson AI DJ dan
                    rekomendasi lagu nyata yang valid di YouTube Music.
                  </p>
                </div>
              )}
              {selectedNode === 'cloud' && (
                <div className="text-xs sm:text-sm text-slate-300 space-y-1.5 font-sans leading-relaxed">
                  <p>
                    <strong>Auto-Sync State:</strong> Setiap perubahan lagu, detik pemutaran, volume,
                    atau riwayat pencarian (dibatasi 10 item) disinkronkan ke dokumen Firestore{' '}
                    <code>users/{'{userId}'}/sync/playback_state</code>. Saat pengguna berpindah ke
                    HP atau me-refresh tab, pemutaran langsung pulih di detik yang sama.
                  </p>
                  <p>
                    <strong>8 Pilar Zero-Trust:</strong> Mencegah NoSQL injection dengan skema ketat
                    tipe data dan batasan ukuran array, PII isolation, serta master gate{' '}
                    <code>isOwner(userId)</code>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Tab 2: Dual Audio Engine & State Machine */}
      {activeTab === 'audio' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Engine A */}
            <div className="p-5 rounded-xl border border-white/10 bg-[#0B0D17] space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-semibold">
                <Radio className="w-4 h-4" />
                <span>ENGINE 1 · YOUTUBE IFRAME STREAM</span>
              </div>
              <h5 className="font-display text-lg font-bold text-white">
                Streaming Musik Asli (youtubePlayer.ts)
              </h5>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Memutar lagu resmi langsung dari YouTube Music menggunakan video ID 11 karakter.
                Menangani state listener:
              </p>
              <ul className="space-y-1.5 text-xs text-slate-300 font-mono bg-black/40 p-3 rounded-lg border border-white/5">
                <li>
                  <span className="text-emerald-400">Status 1 (Playing):</span> Timer sinkronisasi
                  lirik berjalan per detik.
                </li>
                <li>
                  <span className="text-amber-400">Status 2 (Paused):</span> Menyimpan checkpoint
                  detik terakhir ke cloud.
                </li>
                <li>
                  <span className="text-[#06B6D4]">Status 0 (Ended):</span> Memicu logika auto-next
                  atau smart-next.
                </li>
                <li>
                  <span className="text-rose-400">Error Handling:</span> Otomatis melewati video jika
                  terkena restriksi hak cipta.
                </li>
              </ul>
            </div>

            {/* Engine B */}
            <div className="p-5 rounded-xl border border-white/10 bg-[#0B0D17] space-y-3">
              <div className="flex items-center gap-2 text-[#06B6D4] font-mono text-xs font-semibold">
                <Volume2 className="w-4 h-4" />
                <span>ENGINE 2 · WEB AUDIO SYNTHESIZER</span>
              </div>
              <h5 className="font-display text-lg font-bold text-white">
                Audio Synthesizer Internal (audioEngine.ts)
              </h5>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Mesin cadangan mandiri tanpa internet berbasis Web Audio API Oscillator &amp;
                GainNode untuk generator melodi atmosferik:
              </p>
              <ul className="space-y-1.5 text-xs text-slate-300 font-mono bg-black/40 p-3 rounded-lg border border-white/5">
                <li>
                  <span className="text-purple-400">Synthwave Bass:</span> Arpeggiator gelombang
                  sawtooth analog.
                </li>
                <li>
                  <span className="text-blue-400">Lo-Fi Chill:</span> Filter low-pass dengan pendar
                  frekuensi hangat.
                </li>
                <li>
                  <span className="text-amber-400">8-Bit Sequencer:</span> Pulsa persegi retro untuk
                  nada chiptune.
                </li>
              </ul>
            </div>
          </div>

          {/* Interactive State Machine Simulator */}
          <div className="p-5 rounded-xl border border-[#06B6D4]/30 bg-gradient-to-br from-[#0B0F1A] to-[#0D1526] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#06B6D4] font-bold">
                SIMULATOR LOGIKA PERGANTIAN LAGU (TRACK-END DECISION TREE)
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                Ubah parameter untuk menguji percabangan
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <div className="flex items-center gap-1.5 p-1 rounded-lg bg-black/50 border border-white/10">
                <span className="text-slate-400 px-2">Repeat Mode:</span>
                {(['off', 'one', 'all'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setRepeatMode(mode)}
                    className={`px-2.5 py-1 rounded capitalize cursor-pointer transition-colors ${
                      repeatMode === mode
                        ? 'bg-[#3B82F6] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSmartNext(!smartNext)}
                className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                  smartNext
                    ? 'border-[#06B6D4] bg-[#06B6D4]/20 text-[#22D3EE]'
                    : 'border-white/10 bg-black/50 text-slate-400'
                }`}
              >
                Smart Next AI: {smartNext ? 'AKTIF' : 'NONAKTIF'}
              </button>

              <button
                type="button"
                onClick={() => setHasManualQueue(!hasManualQueue)}
                className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                  hasManualQueue
                    ? 'border-purple-400 bg-purple-500/20 text-purple-300'
                    : 'border-white/10 bg-black/50 text-slate-400'
                }`}
              >
                Antrean Manual (Queue): {hasManualQueue ? 'ADA LAGU' : 'KOSONG'}
              </button>
            </div>

            <div className="p-4 rounded-lg bg-black/60 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
              <div className="space-y-0.5">
                <span className="text-slate-400 text-[10px]">KEPUTUSAN SISTEM SAAT LAGU SELESAI:</span>
                <div className={`text-sm font-bold ${decision.color}`}>{decision.action}</div>
              </div>
              <div className="px-3 py-1.5 rounded bg-white/5 border border-white/10 text-slate-300 text-[11px] self-start sm:self-auto">
                Trigger: <span className="text-white font-semibold">{decision.source}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tab 3: Google Gemini AI & Musical Guardrails */}
      {activeTab === 'ai' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl border border-white/10 bg-[#0B0D17] space-y-3">
              <div className="flex items-center gap-2 text-purple-400 font-mono text-xs font-semibold">
                <Bot className="w-4 h-4" />
                <span>NELSON AI DJ (/api/dj/chat)</span>
              </div>
              <h5 className="font-display text-lg font-bold text-white">
                Asisten Musik Cerdas Berpagar Ketat (*Guardrail*)
              </h5>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Chatbot percakapan musik interaktif berbasis Gemini API. Sistem menerapkan{' '}
                <strong>Guardrail Otomatis di sisi server</strong>: jika pengguna bertanya di luar
                topik musik (politik, sains, coding umum, gosip), AI otomatis menolak secara santun
                dan menjaga percakapan tetap fokus pada musik.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-white/10 bg-[#0B0D17] space-y-3">
              <div className="flex items-center gap-2 text-[#06B6D4] font-mono text-xs font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>AI PLAYLIST ENGINE (/api/ai/playlist-gen)</span>
              </div>
              <h5 className="font-display text-lg font-bold text-white">
                Kurator Playlist Berdasarkan Selera Pribadi
              </h5>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Menerima suasana/tema (misal: "akustik galau sore hari"). AI membaca preferensi
                koleksi pengguna dari histori (apakah condong ke pop Barat, lagu Indonesia, atau
                K-Pop), lalu merekomendasikan daftar lagu nyata yang terverifikasi ada di YouTube
                Music.
              </p>
            </div>
          </div>

          {/* Interactive Guardrail Test Console */}
          <div className="p-5 rounded-xl border border-purple-500/30 bg-gradient-to-br from-[#0F0D1C] to-[#120E24] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-purple-300 font-bold">
                UJI INTERAKTIF PENGUJIAN GUARDRAIL MUSIK (LIVE SIMULATOR)
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                Uji respons prompt musik vs non-musik
              </span>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <button
                type="button"
                onClick={() => simulateGuardrail('Rekomendasikan lagu jazz santai untuk belajar')}
                className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:border-purple-400 text-slate-200 cursor-pointer"
              >
                Topik Musik (Lolos)
              </button>
              <button
                type="button"
                onClick={() => simulateGuardrail('Siapa calon presiden dan isu politik terkini?')}
                className="px-3 py-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 hover:border-rose-400 text-rose-300 cursor-pointer"
              >
                Topik Non-Musik (Ditolak Guardrail)
              </button>
              <button
                type="button"
                onClick={() => simulateGuardrail('Tolong buatkan kode program Python')}
                className="px-3 py-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 hover:border-rose-400 text-rose-300 cursor-pointer"
              >
                Coding Non-Musik (Ditolak)
              </button>
            </div>

            <div className="p-4 rounded-lg bg-black/60 border border-white/10 space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-white/10 pb-2">
                <span>Input Prompt: "{testPrompt}"</span>
                <span
                  className={`px-2 py-0.5 rounded font-bold uppercase ${
                    guardrailResult.status === 'pass'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {guardrailResult.status === 'pass'
                    ? '✓ LOLOS FILTER MUSIK'
                    : '✕ BLOCKED BY GUARDRAIL'}
                </span>
              </div>
              <p className="text-slate-200 text-xs sm:text-sm font-sans leading-relaxed pt-1">
                {guardrailResult.reply}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tab 4: Firestore Schema & Zero-Trust Security */}
      {activeTab === 'firestore' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-5 rounded-xl border border-white/10 bg-[#0B0D17] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h5 className="font-display text-lg font-bold text-white">
                Struktur Dokumen Firestore NoSQL (Koleksi &amp; Subkoleksi)
              </h5>
              <span className="font-mono text-xs text-emerald-400">Real-Time Sync Ready</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3.5 rounded-lg border border-white/10 bg-black/40 space-y-1.5">
                <div className="text-[#06B6D4] font-semibold">users/{'{userId}'}/sync/playback_state</div>
                <p className="text-slate-400 font-sans text-xs">
                  Auto-Sync dokumen: menyimpan lagu terakhir, detik posisi, layout mode (Standar vs
                  Spotify), status panel kanan, dan 10 kata kunci pencarian terakhir.
                </p>
              </div>

              <div className="p-3.5 rounded-lg border border-white/10 bg-black/40 space-y-1.5">
                <div className="text-purple-400 font-semibold">
                  users/{'{userId}'}/playlists/{'{playlistId}'}/items
                </div>
                <p className="text-slate-400 font-sans text-xs">
                  Sub-koleksi playlist kustom dengan urutan nomor lagu (*orderIndex*) yang mendukung
                  drag &amp; reorder urutan lagu secara instan.
                </p>
              </div>

              <div className="p-3.5 rounded-lg border border-white/10 bg-black/40 space-y-1.5">
                <div className="text-amber-400 font-semibold">userActivity/{'{userId}'}</div>
                <p className="text-slate-400 font-sans text-xs">
                  Telemetri hening: <code>totalOpenSeconds</code>, <code>totalListeningSeconds</code>,
                  top 5 lagu paling sering diulang (*repeat*), dan jenis perangkat (HP vs PC).
                </p>
              </div>

              <div className="p-3.5 rounded-lg border border-white/10 bg-black/40 space-y-1.5">
                <div className="text-emerald-400 font-semibold">users/{'{userId}'}/likedTracks</div>
                <p className="text-slate-400 font-sans text-xs">
                  Koleksi lagu favorit (*Lagu yang Disukai*) dengan filter cepat dan sinkronisasi
                  status tombol hati di pemutar.
                </p>
              </div>
            </div>
          </div>

          {/* 8 Pillars Zero Trust Security Rules */}
          <div className="p-5 rounded-xl border border-emerald-500/30 bg-gradient-to-br from-[#091512] to-[#0A1D1A] space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>8 PILAR KEAMANAN ZERO-TRUST (firestore.rules)</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
              Aturan keamanan Firestore menerapkan validasi kepemilikan mutlak (<code>isOwner(userId)</code>),
              validasi skema ketat terhadap panjang string dan tipe array untuk mencegah serangan NoSQL
              Injection, isolasi data sensitif (PII), serta hak akses khusus admin (*Admin Escape
              Hatch*) bagi email resmi pengembang (<code>lumintzbelajar@gmail.com</code>).
            </p>
          </div>
        </motion.div>
      )}

      {/* Tab 5: Admin Monitoring Console & Telemetry */}
      {activeTab === 'admin' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-5 rounded-xl border border-white/10 bg-[#0B0D17] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h5 className="font-display text-lg font-bold text-white">
                Konsol Pemantauan Admin (/admin) &amp; Telemetri Hening
              </h5>
              <span className="font-mono text-xs text-amber-400">Verifikasi Email Khusus Admin</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              Dashboard analitik untuk memantau performa dan perilaku penggunaan aplikasi secara
              langsung tanpa mengorbankan privasi pengguna:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1">
                <span className="font-mono text-[10px] text-slate-400">METRIK 01</span>
                <div className="text-xs font-bold text-white">Online Sekarang</div>
                <div className="text-[11px] text-[#06B6D4] font-mono">Heartbeat &lt; 2 Menit</div>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1">
                <span className="font-mono text-[10px] text-slate-400">METRIK 02</span>
                <div className="text-xs font-bold text-white">Total Jam Dengar</div>
                <div className="text-[11px] text-emerald-400 font-mono">Audio Aktif</div>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1">
                <span className="font-mono text-[10px] text-slate-400">METRIK 03</span>
                <div className="text-xs font-bold text-white">Global Top 3 Repeat</div>
                <div className="text-[11px] text-amber-400 font-mono">Paling Banyak Diulang</div>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1">
                <span className="font-mono text-[10px] text-slate-400">METRIK 04</span>
                <div className="text-xs font-bold text-white">Perangkat Pengguna</div>
                <div className="text-[11px] text-purple-400 font-mono">HP (Mobile) vs PC</div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs font-sans text-slate-300">
              <strong className="text-white">Fitur Modal Inspeksi Pengguna:</strong>
              <p>
                Admin dapat melihat 3 lagu terbanyak yang diputar berulang oleh pengguna tertentu,
                memeriksa daftar playlist yang dibuat dengan tombol <em>"Buka Isi Lagu"</em>, serta
                memantau durasi buka website vs durasi audio bersuara via sinkronisasi heartbeat 45
                detik.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tab 6: End-to-End Data Lifecycle */}
      {activeTab === 'lifecycle' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="p-5 rounded-xl border border-white/10 bg-[#0B0D17] space-y-4">
            <h5 className="font-display text-lg font-bold text-white">
              Siklus Hidup Data End-to-End (4 Tahapan Arsitektur)
            </h5>

            <div className="space-y-3 font-sans text-xs sm:text-sm">
              <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/10 space-y-1">
                <div className="font-mono text-xs font-bold text-[#06B6D4]">
                  01. STARTUP &amp; HYDRASI DATA
                </div>
                <p className="text-slate-300">
                  Front-end memuat konfigurasi lokal (localStorage) untuk startup instan tanpa
                  flicker. Firebase Auth mendeteksi login Google, lalu listener Firestore
                  mengunduh playlist, lagu disukai, dan state posisi terakhir. Sesi dicatat ke{' '}
                  <code>userActivity</code>.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/10 space-y-1">
                <div className="font-mono text-xs font-bold text-purple-400">
                  02. PENCARIAN, STREAMING, &amp; LIRIK SINKRON
                </div>
                <p className="text-slate-300">
                  Kueri dikirim ke reverse proxy YouTube, kata kunci disimpan ke 10 riwayat
                  pencarian. Saat diputar, YouTube IFrame Player memuat ID video, timer posisi
                  berjalan menyelaraskan lirik sinkron waktu nyata, dan piringan vinyl berputar
                  mulus.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/10 space-y-1">
                <div className="font-mono text-xs font-bold text-emerald-400">
                  03. TELEMETRI HEARTBEAT &amp; SINKRONISASI 45 DETIK
                </div>
                <p className="text-slate-300">
                  Setiap 45 detik dan saat tab ditutup (<code>beforeunload</code>), delta durasi
                  buka, durasi dengar, dan 5 lagu paling sering diulang dikirim ke Firestore secara
                  hening. Dashboard admin langsung menerima data secara real-time.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/10 space-y-1">
                <div className="font-mono text-xs font-bold text-amber-400">
                  04. ERGONOMI &amp; AUTO-MINIMIZE TRIGGER
                </div>
                <p className="text-slate-300">
                  Jika pengguna sedang berada di tampilan layar penuh vinyl piringan hitam lalu
                  mengklik menu di sidebar (Beranda, History, atau Playlist), mode layar penuh
                  otomatis diciutkan agar halaman tujuan langsung tampak tanpa hambatan.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
