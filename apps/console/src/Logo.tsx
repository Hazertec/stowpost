export function StowpostLogo() {
  return (
    <div className="brand" aria-label="STOWPOST Console">
      <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="62" height="62" rx="13" fill="#12100F" stroke="#433530" strokeWidth="1.5" />
        <g transform="translate(6,6) scale(0.08125)">
          <path
            d="M 203 51 L 613 51 L 466 189 L 174 189 L 174 249 L 368 387 L 142 387 A 174 168 0 0 1 203 51 Z"
            fill="#FF480E"
          />
          <path
            d="M 437 589 L 27 589 L 174 451 L 466 451 L 466 391 L 272 253 L 498 253 A 174 168 0 0 1 437 589 Z"
            fill="#FF480E"
          />
        </g>
      </svg>
      <div className="brand-text">
        <span className="brand-wordmark">STOWPOST</span>
        <span className="brand-edition">CONSOLE V5.0</span>
      </div>
    </div>
  );
}
