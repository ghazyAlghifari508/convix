'use client';

import React from 'react';

interface GaugeProps {
  value: number;
  color?: string;
  showLabels?: boolean;
  min?: string;
  max?: string;
}

const TICK_COUNT = 40;
const CENTER_X = 100;
const CENTER_Y = 100;
const OUTER_RADIUS = 80;
const INNER_RADIUS = 70;

// Pre-computed tick coordinates to avoid Math.cos/sin in JSX render
const ticks = Array.from({ length: TICK_COUNT }, (_, i) => {
  const angle = Math.PI + (i / (TICK_COUNT - 1)) * Math.PI;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x1: CENTER_X + INNER_RADIUS * cos,
    y1: CENTER_Y + INNER_RADIUS * sin,
    x2: CENTER_X + OUTER_RADIUS * cos,
    y2: CENTER_Y + OUTER_RADIUS * sin,
  };
});

export default function Gauge({
  value,
  color = '#ef4d23',
  showLabels = false,
  min = '',
  max = '',
}: GaugeProps) {
  const activeTicks = Math.round((value / 100) * TICK_COUNT);

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 200 120"
        style={{ maxWidth: '260px', width: '100%', display: 'block', margin: '0 auto' }}
        aria-label={`Gauge showing ${value}%`}
      >
        {ticks.map((tick, i) => (
          <line
            key={i}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={i < activeTicks ? color : '#d4d4d8'}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        ))}
        <text
          x={CENTER_X}
          y={105}
          textAnchor="middle"
          fontSize={22}
          fontWeight={600}
          fill="#0b0f1a"
          fontFamily="Inter, sans-serif"
        >
          {value}%
        </text>
      </svg>

      {showLabels && (
        <div className="flex justify-between text-[11px] text-neutral-500 px-2 -mt-1">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      )}
    </div>
  );
}