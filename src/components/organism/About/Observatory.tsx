import { useState } from "react";
import { ROUTES } from "../../../app/routes";
import { ObservatoryPanel } from "./observatoryStyles";
import { RouteMotionLink } from "../../shared/RouteMotionLink";
import { useAllowsMotion } from "../../../app/motionPreference";

const stages = [
  {
    id: "analysis",
    label: "Análisis",
    short: "01",
    x: 127,
    y: 167,
    text: "El ticket se convierte en un problema, un alcance y criterios comprobables.",
  },
  {
    id: "development",
    label: "Desarrollo",
    short: "02",
    x: 239,
    y: 103,
    text: "El cambio se prepara de forma aislada y deja un resultado listo para probar.",
  },
  {
    id: "quality",
    label: "Calidad",
    short: "03",
    x: 345,
    y: 165,
    text: "La prueba comprueba el resultado. Si falla, la entrega no avanza.",
  },
  {
    id: "review",
    label: "Revisión humana",
    short: "04",
    x: 463,
    y: 97,
    text: "Una persona revisa la evidencia y decide si aprueba o rechaza la entrega.",
  },
] as const;

type Stage = (typeof stages)[number];
const links = [
  "L127 167",
  "L193 129 210 138 239 103",
  "L289 132 311 119 345 165",
  "L393 137 413 148 463 97",
];
const returnTrace = "M443 143l-25 14-13-7-44 25-42-24-49 28-18-10-60 34-56-31";
const plane = "M24 187 321 16 561 154 266 325Z";
const cell = "M0 -20 34 0 0 20 -34 0Z";
const gleams = [
  [56, 186],
  [111, 198],
  [177, 217],
  [180, 136],
  [204, 123],
  [275, 79],
  [291, 127],
  [358, 90],
  [390, 104],
  [451, 171],
  [489, 148],
  [508, 125],
  [359, 234],
  [296, 244],
  [246, 267],
  [95, 226],
];

function Station({ stage, active }: { stage: Stage; active: boolean }) {
  const { x, y, id } = stage;
  return (
    <g
      transform={`translate(${x} ${y})`}
      className="station"
      data-active={active}
      data-review={id === "review"}
    >
      <ellipse className="station-light" rx="49" ry="29" />
      <path className="station-pad" d={cell} />
      <g className="station-cap">
        <path className="station-side" d="M0 7 24-7V-22L0-8-24-22v15Z" />
        <path className="station-top" d="M0-36 24-22 0-8-24-22Z" />
        <path
          className="station-icon"
          d={
            id === "analysis"
              ? "m-11-22 11-6 11 6-11 6z m8 2 5 3"
              : id === "development"
                ? "m-4-28-10 6 10 6m8-12 10 6-10 6m-2-14-4 16"
                : id === "quality"
                  ? "m-11-23 8 5 13-8m-9 13 11-6"
                  : "m0-29 13 7-13 7-13-7z m-4 7 3 2 6-4"
          }
        />
      </g>
      <circle className={active ? "station-ping diagram-signal" : "station-ping"} cy="-49" r="7" />
      <path className="station-uplink" d="M0-36v-9m0-9v-10" />
    </g>
  );
}

export default function Observatory() {
  const [{ index, pulse }, setSignal] = useState({ index: 0, pulse: 0 });
  const motionAllowed = useAllowsMotion();
  const current = stages[index] ?? stages[0];
  const path = `M73 198${links.slice(0, index + 1).join("")}`;

  function selectStage(next: number) {
    setSignal(({ pulse }) => ({ index: next, pulse: pulse + 1 }));
  }

  return (
    <ObservatoryPanel aria-labelledby="lab-preview-title">
      <header className="observatory-head">
        <div>
          <p className="hero-kicker">04 · AI Engineering</p>
          <h2 id="lab-preview-title" tabIndex={-1}>
            Del ticket a la revisión humana
          </h2>
        </div>
        <span className="observatory-badge">Simulación</span>
      </header>
      <div className="observatory-visual">
        <svg viewBox="0 0 585 333" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="observatory-plane" x2="1" y2="1">
              <stop stopColor="#183c4a" stopOpacity=".95" />
              <stop offset="1" stopColor="#0b1420" stopOpacity=".12" />
            </linearGradient>
            <linearGradient id="observatory-trace">
              <stop stopColor="#89eed9" stopOpacity=".22" />
              <stop offset="1" stopColor="#89eed9" />
            </linearGradient>
            <pattern
              id="observatory-grid"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
              patternTransform="matrix(1 .576 -1 .576 163 60)"
            >
              <path
                d="M0 0H28V28"
                fill="none"
                stroke="#638d96"
                strokeOpacity=".31"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <g className="plane-depth-back">
            <path className="plane-shadow" d={plane} transform="translate(0 9)" />
            <path className="plane-surface" d={plane} fill="url(#observatory-plane)" />
            <path d={plane} fill="url(#observatory-grid)" />
            <path className="plane-border" d={plane} />
            <path className="plane-edge" d="M24 187 321 16l78 45M561 154 266 325l-47-27" />
          </g>
          <g className="plane-depth-front">
            <path className="plane-bus" d={`M73 198${links.join("")}l29 17 28-16`} />
            <path className="plane-secondary-bus" d={returnTrace} />
            <path
              className="plane-secondary-bus"
              d="M87 225 244 134l31 18 122-70m-85 160 163-94 23 13-152 88m-88 40-37-21 60-35 22 13"
            />
            {gleams.map(([x, y]) => (
              <circle className="plane-node" key={`${x}-${y}`} cx={x} cy={y} r="2.2" />
            ))}
            <path className="signal-track" d={path} />
            {stages.map((stage) => (
              <Station key={stage.id} stage={stage} active={stage.id === current.id} />
            ))}
            {motionAllowed && pulse > 0 && (
              <g className="signal-motion" key={pulse}>
                <path className="signal-wave" d={path} pathLength="1" />
                <circle className="signal-packet" r="4">
                  <animateMotion dur="840ms" path={path} fill="freeze" />
                </circle>
              </g>
            )}
          </g>
        </svg>
      </div>
      <div className="observatory-console">
        <p className="console-label">DEMO-01 · Selecciona una etapa</p>
        <ol className="observatory-controls" role="list" aria-label="Etapas del flujo">
          {stages.map((stage, step) => (
            <li key={stage.id}>
              <button
                className="station-control"
                type="button"
                aria-pressed={step === index}
                onClick={() => selectStage(step)}
              >
                <span className="station-number" aria-hidden="true">
                  {stage.short}
                </span>
                <span>{stage.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="station-status" role="status">
          <strong>{current.label}:</strong> {current.text}
        </p>
        <RouteMotionLink
          to={`${ROUTES.lab}?demo=agentes`}
          className="diagram-link"
          data-analytics-action="demo-agentes"
        >
          Ver el flujo de agentes <span aria-hidden="true">→</span>
        </RouteMotionLink>
      </div>
    </ObservatoryPanel>
  );
}
