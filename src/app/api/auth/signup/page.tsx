'use client';

import { signIn } from 'next-auth/react';

export default function SignupPage() {
  const handleGoogleSignup = () => {
    signIn('google', { callbackUrl: '/' });
  };

  return (
    <div>
      <h1>Sign Up with Google</h1>
      <button onClick={handleGoogleSignup}>Sign Up with Google</button>
    </div>
  );
}
