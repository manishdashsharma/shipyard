import { useId, useState } from 'react';
import { cn } from '../../lib/cn.js';
import SolarIcon from '../icons/SolarIcon.jsx';

export default function Field({ label, error, type = 'text', ...rest }) {
  const id = useId();
  const [revealed, setRevealed] = useState(false);
  const secure = type === 'password';
  return (
    <div
      key={error}
      className={cn(
        'px-4 py-3 focus-within:bg-accent-soft/40',
        error && 'animate-shake motion-reduce:animate-none',
      )}
    >
      <label
        htmlFor={id}
        className={cn('text-xs font-medium', error ? 'text-danger' : 'text-muted')}
      >
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type={secure && revealed ? 'text' : type}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-w-0 flex-1 bg-transparent py-1 text-[17px] font-medium tracking-tight outline-none"
          {...rest}
        />
        {secure && (
          <button
            type="button"
            onClick={() => setRevealed((current) => !current)}
            aria-label={revealed ? 'Hide password' : 'Show password'}
            className="pressable -m-2 rounded-full p-3 text-muted"
          >
            <SolarIcon name={revealed ? 'eye' : 'eye-closed'} size={20} />
          </button>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
