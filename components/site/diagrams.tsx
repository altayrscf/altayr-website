import type { CSSProperties } from "react";
import { assetPath, csv, site, type Section } from "@/lib/content";
import { AnimatedFigure } from "./interactions";

type Point = [number, number];
const star = "M0-29C2.2-7 7-2.2 29 0C7 2.2 2.2 7 0 29C-2.2 7-7 2.2-29 0C-7-2.2-2.2-7 0-29Z";
const logo = assetPath(site.logo);
const markBox = "78 72 543 556";
const wordBox = "655 0 1517 724";

function delay(seconds: number, duration?: number) {
  return { "--d": seconds + "s", "--t": duration === undefined ? undefined : duration + "s" } as CSSProperties;
}

function LogoCrop({ x, y, width, height, box, className }: {
  x: number; y: number; width: number; height: number; box: string; className?: string;
}) {
  return (
    <svg x={x} y={y} width={width} height={height} viewBox={box} className={className}>
      <image href={logo} width="2172" height="724" />
    </svg>
  );
}

function Glow({ id, opacity }: { id: string; opacity: number }) {
  return (
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stopColor="#d8b25a" stopOpacity={opacity} />
        <stop offset=".5" stopColor="#c6a332" stopOpacity={opacity * 0.29} />
        <stop offset="1" stopColor="#c6a332" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function offsetToward([x, y]: Point, [toX, toY]: Point, distance: number): Point {
  const dx = toX - x;
  const dy = toY - y;
  const length = Math.hypot(dx, dy);
  return [x + (dx / length) * distance, y + (dy / length) * distance];
}

const points: Point[] = [[1112, 235], [775, 438], [1448, 438], [1356, 1070], [1112, 1258], [1112, 1465]];
const center: Point = [1112, 830];
const connections = [[0, 1], [0, 2], [1, 2], [1, 6], [2, 6], [6, 3], [3, 4], [3, 5], [4, 5], [1, 4], [2, 3], [0, 6], [6, 4]];
const labelPositions = [
  [1112, 178, "middle"], [735, 456, "end"], [1500, 456, "start"],
  [1418, 1088, "start"], [1066, 1294, "end"], [1112, 1560, "middle"],
] as const;

export function Constellation({ section }: { section: Section }) {
  const words = csv(section.costellazioneNodi || "Vita, Complessità, Decisione, Direzione, Responsabilità, Continuità");
  const hasLogo = !section.costellazioneCentro || section.costellazioneCentro === "logo";
  const name = hasLogo ? "Altayr" : section.costellazioneCentro;

  return (
    <AnimatedFigure kind="cost" label={"Costellazione: " + words.join(", ") + "; al centro " + name}>
      <svg viewBox="360 100 1460 1520" aria-hidden="true">
        <Glow id="cs-alone" opacity={0.55} />
        <g className="cs-linee">
          {connections.map(([from, to], index) => {
            const style = delay(0.15 + index * 0.09);
            if (from === 2 && to === 3) {
              return (
                <g key={index}>
                  <line pathLength="1" style={style} x1="1448" y1="438" x2="1404.8" y2="735" />
                  <line pathLength="1" style={style} x1="1377.1" y1="925" x2="1356" y2="1070" />
                </g>
              );
            }

            const a = from === 6 ? offsetToward(center, points[to], hasLogo ? 132 : 0) : points[from];
            const b = to === 6 ? offsetToward(center, a, hasLogo ? 132 : 0) : points[to];
            return <line key={index} pathLength="1" style={style} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
          })}
        </g>
        {points.map(([x, y], index) => {
          const [labelX, labelY, anchor] = labelPositions[index];
          return (
            <g key={index}>
              <g className="cs-nodo" style={delay(0.9 + index * 0.16, 5 + index * 0.9)}
                transform={"translate(" + x + " " + y + ")"}>
                <path d={star} />
              </g>
              <text className="cs-lab" style={delay(1.1 + index * 0.16)}
                x={labelX} y={labelY} textAnchor={anchor}>{words[index]}</text>
            </g>
          );
        })}
        <g className="cs-sole">
          <circle className="cs-alone" cx={center[0]} cy={center[1]} r={hasLogo ? 150 : 120} fill="url(#cs-alone)" />
          {hasLogo
            ? <LogoCrop x={1014} y={730} width={196} height={200} box={markBox} />
            : <circle className="cs-disco" cx={center[0]} cy={center[1]} r="38" />}
        </g>
        {hasLogo
          ? <LogoCrop className="cs-centro" x={1262} y={746} width={400} height={191} box={wordBox} />
          : <text className="cs-centro" x="1290" y="862">{name}</text>}
      </svg>
    </AnimatedFigure>
  );
}

function ConvergenceSvg({ roles, name, note, mobile }: { roles: string[]; name: string; note: string; mobile: boolean }) {
  const cx = mobile ? 200 : 500;
  const cy = mobile ? 262 : 330;
  const markWidth = mobile ? 80 : 104;
  const markHeight = markWidth * 556 / 543;
  const wordWidth = mobile ? 136 : 214;
  const glow = mobile ? "cv-alone-m" : "cv-alone";
  const half = Math.ceil(roles.length / 2);

  return (
    <svg className={mobile ? "conv-m" : "conv-d"} viewBox={mobile ? "0 0 400 600" : "0 0 1000 740"} aria-hidden="true">
      <Glow id={glow} opacity={0.42} />
      {roles.map((role, index) => {
        const left = index < half;
        const desktopX = Math.round((1000 / roles.length) * (index + 0.5));
        const x = mobile ? (left ? 162 : 238) : desktopX;
        const y = mobile ? 28 + (left ? index : index - half) * 42 : 34;
        const lineX = mobile ? (left ? 170 : 230) : x;
        const lineY = mobile ? y - 4 : 200;
        const [endX, endY] = offsetToward([cx, cy], [lineX, lineY], mobile ? 50 : 64);
        const start = mobile ? lineX + " " + lineY : x + " 56V200";
        return (
          <g key={index}>
            <text className="cv-lab" style={delay(index * 0.08)} x={x} y={y}
              textAnchor={mobile ? (left ? "end" : "start") : "middle"}>{role}</text>
            <path className="cv-line" pathLength="1" style={delay(0.25 + index * 0.08)}
              d={"M" + start + "L" + endX + " " + endY} />
          </g>
        );
      })}
      <circle className="cv-alone" cx={cx} cy={cy} r={mobile ? 74 : 96} fill={"url(#" + glow + ")"} />
      <LogoCrop className="cv-mark" x={cx - markWidth / 2} y={cy - markHeight / 2}
        width={markWidth} height={markHeight} box={markBox} />
      <LogoCrop className="cv-word" x={mobile ? 250 : 588} y={mobile ? 236 : 322}
        width={wordWidth} height={wordWidth * 724 / 1517} box={wordBox} />
      <path className="cv-line cv-giu" pathLength="1" d={mobile ? "M200 310V470" : "M500 392V600"} />
      <path className="cv-star" transform={mobile ? "translate(200 482) scale(.45)" : "translate(500 612) scale(.55)"} d={star} />
      <text className="cv-tu" x={cx} y={mobile ? 552 : 690} textAnchor="middle">{name}</text>
      <text className="cv-nota" x={cx} y={mobile ? 584 : 726} textAnchor="middle">{note}</text>
    </svg>
  );
}

export function Convergence({ section }: { section: Section }) {
  const roles = csv(section.ruoli);
  const name = section.reteCentro || "tu";
  const note = section.reteCentroNota || "la tua direzione";
  return (
    <AnimatedFigure kind="conv" label={roles.join(", ") + ": le loro competenze convergono in Altayr, che le porta a te"}>
      <ConvergenceSvg roles={roles} name={name} note={note} mobile={false} />
      <ConvergenceSvg roles={roles} name={name} note={note} mobile />
    </AnimatedFigure>
  );
}
