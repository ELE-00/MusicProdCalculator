// producerConfig.ts — all producer rates and option data.
// In production this will be replaced by a database fetch.

export const DEFAULT_RATES = {
  base:     90,   // production per song €
  mix:      180,   // mixing per song €
  master:    50,   // mastering per song €
  vocal:     60,   // vocal editing per song €
  day:      350,   // studio day €
  session:  120,   // session player per song €
  rev:       40,   // extra revision per song €
  stems:     30,   // stems per song €
  alt:       20,   // alt versions per song €
  atmos:    250,   // dolby atmos per song €
  discEP:     8,   // EP discount %
  discAlb:   15,   // album discount %
  rush:      15,   // priority surcharge %
  rushX:     30,   // rush surcharge %
  points:    10,   // discount for royalty points %
  vat:       23,   // VAT %
  feeLong:    3,   // fee for plans over 6 payments %
  maxPay:    12,   // max instalments
};

export type Rates = typeof DEFAULT_RATES;

export const RATE_LABELS: Record<keyof Rates, string> = {
  base:     'Production per song €',
  mix:      'Mixing per song €',
  master:   'Mastering per song €',
  vocal:    'Vocal editing per song €',
  day:      'Studio day €',
  session:  'Session player per song €',
  rev:      'Extra revision per song €',
  stems:    'Stems per song €',
  alt:      'Alt versions per song €',
  atmos:    'Dolby Atmos per song €',
  discEP:   'EP discount %',
  discAlb:  'Album discount %',
  rush:     'Priority surcharge %',
  rushX:    'Rush surcharge %',
  points:   'Discount for points %',
  vat:      'VAT %',
  feeLong:  'Fee for plans over 6 payments %',
  maxPay:   'Max instalments',
};

export const TYPES = [
  { id: 'single', label: 'Single',  desc: '1–2 songs',  min: 1, max: 2,  discKey: null },
  { id: 'ep',     label: 'EP',      desc: '3–7 songs',  min: 3, max: 7,  discKey: 'discEP'  as keyof Rates },
  { id: 'album',  label: 'Album',   desc: '8–14 songs', min: 8, max: 14, discKey: 'discAlb' as keyof Rates },
] as const;

export type ReleaseTypeId = (typeof TYPES)[number]['id'];

export const STYLES: Array<{ label: string; mult: number }> = [
  { label: 'Acoustic / singer-songwriter', mult: 0.80 },
  { label: 'Hip-hop / R&B',                mult: 0.90 },
  { label: 'Pop',                          mult: 1.00 },
  { label: 'Electronic',                   mult: 1.00 },
  { label: 'Rock / indie',                 mult: 1.10 },
  { label: 'Jazz / funk / soul',           mult: 1.20 },
  { label: 'Metal',                        mult: 1.25 },
  { label: 'Orchestral / cinematic',       mult: 1.50 },
];

export const TRACKS: Array<{ label: string; desc: string; mult: number }> = [
  { label: 'Up to 20',  desc: 'sparse arrangement', mult: 0.90 },
  { label: '20–40',     desc: 'typical band or pop', mult: 1.00 },
  { label: '40–70',     desc: 'dense, layered',      mult: 1.25 },
  { label: '70+',       desc: 'huge sessions',       mult: 1.50 },
];

export const READY: Array<{ label: string; desc: string; mult: number }> = [
  { label: 'Finished demo',  desc: 'structure and parts set',    mult: 0.90 },
  { label: 'Rough idea',     desc: 'voice memo or chords',       mult: 1.00 },
  { label: 'From scratch',   desc: 'co-writing included',        mult: 1.30 },
];

export const LENGTHS: Array<{ label: string; mult: number }> = [
  { label: 'Under 3 min', mult: 0.95 },
  { label: '3–5 min',     mult: 1.00 },
  { label: 'Over 5 min',  mult: 1.15 },
];

export const SERVICES: Array<{ key: keyof Rates; label: string; desc: string }> = [
  { key: 'mix',    label: 'Mixing',                   desc: 'per song' },
  { key: 'master', label: 'Mastering',                desc: 'per song' },
  { key: 'vocal',  label: 'Vocal tuning & editing',   desc: 'per song' },
];

export const DELIVERABLES: Array<{ key: keyof Rates; label: string; desc: string }> = [
  { key: 'stems', label: 'Stems',                        desc: 'for live, remixes' },
  { key: 'alt',   label: 'Instrumental & TV versions',   desc: 'for sync and shows' },
  { key: 'atmos', label: 'Dolby Atmos mix',              desc: 'spatial audio for streaming' },
];

export const TIMELINES: Array<{ id: string; label: string; desc: string }> = [
  { id: 'std',   label: 'Standard', desc: 'normal studio queue' },
  { id: 'rush',  label: 'Priority', desc: 'about 2× faster' },
  { id: 'rushX', label: 'Rush',     desc: 'first in line' },
];

export const ROYALTY_OPTIONS: Array<{ id: string; label: string; desc: string }> = [
  { id: 'no',  label: 'No points',              desc: 'full fee upfront' },
  { id: 'yes', label: 'Producer gets points',   desc: 'e.g. 3% of master royalties' },
];

export const FREQUENCIES: Array<{ id: string; label: string; days: number }> = [
  { id: 'weekly',    label: 'Weekly',    days: 7  },
  { id: 'biweekly',  label: 'Bi-weekly', days: 14 },
  { id: 'monthly',   label: 'Monthly',   days: 0  },
];

export const DEPOSIT_OPTIONS = [0, 20, 30, 50] as const;
