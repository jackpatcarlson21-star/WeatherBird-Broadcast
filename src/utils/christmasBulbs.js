// Shared bulb data/CSS for the December string-lights decoration (sidebar
// divider, main viewing screen border).
export const BULB_COLORS = ['#ff3b3b', '#fbbf24', '#22c55e', '#60a5fa'];

export const makeBulbs = (count) =>
  Array.from({ length: count }, (_, i) => ({
    color: BULB_COLORS[i % BULB_COLORS.length],
    delay: ((i * 0.37) % 1.8).toFixed(2),
  }));

export const BULB_TWINKLE_CSS = `
  @keyframes xmasBulbTwinkle {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.35; transform: scale(0.8); }
  }
  .xmas-bulb {
    border-radius: 9999px;
    background: var(--bulb-color);
    box-shadow: 0 0 6px 2px var(--bulb-color), 0 0 12px 4px var(--bulb-color);
    animation: xmasBulbTwinkle 1.8s ease-in-out infinite;
  }
`;
