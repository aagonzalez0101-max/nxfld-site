const WheatStalk = ({ x, height, sway }: { x: number; height: number; sway: number }) => (
  <g transform={`translate(${x}, 0)`}>
    <line
      x1="0" y1="100"
      x2={sway} y2={100 - height}
      stroke="#c9a84c"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <ellipse cx={sway} cy={100 - height} rx="2" ry="6" fill="#c9a84c" opacity="0.9" transform={`rotate(${sway * 3}, ${sway}, ${100 - height})`} />
    <ellipse cx={sway - 3} cy={100 - height + 8} rx="1.5" ry="4" fill="#c9a84c" opacity="0.6" transform={`rotate(-20, ${sway - 3}, ${100 - height + 8})`} />
    <ellipse cx={sway + 3} cy={100 - height + 10} rx="1.5" ry="4" fill="#c9a84c" opacity="0.6" transform={`rotate(20, ${sway + 3}, ${100 - height + 10})`} />
  </g>
);

const stalks = [
  { x: 5, height: 55, sway: -3 },
  { x: 15, height: 68, sway: 2 },
  { x: 25, height: 50, sway: -2 },
  { x: 35, height: 72, sway: 3 },
  { x: 45, height: 60, sway: -4 },
  { x: 55, height: 65, sway: 2 },
  { x: 65, height: 48, sway: -3 },
  { x: 75, height: 70, sway: 4 },
  { x: 85, height: 58, sway: -2 },
  { x: 95, height: 75, sway: 3 },
  { x: 105, height: 52, sway: -3 },
  { x: 115, height: 63, sway: 2 },
  { x: 125, height: 69, sway: -4 },
  { x: 135, height: 55, sway: 3 },
  { x: 145, height: 73, sway: -2 },
  { x: 155, height: 47, sway: 4 },
  { x: 165, height: 66, sway: -3 },
  { x: 175, height: 59, sway: 2 },
  { x: 185, height: 71, sway: -2 },
  { x: 195, height: 54, sway: 3 },
  { x: 205, height: 67, sway: -4 },
  { x: 215, height: 76, sway: 2 },
  { x: 225, height: 51, sway: -3 },
  { x: 235, height: 62, sway: 3 },
  { x: 245, height: 70, sway: -2 },
  { x: 255, height: 57, sway: 4 },
  { x: 265, height: 74, sway: -3 },
  { x: 275, height: 49, sway: 2 },
  { x: 285, height: 64, sway: -2 },
  { x: 295, height: 68, sway: 3 },
  { x: 305, height: 53, sway: -4 },
  { x: 315, height: 71, sway: 2 },
  { x: 325, height: 58, sway: -3 },
  { x: 335, height: 66, sway: 3 },
  { x: 345, height: 77, sway: -2 },
  { x: 355, height: 50, sway: 4 },
  { x: 365, height: 63, sway: -3 },
  { x: 375, height: 69, sway: 2 },
  { x: 385, height: 55, sway: -2 },
  { x: 395, height: 72, sway: 3 },
];

const WheatField = () => {
  return (
    <div className="w-full overflow-hidden" style={{ height: "120px" }}>
      <svg
        viewBox="0 0 400 100"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="fadeIn" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#0a0a0a" />
            <stop offset="10%" stopColor="transparent" />
            <stop offset="90%" stopColor="transparent" />
            <stop offset="100%" stopColor="#0a0a0a" />
          </linearGradient>
          <mask id="fieldMask">
            <rect width="400" height="100" fill="white" />
            <rect width="400" height="100" fill="url(#fadeIn)" />
          </mask>
        </defs>
        <g mask="url(#fieldMask)">
          {stalks.map((s, i) => (
            <WheatStalk key={i} {...s} />
          ))}
        </g>
      </svg>
    </div>
  );
};

export default WheatField;
