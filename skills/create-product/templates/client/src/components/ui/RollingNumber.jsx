const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export default function RollingNumber({ value }) {
  const digits = String(value).split('');
  return (
    <span className="inline-flex leading-none tabular-nums">
      <span className="sr-only">{value}</span>
      {digits.map((digit, index) => (
        <span
          key={digits.length - index}
          aria-hidden="true"
          className="inline-block h-[1em] overflow-hidden"
        >
          <span
            className="flex flex-col transition-transform duration-500 ease-spring motion-reduce:transition-none"
            style={{ transform: `translateY(-${digit}em)` }}
          >
            {DIGITS.map((option) => (
              <span key={option} className="h-[1em]">
                {option}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}
