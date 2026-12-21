import { useEffect, useRef, useState } from "react";
import { LuMonitor, LuSmartphone, LuTablet } from "react-icons/lu";
import TradeArt from "./TradeArt.jsx";
import { useLang } from "../i18n/context.js";

const SIZES = [
  { key: "mobile", value: 320, Icon: LuSmartphone },
  { key: "tablet", value: 680, Icon: LuTablet },
  { key: "desktop", value: 1180, Icon: LuMonitor },
];

/** Un vrai mini-site (container queries) : le visiteur choisit son métier et la taille de l'écran. */
function ResponsiveDemo() {
  const { t } = useLang();
  const [width, setWidth] = useState(1180);
  const [trade, setTrade] = useState(0);
  const site = t.trades.items[trade];
  const [dragging, setDragging] = useState(false);
  const current = width < 480 ? "mobile" : width < 860 ? "tablet" : "desktop";

  // Sur un petit écran, la page est réduite comme une maquette pour rester entière.
  const stage = useRef(null);
  const [room, setRoom] = useState({ w: 1180, h: 460 });
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setRoom({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(stage.current);
    return () => ro.disconnect();
  }, []);
  const scale = Math.min(1, room.w / width);
  const height = Math.min(room.h / scale, Math.max(room.h, width * 0.62));

  const stop = () => setDragging(false);

  return (
    <div className="demo">
      <div className="demo__bar">
        <p>{t.trades.title}</p>
        <div className="demo__trades" role="group" aria-label={t.trades.label}>
          {t.trades.items.map((x, i) => (
            <button key={i} type="button" aria-pressed={i === trade} onClick={() => setTrade(i)}>{x.name}</button>
          ))}
        </div>
        <div className="demo__sizes">
          {SIZES.map(({ key, value, Icon }) => (
            <button key={key} type="button" aria-pressed={current === key} onClick={() => setWidth(value)}>
              <Icon aria-hidden="true" /> {t.ui[key]}
            </button>
          ))}
        </div>
      </div>
      <div className="demo__stage" ref={stage}>
        <div className={`mini ${dragging ? "is-dragging" : ""}`} style={{ width, height, scale: String(scale) }}>
          <div className="mini__page">
            <div className="mini__nav"><strong>{site.name}</strong><i /><i /><i /><b /></div>
            <div className="mini__hero">
              <div>
                <strong>{site.title}</strong>
                <p>{site.text}</p>
                <span>{site.cta}</span>
              </div>
              <TradeArt index={trade} />
            </div>
            <div className="mini__cards">{site.cards.map((x) => <span key={x}>{x}</span>)}</div>
          </div>
        </div>
      </div>
      <input
        type="range" min="280" max="1180" value={width} aria-label={t.ui.width} aria-valuetext={t.ui[current]}
        onChange={(e) => setWidth(+e.target.value)}
        onPointerDown={() => setDragging(true)} onPointerUp={stop} onPointerCancel={stop}
      />
      <p className="demo__ai" aria-live="polite"><strong>{t.trades.ai}</strong> {site.ai}</p>
    </div>
  );
}

export default function About() {
  const { t } = useLang();
  return (
    <section id="a-propos" className="about">
      <div className="wrap">
        <div className="about__intro">
          <h2>{t.about.title}</h2>
          <div>
            <p>{t.about.desc}</p>
            <p>{t.about.desc2}</p>
          </div>
        </div>
        <ResponsiveDemo />
        <div className="why">
          <h2>{t.why.title}</h2>
          <dl>
            {t.why.items.map((x) => (
              <div key={x.title}><dt>{x.title}</dt><dd>{x.desc}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
