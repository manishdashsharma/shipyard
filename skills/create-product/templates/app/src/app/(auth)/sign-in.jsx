import { useState } from 'react';
import Field from '../../components/ui/Field.jsx';
import { useSignIn } from '../../features/auth/api/auth.api.js';
import AuthForm from '../../features/auth/components/AuthForm.jsx';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const signIn = useSignIn();
  return (
    <AuthForm
      title="Welcome back"
      submitLabel="Sign in"
      mutation={signIn}
      ready={Boolean(email.trim() && password)}
      onSubmit={() => signIn.mutate({ email, password })}
      alternative={{ href: '/sign-up', label: 'Create an account' }}
    >
      <Field
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <Field
        label="Password"
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        autoComplete="current-password"
        secure
      />
    </AuthForm>
  );
}
