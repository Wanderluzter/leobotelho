/** Columns of 0s and 1s drifting down behind the hero. Deterministic, so server and client match. */
export default function BinaryRain({ columns = 18 }: { columns?: number }) {
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const cols = Array.from({ length: columns }, (_, i) => {
    const digits = Array.from({ length: 14 + Math.floor(rand() * 16) }, () => (rand() > 0.5 ? '1' : '0')).join('');
    return {
      left: `${(i / columns) * 100 + rand() * (100 / columns)}%`,
      duration: `${10 + rand() * 14}s`,
      delay: `${-rand() * 20}s`,
      opacity: 0.25 + rand() * 0.6,
      digits,
    };
  });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {cols.map((c, i) => (
        <span
          key={i}
          className="binary-col"
          style={{ left: c.left, animationDuration: c.duration, animationDelay: c.delay, opacity: c.opacity }}
        >
          {c.digits}
        </span>
      ))}
    </div>
  );
}
