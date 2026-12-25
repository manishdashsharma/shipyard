import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import FieldGroup from '../../../components/ui/FieldGroup.jsx';
import FormError from '../../../components/ui/FormError.jsx';
import { apiErrorMessage } from '../../../config/api.config.js';
import { site } from '../../../config/site.js';

export default function AuthScreen({ title, submitLabel, mutation, alternative, children }) {
  const submit = (event) => {
    event.preventDefault();
    mutation.mutate(Object.fromEntries(new FormData(event.currentTarget)));
  };

  return (
    <main className="grid min-h-dvh place-items-center bg-linear-to-b from-wash to-ground to-60% px-4 py-10">
      <form onSubmit={submit} className="flex w-full max-w-sm flex-col gap-4">
        <div className="mb-2">
          <p className="text-sm font-semibold text-accent">{site.name}</p>
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        </div>
        <FieldGroup>{children}</FieldGroup>
        <FormError message={mutation.isError ? apiErrorMessage(mutation.error) : null} />
        <Button type="submit" loading={mutation.isPending}>
          {submitLabel}
        </Button>
        <p className="text-center text-sm text-muted">
          {alternative.text}{' '}
          <Link to={alternative.to} className="font-semibold text-accent">
            {alternative.label}
          </Link>
        </p>
      </form>
    </main>
  );
}
