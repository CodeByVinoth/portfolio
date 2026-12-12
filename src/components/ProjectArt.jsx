// Wireframe illustrations use a common coordinate system centred on the card.
function series(length, draw) {
  return Array.from({ length }, (_, i) => draw(i));
}

function MediMate() {
  return (
    <g transform="rotate(36)">
      <g className="capsule">
        <rect
          x="-55"
          y="-136"
          width="110"
          height="270"
          rx="55"
          fill="url(#glass-1)"
        />
        {series(13, (i) => (
          <rect
            key={i}
            x={-i * 4}
            y="-136"
            width={i * 8}
            height="270"
            rx={4 * i}
            ry="55"
            opacity=".38"
          />
        ))}
        {series(23, (i) => {
          const y = -122 + i * 11;
          return (
            <ellipse
              key={i}
              cy={y}
              rx={Math.sqrt(3025 - Math.max(0, Math.abs(y) - 80) ** 2)}
              ry={9}
              opacity=".56"
            />
          );
        })}
        <path
          d="M-55 0V-81a55 55 0 0 1 110 0V0q-55 21-110 0"
          fill="currentColor"
          fillOpacity=".6"
        />
        <ellipse rx="55" ry="9" fill="currentColor" />
        <path d="M-24 -59H24M0 -83V-35" stroke="white" strokeWidth="10" />
      </g>
      <ellipse rx="155" ry="34" strokeDasharray="2 6" className="dash" />
    </g>
  );
}

function Housing() {
  return (
    <g>
      {series(4, (i) => (
        <g key={i} transform={"translate(0 " + (77 - i * 48) + ")"}>
          <g className="layer" style={{ "--i": i }}>
            <path d="M-141 0V17L0 87 141 17V0" fill="#0c1a2b" />
            <path d="M-141 0 0-70 141 0 0 70Z" fill="url(#glass-2)" />
            <path
              d="M0 70V87M-105 18 35-52M-52 44 88-26M-70-35 71 35M26 23 80-4M-18 10-52-7M-88-9-70 0M18 8 69-18"
              opacity=".9"
            />
            {series(11, (k) => (
              <path
                key={k}
                d={"M" + (12 + k * 11) + " " + (69 - k * 5.5) + "v9"}
                opacity=".7"
              />
            ))}
          </g>
        </g>
      ))}
    </g>
  );
}

function Helix() {
  return (
    <g transform="rotate(55)">
      {series(55, (i) => {
        const x = 69 * Math.sin(i * 0.16 + 0.36),
          y = i * 6 - 162;
        return (
          <g key={i} className="strand" style={{ "--i": i }}>
            <path d={"M" + -x + " " + y + "H" + x} opacity=".63" />
            <circle cx={x} cy={y} r="4.8" fill="url(#glass-3)" />
            <circle cx={-x} cy={y} r="3" fill="currentColor" />
          </g>
        );
      })}
    </g>
  );
}

function Portfolio() {
  return (
    <g className="mark">
      {series(18, (i) => (
        <g
          key={i}
          transform={
            "translate(" +
            (-156 + i * 1.9) +
            " " +
            (-56 - i * 2.8) +
            ") scale(4.3)"
          }
          strokeWidth=".28"
          opacity={0.22 + i * 0.045}
        >
          <path
            d="M0 2h10l9 21 9-21h10L23 34h-9z M29 34 44 2h10L39 34z M43 21 54 9h10L52 21l9 13H50l-7-11z"
            fill={i === 17 ? "url(#glass-4)" : "none"}
          />
        </g>
      ))}
    </g>
  );
}

function Terndra() {
  return (
    <g>
      {series(3, (i) => (
        <g key={i} transform={"rotate(" + i * 60 + ")"}>
          <ellipse rx="148" ry="58" opacity=".7" />
          <ellipse rx="155" ry="66" strokeDasharray="1 7" className="dash" />
          <circle cx="148" r="7" fill="currentColor" />
          <circle cx="-148" r="4" fill="white" />
        </g>
      ))}
      <g className="core">
        {series(19, (i) => (
          <rect
            key={i}
            x="-49"
            y="-49"
            width="98"
            height="98"
            rx="13"
            transform={"rotate(" + i * 5 + ")"}
            fill="url(#glass-5)"
            fillOpacity=".18"
          />
        ))}
      </g>
    </g>
  );
}

function Travel() {
  return (
    <g transform="rotate(-23)">
      <circle r="116" fill="url(#glass-6)" />
      {series(17, (i) => {
        const y = Math.sin(((i - 8) * Math.PI) / 18);
        return (
          <g key={i} opacity=".65">
            <ellipse rx={Math.abs(y) * 116} ry="116" />
            <ellipse rx={Math.sqrt(1 - y * y) * 116} ry="7" cy={114 * y} />
          </g>
        );
      })}
      <path
        d="M-58 32Q100-165 160-45T-121 56Q-207 3-104-44"
        className="dash"
        strokeDasharray="6 8"
        strokeWidth="2"
        stroke="white"
      />
      <circle cx="-58" cy="32" r="6" fill="white" />
      <path d="M131-57 164-39 161-75 153-55Z" stroke="white" fill="white" />
    </g>
  );
}

const illustrations = [MediMate, Housing, Helix, Portfolio, Terndra, Travel];
const colors = [
  "#77ffd3",
  "#88b5ff",
  "#ff7894",
  "#ff713b",
  "#c29aff",
  "#64dcff",
];

export default function ProjectArt({ id }) {
  const Graphic = illustrations[id - 1];
  return (
    <span
      className="art"
      style={{ "--tone": colors[id - 1] }}
      aria-hidden="true"
    >
      <span className="mono">/ 0{id}</span>
      <svg viewBox="-300 -170 600 340" fill="none" stroke="currentColor">
        <defs>
          <linearGradient id={"glass-" + id} x1="0" x2="1" y1="1" y2="0">
            <stop stopColor="currentColor" stopOpacity=".78" />
            <stop offset=".46" stopColor="#0b0b12" stopOpacity=".94" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".9" />
          </linearGradient>
        </defs>
        <Graphic />
      </svg>
    </span>
  );
}
