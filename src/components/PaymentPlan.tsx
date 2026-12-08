import { FREQUENCIES, DEPOSIT_OPTIONS, type Rates } from '../config/producerConfig';
import type { AppState, PlanResult } from '../types';
import { eur } from '../utils/calculations';

interface Props {
  state:      AppState;
  rates:      Rates;
  planResult: PlanResult;
  onChange:   (patch: Partial<AppState>) => void;
}

export default function PaymentPlan({ state, rates, planResult, onChange }: Props) {
  const { deposit, instalments, each, fee, rows, warn, grand } = planResult;
  const freqLabel = FREQUENCIES.find(f => f.id === state.freq)!.label.toLowerCase();
  const shortFreq = freqLabel.replace(/ly$/, '').replace('bi-week', 'fortnight');
  const maxCount = Math.max(2, rates.maxPay);

  return (
    <section className="band plan">
      <div className="wrap pgrid">

        {/* Controls */}
        <div>
          <h2>Spread the cost</h2>
          <p className="hint">
            Book with a deposit, then pay the rest in equal instalments.
            Final masters are delivered once the last payment clears.
          </p>

          <label className="f">Deposit to book the dates</label>
          <div className="seg">
            {DEPOSIT_OPTIONS.map(d => (
              <button
                key={d}
                type="button"
                aria-pressed={state.dep === d}
                onClick={() => onChange({ dep: d })}
              >
                {d ? `${d}%` : 'None'}
              </button>
            ))}
          </div>

          <label className="f">How often</label>
          <div className="seg">
            {FREQUENCIES.map(f => (
              <button
                key={f.id}
                type="button"
                aria-pressed={state.freq === f.id}
                onClick={() => onChange({ freq: f.id })}
              >
                {f.label}
              </button>
            ))}
          </div>

          <label className="f">Plan by</label>
          <div className="seg">
            {(['count', 'budget'] as const).map(m => (
              <button
                key={m}
                type="button"
                aria-pressed={state.mode === m}
                onClick={() => onChange({ mode: m })}
              >
                {m === 'count' ? 'Number of payments' : 'Monthly budget'}
              </button>
            ))}
          </div>

          {state.mode === 'count' && (
            <div>
              <label className="f" htmlFor="count">
                Number of instalments: <span>{Math.min(state.count, maxCount)}</span>
              </label>
              <input
                id="count"
                type="range"
                min={2}
                max={maxCount}
                value={Math.min(state.count, maxCount)}
                style={{ width: '100%' }}
                onChange={e => onChange({ count: +e.target.value })}
              />
            </div>
          )}

          {state.mode === 'budget' && (
            <div>
              <label className="f" htmlFor="budget">Most the client can pay each time</label>
              <div className="money">
                <span>€</span>
                <input
                  id="budget"
                  type="number"
                  inputMode="numeric"
                  min={50}
                  step={50}
                  value={state.budget}
                  onChange={e => onChange({ budget: Math.max(0, +e.target.value || 0) })}
                />
              </div>
            </div>
          )}

          {warn && <div className="warn">{warn}</div>}
        </div>

        {/* Schedule table */}
        <div>
          <div className="sum">
            <div>Total to pay<b>{eur(grand)}</b></div>
            <div>{state.dep ? 'Deposit' : 'Upfront'}<b>{eur(deposit)}</b></div>
            <div>Each {shortFreq}<b>{eur(each)}</b></div>
            {fee > 0 && <div>Plan fee ({rates.feeLong}%)<b>{eur(fee)}</b></div>}
          </div>

          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Due</th>
                  <th>What</th>
                  <th className="r">Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td>{r.index}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{r.date}</td>
                    <td>{r.what}</td>
                    <td className="r">{eur(r.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
