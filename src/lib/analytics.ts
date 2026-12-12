import {
  doc,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  isAuthorizedAdminUser,
  OperationType,
} from './firebase';

export const VISITOR_COLLECTION = 'visitorSessions';
const EXCLUDE_SELF_KEY = 'raln_analytics_exclude_self';
const VISITOR_ID_KEY = 'raln_visitor_id';
const VISIT_COUNT_KEY = 'raln_visitor_count';
const SESSION_ID_KEY = 'raln_session_id';
const SESSION_KEY_STORAGE = 'raln_session_key';

export interface VisitorSessionRecord {
  id: string;
  sessionKey: string;
  visitorId: string;
  visitCount: number;
  isReturning: boolean;
  source: string;
  referrer: string;
  entryPath: string;
  deviceType: 'desktop' | 'mobile' | 'tablet';
  os: string;
  browser: string;
  screenSize: string;
  language: string;
  timezone: string;
  city: string;
  country: string;
  isp: string;
  pagesVisited: string[];
  projectsViewed: string[];
  actions: string[];
  cvDownloaded: boolean;
  contactClicked: boolean;
  durationSec: number;
  createdAt: Timestamp | null;
  lastActiveAt: Timestamp | null;
}

interface ActiveSessionState {
  sessionId: string;
  sessionKey: string;
  startedAtMs: number;
  pagesVisited: string[];
  projectsViewed: string[];
  actions: string[];
  cvDownloaded: boolean;
  contactClicked: boolean;
  city: string;
  country: string;
  isp: string;
  lastSyncedDuration: number;
}

let activeSession: ActiveSessionState | null = null;
let initPromise: Promise<void> | null = null;
let flushTimer: number | null = null;
let heartbeatTimer: number | null = null;

export function isAdminUrl(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.toLowerCase();
  return path === '/admin' || hash === '#admin' || hash === '#/admin';
}

export function isSelfTrackingExcluded(): boolean {
  try {
    return window.localStorage.getItem(EXCLUDE_SELF_KEY) === '1';
  } catch {
    return false;
  }
}

export function setSelfTrackingExcluded(excluded: boolean): void {
  try {
    if (excluded) {
      window.localStorage.setItem(EXCLUDE_SELF_KEY, '1');
    } else {
      window.localStorage.removeItem(EXCLUDE_SELF_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function shouldSkipTracking(): boolean {
  if (isAdminUrl()) return true;
  if (isSelfTrackingExcluded()) return true;
  if (isAuthorizedAdminUser(auth.currentUser)) return true;
  return false;
}

function generateSafeId(prefix: string, length = 18): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let randomPart = '';
  try {
    const bytes = new Uint8Array(length);
    window.crypto.getRandomValues(bytes);
    for (let i = 0; i < length; i++) {
      randomPart += chars[bytes[i] % chars.length];
    }
  } catch {
    randomPart = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  }
  return `${prefix}_${randomPart}`.slice(0, 64);
}

function sanitizeId(raw: string, fallbackPrefix: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  if (cleaned.length >= 8) return cleaned;
  return generateSafeId(fallbackPrefix);
}

function clampStr(val: string, maxLen: number, fallback = ''): string {
  const trimmed = (val || fallback).trim();
  return (trimmed || fallback).slice(0, maxLen);
}

function parseDeviceInfo(): {
  deviceType: 'desktop' | 'mobile' | 'tablet';
  os: string;
  browser: string;
  screenSize: string;
  language: string;
  timezone: string;
} {
  const ua = navigator.userAgent || '';
  const width = window.innerWidth || window.screen?.width || 1280;

  let deviceType: 'desktop' | 'mobile' | 'tablet' = 'desktop';
  if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (width >= 640 && width <= 1024 && /Android/i.test(ua))) {
    deviceType = 'tablet';
  } else if (/Mobi|Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) || width < 640) {
    deviceType = 'mobile';
  }

  let os = 'Unknown OS';
  if (/Windows NT 10\.0/i.test(ua)) os = 'Windows 10/11';
  else if (/Windows/i.test(ua)) os = 'Windows';
  else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
  else if (/Mac OS X|Macintosh/i.test(ua)) os = 'macOS';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Other Browser';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera';
  else if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) browser = 'Chrome';
  else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = 'Safari';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';

  const screenSize = clampStr(
    `${window.screen?.width || window.innerWidth}x${window.screen?.height || window.innerHeight}`,
    32,
    'unknown'
  );
  const language = clampStr(navigator.language || 'id-ID', 32, 'unknown');
  let timezone = 'Asia/Jakarta';
  try {
    timezone = clampStr(
      Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta',
      64,
      'UTC'
    );
  } catch {
    timezone = 'UTC';
  }

  return { deviceType, os, browser, screenSize, language, timezone };
}

