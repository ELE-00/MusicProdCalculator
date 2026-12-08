import { useState, useCallback } from 'react';
import OptionsForm from './components/OptionsForm';
import QuoteCard from './components/QuoteCard';
import PaymentPlan from './components/PaymentPlan';
import ProducerSettings from './components/ProducerSettings';
import { loadState, saveState, loadRates, saveRates, DEFAULT_STATE } from './utils/state';
import { calc, plan, eur } from './utils/calculations';
import { FREQUENCIES } from './config/producerConfig';
import type { AppState } from './types';
import type { Rates } from './config/producerConfig';
import './styles/base.css';
import './styles/components.css';
import './styles/responsive.css';

export default function App() {
  const [state, setStateRaw] = useState<AppState>(loadState);
  const [rates, setRatesRaw] = useState<Rates>(loadRates);

  const setState = useCallback((patch: Partial<AppState>) => {
    setStateRaw(prev => {
      const next = { ...prev, ...patch };
      saveState(next);
      return next;
    });
  }, []);

  const setRates = useCallback((next: Rates) => {
    setRatesRaw(next);
    saveRates(next);
  }, []);

  const handleReset = useCallback(() => {
    const fresh = { ...DEFAULT_STATE };
    setStateRaw(fresh);
    saveState(fresh);
  }, []);

  const calcResult = calc(state, rates);
  const planResult = plan(calcResult.total, state, rates);
  const freqLabel = FREQUENCIES.find(f => f.id === state.freq)!.label.toLowerCase();

  const quoteText = buildQuoteText(calcResult, planResult, freqLabel, state.dep, rates);

  return (
    <>
      {/* Header */}
      <header className="band">
        <div className="wrap">
          <h1>Music production<br />quote calculator</h1>
          <p>Build an instant, itemised quote for any recording project. Adjust the options and the price updates live.</p>
        </div>
      </header>

      {/* Main: form + sticky quote card */}
      <main className="band">
        <div className="wrap main-grid">
          <OptionsForm state={state} rates={rates} onChange={setState} />
          <QuoteCard
            calcResult={calcResult}
            planResult={planResult}
            styleIndex={state.style}
            freqLabel={freqLabel}
            depPct={state.dep}
            onReset={handleReset}
            quoteText={quoteText}
          />
        </div>
      </main>

      {/* Payment plan */}
      <PaymentPlan
        state={state}
        rates={rates}
        planResult={planResult}
        onChange={setState}
      />

      {/* Producer settings */}
      <ProducerSettings rates={rates} onChange={setRates} />

      {/* Footer */}
      <footer className="band" style={{ borderTop: '1px solid var(--line)', marginTop: 0, paddingTop: 20, paddingBottom: 32 }}>
        <div className="wrap" style={{ fontSize: 13, color: 'var(--mute)' }}>
          Figures are estimates for client conversations only. All prices in EUR. VAT shown at {rates.vat}%.
        </div>
      </footer>
    </>
  );
}

function buildQuoteText(
  calcResult: ReturnType<typeof calc>,
  planResult: ReturnType<typeof plan>,
  freqLabel: string,
  depPct: number,
  rates: Rates,
): string {
  const { lines, adjustments, net, vat, total, songs, typeName } = calcResult;
  const { deposit, instalments, each } = planResult;

  const rows = [
    `Quote — ${typeName} · ${songs} song${songs > 1 ? 's' : ''}`,
    '',
    ...lines.map(l => `  ${l.label} (${l.detail}):  ${eur(l.amount)}`),
    ...adjustments.map(a => `  ${a.label}:  ${eur(Math.abs(a.amount))}`),
    '',
    `  Subtotal:  ${eur(net)}`,
    `  VAT (${rates.vat}%):  ${eur(vat)}`,
    `  Total:  ${eur(total)}`,
    '',
  ];

  if (depPct) {
    rows.push(`  Deposit (${depPct}%):  ${eur(deposit)}`);
  }
  rows.push(`  ${instalments} ${freqLabel} payments of ${eur(each)}`);

  return rows.join('\n');
}
