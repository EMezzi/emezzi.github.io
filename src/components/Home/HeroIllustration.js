import React, { useEffect, useRef, useState } from "react";

// A researcher who brings three circles together, one per research area, while
// the page is scrolled. What they have in common lights up as "My research".
const RADIUS = 116;
const CIRCLES = [
  {
    lines: ["Threat Intelligence"],
    color: "#0071e3",
    apart: [300, 104],
    together: [300, 130],
    label: [0, -46],
  },
  {
    lines: ["Neuro-symbolic", "AI"],
    color: "#30b0c7",
    apart: [120, 246],
    together: [232, 234],
    label: [-43, 32],
  },
  {
    lines: ["Uncertainty", "Quantification"],
    color: "#5856d6",
    apart: [480, 246],
    together: [368, 234],
    label: [43, 32],
  },
];
const CENTER = [300, 204];
const SKIN = "#f2b899";
const SKIN_SHADE = "#e2a283";
const HAIR = "#3b2317";
const SHIRT = "#0071e3";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const mix = (from, to, t) => from + (to - from) * t;
const smooth = (t) => t * t * (3 - 2 * t);

// How far the picture has traveled inside its stage, where it is pinned while
// the page scrolls: 0 at the top, 1 a little before the bottom.
function getProgress(stage, picture) {
  const travel = stage.offsetHeight - picture.clientHeight;
  const traveled =
    picture.getBoundingClientRect().top - stage.getBoundingClientRect().top;
  return Math.min(1, Math.max(0, traveled / (travel * 0.8)));
}

// Follows the scrolling with a short delay, so that the steps of a mouse wheel
// look smooth. Without motion, the circles are always together.
function useScrollProgress(stage, picture) {
  const [progress, setProgress] = useState(reducedMotion.matches ? 1 : 0);

  useEffect(() => {
    if (reducedMotion.matches) return undefined;
    let current = 0;
    let frame = null;
    let last;
    const step = (now) => {
      const target = getProgress(stage.current, picture.current);
      const gap = target - current;
      const done = Math.abs(gap) < 0.001;
      current = done
        ? target
        : current + gap * (1 - Math.exp(-Math.max(0, now - last) / 90));
      last = now;
      frame = done ? null : requestAnimationFrame(step);
      setProgress(current);
    };
    const update = () => {
      if (frame !== null) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [stage, picture]);

  return smooth(progress);
}

// An arm of two equal parts from the shoulder to the hand; `side` is -1 for the
// arm on the left and 1 for the one on the right.
function Arm({ shoulder, hand, side }) {
  const part = 74;
  const dx = hand[0] - shoulder[0];
  const dy = hand[1] - shoulder[1];
  const reach = Math.min(Math.hypot(dx, dy), part * 2 - 1);
  const bend = Math.sqrt(part * part - (reach / 2) ** 2);
  const length = Math.hypot(dx, dy);
  const elbow = [
    shoulder[0] + dx / 2 - (side * dy * bend) / length,
    shoulder[1] + dy / 2 + (side * dx * bend) / length,
  ];
  // The short sleeve ends halfway down the upper arm.
  const sleeve = [
    mix(shoulder[0], elbow[0], 0.62),
    mix(shoulder[1], elbow[1], 0.62),
  ];
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path
        d={`M${shoulder}L${elbow}L${hand}`}
        stroke={SKIN}
        strokeWidth="17"
      />
      <path d={`M${shoulder}L${elbow}`} stroke={SKIN} strokeWidth="20" />
      <circle cx={shoulder[0]} cy={shoulder[1]} r="14.5" fill={SHIRT} />
      <path
        d={`M${shoulder}L${sleeve}`}
        stroke={SHIRT}
        strokeWidth="29"
        strokeLinecap="butt"
      />
      <circle cx={hand[0]} cy={hand[1]} r="11" fill={SKIN} />
    </g>
  );
}

// The sneaker on the left; the other one is its mirror image.
function Sneaker() {
  return (
    <g>
      <path
        d="M290 621v26h-53q-2-11 11-14 12-3 16-12z"
        fill="#0071e3"
      />
      <path
        d="M237 647q-2-11 11-14 6 6 6 14z"
        fill="#ffffff"
        stroke="#a1a1a6"
        strokeWidth="1.5"
      />
      <path d="M264 621h26v5h-28z" fill="#004a99" />
      <g fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round">
        <path d="M257 632l7 5M262 628l7 5" />
        <path d="M275 644l5-11M281 644l5-11" />
      </g>
      <rect
        x="234"
        y="645"
        width="58"
        height="9"
        rx="4.5"
        fill="#ffffff"
        stroke="#a1a1a6"
        strokeWidth="1.5"
      />
    </g>
  );
}

function Researcher({ hands, lift }) {
  return (
    <g>
      <ellipse cx="300" cy="652" rx="120" ry="12" fill="#e8e8ed" />
      {/* Legs and shoes */}
      <path d="M279 545L273 640" stroke="#3a3a3c" strokeWidth="30" />
      <path d="M321 545L327 640" stroke="#3a3a3c" strokeWidth="30" />
      <Sneaker />
      <g transform="translate(600 0) scale(-1 1)">
        <Sneaker />
      </g>
      <g transform={`translate(0 ${-lift * 3})`}>
        <Arm shoulder={[263, 461]} hand={hands[0]} side={-1} />
        <Arm shoulder={[337, 461]} hand={hands[1]} side={1} />
        {/* Body */}
        <path
          d="M276 444h48q26 1 28 25-2 28-11 48-3 20-2 37 0 8-8 8h-62q-8 0-8-8 1-17-2-37-9-20-11-48 2-24 28-25z"
          fill={SHIRT}
        />
        {/* Neck and the round neckline of the T-shirt */}
        <path d="M281 443q19 24 38 0z" fill={SKIN_SHADE} />
        <path d="M287 422h26v23h-26z" fill={SKIN_SHADE} />
        {/* Head, looking up at the circles */}
        <circle cx="268" cy="402" r="7" fill={SKIN} />
        <circle cx="332" cy="402" r="7" fill={SKIN} />
        <rect x="269" y="366" width="62" height="70" rx="30" fill={SKIN} />
        <path
          d="M290 419q10 8 20 0"
          fill="none"
          stroke="#8a3f2f"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Hair swept up, the same on both sides */}
        <rect x="272" y="366" width="56" height="34" fill={SKIN} />
        <path
          d="M268 398Q262 382 263 368 265 356 277 354 285 345 300 345 315 345 323 354 335 356 337 368 338 382 332 398L328 397Q329 382 321 373 311 367 300 367 289 367 279 373 271 382 272 397z"
          fill={HAIR}
        />
        <path
          d="M270 372q3-10 13-12M285 362q5-8 13-10M315 362q-5-8-13-10M330 372q-3-10-13-12"
          fill="none"
          stroke="#6b4632"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M279 385q7-4 13-1M308 384q6-3 13 1"
          fill="none"
          stroke={HAIR}
          strokeWidth="3"
          strokeLinecap="round"
        />
        {[286, 314].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="398" rx="7.5" ry="8" fill="#ffffff" />
            <circle cx={x} cy="395.5" r="5" fill="#2f8cf0" />
            <circle cx={x} cy="395.5" r="2.2" fill="#0b1733" />
            <circle cx={x + 1.6} cy="393.6" r="1.2" fill="#ffffff" />
          </g>
        ))}
      </g>
    </g>
  );
}