function detectSourceAndReferrer(): {
  source: string;
  referrer: string;
  entryPath: string;
} {
  const params = new URLSearchParams(window.location.search);
  const taggedSource =
    params.get('ref') ||
    params.get('utm_source') ||
    params.get('src') ||
    params.get('source') ||
    params.get('from');

  let referrerHost = 'direct';
  if (document.referrer) {
    try {
      const refUrl = new URL(document.referrer);
      if (refUrl.hostname !== window.location.hostname) {
        referrerHost = refUrl.hostname.replace(/^www\./, '');
      }
    } catch {
      referrerHost = document.referrer.slice(0, 120);
    }
  }

  let source = 'Direct / Ketik Link';
  if (taggedSource && taggedSource.trim()) {
    source = taggedSource.trim();
  } else if (referrerHost !== 'direct') {
    const low = referrerHost.toLowerCase();
    if (low.includes('linkedin') || low.includes('lnkd.in')) source = 'LinkedIn';
    else if (low.includes('github')) source = 'GitHub';
    else if (low.includes('google.')) source = 'Google Search';
    else if (low.includes('instagram')) source = 'Instagram';
    else if (low.includes('wa.me') || low.includes('whatsapp')) source = 'WhatsApp';
    else if (low.includes('t.co') || low.includes('twitter') || low.includes('x.com')) source = 'X / Twitter';
    else source = referrerHost;
  }

  const entryPath = clampStr(
    `${window.location.pathname}${window.location.search}${window.location.hash}`,
    160,
    '/'
  );

  return {
    source: clampStr(source, 80, 'Direct / Ketik Link'),
    referrer: clampStr(referrerHost, 256, 'direct'),
    entryPath,
  };
}

function getOrCreateVisitorIdentity(): {
  visitorId: string;
  visitCount: number;
  isReturning: boolean;
  sessionId: string;
  sessionKey: string;
  isNewTabSession: boolean;
} {
  let visitorId = '';
  let visitCount = 1;
  let isReturning = false;

  try {
    const storedId = window.localStorage.getItem(VISITOR_ID_KEY);
    if (storedId) {
      visitorId = sanitizeId(storedId, 'vis');
      isReturning = true;
    } else {
      visitorId = generateSafeId('vis', 18);
      window.localStorage.setItem(VISITOR_ID_KEY, visitorId);
    }

    const existingSessionId = window.sessionStorage.getItem(SESSION_ID_KEY);
    const existingSessionKey = window.sessionStorage.getItem(SESSION_KEY_STORAGE);

    const rawCount = Number(window.localStorage.getItem(VISIT_COUNT_KEY) || '0');
    const safePrevCount = Number.isFinite(rawCount) && rawCount > 0 ? Math.floor(rawCount) : 0;

    if (existingSessionId && existingSessionKey) {
      visitCount = Math.max(1, Math.min(100000, safePrevCount || 1));
      return {
        visitorId,
        visitCount,
        isReturning: safePrevCount > 1,
        sessionId: sanitizeId(existingSessionId, 'ses'),
        sessionKey: clampStr(existingSessionKey, 64),
        isNewTabSession: false,
      };
    }

    visitCount = Math.max(1, Math.min(100000, safePrevCount + 1));
    window.localStorage.setItem(VISIT_COUNT_KEY, String(visitCount));
    isReturning = visitCount > 1;

    const newSessionId = generateSafeId('ses', 20);
    const newSessionKey = generateSafeId('key', 24);
    window.sessionStorage.setItem(SESSION_ID_KEY, newSessionId);
    window.sessionStorage.setItem(SESSION_KEY_STORAGE, newSessionKey);

    return {
      visitorId,
      visitCount,
      isReturning,
      sessionId: newSessionId,
      sessionKey: newSessionKey,
      isNewTabSession: true,
    };
  } catch {
    return {
      visitorId: generateSafeId('vis', 18),
      visitCount: 1,
      isReturning: false,
      sessionId: generateSafeId('ses', 20),
      sessionKey: generateSafeId('key', 24),
      isNewTabSession: true,
    };
  }
}

