'use client';

import { useEffect, type ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ElysiaProvider } from '@elysiac/sdk-react';
import { useAccounts } from './auth/accounts.store';
import { ProfileSync } from './auth/ProfileSync';
import { useActiveAccount, useHydrated } from './auth/session';
import { GUEST_ID, getSession } from './elysia/sessions';
import { CookieNotice } from '@/shared/components/CookieNotice/CookieNotice';

export function Providers({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const account = useActiveAccount();

  useEffect(() => {
    void useAccounts.persist.rehydrate();
  }, []);

  if (!hydrated) return null;

  const id = account?.id ?? GUEST_ID;
  const { elysia, queryClient } = getSession(id);

  return (
    <QueryClientProvider client={queryClient} key={id}>
      <ElysiaProvider client={elysia}>
        <CookieNotice />
        {account && <ProfileSync accountId={account.id} />}
        {children}
      </ElysiaProvider>
    </QueryClientProvider>
  );
}
