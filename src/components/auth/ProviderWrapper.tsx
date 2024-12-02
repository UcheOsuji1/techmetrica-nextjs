'use client';

import { SessionProvider } from 'next-auth/react';
import { ReactNode } from 'react';

interface ProviderWrapperProps {
  children: ReactNode; // Use ReactNode for the type of children
}

export default function ProviderWrapper({ children }: ProviderWrapperProps) {
  return <SessionProvider>{children}</SessionProvider>;
}