function currentDurationSeconds(): number {
  if (!activeSession) return 0;
  const elapsed = Math.round((Date.now() - activeSession.startedAtMs) / 1000);
  return Math.max(0, Math.min(86400, elapsed));
}

async function flushSessionUpdate(): Promise<void> {
  if (!activeSession || shouldSkipTracking()) return;
  const docPath = `${VISITOR_COLLECTION}/${activeSession.sessionId}`;
  const durationSec = currentDurationSeconds();
  activeSession.lastSyncedDuration = durationSec;

  try {
    await updateDoc(doc(db, VISITOR_COLLECTION, activeSession.sessionId), {
      lastActiveAt: serverTimestamp(),
      durationSec,
      pagesVisited: activeSession.pagesVisited.slice(0, 15),
      projectsViewed: activeSession.projectsViewed.slice(0, 15),
      actions: activeSession.actions.slice(-30),
      cvDownloaded: activeSession.cvDownloaded,
      contactClicked: activeSession.contactClicked,
      city: clampStr(activeSession.city, 80, 'Unknown'),
      country: clampStr(activeSession.country, 64, 'Unknown'),
      isp: clampStr(activeSession.isp, 100, 'Unknown'),
    });
  } catch (error) {
    // Log structured context without crashing the public visitor experience
    console.warn(
      'Analytics update skipped:',
      JSON.stringify(buildFirestoreErrorInfo(error, OperationType.UPDATE, docPath))
    );
  }
}

function scheduleFlush(delayMs = 1200): void {
  if (flushTimer !== null) {
    window.clearTimeout(flushTimer);
  }
  flushTimer = window.setTimeout(() => {
    flushTimer = null;
    void flushSessionUpdate();
  }, delayMs);
}

async function enrichApproximateGeo(): Promise<void> {
  if (!activeSession || shouldSkipTracking()) return;
  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 2500);
    const res = await fetch('https://get.geojs.io/v1/ip/geo.json', {
      signal: controller.signal,
    });
    window.clearTimeout(timeoutId);
    if (!res.ok) return;
    const data = (await res.json()) as {
      city?: string;
      region?: string;
      country?: string;
      organization_name?: string;
    };
    if (!activeSession) return;
    const cityVal = clampStr(data.city || data.region || 'Unknown', 80, 'Unknown');
    const countryVal = clampStr(data.country || 'Unknown', 64, 'Unknown');
    const ispVal = clampStr(data.organization_name || 'Unknown', 100, 'Unknown');

    if (
      cityVal !== activeSession.city ||
      countryVal !== activeSession.country ||
      ispVal !== activeSession.isp
    ) {
      activeSession.city = cityVal;
      activeSession.country = countryVal;
      activeSession.isp = ispVal;
      scheduleFlush(600);
    }
  } catch {
    // Silently ignore network/adblock blocks on geo lookup
  }
}

