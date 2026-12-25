import { cn } from '../../lib/cn.js';

export default function Card({ className, children }) {
  return (
    <div className={cn('overflow-hidden rounded-card bg-surface', className)}>{children}</div>
  );
}
