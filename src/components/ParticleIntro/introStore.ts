const SEEN_KEY = 'hg_portfolio_agentic_reel_v7';

export type TourStatus = 'touring' | 'finishing' | 'completed';

export interface IntroControllerState {
  status: TourStatus;
  settled: boolean;
  speed: 1 | 2;
  builtCount: number;
  totalCount: number;
  replayCount: number;
  pulseCount: number;
  pulseWorldX: number;
  pulseWorldY: number;
}

function readSeenFlag(): boolean {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeen(): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(SEEN_KEY, '1');
    }
  } catch {
    // Ignore storage access restrictions
  }
}

const initialReturning = readSeenFlag();

export const introState: IntroControllerState = {
  status: initialReturning ? 'completed' : 'touring',
  settled: initialReturning,
  speed: 2,
  builtCount: 0,
  totalCount: 0,
  replayCount: 0,
  pulseCount: 0,
  pulseWorldX: 0,
  pulseWorldY: 0,
};

type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribeIntroState(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function notifyIntroListeners(): void {
  listeners.forEach((fn) => fn());
}

export function markAllBuildNodesBuilt(): void {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.remove('agentic-tour-active');
  document.querySelectorAll<HTMLElement>('[data-build-node]').forEach((el) => {
    el.setAttribute('data-build-state', 'built');
  });
}

export function resetAllBuildNodesPending(): void {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.add('agentic-tour-active');
  document.querySelectorAll<HTMLElement>('[data-build-node]').forEach((el) => {
    el.setAttribute('data-build-state', 'pending');
  });
}

export function skipIntroToRevealed(scrollToTop = false): void {
  introState.status = 'completed';
  introState.settled = true;
  markIntroSeen();
  markAllBuildNodesBuilt();
  if (scrollToTop && typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  notifyIntroListeners();
}

export function replayIntroSequence(): void {
  introState.status = 'touring';
  introState.settled = false;
  introState.builtCount = 0;
  introState.replayCount += 1;
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  resetAllBuildNodesPending();
  notifyIntroListeners();
}

export function toggleTourSpeed(): void {
  introState.speed = introState.speed === 1 ? 2 : 1;
  notifyIntroListeners();
}

export function triggerDispersionPulse(ndcX = 0, ndcY = 0): void {
  introState.pulseWorldX = ndcX;
  introState.pulseWorldY = ndcY;
  introState.pulseCount += 1;
  notifyIntroListeners();
}
