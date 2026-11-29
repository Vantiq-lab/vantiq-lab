import type { CSSProperties } from "react";
import styles from "./HeroVisual.module.css";

/**
 * Hero system graphic: a stack of modular layers at the centre of three
 * orbital rings, with nodes travelling around them.
 *
 * How it is built, and why:
 *  - Everything static (grid, rings, axis, layers) is plain SVG and CSS, so
 *    the composition is complete with animation off or before it starts.
 *  - Everything that moves is an HTML element animated with `transform` and
 *    `opacity` only, so the motion stays on the compositor.
 *  - The rings are circles lying on a ground plane tilted 60° from the viewer.
 *    Seen from the front that is an ellipse half as tall as it is wide, which
 *    is exactly what the SVG draws, so the nodes track the lines precisely.
 */

type Tone = "plain" | "accent" | "signal";

type Orbit = {
  /** Ring radius as a percentage of the graphic's width. */
  radius: number;
  /** Seconds per revolution. Slow on purpose. */
  duration: number;
  reverse?: boolean;
  nodes: { phase: number; tone: Tone; size: number; spoke?: boolean }[];
};

const orbits: Orbit[] = [
  {
    radius: 30,
    duration: 38,
    nodes: [
      { phase: 35, tone: "accent", size: 9, spoke: true },
      { phase: 215, tone: "plain", size: 5 },
    ],
  },
  {
    radius: 40,
    duration: 56,
    reverse: true,
    nodes: [
      { phase: 140, tone: "signal", size: 7, spoke: true },
      { phase: 300, tone: "plain", size: 5 },
    ],
  },
  {
    radius: 48,
    duration: 84,
    nodes: [
      { phase: 70, tone: "plain", size: 5 },
      { phase: 190, tone: "plain", size: 4 },
      { phase: 318, tone: "plain", size: 6 },
    ],
  },
];

/** Depth cue for a node at a given angle: brightest at the front of the ring. */
function depthAt(phase: number) {
  const front = Math.sin((phase * Math.PI) / 180); // 1 = nearest, -1 = farthest
  return {
    opacity: (0.61 + front * 0.39).toFixed(3),
    scale: (0.91 + front * 0.29).toFixed(3),
  };
}

export function HeroVisual() {
  return (
    <div className={styles.visual} aria-hidden="true">
      <div className={styles.grid} />
      <div className={styles.glow} />
      <div className={styles.floor} />

      <svg className={styles.rings} viewBox="0 0 1000 1000" fill="none">
        <g stroke="currentColor" vectorEffect="non-scaling-stroke">
          {/* Vertical axis through the stack. */}
          <path d="M500 96V904" strokeOpacity="0.16" strokeDasharray="3 7" vectorEffect="non-scaling-stroke" />
          <path d="M488 96h24M488 904h24" strokeOpacity="0.3" vectorEffect="non-scaling-stroke" />

          {/* Orbital rings on the ground plane. */}
          <ellipse cx="500" cy="500" rx="300" ry="150" strokeOpacity="0.2" vectorEffect="non-scaling-stroke" />
          <ellipse cx="500" cy="500" rx="400" ry="200" strokeOpacity="0.14" vectorEffect="non-scaling-stroke" />
          <ellipse
            cx="500"
            cy="500"
            rx="480"
            ry="240"
            strokeOpacity="0.14"
            strokeDasharray="2 8"
            vectorEffect="non-scaling-stroke"
          />

          {/* Registration marks. */}
          <path
            d="M70 84h28M84 70v28M902 84h28M916 70v28M70 916h28M84 902v28M902 916h28M916 902v28"
            strokeOpacity="0.28"
            vectorEffect="non-scaling-stroke"
          />
        </g>
        {/* Graduated ticks on the outer ring. */}
        <ellipse
          cx="500"
          cy="500"
          rx="480"
          ry="240"
          pathLength="360"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="9"
          strokeDasharray="0.3 9.7"
        />
      </svg>

      <div className={styles.orbits}>
        {orbits.flatMap((orbit) =>
          orbit.nodes.map((node) => {
            const depth = depthAt(node.phase);
            const progress = node.phase / 360;
            const depthOffset = orbit.reverse ? 1 - progress : progress;
            const style = {
              "--r": orbit.radius,
              "--phase": `${node.phase}deg`,
              "--dur": `${orbit.duration}s`,
              "--dir": orbit.reverse ? "reverse" : "normal",
              "--size": `${node.size}px`,
              "--depth-o": depth.opacity,
              "--depth-s": depth.scale,
              "--depth-delay": `${(-depthOffset * orbit.duration).toFixed(2)}s`,
            } as CSSProperties;

            return (
              <div
                key={`${orbit.radius}-${node.phase}`}
                className={styles.carrier}
                data-tone={node.tone}
                style={style}
              >
                {node.spoke && <span className={styles.spoke} />}
                <span className={styles.node}>
                  <span className={styles.dot} />
                </span>
              </div>
            );
          }),
        )}
      </div>

      <div className={styles.stack}>
        <div className={styles.level} data-level="base">
          <div className={styles.plate} />
        </div>
        <div className={styles.level} data-level="mid">
          <div className={styles.plate} />
        </div>
        <div className={styles.level} data-level="top">
          <div className={styles.plate}>
            <span className={styles.core} />
          </div>
        </div>
      </div>

      <span className={styles.caption}>Fig. 01 — Connected system</span>
    </div>
  );
}
