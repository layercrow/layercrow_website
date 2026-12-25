const BULB_COLORS = [
  { color: "#FFBE40", glow: "rgba(255, 190, 64, 0.8)" }, // Warm Gold
  { color: "#E5484D", glow: "rgba(229, 72, 77, 0.8)" },  // Festive Red
  { color: "#2DA468", glow: "rgba(45, 164, 104, 0.8)" }, // Pine Green
  { color: "#FF8A2B", glow: "rgba(255, 138, 43, 0.8)" }, // Cozy Amber
];

const BULB_COUNT = 32;

const SNOWFLAKES = [
  { left: "2%",  size: 14, duration: 12, delay: -2,  opacity: 0.9,  drift: 22,  glyph: "❄" },
  { left: "6%",  size: 10, duration: 15, delay: -7,  opacity: 0.75, drift: -18, glyph: "•" },
  { left: "10%", size: 16, duration: 11, delay: -4,  opacity: 0.85, drift: 26,  glyph: "❅" },
  { left: "14%", size: 11, duration: 14, delay: -10, opacity: 0.8,  drift: -20, glyph: "❄" },
  { left: "19%", size: 9,  duration: 17, delay: -3,  opacity: 0.7,  drift: 16,  glyph: "•" },
  { left: "23%", size: 15, duration: 13, delay: -9,  opacity: 0.9,  drift: -24, glyph: "❄" },
  { left: "28%", size: 12, duration: 16, delay: -1,  opacity: 0.75, drift: 20,  glyph: "❅" },
  { left: "32%", size: 17, duration: 12, delay: -6,  opacity: 0.85, drift: -16, glyph: "❄" },
  { left: "37%", size: 9,  duration: 18, delay: -12, opacity: 0.7,  drift: 24,  glyph: "•" },
  { left: "41%", size: 13, duration: 13, delay: -5,  opacity: 0.85, drift: -22, glyph: "❄" },
  { left: "46%", size: 16, duration: 14, delay: -11, opacity: 0.8,  drift: 18,  glyph: "❅" },
  { left: "50%", size: 10, duration: 16, delay: -2,  opacity: 0.75, drift: -20, glyph: "•" },
  { left: "55%", size: 14, duration: 11, delay: -8,  opacity: 0.9,  drift: 25,  glyph: "❄" },
  { left: "59%", size: 11, duration: 15, delay: -4,  opacity: 0.75, drift: -18, glyph: "❅" },
  { left: "64%", size: 17, duration: 13, delay: -13, opacity: 0.85, drift: 22,  glyph: "❄" },
  { left: "68%", size: 9,  duration: 17, delay: -6,  opacity: 0.7,  drift: -15, glyph: "•" },
  { left: "73%", size: 15, duration: 12, delay: -1,  opacity: 0.9,  drift: 20,  glyph: "❄" },
  { left: "77%", size: 12, duration: 16, delay: -9,  opacity: 0.8,  drift: -24, glyph: "❅" },
  { left: "82%", size: 16, duration: 14, delay: -5,  opacity: 0.85, drift: 18,  glyph: "❄" },
  { left: "86%", size: 10, duration: 15, delay: -11, opacity: 0.75, drift: -20, glyph: "•" },
  { left: "90%", size: 14, duration: 12, delay: -3,  opacity: 0.9,  drift: 24,  glyph: "❄" },
  { left: "94%", size: 11, duration: 17, delay: -8,  opacity: 0.75, drift: -16, glyph: "❅" },
  { left: "97%", size: 13, duration: 13, delay: -10, opacity: 0.85, drift: -22, glyph: "❄" },
  { left: "4%",  size: 12, duration: 19, delay: -14, opacity: 0.75, drift: 14,  glyph: "❅" },
  { left: "26%", size: 13, duration: 15, delay: -12, opacity: 0.8,  drift: -14, glyph: "❄" },
  { left: "48%", size: 11, duration: 14, delay: -7,  opacity: 0.8,  drift: 16,  glyph: "❄" },
  { left: "70%", size: 10, duration: 18, delay: -15, opacity: 0.7,  drift: 18,  glyph: "•" },
  { left: "88%", size: 15, duration: 16, delay: -6,  opacity: 0.85, drift: -18, glyph: "❄" },
];

const CHRISTMAS_CSS = `
.christmas-lights {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  display: flex;
  flex-wrap: nowrap;
  overflow: hidden;
  height: 36px;
  pointer-events: none;
}

.christmas-light-segment {
  position: relative;
  flex: 1 0 56px;
  min-width: 56px;
  height: 36px;
}

.christmas-wire {
  display: block;
  width: 100%;
  height: 18px;
}

.christmas-socket {
  position: absolute;
  top: 9px;
  left: 50%;
  transform: translateX(-50%);
  width: 6px;
  height: 5px;
  background-color: #2C3A32;
  border-radius: 1px 1px 2px 2px;
}

.christmas-bulb {
  position: absolute;
  top: 13px;
  left: 50%;
  transform: translateX(-50%);
  width: 9px;
  height: 13px;
  border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
  animation: lc-twinkle 2.2s ease-in-out infinite alternate;
}

@keyframes lc-twinkle {
  0% {
    opacity: 0.45;
    filter: brightness(0.85);
  }
  100% {
    opacity: 1;
    filter: brightness(1.25);
  }
}

.christmas-snow {
  position: fixed;
  inset: 0;
  z-index: 45;
  overflow: hidden;
  pointer-events: none;
}

.christmas-flake {
  position: absolute;
  top: -28px;
  color: #FFFFFF;
  line-height: 1;
  user-select: none;
  text-shadow: 0 1px 3px rgba(85, 105, 130, 0.65), 0 0 6px rgba(255, 255, 255, 0.9);
  animation-name: lc-snowfall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

@keyframes lc-snowfall {
  0% {
    transform: translate3d(0, 0, 0) rotate(0deg);
  }
  50% {
    transform: translate3d(var(--drift, 20px), 52vh, 0) rotate(180deg);
  }
  100% {
    transform: translate3d(0, 108vh, 0) rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .christmas-bulb,
  .christmas-flake {
    animation: none;
  }
  .christmas-snow {
    display: none;
  }
}
`;

export function ChristmasDecorations() {
  return (
    <>
      <style>{CHRISTMAS_CSS}</style>

      {/* Top Festive String Lights */}
      <div aria-hidden="true" className="christmas-lights">
        {Array.from({ length: BULB_COUNT }).map((_, i) => {
          const bulb = BULB_COLORS[i % BULB_COLORS.length];
          const delay = ((i % 5) * 0.35).toFixed(2);
          return (
            <div key={i} className="christmas-light-segment">
              <svg
                viewBox="0 0 60 18"
                preserveAspectRatio="none"
                className="christmas-wire"
              >
                <path
                  d="M0 3 Q30 18 60 3"
                  fill="none"
                  stroke="#2C3A32"
                  strokeWidth="2"
                />
              </svg>
              <span className="christmas-socket" />
              <span
                className="christmas-bulb"
                style={{
                  backgroundColor: bulb.color,
                  boxShadow: `0 0 8px 2px ${bulb.glow}, 0 0 18px 4px ${bulb.glow}`,
                  animationDelay: `${delay}s`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Gentle Falling Snowflakes */}
      <div aria-hidden="true" className="christmas-snow">
        {SNOWFLAKES.map((flake, i) => (
          <span
            key={i}
            className="christmas-flake"
            style={{
              left: flake.left,
              fontSize: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--drift": `${flake.drift}px`,
            }}
          >
            {flake.glyph}
          </span>
        ))}
      </div>
    </>
  );
}
