import type { AppState } from '../types';
import { DEFAULT_RATES, type Rates } from '../config/producerConfig';

export const DEFAULT_STATE: AppState = {
  type:    'ep',
  songs:   5,
  style:   2,
  tracks:  1,
  ready:   1,
  len:     1,
  svc:     { mix: true, master: true, vocal: false },
  days:    2,
  players: 0,
  rev:     0,
  dlv:     { stems: false, alt: false, atmos: false },
  dead:    'std',
  pts:     'no',
  dep:     30,
  freq:    'monthly',
  mode:    'count',
  count:   6,
  budget:  500,
};

export function loadState(): AppState {
  try {
    const saved = localStorage.getItem('pcSt');
    if (saved) return { ...DEFAULT_STATE, ...JSON.parse(saved) };
  } catch { /* ignore */ }
  return { ...DEFAULT_STATE };
}

export function saveState(st: AppState): void {
  try { localStorage.setItem('pcSt', JSON.stringify(st)); } catch { /* ignore */ }
}

export function loadRates(): Rates {
  const rates = { ...DEFAULT_RATES };
  try {
    const saved = localStorage.getItem('pcS');
    if (saved) Object.assign(rates, JSON.parse(saved));
  } catch { /* ignore */ }
  return rates;
}

export function saveRates(rates: Rates): void {
  try { localStorage.setItem('pcS', JSON.stringify(rates)); } catch { /* ignore */ }
}
