import React from 'react';

const BULB_COLORS = ['#FF3B30', '#FFD700', '#34C759', '#3B82F6', '#FF3B30', '#FFD700', '#34C759', '#3B82F6'];

const ChristmasLights = () => (
  <div className="christmas-lights" aria-hidden="true">
    {Array.from({ length: 28 }).map((_, i) => {
      const color = BULB_COLORS[i % BULB_COLORS.length];
      return (
        <span
          key={i}
          className="christmas-bulb"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 6px 2px ${color}`,
            animationDelay: `${(i % 7) * 0.25}s`,
          }}
        />
      );
    })}
  </div>
);

export default ChristmasLights;
