import SolarIcon from '../icons/SolarIcon.jsx';

export default function StateMessage({ icon, title, body, action }) {
  return (
    <div className="flex flex-col items-center gap-1 px-6 py-12 text-center">
      <span className="mb-3 grid size-14 place-items-center rounded-full bg-accent-soft text-accent">
        <SolarIcon name={icon} size={26} />
      </span>
      <h2 className="text-[17px] font-semibold tracking-tight">{title}</h2>
      {body && <p className="max-w-xs text-sm text-muted">{body}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
