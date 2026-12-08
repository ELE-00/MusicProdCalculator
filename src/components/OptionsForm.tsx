import {
  TYPES, STYLES, TRACKS, READY, LENGTHS,
  SERVICES, DELIVERABLES, TIMELINES, ROYALTY_OPTIONS,
  type Rates,
} from '../config/producerConfig';
import type { AppState } from '../types';
import { eur } from '../utils/calculations';

interface Props {
  state: AppState;
  rates: Rates;
  onChange: (patch: Partial<AppState>) => void;
}

export default function OptionsForm({ state, rates, onChange }: Props) {
  return (
    <section aria-label="Project details">

      {/* 1. Release type */}
      <div className="step">
        <h3>1. Release type</h3>
        <p className="hint">Bigger releases get a package discount.</p>
        <div className="seg tall">
          {TYPES.map(t => (
            <button
              key={t.id}
              type="button"
              aria-pressed={state.type === t.id}
              onClick={() => onChange({ type: t.id, songs: Math.min(t.max, Math.max(t.min, state.songs)) })}
            >
              {t.label}
              <small>{t.desc}</small>
            </button>
          ))}
        </div>
        <div className="row" style={{ marginTop: 14 }}>
          <label htmlFor="songs" className="mute">Number of songs</label>
          <input
            id="songs"
            type="range"
            min={TYPES.find(t => t.id === state.type)!.min}
            max={TYPES.find(t => t.id === state.type)!.max}
            value={state.songs}
            onChange={e => onChange({ songs: +e.target.value })}
          />
          <span className="big num">{state.songs}</span>
        </div>
      </div>

      {/* 2. Style */}
      <div className="step">
        <h3>2. Style of music</h3>
        <p className="hint">Some genres take far more programming, layering and editing per song.</p>
        <div className="seg">
          {STYLES.map((s, i) => (
            <button key={i} type="button" aria-pressed={state.style === i} onClick={() => onChange({ style: i })}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Track count */}
      <div className="step">
        <h3>3. Track count per song</h3>
        <p className="hint">Total individual tracks in the session: drums, bass, vocals, layers, FX.</p>
        <div className="seg tall">
          {TRACKS.map((t, i) => (
            <button key={i} type="button" aria-pressed={state.tracks === i} onClick={() => onChange({ tracks: i })}>
              {t.label}<small>{t.desc}</small>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Readiness */}
      <div className="step">
        <h3>4. Where the songs are now</h3>
        <p className="hint">Starting from a finished demo is quicker than writing from scratch.</p>
        <div className="seg tall">
          {READY.map((r, i) => (
            <button key={i} type="button" aria-pressed={state.ready === i} onClick={() => onChange({ ready: i })}>
              {r.label}<small>{r.desc}</small>
            </button>
          ))}
        </div>
      </div>

      {/* 5. Song length */}
      <div className="step">
        <h3>5. Average song length</h3>
        <div className="seg">
          {LENGTHS.map((l, i) => (
            <button key={i} type="button" aria-pressed={state.len === i} onClick={() => onChange({ len: i })}>
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* 6. Services */}
      <div className="step">
        <h3>6. Services</h3>
        <p className="hint">Production and arrangement is always included.</p>
        <div className="checks">
          {SERVICES.map(svc => (
            <label key={svc.key}>
              <input
                type="checkbox"
                checked={!!state.svc[svc.key]}
                onChange={e => onChange({ svc: { ...state.svc, [svc.key]: e.target.checked } })}
              />
              <span>
                <b>{svc.label}</b>
                <span> +{eur(rates[svc.key])} · {svc.desc}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 7. Recording */}
      <div className="step">
        <h3>7. Recording and players</h3>
        <div className="pair">
          <div>
            <span>
              Studio recording days<br />
              <span className="small mute">{eur(rates.day)} per day</span>
            </span>
            <Stepper value={state.days} onChange={v => onChange({ days: v })} />
          </div>
          <div>
            <span>
              Session musicians<br />
              <span className="small mute">{eur(rates.session)} per player per song</span>
            </span>
            <Stepper value={state.players} onChange={v => onChange({ players: v })} />
          </div>
          <div>
            <span>
              Extra revision rounds<br />
              <span className="small mute">2 rounds included · {eur(rates.rev)} per song per extra round</span>
            </span>
            <Stepper value={state.rev} onChange={v => onChange({ rev: v })} />
          </div>
        </div>
      </div>

      {/* 8. Deliverables */}
      <div className="step">
        <h3>8. Deliverables</h3>
        <p className="hint">Stereo masters are standard. Extras for sync, live shows and streaming.</p>
        <div className="checks">
          {DELIVERABLES.map(dlv => (
            <label key={dlv.key}>
              <input
                type="checkbox"
                checked={!!state.dlv[dlv.key]}
                onChange={e => onChange({ dlv: { ...state.dlv, [dlv.key]: e.target.checked } })}
              />
              <span>
                <b>{dlv.label}</b>
                <span> +{eur(rates[dlv.key])} · {dlv.desc}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 9. Timeline */}
      <div className="step">
        <h3>9. Timeline</h3>
        <div className="seg tall">
          {TIMELINES.map(t => (
            <button key={t.id} type="button" aria-pressed={state.dead === t.id} onClick={() => onChange({ dead: t.id })}>
              {t.label}<small>{t.desc}</small>
            </button>
          ))}
        </div>
      </div>

      {/* 10. Royalty points */}
      <div className="step">
        <h3>10. Royalty points</h3>
        <p className="hint">Give the producer a share of master royalties in exchange for a lower upfront fee.</p>
        <div className="seg tall">
          {ROYALTY_OPTIONS.map(o => (
            <button key={o.id} type="button" aria-pressed={state.pts === o.id} onClick={() => onChange({ pts: o.id })}>
              {o.label}<small>{o.desc}</small>
            </button>
          ))}
        </div>
      </div>

    </section>
  );
}

function Stepper({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <span className="stepper">
      <button type="button" aria-label="Decrease" onClick={() => onChange(Math.max(0, value - 1))}>−</button>
      <output>{value}</output>
      <button type="button" aria-label="Increase" onClick={() => onChange(Math.min(30, value + 1))}>+</button>
    </span>
  );
}