export async function initVisitorTracking(initialPage: string): Promise<void> {
  if (shouldSkipTracking()) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const identity = getOrCreateVisitorIdentity();
    const device = parseDeviceInfo();
    const { source, referrer, entryPath } = detectSourceAndReferrer();
    const safePage = clampStr(initialPage, 40, 'beranda');

    activeSession = {
      sessionId: identity.sessionId,
      sessionKey: identity.sessionKey,
      startedAtMs: Date.now(),
      pagesVisited: [safePage],
      projectsViewed: [],
      actions: [`enter:${safePage}`],
      cvDownloaded: false,
      contactClicked: false,
      city: 'Unknown',
      country: 'Unknown',
      isp: 'Unknown',
      lastSyncedDuration: 0,
    };

    const docPath = `${VISITOR_COLLECTION}/${identity.sessionId}`;

    if (identity.isNewTabSession) {
      try {
        await setDoc(doc(db, VISITOR_COLLECTION, identity.sessionId), {
          sessionKey: identity.sessionKey,
          visitorId: identity.visitorId,
          visitCount: identity.visitCount,
          isReturning: identity.isReturning,
          source,
          referrer,
          entryPath,
          deviceType: device.deviceType,
          os: device.os,
          browser: device.browser,
          screenSize: device.screenSize,
          language: device.language,
          timezone: device.timezone,
          city: 'Unknown',
          country: 'Unknown',
          isp: 'Unknown',
          pagesVisited: activeSession.pagesVisited,
          projectsViewed: [],
          actions: activeSession.actions,
          cvDownloaded: false,
          contactClicked: false,
          durationSec: 0,
          createdAt: serverTimestamp(),
          lastActiveAt: serverTimestamp(),
        });
      } catch (error) {
        console.warn(
          'Analytics create skipped:',
          JSON.stringify(buildFirestoreErrorInfo(error, OperationType.CREATE, docPath))
        );
      }
    } else {
      scheduleFlush(800);
    }

    void enrichApproximateGeo();

    if (heartbeatTimer === null) {
      heartbeatTimer = window.setInterval(() => {
        if (document.visibilityState === 'visible' && activeSession) {
          const cur = currentDurationSeconds();
          if (cur - activeSession.lastSyncedDuration >= 25) {
            void flushSessionUpdate();
          }
        }
      }, 25000);
    }

    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && activeSession) {
        void flushSessionUpdate();
      }
    });
  })();

  return initPromise;
}

export function trackPageView(page: string): void {
  if (shouldSkipTracking()) return;
  if (!activeSession) {
    void initVisitorTracking(page);
    return;
  }

  const safePage = clampStr(page, 40, 'beranda');
  if (!activeSession.pagesVisited.includes(safePage) && activeSession.pagesVisited.length < 15) {
    activeSession.pagesVisited.push(safePage);
  }

  const actionTag = clampStr(`view:${safePage}`, 64);
  if (activeSession.actions[activeSession.actions.length - 1] !== actionTag) {
    activeSession.actions = [...activeSession.actions, actionTag].slice(-30);
    scheduleFlush(900);
  }
}

export function trackVisitorAction(
  actionName: string,
  options?: {
    projectId?: string;
    cvDownloaded?: boolean;
    contactClicked?: boolean;
  }
): void {
  if (shouldSkipTracking()) return;
  if (!activeSession) return;

  const safeAction = clampStr(actionName, 64, 'interaction');
  activeSession.actions = [...activeSession.actions, safeAction].slice(-30);

  if (options?.projectId) {
    const safeProj = clampStr(options.projectId, 64);
    if (safeProj && !activeSession.projectsViewed.includes(safeProj) && activeSession.projectsViewed.length < 15) {
      activeSession.projectsViewed.push(safeProj);
    }
  }
  if (options?.cvDownloaded) {
    activeSession.cvDownloaded = true;
  }
  if (options?.contactClicked) {
    activeSession.contactClicked = true;
  }

  scheduleFlush(450);
}