function HeroIllustration() {
  const stage = useRef(null);
  const picture = useRef(null);
  const progress = useScrollProgress(stage, picture);
  const circles = CIRCLES.map((circle) => ({
    ...circle,
    x: mix(circle.apart[0], circle.together[0], progress),
    y: mix(circle.apart[1], circle.together[1], progress),
  }));
  const [, left, right] = circles;
  // The hands hold the two lower circles from below.
  const hands = [
    [left.x + mix(40, 0, progress), left.y + mix(117, 125, progress)],
    [right.x - mix(40, 0, progress), right.y + mix(117, 125, progress)],
  ];
  const glow = Math.max(0, (progress - 0.75) / 0.25);

  return (
    <div ref={stage} className="hero-stage">
      <svg
        ref={picture}
        viewBox="0 -20 600 688"
        className="hero-image"
        role="img"
        aria-label="A researcher brings together three circles: Threat Intelligence, Neuro-symbolic AI and Uncertainty Quantification. Their intersection is my research."
      >
        <defs>
          {circles.map((circle, i) => (
            <clipPath id={`hero-circle-${i}`} key={circle.color}>
              <circle cx={circle.x} cy={circle.y} r={RADIUS} />
            </clipPath>
          ))}
        </defs>

        <Researcher hands={hands} lift={progress} />

        {circles.map((circle) => (
          <circle
            key={circle.color}
            cx={circle.x}
            cy={circle.y}
            r={RADIUS}
            fill={circle.color}
            fillOpacity="0.2"
          />
        ))}

        {/* The part that all three circles share */}
        <g clipPath="url(#hero-circle-0)">
          <g clipPath="url(#hero-circle-1)">
            <circle
              cx={circles[2].x}
              cy={circles[2].y}
              r={RADIUS}
              fill="#0071e3"
            />
          </g>
        </g>

        {circles.map((circle) => (
          <text
            key={circle.color}
            className="hero-circle-label"
            x={circle.x + circle.label[0] * progress}
            y={circle.y + circle.label[1] * progress}
          >
            {circle.lines.map((line, i) => (
              <tspan
                key={line}
                x={circle.x + circle.label[0] * progress}
                dy={i > 0 ? 20 : circle.lines.length > 1 ? -4 : 6}
              >
                {line}
              </tspan>
            ))}
          </text>
        ))}

        <text
          className="hero-circle-label hero-circle-center"
          opacity={glow}
          transform={`translate(${CENTER[0]} ${CENTER[1]}) scale(${mix(0.8, 1, glow)})`}
        >
          <tspan x="0" dy="-3">
            My
          </tspan>
          <tspan x="0" dy="17">
            research
          </tspan>
        </text>
      </svg>
    </div>
  );
}

export default HeroIllustration;
