import Spinner from './Spinner.jsx';

export default function FullScreenLoader() {
  return (
    <div role="status" className="grid min-h-dvh place-items-center text-accent">
      <span className="sr-only">Loading</span>
      <Spinner size={28} />
    </div>
  );
}
