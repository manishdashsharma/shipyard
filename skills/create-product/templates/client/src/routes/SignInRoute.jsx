import Field from '../components/ui/Field.jsx';
import { useSignIn } from '../features/auth/api/auth.api.js';
import AuthScreen from '../features/auth/components/AuthScreen.jsx';

export default function SignInRoute() {
  const signIn = useSignIn();
  return (
    <AuthScreen
      title="Welcome back"
      submitLabel="Sign in"
      mutation={signIn}
      alternative={{ text: 'New here?', label: 'Create an account', to: '/sign-up' }}
    >
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <Field
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
    </AuthScreen>
  );
}
