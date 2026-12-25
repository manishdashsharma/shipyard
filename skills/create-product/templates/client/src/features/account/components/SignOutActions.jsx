import Button from '../../../components/ui/Button.jsx';
import FormError from '../../../components/ui/FormError.jsx';
import { apiErrorMessage } from '../../../config/api.config.js';
import { useSignOut, useSignOutEverywhere } from '../../auth/api/auth.api.js';

export default function SignOutActions() {
  const signOut = useSignOut();
  const signOutEverywhere = useSignOutEverywhere();
  const error = signOut.error || signOutEverywhere.error;

  return (
    <div className="flex flex-col gap-3">
      <FormError message={error ? apiErrorMessage(error) : null} />
      <div className="flex flex-wrap gap-3">
        <Button
          variant="danger"
          icon="logout-2"
          loading={signOut.isPending}
          onClick={() => signOut.mutate()}
        >
          Sign out
        </Button>
        <Button
          variant="danger"
          loading={signOutEverywhere.isPending}
          onClick={() => signOutEverywhere.mutate()}
        >
          Sign out everywhere
        </Button>
      </div>
    </div>
  );
}
