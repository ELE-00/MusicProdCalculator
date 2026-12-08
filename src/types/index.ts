import type { ReleaseTypeId } from '../config/producerConfig';

export interface AppState {
  type:    ReleaseTypeId;
  songs:   number;
  style:   number;
  tracks:  number;
  ready:   number;
  len:     number;
  svc:     Record<string, boolean>;
  days:    number;
  players: number;
  rev:     number;
  dlv:     Record<string, boolean>;
  dead:    string;
  pts:     string;
  dep:     number;
  freq:    string;
  mode:    'count' | 'budget';
  count:   number;
  budget:  number;
}

export interface LineItem {
  label:  string;
  amount: number;
  detail: string;
}

export interface CalcResult {
  lines:   LineItem[];
  adjustments: Array<{ label: string; amount: number }>;
  net:     number;
  vat:     number;
  total:   number;
  songs:   number;
  typeName: string;
}

export interface PlanRow {
  index:  number | 'Deposit';
  date:   string;
  what:   string;
  amount: number;
}

export interface PlanResult {
  deposit:    number;
  instalments: number;
  each:       number;
  fee:        number;
  rows:       PlanRow[];
  warn:       string;
  grand:      number;
}
