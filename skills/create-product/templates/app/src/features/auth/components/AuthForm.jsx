import { Link } from 'expo-router';
import CapsuleButton from '../../../components/ui/CapsuleButton.jsx';
import FormError from '../../../components/ui/FormError.jsx';
import ListGroup from '../../../components/ui/ListGroup.jsx';
import Screen from '../../../components/screen/Screen.jsx';
import { apiErrorMessage } from '../../../config/api.config.js';
import { site } from '../../../config/site.js';

export default function AuthForm({
  title,
  submitLabel,
  mutation,
  ready,
  onSubmit,
  alternative,
  children,
}) {
  return (
    <Screen title={title} subtitle={site.name}>
      <ListGroup>{children}</ListGroup>
      <FormError message={mutation.isError ? apiErrorMessage(mutation.error) : null} />
      <CapsuleButton
        title={submitLabel}
        onPress={onSubmit}
        loading={mutation.isPending}
        disabled={!ready}
      />
      <Link
        href={alternative.href}
        replace
        className="py-3 text-center font-sans-semibold text-headline text-accent"
      >
        {alternative.label}
      </Link>
    </Screen>
  );
}
