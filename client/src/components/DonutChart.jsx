const DonutChart = ({ data, size = 120, strokeWidth = 14 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;
  const total = data.reduce((sum, d) => sum + d.value, 0);

  if (total === 0) {
    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
        />
        <text x={center} y={center} textAnchor="middle" dominantBaseline="middle" className="fill-gray-400 text-xs">
          No data
        </text>
      </svg>
    );
  }

  let cumulativePercent = 0;

  const segments = data.map((segment) => {
    const percent = segment.value / total;
    const dashArray = circumference * percent;
    const dashOffset = -circumference * cumulativePercent;
    cumulativePercent += percent;

    return (
      <circle
        key={segment.name}
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={segment.color}
        strokeWidth={strokeWidth}
        strokeDasharray={`${dashArray} ${circumference - dashArray}`}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        className="transition-all duration-700"
        style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
      />
    );
  });

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="#f1f5f9"
        strokeWidth={strokeWidth}
      />
      {segments}
    </svg>
  );
};

export default DonutChart;
