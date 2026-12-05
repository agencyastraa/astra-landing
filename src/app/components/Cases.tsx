"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export type Case = {
  tab: string;
  industry: string;
  client: string;
  tag: string;
  before: string;
  did?: string[];
  bigNum: string;
  bigLabel: string;
  // pending: el dato todavía no está confirmado. Se muestra como etiqueta
  // visible para que no llegue a producción sin la cifra real.
  metrics: { val: string; key: string; pending?: boolean }[];
  rows: { k: string; v: string; pending?: boolean }[];
  source?: string;
};

// Cuenta ascendente para cifras como "$1.12M", "+40%" o "38x". El texto sin números se muestra tal cual.
function CountUp({ value }: { value: string }) {
  const el = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const node = el.current;
    const m = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!node || !m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num);
    const decimals = (num.split(".")[1] || "").length;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1100, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      node.textContent = pre + (target * eased).toFixed(decimals) + post;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    node.textContent = pre + (0).toFixed(decimals) + post;
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span ref={el}>{value}</span>;
}

type Labels = { situation: string; before: string; did: string; results: string; pending: string };

export default function Cases({ cases, labels }: { cases: Case[]; labels: Labels }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef(0);
  const tabs = useRef<HTMLDivElement>(null);
  const c = cases[active];

  const go = useCallback((dir: 1 | -1) => setActive((p) => (p + dir + cases.length) % cases.length), [cases.length]);

  // La pestaña activa siempre queda a la vista dentro de la fila de pestañas
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.children[active] as HTMLElement | undefined;
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  // Avance automático hasta que el visitante interactúa
  // (en teléfono no avanza solo: el caso no cambia mientras se lee)
  useEffect(() => {
    if (paused || window.matchMedia("(max-width: 920px)").matches) return;
    const t = setTimeout(() => go(1), 7000);
    return () => clearTimeout(t);
  }, [active, paused, go]);

  const pick = (i: number) => {
    setPaused(true);
    setActive(i);
  };

  const Pending = () => <span className="pending">{labels.pending}</span>;

  return (
    <div
      className="cases"
      data-reveal
      style={{ ["--tabs" as string]: cases.length }}
      onMouseEnter={() => setPaused(true)}
      onTouchStart={(e) => {
        setPaused(true);
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = touch.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 50) go(dx > 0 ? 1 : -1);
      }}
    >
      <div className="case-tabs" role="tablist" ref={tabs}>
        {cases.map((cs, i) => (
          <button key={cs.tab} role="tab" aria-selected={active === i} className={active === i ? "case-tab on" : "case-tab"} onClick={() => pick(i)}>
            <span className="case-tab-n">0{i + 1}</span>
            <span className="case-tab-name">{cs.tab}</span>
            <span className="case-tab-ind">{cs.industry}</span>
            {active === i && !paused && <span className="case-tab-timer" />}
          </button>
        ))}
      </div>

      <div className="case-panel" key={active}>
        <div className="case-left">
          <div className="mono-k">{labels.situation}</div>
          <div className="case-client">{c.client}</div>
          <div className="case-tag">{c.tag}</div>
          <div className="case-before">
            <div className="mono-k dim">{labels.before}</div>
            <p>{c.before}</p>
          </div>
          {c.did && (
            <div className="case-did">
              <div className="mono-k dim">{labels.did}</div>
              <ul>
                {c.did.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="case-right">
          <div className="mono-k accent">{labels.results}</div>
          <div className="case-big">
            <CountUp value={c.bigNum} />
          </div>
          <div className="case-big-label">{c.bigLabel}</div>
          <div className="case-metrics">
            {c.metrics.map((m) => (
              <div key={m.key}>
                <div className="case-metric-v">{m.pending ? <Pending /> : <CountUp value={m.val} />}</div>
                <div className="case-metric-k">{m.key}</div>
              </div>
            ))}
          </div>
          <div className="case-rows">
            {c.rows.map((r) => (
              <div className="case-row" key={r.k}>
                <span>{r.k}</span>
                {r.pending ? <Pending /> : <strong>{r.v}</strong>}
              </div>
            ))}
          </div>
          {c.source && <p className="case-source">{c.source}</p>}
        </div>
      </div>

      <div className="case-nav">
        <button aria-label="Previous" onClick={() => (setPaused(true), go(-1))}>
          ←
        </button>
        <span className="case-count">
          {active + 1} / {cases.length}
        </span>
        <div className="case-dots">
          {cases.map((_, i) => (
            <button key={i} aria-label={`${i + 1}`} className={active === i ? "on" : ""} onClick={() => pick(i)} />
          ))}
        </div>
        <button aria-label="Next" onClick={() => (setPaused(true), go(1))}>
          →
        </button>
      </div>
    </div>
  );
}
