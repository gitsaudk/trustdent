const UPPER_ARCH = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];

const TOOTH_SIZES: Record<number, { width: number; height: number }> = {
  1: { width: 15, height: 23 },
  2: { width: 13, height: 21 },
  3: { width: 14, height: 22 },
  4: { width: 16, height: 21 },
  5: { width: 16, height: 21 },
  6: { width: 21, height: 21 },
  7: { width: 20, height: 20 },
  8: { width: 17, height: 18 }
};

const CENTER_X = 200;
const CENTER_Y = 158;
const RADIUS_X = 146;
const RADIUS_Y = 88;

const teeth = UPPER_ARCH.map((number, index) => {
  const angle = Math.PI + ((index + 0.5) / UPPER_ARCH.length) * Math.PI;
  const x = CENTER_X + RADIUS_X * Math.cos(angle);
  const y = CENTER_Y + RADIUS_Y * Math.sin(angle);
  const normalX = Math.cos(angle) / RADIUS_X;
  const normalY = Math.sin(angle) / RADIUS_Y;
  const length = Math.hypot(normalX, normalY);
  const rotation = (Math.atan2(normalY, normalX) * 180) / Math.PI + 90;
  const size = TOOTH_SIZES[number % 10];
  const offset = size.height / 2 + 12;
  return {
    number,
    x,
    y,
    rotation,
    ...size,
    labelX: x + (normalX / length) * offset,
    labelY: y + (normalY / length) * offset
  };
});

/** The upper typodont arch, drawn from the FDI numbering the catalogue is built on. */
export function TypodontArch({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="22 34 358 164"
      role="img"
      aria-label="Upper typodont arch with FDI numbers 18 to 28"
    >
      {teeth.map((tooth) => (
        <g key={tooth.number} transform={`translate(${tooth.x} ${tooth.y}) rotate(${tooth.rotation})`}>
          <rect
            x={-tooth.width / 2}
            y={-tooth.height / 2}
            width={tooth.width}
            height={tooth.height}
            rx={5}
            className="arch-tooth"
          />
        </g>
      ))}
      {teeth.map((tooth) => (
        <text
          key={`label-${tooth.number}`}
          x={tooth.labelX}
          y={tooth.labelY}
          className="arch-number"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {tooth.number}
        </text>
      ))}
    </svg>
  );
}
