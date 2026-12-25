import SolarIcon from '../icons/SolarIcon.jsx';

export default function ListRow({ icon, title, meta, trailing, index = 0 }) {
  return (
    <li
      className="flex animate-rise items-center gap-3 px-4 py-3 motion-reduce:animate-none"
      style={{ animationDelay: `${Math.min(index, 8) * 32}ms` }}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-field">
        <SolarIcon name={icon} size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold">{title}</p>
        {meta && <p className="truncate text-[13px] text-muted">{meta}</p>}
      </div>
      {trailing}
    </li>
  );
}
