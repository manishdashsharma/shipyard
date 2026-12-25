import { cn } from '../../lib/cn.js';

const variants = {
  primary: 'bg-linear-to-b from-accent-top to-accent text-on-accent shadow-primary',
  secondary: 'bg-field text-ink',
  danger: 'bg-danger-soft text-danger',
};

export const buttonStyles = (variant = 'primary', className) =>
  cn(
    'pressable inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold tracking-tight',
    'disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none',
    variants[variant],
    className,
  );
