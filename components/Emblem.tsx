/**
 * QWQ 轨道徽标 / orbital emblem
 * 纯 SVG + CSS 动画：缓慢旋转的轨道、发光内核、沿轨运动的节点。
 */
export default function Emblem() {
  return (
    <svg
      className="emblem"
      viewBox="0 0 440 440"
      role="img"
      aria-label="QWQ 轨道徽标"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="core" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#fff7cf" />
          <stop offset="34%" stopColor="#ffd60a" />
          <stop offset="72%" stopColor="#46c24f" />
          <stop offset="100%" stopColor="#1f7a3d" />
        </radialGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#46c24f" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#46c24f" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#46c24f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1f7a3d" />
          <stop offset="55%" stopColor="#46c24f" />
          <stop offset="100%" stopColor="#ffc91f" />
        </linearGradient>
        <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* soft ambient glow */}
      <circle cx="220" cy="220" r="180" fill="url(#glow)" />

      {/* outer dashed guide + tick ring */}
      <circle cx="220" cy="220" r="196" fill="none" stroke="#1f7a3d" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="2 8" />
      <circle cx="220" cy="220" r="170" fill="none" stroke="#1f7a3d" strokeOpacity="0.16" strokeWidth="1" />

      {/* concentric rings */}
      <circle cx="220" cy="220" r="128" fill="none" stroke="#2e9e4f" strokeOpacity="0.22" strokeWidth="1" />
      <circle cx="220" cy="220" r="86" fill="none" stroke="#2e9e4f" strokeOpacity="0.28" strokeWidth="1" />

      {/* faint crosshair */}
      <line x1="34" y1="220" x2="406" y2="220" stroke="#2e9e4f" strokeOpacity="0.12" strokeWidth="1" />
      <line x1="220" y1="34" x2="220" y2="406" stroke="#2e9e4f" strokeOpacity="0.12" strokeWidth="1" />

      {/* rotating orbital system */}
      <g className="emblem-orbits" style={{ transformOrigin: "220px 220px" }}>
        <ellipse cx="220" cy="220" rx="168" ry="66" fill="none" stroke="url(#ring)" strokeWidth="1.5" strokeOpacity="0.85" transform="rotate(24 220 220)" />
        <ellipse cx="220" cy="220" rx="150" ry="104" fill="none" stroke="#2e9e4f" strokeWidth="1.25" strokeOpacity="0.5" transform="rotate(-32 220 220)" />
        <ellipse cx="220" cy="220" rx="120" ry="120" fill="none" stroke="#2e9e4f" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="3 7" />

        {/* static nodes on orbits */}
        <g transform="rotate(24 220 220)">
          <circle className="node-pulse" cx="388" cy="220" r="5.5" fill="#ffc91f" stroke="#fff" strokeWidth="1.5" />
          <circle cx="52" cy="220" r="4" fill="#46c24f" stroke="#fff" strokeWidth="1.25" />
        </g>
        <g transform="rotate(-32 220 220)">
          <circle className="node-pulse" cx="220" cy="116" r="4.5" fill="#2e9e4f" stroke="#fff" strokeWidth="1.25" style={{ animationDelay: "0.8s" }} />
        </g>
      </g>

      {/* traveling node along the dashed circle */}
      <circle r="5" fill="#ffc91f" stroke="#fff" strokeWidth="1.5">
        <animateMotion dur="9s" repeatCount="indefinite" path="M 220,100 a 120,120 0 1,1 -0.1,0 Z" />
      </circle>

      {/* glowing core */}
      <circle cx="220" cy="220" r="34" fill="#46c24f" opacity="0.35" filter="url(#soft)" />
      <circle className="emblem-core" cx="220" cy="220" r="26" fill="url(#core)" style={{ transformOrigin: "220px 220px" }} />
      <circle cx="211" cy="211" r="7" fill="#fff" opacity="0.55" />
    </svg>
  );
}
