import { useState, useRef, useEffect } from 'react';
import { STYLES } from '../config/producerConfig';
import type { CalcResult, PlanResult } from '../types';
import { eur } from '../utils/calculations';

interface Props {
  calcResult:  CalcResult;
  planResult:  PlanResult;
  styleIndex:  number;
  freqLabel:   string;
  depPct:      number;
  onReset:     () => void;
  quoteText:   string;
}

export default function QuoteCard({ calcResult, planResult, styleIndex, freqLabel, depPct, onReset, quoteText }: Props) {
  const [copyMsg, setCopyMsg] = useState('');
  const [isExpanded, setIsExpanded] = useState(() =>
    typeof window !== 'undefined' ? !window.matchMedia('(max-width: 860px)').matches : true
  );
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--quote-h', el.offsetHeight + 'px');
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const { lines, adjustments, net, vat, total, songs, typeName } = calcResult;
  const { each, instalments, deposit } = planResult;

  const title = `${typeName} · ${songs} song${songs > 1 ? 's' : ''} · ${STYLES[styleIndex].label}`;
  const allItems = [
    ...lines.map(l => ({ label: l.label, amount: l.amount, detail: l.detail, neg: false })),
    ...adjustments.map(a => ({ label: a.label, amount: a.amount, detail: '', neg: a.amount < 0 })),
  ];
  const max = Math.max(...lines.map(l => l.amount), 1);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(quoteText);
      setCopyMsg('Quote copied. Paste it into an email or message.');
    } catch {
      setCopyMsg('Copy was blocked by the browser.');
    }
  }

  return (
    <aside className="quote" aria-live="polite" ref={cardRef}>
      <div className="label" onClick={() => setIsExpanded(e => !e)}>
        <div className="handle" aria-hidden="true" />

        <svg viewBox="0 0 300 300" aria-hidden="true">
          <circle cx="150" cy="150" r="148" fill="none" stroke="#fff" strokeWidth="2" />
          <circle cx="150" cy="150" r="120" fill="none" stroke="#fff" />
          <circle cx="150" cy="150" r="96"  fill="none" stroke="#fff" />
          <circle cx="150" cy="150" r="70"  fill="#fff" opacity=".35" />
          <circle cx="150" cy="150" r="8"   fill="#fff" />
        </svg>

        <p className="k">{title}</p>
        <div className="total num">{eur(total)}</div>
        <div className="per">or {eur(each)} {freqLabel} × {instalments}</div>
        <div className="vat">
          {eur(net)} + {calcResult.vat > 0 ? `VAT ${eur(vat)}` : ''}
          {depPct ? ` · ${depPct}% deposit ${eur(deposit)}` : ''}
        </div>

        {isExpanded && (
          <ul className="bd">
            {allItems.map((item, i) => (
              <li key={i}>
                <span>
                  {item.label}
                  {item.detail && <span style={{ opacity: 0.7 }}> · {item.detail}</span>}
                </span>
                <b className={item.neg ? 'neg' : ''}>
                  {item.neg ? '−' : ''}{eur(Math.abs(item.amount))}
                </b>
                {!item.neg && (
                  <span className="bar">
                    <i style={{ width: `${(item.amount / max * 100).toFixed(1)}%` }} />
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {isExpanded && (
        <>
          <div className="acts">
            <button className="btn" onClick={e => { e.stopPropagation(); handleCopy(); }}>Copy quote</button>
            <button className="btn ghost" onClick={e => { e.stopPropagation(); onReset(); }}>Start over</button>
          </div>
          <p className="small mute" style={{ minHeight: '1.5em', padding: '0 16px 4px' }}>{copyMsg}</p>
        </>
      )}
    </aside>
  );
}
