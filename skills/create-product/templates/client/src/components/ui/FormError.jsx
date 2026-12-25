export default function FormError({ message }) {
  if (!message) {
    return null;
  }
  return (
    <p
      key={message}
      role="alert"
      className="animate-shake rounded-thumb bg-danger-soft px-4 py-3 text-sm font-medium text-danger motion-reduce:animate-none"
    >
      {message}
    </p>
  );
}
