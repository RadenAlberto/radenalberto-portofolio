import React, { Component, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileDown,
  Globe,
  Link2,
  Lock,
  LogOut,
  Monitor,
  MousePointerClick,
  RefreshCw,
  Search,
  ShieldAlert,
  Smartphone,
  Tablet,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  Timestamp,
} from 'firebase/firestore';
import {
  auth,
  AUTHORIZED_ADMIN_EMAILS,
  db,
  googleProvider,
  handleFirestoreError,
  isAuthorizedAdminUser,
  onAuthStateChanged,
  OperationType,
  signInWithPopup,
  signOut,
  type User,
} from '../lib/firebase';
import {
  isSelfTrackingExcluded,
  setSelfTrackingExcluded,
  VISITOR_COLLECTION,
  type VisitorSessionRecord,
} from '../lib/analytics';
import { PROFILE } from '../data/portfolio';

interface AdminDashboardProps {
  theme: 'dark' | 'light';
  onToggleTheme: (next: 'dark' | 'light') => void;
  onExitAdmin: () => void;
}

class AdminErrorBoundary extends Component<
  { children: React.ReactNode },
  { errorMessage: string | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { errorMessage: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { errorMessage: error.message };
  }

  render() {
    if (this.state.errorMessage) {
      return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-[#F8FAFC] dark:bg-[#090A0F] text-slate-900 dark:text-slate-100">
          <div className="max-w-lg w-full p-6 rounded-xl border border-rose-500/40 bg-white dark:bg-[#11131C] space-y-4">
            <div className="flex items-center gap-2.5 text-rose-500 font-mono text-xs font-semibold uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Terjadi Kesalahan Panel Admin</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 break-words font-mono text-xs bg-slate-100 dark:bg-black/30 p-3 rounded-lg border border-slate-200 dark:border-white/10">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-[#3B82F6] text-white text-sm font-medium cursor-pointer"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  if (s < 60) return `${s} dtk`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}m ${rem}d`;
}

function formatTimestamp(ts: Timestamp | null): string {
  if (!ts) return '—';
  const date = ts.toDate();
  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatRelativeTime(ts: Timestamp | null): string {
  if (!ts) return 'Baru saja';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts.toMillis()) / 1000));
  if (diffSec < 60) return `${diffSec} dtk lalu`;
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} mnt lalu`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} jam lalu`;
  return `${Math.floor(diffSec / 86400)} hari lalu`;
}

function formatActionLabel(action: string): string {
  if (action.startsWith('enter:')) return `Masuk ke ${action.slice(6)}`;
  if (action.startsWith('view:')) return `Buka halaman ${action.slice(5)}`;
  if (action === 'download_cv') return 'Unduh CV (PDF)';
  if (action.startsWith('open_project:')) return `Buka proyek ${action.slice(13)}`;
  if (action.startsWith('open_arch:')) return `Buka arsitektur ${action.slice(10)}`;
  if (action.startsWith('live_demo:')) return `Klik demo ${action.slice(10)}`;
  if (action === 'copy_email') return 'Salin Email';
  if (action === 'click_github') return 'Buka GitHub';
  if (action === 'click_linkedin') return 'Buka LinkedIn';
  return action;
}

const DeviceIcon: React.FC<{ type: VisitorSessionRecord['deviceType'] }> = ({ type }) => {
  if (type === 'mobile') return <Smartphone className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" />;
  if (type === 'tablet') return <Tablet className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />;
  return <Monitor className="w-3.5 h-3.5 text-[#3B82F6] dark:text-[#06B6D4] shrink-0" />;
};

const AdminDashboardContent: React.FC<AdminDashboardProps> = ({
  theme,
  onToggleTheme,
  onExitAdmin,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [sessions, setSessions] = useState<VisitorSessionRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [selfExcluded, setSelfExcluded] = useState<boolean>(() => isSelfTrackingExcluded());
  const [filterTab, setFilterTab] = useState<'all' | 'cv' | 'ref' | 'returning'>('all');
  const [periodFilter, setPeriodFilter] = useState<'all' | 'today' | '7d'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSession, setSelectedSession] = useState<VisitorSessionRecord | null>(null);

  // Campaign / Application Tracking Link Builder
  const [refTag, setRefTag] = useState('linkedin-sorotan');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const isAuthorized = isAuthorizedAdminUser(user);

  const fetchSessions = useCallback(async () => {
    if (!authReady || !isAuthorized) return;
    setLoadingData(true);
    setLoadError(null);
    const path = VISITOR_COLLECTION;
    try {
      const q = query(
        collection(db, path),
        orderBy('createdAt', 'desc'),
        limit(200)
      );
      const snap = await getDocs(q);
      const rows: VisitorSessionRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          sessionKey: String(data.sessionKey ?? ''),
          visitorId: String(data.visitorId ?? ''),
          visitCount: Number(data.visitCount ?? 1),
          isReturning: Boolean(data.isReturning),
          source: String(data.source ?? 'Direct / Ketik Link'),
          referrer: String(data.referrer ?? 'direct'),
          entryPath: String(data.entryPath ?? '/'),
          deviceType:
            data.deviceType === 'mobile' || data.deviceType === 'tablet'
              ? data.deviceType
              : 'desktop',
          os: String(data.os ?? 'Unknown'),
          browser: String(data.browser ?? 'Unknown'),
          screenSize: String(data.screenSize ?? '—'),
          language: String(data.language ?? '—'),
          timezone: String(data.timezone ?? '—'),
          city: String(data.city ?? 'Unknown'),
          country: String(data.country ?? 'Unknown'),
          isp: String(data.isp ?? 'Unknown'),
          pagesVisited: Array.isArray(data.pagesVisited) ? data.pagesVisited.map(String) : [],
          projectsViewed: Array.isArray(data.projectsViewed)
            ? data.projectsViewed.map(String)
            : [],
          actions: Array.isArray(data.actions) ? data.actions.map(String) : [],
          cvDownloaded: Boolean(data.cvDownloaded),
          contactClicked: Boolean(data.contactClicked),
          durationSec: Number(data.durationSec ?? 0),
          createdAt: data.createdAt instanceof Timestamp ? data.createdAt : null,
          lastActiveAt: data.lastActiveAt instanceof Timestamp ? data.lastActiveAt : null,
        };
      });
      setSessions(rows);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        setLoadError(wrapped instanceof Error ? wrapped.message : 'Gagal memuat data pengunjung.');
      }
    } finally {
      setLoadingData(false);
    }
  }, [authReady, isAuthorized]);

  useEffect(() => {
    if (authReady && isAuthorized) {
      void fetchSessions();
    }
  }, [authReady, isAuthorized, fetchSessions]);

  const handleSignIn = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : 'Login Google dibatalkan atau diblokir oleh peramban.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setSessions([]);
  };

  const handleToggleSelfExclude = () => {
    const next = !selfExcluded;
    setSelfTrackingExcluded(next);
    setSelfExcluded(next);
  };

  const handleDeleteSession = async (sessionId: string) => {
    const path = `${VISITOR_COLLECTION}/${sessionId}`;
    setDeletingId(sessionId);
    try {
      await deleteDoc(doc(db, VISITOR_COLLECTION, sessionId));
      setSessions((prev) => prev.filter((s) => s.id !== sessionId));
      if (selectedSession?.id === sessionId) {
        setSelectedSession(null);
      }
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch (wrapped) {
        setLoadError(wrapped instanceof Error ? wrapped.message : 'Gagal menghapus log.');
      }
    } finally {
      setDeletingId(null);
    }
  };

  const sanitizedRef = refTag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 50);

  const generatedTrackingUrl = `${PROFILE.portfolioUrl}/?ref=${sanitizedRef || 'linkedin'}`;

  const handleCopyTrackingUrl = async () => {
    try {
      await navigator.clipboard.writeText(generatedTrackingUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  // Metrics & aggregations
  const metrics = useMemo(() => {
    const totalVisits = sessions.length;
    const uniqueVisitors = new Set(sessions.map((s) => s.visitorId)).size;
    const returningVisits = sessions.filter((s) => s.isReturning).length;
    const cvDownloads = sessions.filter((s) => s.cvDownloaded).length;
    const engagedSessions = sessions.filter(
      (s) => s.projectsViewed.length > 0 || s.contactClicked || s.cvDownloaded
    ).length;
    const avgDuration =
      totalVisits > 0
        ? Math.round(sessions.reduce((sum, s) => sum + s.durationSec, 0) / totalVisits)
        : 0;
    const cvRate = totalVisits > 0 ? Math.round((cvDownloads / totalVisits) * 100) : 0;

    return {
      totalVisits,
      uniqueVisitors,
      returningVisits,
      cvDownloads,
      engagedSessions,
      avgDuration,
      cvRate,
    };
  }, [sessions]);

  // 14-day daily activity chart
  const dailySeries = useMemo(() => {
    const days: Array<{
      key: string;
      label: string;
      visits: number;
      cv: number;
    }> = [];
    const now = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate()
      ).padStart(2, '0')}`;
      const label = d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
      days.push({ key, label, visits: 0, cv: 0 });
    }
    const dayMap = new Map(days.map((d) => [d.key, d]));
    for (const s of sessions) {
      if (!s.createdAt) continue;
      const d = s.createdAt.toDate();
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate()
      ).padStart(2, '0')}`;
      const bucket = dayMap.get(key);
      if (bucket) {
        bucket.visits += 1;
        if (s.cvDownloaded) bucket.cv += 1;
      }
    }
    const maxVisits = Math.max(1, ...days.map((d) => d.visits));
    return { days, maxVisits };
  }, [sessions]);

  // Source & action breakdowns
  const sourceBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of sessions) {
      const key = s.source || 'Direct / Ketik Link';
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
  }, [sessions]);

  const actionBreakdown = useMemo(() => {
    let cvCount = 0;
    let catatanCount = 0;
    let ralnfyCount = 0;
    let emailCount = 0;
    let githubCount = 0;

    for (const s of sessions) {
      if (s.cvDownloaded) cvCount += 1;
      if (s.projectsViewed.includes('catatan-app')) catatanCount += 1;
      if (s.projectsViewed.includes('ralnfy-music')) ralnfyCount += 1;
      if (s.actions.includes('copy_email')) emailCount += 1;
      if (s.actions.includes('click_github')) githubCount += 1;
    }

    return [
      { label: 'Unduh CV (PDF)', count: cvCount },
      { label: 'Buka Catatanku Studio', count: catatanCount },
      { label: 'Buka Ralnfy Music PWA', count: ralnfyCount },
      { label: 'Salin Email Kontak', count: emailCount },
      { label: 'Klik Profil GitHub', count: githubCount },
    ];
  }, [sessions]);

  // Filtered table rows
  const filteredSessions = useMemo(() => {
    const now = Date.now();
    const q = searchQuery.trim().toLowerCase();
    return sessions.filter((s) => {
      if (filterTab === 'cv' && !s.cvDownloaded) return false;
      if (filterTab === 'ref') {
        const isDirect = s.source.toLowerCase().startsWith('direct');
        if (isDirect) return false;
      }
      if (filterTab === 'returning' && !s.isReturning) return false;

      if (periodFilter === 'today' && s.createdAt) {
        const d = s.createdAt.toDate();
        const today = new Date();
        if (
          d.getDate() !== today.getDate() ||
          d.getMonth() !== today.getMonth() ||
          d.getFullYear() !== today.getFullYear()
        ) {
          return false;
        }
      } else if (periodFilter === '7d' && s.createdAt) {
        if (now - s.createdAt.toMillis() > 7 * 86400 * 1000) return false;
      }

      if (!q) return true;
      const haystack = [
        s.source,
        s.referrer,
        s.city,
        s.country,
        s.isp,
        s.os,
        s.browser,
        s.deviceType,
        s.entryPath,
        ...s.pagesVisited,
        ...s.projectsViewed,
        ...s.actions,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [sessions, filterTab, periodFilter, searchQuery]);

  // Auth loading gate
  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#090A0F] text-slate-600 dark:text-slate-300 font-mono text-xs">
        Memeriksa sesi autentikasi...
      </div>
    );
  }

  // Login Gate / Unauthorized Gate
  if (!user || !isAuthorized) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-[#F8FAFC] dark:bg-[#090A0F] bg-arch-grid text-slate-900 dark:text-slate-100">
        <div className="w-full max-w-md p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#11131C] shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={PROFILE.logoUrl}
                alt="Logo RALN"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/15 object-cover"
              />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#3B82F6] dark:text-[#06B6D4] font-semibold">
                  RALN · Konsol Admin
                </div>
                <h1 className="font-display text-xl font-bold uppercase tracking-tight">
                  Analitik Pengunjung
                </h1>
              </div>
            </div>
            <Lock className="w-5 h-5 text-slate-400" />
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Halaman pemantauan pengunjung portofolio ini dilindungi autentikasi Google dan hanya dapat dibuka oleh pemilik situs.
          </p>

          {user && !isAuthorized && (
            <div className="p-3.5 rounded-lg border border-rose-500/35 bg-rose-500/10 text-xs text-rose-700 dark:text-rose-300 space-y-2">
              <div className="font-semibold">Akses Ditolak</div>
              <p>
                Akun <span className="font-mono font-semibold">{user.email}</span> tidak terdaftar sebagai pemilik. Silakan masuk dengan akun admin ({AUTHORIZED_ADMIN_EMAILS.join(' / ')}).
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 font-mono text-xs underline cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar &amp; Ganti Akun</span>
              </button>
            </div>
          )}

          {authError && (
            <div className="p-3 rounded-lg border border-amber-500/35 bg-amber-500/10 text-xs text-amber-700 dark:text-amber-300">
              {authError}
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={signingIn}
              onClick={handleSignIn}
              className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-60 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <span>{signingIn ? 'Membuka Login Google...' : 'Masuk dengan Google (Admin)'}</span>
            </button>

            <button
              type="button"
              onClick={onExitAdmin}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-white/15 hover:border-[#3B82F6] text-slate-700 dark:text-slate-200 text-sm font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Portofolio</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#090A0F] text-slate-900 dark:text-slate-100 bg-arch-grid">
      {/* Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-[#0D0F17]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={PROFILE.logoUrl}
              alt="Logo RALN"
              className="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/15 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
                <span className="font-semibold text-[#3B82F6] dark:text-[#06B6D4]">RALN</span>
                <span>/</span>
                <span className="truncate">Admin Analytics</span>
              </div>
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                {user.email}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleSelfExclude}
              title="Agar kunjungan dari browser Anda sendiri tidak ikut dihitung"
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selfExcluded
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-white/15 bg-white dark:bg-[#11131C] text-slate-600 dark:text-slate-300 hover:border-[#3B82F6]'
              }`}
            >
              {selfExcluded ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{selfExcluded ? 'Browser Ini Dikecualikan' : 'Kecualikan Browser Ini'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleTheme(theme === 'dark' ? 'light' : 'dark')}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#11131C] font-mono text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? 'LIGHT' : 'DARK'}
            </button>

            <button
              type="button"
              onClick={() => void fetchSessions()}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#11131C] hover:border-[#3B82F6] text-xs font-mono whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Muat Ulang</span>
            </button>

            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Portofolio</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              aria-label="Keluar dari Admin"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-white/15 text-slate-500 hover:text-rose-500 transition-colors shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Intro & Error Banner */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-balance">
              Pemantauan Pengunjung Portofolio
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Menampilkan hingga 200 sesi kunjungan terbaru secara real-time lintas perangkat (dari LinkedIn, CV, maupun akses langsung).
            </p>
          </div>
          <button
            type="button"
            onClick={handleToggleSelfExclude}
            className={`md:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-mono self-start cursor-pointer ${
              selfExcluded
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-slate-200 dark:border-white/15 bg-white dark:bg-[#11131C]'
            }`}
          >
            {selfExcluded ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{selfExcluded ? 'Browser Ini Dikecualikan' : 'Kecualikan Browser Ini'}</span>
          </button>
        </div>

        {loadError && (
          <div className="p-4 rounded-xl border border-rose-500/35 bg-rose-500/10 text-xs font-mono text-rose-700 dark:text-rose-300 break-words">
            {loadError}
          </div>
        )}

        {/* Row 1: 5 Tabular KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131C] space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>Total Kunjungan</span>
              <Users className="w-4 h-4 text-[#3B82F6]" />
            </div>
            <div className="font-display text-3xl font-extrabold tabular-nums">
              {metrics.totalVisits}
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              {metrics.returningVisits} kunjungan ulang
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131C] space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>Pengunjung Unik</span>
              <Globe className="w-4 h-4 text-[#06B6D4]" />
            </div>
            <div className="font-display text-3xl font-extrabold tabular-nums">
              {metrics.uniqueVisitors}
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Perangkat berbeda
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131C] space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>Unduh CV (PDF)</span>
              <FileDown className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="font-display text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {metrics.cvDownloads}
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              Rasio {metrics.cvRate}% dari sesi
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131C] space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>Interaksi Aktif</span>
              <MousePointerClick className="w-4 h-4 text-[#3B82F6]" />
            </div>
            <div className="font-display text-3xl font-extrabold tabular-nums">
              {metrics.engagedSessions}
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Buka proyek / kontak / CV
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131C] space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>Rata-rata Durasi</span>
              <Download className="w-4 h-4 text-[#06B6D4] opacity-0" />
            </div>
            <div className="font-display text-3xl font-extrabold tabular-nums">
              {formatDuration(metrics.avgDuration)}
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Waktu aktif per sesi
            </div>
          </div>
        </div>

        {/* Row 2: 14-Day Activity Chart + Sources & Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 14-Day Bar Chart */}
          <div className="lg:col-span-7 p-5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131C] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold uppercase tracking-tight">
                  Tren Kunjungan 14 Hari Terakhir
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Biru = total sesi · Hijau = sesi yang mengunduh CV
                </p>
              </div>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Maks {dailySeries.maxVisits}/hari
              </span>
            </div>

            <div className="h-44 flex items-end gap-1.5 sm:gap-2 pt-4 border-b border-slate-200 dark:border-white/10 pb-2">
              {dailySeries.days.map((day) => {
                const heightPct = Math.round((day.visits / dailySeries.maxVisits) * 100);
                const cvHeightPct = Math.round((day.cv / dailySeries.maxVisits) * 100);
                return (
                  <div
                    key={day.key}
                    className="flex-1 h-full flex flex-col justify-end items-center group relative"
                  >
                    <div className="hidden group-hover:block absolute -top-7 px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-[10px] whitespace-nowrap z-10 shadow-md tabular-nums">
                      {day.label}: {day.visits} ({day.cv} CV)
                    </div>
                    <div className="w-full max-w-[26px] h-full flex flex-col justify-end relative">
                      {day.visits > 0 ? (
                        <div
                          className="w-full rounded-t bg-[#3B82F6]/80 dark:bg-[#3B82F6]/70 transition-all relative overflow-hidden"
                          style={{ height: `${Math.max(8, heightPct)}%` }}
                        >
                          {day.cv > 0 && (
                            <div
                              className="absolute bottom-0 inset-x-0 bg-emerald-500"
                              style={{ height: `${Math.max(15, (cvHeightPct / heightPct) * 100)}%` }}
                            />
                          )}
                        </div>
                      ) : (
                        <div className="w-full h-1 rounded bg-slate-200 dark:bg-white/10" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 tabular-nums">
              <span>{dailySeries.days[0]?.label}</span>
              <span>{dailySeries.days[6]?.label}</span>
              <span>Hari Ini ({dailySeries.days[13]?.label})</span>
            </div>
          </div>

          {/* Sources & Actions Summary */}
          <div className="lg:col-span-5 p-5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131C] space-y-5">
            <div className="space-y-3">
              <h2 className="font-display text-lg font-bold uppercase tracking-tight">
                Sumber Traffic Teratas
              </h2>
              {sourceBreakdown.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Belum ada sumber traffic tercatat.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {sourceBreakdown.map(([src, count]) => {
                    const pct = Math.round((count / Math.max(1, sessions.length)) * 100);
                    return (
                      <div key={src} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="truncate text-slate-700 dark:text-slate-200">{src}</span>
                          <span className="text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                            {count} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                          <div
                            className="h-full bg-[#3B82F6] dark:bg-[#06B6D4] rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Aksi Pengunjung Utama
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-white/5">
                {actionBreakdown.map((item) => (
                  <div
                    key={item.label}
                    className="py-1.5 flex items-center justify-between text-xs"
                  >
                    <span className="text-slate-700 dark:text-slate-300">{item.label}</span>
                    <span className="font-mono font-semibold text-[#3B82F6] dark:text-[#06B6D4] tabular-nums">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Campaign Link Builder for LinkedIn / CV / Job Applications */}
        <div className="p-5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131C] space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#3B82F6] dark:text-[#06B6D4]">
                <Link2 className="w-4 h-4" />
                <span>PEMBUAT LINK PELACAK KHUSUS (UNTUK LAMARAN / LINKEDIN / CV)</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Beri label link saat mengirim lamaran kerja agar kamu tahu persis perusahaan/kanal mana yang membuka portofoliomu (browser publik tidak dapat membaca nama akun LinkedIn pengunjung secara otomatis, sehingga tag <code className="font-mono">?ref=</code> ini sangat efektif).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {['linkedin-sorotan', 'cv-pdf', 'lamaran-bca', 'lamaran-bumn'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRefTag(preset)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap shrink-0 border cursor-pointer transition-colors ${
                    refTag === preset
                      ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                      : 'border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-[#3B82F6]'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <input
              type="text"
              value={refTag}
              onChange={(e) => setRefTag(e.target.value)}
              placeholder="Ketik label (misal: lamaran-tokopedia)"
              className="sm:w-64 px-3 py-2 rounded-lg border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#090A0F] font-mono text-xs focus:outline-none focus:border-[#3B82F6]"
            />
            <div className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#090A0F] font-mono text-xs text-slate-600 dark:text-slate-300 truncate">
              {generatedTrackingUrl}
            </div>
            <button
              type="button"
              onClick={handleCopyTrackingUrl}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Tersalin' : 'Salin Link'}</span>
            </button>
          </div>
        </div>

        {/* Row 4: Real-Time Visitor Sessions Table */}
        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131C] overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'cv', label: 'Unduh CV' },
                  { id: 'ref', label: 'Dari Link / LinkedIn' },
                  { id: 'returning', label: 'Kunjungan Ulang' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterTab(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-mono whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    filterTab === tab.id
                      ? 'bg-[#3B82F6] text-white'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-0.5 rounded-lg border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#090A0F]">
                {(
                  [
                    { id: 'all', label: 'Semua' },
                    { id: 'today', label: 'Hari Ini' },
                    { id: '7d', label: '7 Hari' },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPeriodFilter(p.id)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap shrink-0 cursor-pointer ${
                      periodFilter === p.id
                        ? 'bg-white dark:bg-[#1A1D2B] text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="relative flex-1 sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kota, ISP, sumber, OS..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#090A0F] text-xs focus:outline-none focus:border-[#3B82F6]"
                />
              </div>
            </div>
          </div>

          {loadingData ? (
            <div className="p-5 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-11 rounded-lg bg-slate-100 dark:bg-white/5 animate-pulse"
                />
              ))}
            </div>
          ) : filteredSessions.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Belum ada sesi pengunjung yang sesuai filter.
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Data pengunjung baru akan otomatis muncul saat ada orang membuka portofoliomu (atau coba buka beranda di tab Incognito jika browser ini dikecualikan).
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/10 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-white/[0.02]">
                    <th className="py-3 px-4">Waktu</th>
                    <th className="py-3 px-4">Sumber &amp; Lokasi</th>
                    <th className="py-3 px-4">Perangkat</th>
                    <th className="py-3 px-4">Aktivitas &amp; Minat</th>
                    <th className="py-3 px-4 text-right">Durasi</th>
                    <th className="py-3 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-xs">
                  {filteredSessions.map((session) => (
                    <tr
                      key={session.id}
                      onClick={() => setSelectedSession(session)}
                      className="hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
                    >
                      <td className="py-3 px-4 whitespace-nowrap align-top">
                        <div className="font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                          {formatRelativeTime(session.createdAt)}
                        </div>
                        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {formatTimestamp(session.createdAt)}
                        </div>
                      </td>

                      <td className="py-3 px-4 align-top">
                        <div className="font-semibold text-[#3B82F6] dark:text-[#06B6D4]">
                          {session.source}
                          {session.isReturning && (
                            <span className="ml-2 font-mono text-[10px] text-amber-600 dark:text-amber-400">
                              · Kunjungan #{session.visitCount}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                          {session.city !== 'Unknown'
                            ? `${session.city}, ${session.country}`
                            : session.timezone}
                        </div>
                        {session.isp !== 'Unknown' && (
                          <div className="font-mono text-[10px] text-slate-400 truncate max-w-[220px]">
                            {session.isp}
                          </div>
                        )}
                      </td>

                      <td className="py-3 px-4 align-top whitespace-nowrap">
                        <div className="flex items-center gap-1.5 font-medium">
                          <DeviceIcon type={session.deviceType} />
                          <span>
                            {session.os} · {session.browser}
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                          {session.screenSize} · {session.language}
                        </div>
                      </td>

                      <td className="py-3 px-4 align-top">
                        <div className="font-mono text-[11px] text-slate-700 dark:text-slate-200">
                          {session.pagesVisited.length} halaman ({session.pagesVisited.join(' → ')})
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex flex-wrap gap-x-2">
                          {session.cvDownloaded && (
                            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                              ✓ Unduh CV
                            </span>
                          )}
                          {session.contactClicked && (
                            <span className="font-semibold text-[#3B82F6] dark:text-[#06B6D4]">
                              ✓ Klik Kontak
                            </span>
                          )}
                          {session.projectsViewed.length > 0 && (
                            <span>Proyek: {session.projectsViewed.join(', ')}</span>
                          )}
                        </div>
                      </td>

                      <td className="py-3 px-4 text-right align-top font-mono tabular-nums whitespace-nowrap">
                        {formatDuration(session.durationSec)}
                      </td>

                      <td
                        className="py-3 px-4 text-right align-top whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          disabled={deletingId === session.id}
                          onClick={() => void handleDeleteSession(session.id)}
                          aria-label="Hapus log sesi"
                          className="p-1.5 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Session Detail Modal */}
      {selectedSession && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Detail sesi pengunjung"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          onClick={() => setSelectedSession(null)}
        >
          <div
            className="w-full max-w-xl rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#11131C] p-6 space-y-5 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <div className="font-mono text-xs text-[#3B82F6] dark:text-[#06B6D4] font-semibold">
                  DETAIL SESI · {selectedSession.source}
                </div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight mt-0.5">
                  {selectedSession.city !== 'Unknown'
                    ? `${selectedSession.city}, ${selectedSession.country}`
                    : selectedSession.timezone}
                </h3>
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                  {formatTimestamp(selectedSession.createdAt)} · Durasi{' '}
                  {formatDuration(selectedSession.durationSec)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSession(null)}
                aria-label="Tutup detail sesi"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-400">ID Pengunjung</dt>
                <dd className="font-mono text-slate-700 dark:text-slate-200 truncate">
                  {selectedSession.visitorId} (#{selectedSession.visitCount})
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-400">Perangkat</dt>
                <dd className="text-slate-700 dark:text-slate-200">
                  {selectedSession.deviceType} · {selectedSession.os} · {selectedSession.browser} (
                  {selectedSession.screenSize})
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-400">Referrer Asal</dt>
                <dd className="font-mono text-slate-700 dark:text-slate-200 truncate">
                  {selectedSession.referrer}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-400">Path Masuk</dt>
                <dd className="font-mono text-slate-700 dark:text-slate-200 truncate">
                  {selectedSession.entryPath}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-[10px] uppercase text-slate-400">
                  Jaringan / Organisasi ISP
                </dt>
                <dd className="font-mono text-slate-700 dark:text-slate-200">
                  {selectedSession.isp} · {selectedSession.timezone} ({selectedSession.language})
                </dd>
              </div>
            </dl>

            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Urutan Aktivitas Pengunjung ({selectedSession.actions.length})
              </div>
              <ol className="space-y-1.5 text-xs">
                {selectedSession.actions.map((act, idx) => (
                  <li
                    key={`${act}-${idx}`}
                    className="flex items-center gap-2.5 py-1.5 px-3 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/5"
                  >
                    <span className="font-mono text-[10px] text-slate-400 tabular-nums w-5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-slate-700 dark:text-slate-200">
                      {formatActionLabel(act)}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const AdminDashboard: React.FC<AdminDashboardProps> = (props) => (
  <AdminErrorBoundary>
    <AdminDashboardContent {...props} />
  </AdminErrorBoundary>
);
