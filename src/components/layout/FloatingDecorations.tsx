
const decorations = [
  { symbol: "♡", left: "5%", delay: -8, duration: 9, pulseDelay: -1, size: 18 },
  { symbol: "♥", left: "14%", delay: -3, duration: 10, pulseDelay: -2, size: 15 },
  { symbol: "♡", left: "24%", delay: -9, duration: 9, pulseDelay: -0.5, size: 21 },
  { symbol: "✿", left: "34%", delay: -5, duration: 11, pulseDelay: -2.5, size: 17 },
  { symbol: "♡", left: "44%", delay: -7, duration: 9, pulseDelay: -1.5, size: 16 },
  { symbol: "♥", left: "54%", delay: -2, duration: 10, pulseDelay: -0.8, size: 20 },
  { symbol: "♡", left: "64%", delay: -10, duration: 9, pulseDelay: -2.2, size: 15 },
  { symbol: "✧", left: "74%", delay: -4, duration: 11, pulseDelay: -1.2, size: 18 },
  { symbol: "♡", left: "84%", delay: -8, duration: 9, pulseDelay: -2.8, size: 21 },
  { symbol: "♥", left: "94%", delay: -6, duration: 10, pulseDelay: -1.8, size: 16 },
];

function FloatingDecorations() {
  return (
    <div className="floating-decorations" aria-hidden="true">
      {decorations.map((item) => (
        <span
          key={item.left}
          className="floating-symbol"
          style={{
            left: item.left,
            fontSize: `${item.size}px`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
          }}
        >
          <span
            className="floating-symbol-glyph"
            style={{ animationDelay: `${item.pulseDelay}s` }}
          >
            {item.symbol}
          </span>
        </span>
      ))}
    </div>
  );
}

export default FloatingDecorations;
