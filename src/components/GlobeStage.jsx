import { LOGO_POSE, MERIDIANS, PARALLELS, project, visiblePath } from "./globe-math.js";

const C = 60, R = 54;
const parallels = visiblePath(PARALLELS, LOGO_POSE, R, C);
const meridians = visiblePath(MERIDIANS, LOGO_POSE, R, C);
const [px, py] = project(90, 0, LOGO_POSE);

/** Le globe du logo se construit au fil des quatre étapes du processus. */
export default function GlobeStage({ step }) {
  return (
    <svg viewBox="0 0 120 120" className="stage" aria-hidden="true">
      <circle
        cx={C} cy={C} r={R}
        className={step === 4 ? "stage__disc" : "stage__line"}
        strokeDasharray={step === 1 ? "1 9" : undefined}
      />
      {step >= 2 && <path d={parallels} className="stage__line" strokeDasharray={step === 2 ? "1 7" : undefined} />}
      {step >= 3 && <path d={meridians} className="stage__line" />}
      {step === 1 && <circle cx={C + px * R} cy={C + py * R} r="5" className="stage__dot" />}
    </svg>
  );
}
