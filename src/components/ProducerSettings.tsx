import { DEFAULT_RATES, RATE_LABELS, type Rates } from '../config/producerConfig';

interface Props {
  rates:    Rates;
  onChange: (rates: Rates) => void;
}

export default function ProducerSettings({ rates, onChange }: Props) {
  function handleChange(key: keyof Rates, value: number) {
    onChange({ ...rates, [key]: Math.max(0, value) });
  }

  return (
    <section className="band" style={{ paddingTop: 28 }}>
      <div className="wrap">
        <details className="set">
          <summary>Producer settings: your rates</summary>
          <p className="small mute">
            The rates shown are sample figures. Set your own — they are saved in this browser.
          </p>
          <div className="sgrid">
            {(Object.keys(DEFAULT_RATES) as Array<keyof Rates>).map(key => (
              <label key={key} htmlFor={`rate-${key}`}>
                {RATE_LABELS[key]}
                <input
                  id={`rate-${key}`}
                  type="number"
                  min={0}
                  value={rates[key]}
                  onChange={e => handleChange(key, +e.target.value || 0)}
                />
              </label>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
