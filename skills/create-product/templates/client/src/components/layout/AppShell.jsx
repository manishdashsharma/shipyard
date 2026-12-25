import { NavLink, Outlet } from 'react-router-dom';
import { site } from '../../config/site.js';
import { cn } from '../../lib/cn.js';
import SolarIcon from '../icons/SolarIcon.jsx';

const LINKS = [
  { to: '/', label: 'Home', icon: 'home-2' },
  { to: '/account', label: 'Account', icon: 'user-rounded' },
];

export default function AppShell() {
  return (
    <div className="min-h-dvh bg-linear-to-b from-wash to-ground to-[220px]">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-4 pt-6">
        <p className="text-lg font-bold tracking-tight">{site.name}</p>
      </header>
      <main className="mx-auto max-w-3xl px-4 pt-6 pb-32">
        <Outlet />
      </main>
      <nav
        aria-label="Main"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-surface p-1.5 shadow-floating ring-1 ring-ink/5"
      >
        {LINKS.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'pressable flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold',
                isActive ? 'bg-accent-soft text-accent' : 'text-ink',
              )
            }
          >
            {({ isActive }) => (
              <>
                <SolarIcon name={icon} size={22} filled={isActive} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
