const BARS = [
  { x: 0, height: 8 },
  { x: 10, height: 20 },
  { x: 20, height: 30 },
  { x: 30, height: 14 },
  { x: 40, height: 38 },
  { x: 50, height: 22 },
  { x: 60, height: 34 },
  { x: 70, height: 12 },
  { x: 80, height: 24 },
  { x: 90, height: 32 },
  { x: 100, height: 16 },
  { x: 110, height: 36 },
  { x: 120, height: 26 },
  { x: 130, height: 10 },
  { x: 140, height: 22 },
  { x: 150, height: 32 },
  { x: 160, height: 16 },
  { x: 170, height: 8 }
]

export function EncoreSidebarSignature(): React.JSX.Element {
  return (
    <div className="encore-sidebar-signature" aria-hidden="true">
      <svg className="encore-sidebar-spectrum" viewBox="0 0 180 44" fill="currentColor">
        {BARS.map(({ x, height }) => (
          <rect
            key={x}
            className="encore-spectrum-bar"
            x={x}
            y={40 - height}
            width="6"
            height={height}
            style={{
              animationDelay: `${-x * 0.017}s`,
              animationDuration: `${1.15 + ((x / 10) % 4) * 0.19}s`
            }}
          />
        ))}
        <path className="encore-spectrum-violet" d="M0 44V40h176v4Z" />
        <path
          className="encore-spectrum-slits"
          d="M0 6h180M0 12h180M0 18h180M0 24h180M0 30h180M0 36h180"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  )
}
