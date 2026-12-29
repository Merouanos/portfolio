import type { ReactNode } from 'react';

interface AppProvidersProps {
  children: ReactNode;
}

/** Shared provider boundary retained for application and component tests. */
export function AppProviders({ children }: AppProvidersProps) {
  return children;
}
