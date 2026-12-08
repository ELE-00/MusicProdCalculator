import {
  TYPES, STYLES, TRACKS, READY, LENGTHS,
  SERVICES, DELIVERABLES, TIMELINES,
  type Rates,
} from '../config/producerConfig';
import type { AppState, CalcResult, PlanResult, PlanRow } from '../types';

export function eur(value: number): string {
  return '€' + Math.round(value).toLocaleString('en-IE');
}

export function calc(st: AppState, S: Rates): CalcResult {
  const releaseType = TYPES.find(t => t.id === st.type)!;
  const n = st.songs;

  const mult =
    STYLES[st.style].mult *
    TRACKS[st.tracks].mult *
    READY[st.ready].mult *
    LENGTHS[st.len].mult;

  const lines = [
    {
      label:  'Production & arrangement',
      amount: S.base * mult * n,
      detail: `${n} × ${eur(S.base * mult)}`,
    },
    ...SERVICES
      .filter(svc => st.svc[svc.key])
      .map(svc => ({
        label:  svc.label,
        amount: S[svc.key] * n,
        detail: `${n} × ${eur(S[svc.key])}`,
      })),
  ];

  if (st.days)
    lines.push({ label: 'Studio recording', amount: S.day * st.days, detail: `${st.days} day${st.days > 1 ? 's' : ''}` });
  if (st.players)
    lines.push({ label: 'Session musicians', amount: S.session * st.players * n, detail: `${st.players} × ${n} songs` });
  if (st.rev)
    lines.push({ label: 'Extra revisions', amount: S.rev * st.rev * n, detail: `${st.rev} round${st.rev > 1 ? 's' : ''}` });

  DELIVERABLES
    .filter(dlv => st.dlv[dlv.key])
    .forEach(dlv => lines.push({ label: dlv.label, amount: S[dlv.key] * n, detail: `${n} × ${eur(S[dlv.key])}` }));

  let sub = lines.reduce((a, l) => a + l.amount, 0);
  const adjustments: Array<{ label: string; amount: number }> = [];

  if (releaseType.discKey && S[releaseType.discKey]) {
    const d = sub * S[releaseType.discKey] / 100;
    adjustments.push({ label: `${releaseType.label} discount (${S[releaseType.discKey]}%)`, amount: -d });
    sub -= d;
  }

  if (st.dead !== 'std') {
    const timelineKey = st.dead as keyof Rates;
    const r = S[timelineKey] as number;
    const surcharge = sub * r / 100;
    const tl = TIMELINES.find(t => t.id === st.dead)!;
    adjustments.push({ label: `${tl.label} timeline (+${r}%)`, amount: surcharge });
    sub += surcharge;
  }

  if (st.pts === 'yes') {
    const d = sub * S.points / 100;
    adjustments.push({ label: `Royalty points (−${S.points}%)`, amount: -d });
    sub -= d;
  }

  const net = sub;
  const vatAmount = net * S.vat / 100;

  return {
    lines,
    adjustments,
    net,
    vat: vatAmount,
    total: net + vatAmount,
    songs: n,
    typeName: releaseType.label,
  };
}

function addDate(base: Date, freq: string, i: number): Date {
  const d = new Date(base);
  if (freq === 'monthly') d.setMonth(d.getMonth() + i);
  else d.setDate(d.getDate() + i * (freq === 'weekly' ? 7 : 14));
  return d;
}

function fmtDate(d: Date): string {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function plan(total: number, st: AppState, S: Rates): PlanResult {
  const deposit = total * st.dep / 100;
  let rest = total - deposit;
  const max = Math.max(2, S.maxPay);
  let n: number;
  let warn = '';

  if (st.mode === 'count') {
    n = Math.min(st.count, max);
  } else {
    n = Math.max(1, Math.ceil(rest / Math.max(1, st.budget)));
    if (n > max) {
      warn = `At ${eur(st.budget)} per payment this would take ${n} instalments. The plan is capped at ${max}, so each payment is shown at the capped amount.`;
      n = max;
    }
  }

  let fee = 0;
  if (n > 6 && S.feeLong) {
    fee = rest * S.feeLong / 100;
    rest += fee;
  }

  const each = Math.ceil(rest / n);
  const rows: PlanRow[] = [];
  const today = new Date();

  if (deposit) {
    rows.push({ index: 'Deposit', date: fmtDate(today), what: 'Books your studio dates', amount: deposit });
  }

  for (let i = 1; i <= n; i++) {
    const amount = i < n ? each : rest - each * (n - 1);
    rows.push({
      index: i,
      date:  fmtDate(addDate(today, st.freq, i)),
      what:  i === n ? 'Final payment, masters delivered' : 'Instalment',
      amount,
    });
  }

  return { deposit, instalments: n, each, fee, rows, warn, grand: deposit + rest };
}
