import Skeleton from '../components/ui/Skeleton.jsx';
import FormError from '../components/ui/FormError.jsx';
import { apiErrorMessage } from '../config/api.config.js';
import { useMe } from '../features/account/api/account.api.js';
import SessionList from '../features/account/components/SessionList.jsx';
import SignOutActions from '../features/account/components/SignOutActions.jsx';

export default function AccountRoute() {
  const { data: user, isPending, isError, error } = useMe();
  return (
    <div className="flex flex-col gap-6">
      {isPending && <Skeleton className="h-16 w-56" />}
      {isError && <FormError message={apiErrorMessage(error)} />}
      {user && (
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{user.name}</h1>
          <p className="text-muted">{user.email}</p>
        </div>
      )}
      <SessionList />
      <SignOutActions />
    </div>
  );
}
