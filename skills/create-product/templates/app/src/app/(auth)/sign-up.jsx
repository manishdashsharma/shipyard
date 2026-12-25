import { useState } from 'react';
import Field from '../../components/ui/Field.jsx';
import { useSignUp } from '../../features/auth/api/auth.api.js';
import AuthForm from '../../features/auth/components/AuthForm.jsx';

const MIN_PASSWORD_LENGTH = 8;

export default function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const signUp = useSignUp();
  const ready = Boolean(name.trim() && email.trim()) && password.length >= MIN_PASSWORD_LENGTH;
  return (
    <AuthForm
      title="Create your account"
      submitLabel="Create account"
      mutation={signUp}
      ready={ready}
      onSubmit={() => signUp.mutate({ name, email, password })}
      alternative={{ href: '/sign-in', label: 'I already have an account' }}
    >
      <Field label="Name" value={name} onChangeText={setName} autoComplete="name" maxLength={100} />
      <Field
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <Field
        label="Password (8 characters or more)"
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        autoComplete="new-password"
        maxLength={128}
        secure
      />
    </AuthForm>
  );
}
