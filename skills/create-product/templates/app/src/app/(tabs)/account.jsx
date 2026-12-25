import CapsuleButton from '../../components/ui/CapsuleButton.jsx';
import FormError from '../../components/ui/FormError.jsx';
import Screen from '../../components/screen/Screen.jsx';
import { apiErrorMessage } from '../../config/api.config.js';
import { useMe } from '../../features/account/api/account.api.js';
import SessionList from '../../features/account/components/SessionList.jsx';
import { useSignOut } from '../../features/auth/api/auth.api.js';

export default function AccountScreen() {
  const { data: user, error: userError } = useMe();
  const signOut = useSignOut();
  const error = userError || signOut.error;
  return (
    <Screen title={user?.name ?? 'Account'} subtitle={user?.email}>
      <SessionList />
      <FormError message={error ? apiErrorMessage(error) : null} />
      <CapsuleButton
        variant="danger"
        icon="logout-2"
        title="Sign out"
        loading={signOut.isPending}
        onPress={() => signOut.mutate()}
      />
    </Screen>
  );
}
