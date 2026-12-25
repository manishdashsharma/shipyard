import Field from '../components/ui/Field.jsx';
import { useSignUp } from '../features/auth/api/auth.api.js';
import AuthScreen from '../features/auth/components/AuthScreen.jsx';

export default function SignUpRoute() {
  const signUp = useSignUp();
  return (
    <AuthScreen
      title="Create your account"
      submitLabel="Create account"
      mutation={signUp}
      alternative={{ text: 'Have an account?', label: 'Sign in', to: '/sign-in' }}
    >
      <Field label="Name" name="name" autoComplete="name" maxLength={100} required />
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <Field
        label="Password (8 characters or more)"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={128}
        required
      />
    </AuthScreen>
  );
}
