'use client';

import { create } from 'zustand';
import { createElysiaClient } from '@/core/elysia/client';
import { useAccounts } from '@/core/auth/accounts.store';

export type AccountProfile = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

type ProfileState = {
  profile: AccountProfile | null;
  loading: boolean;
  initialized: boolean;

  setProfile: (profile: AccountProfile) => void;
  setLoading: (loading: boolean) => void;
  refresh: () => Promise<void>;
  clear: () => void;
};

export const useProfile = create<ProfileState>()((set) => ({
  profile: null,
  loading: false,
  initialized: false,

  setProfile: (profile) => set({ profile }),
  setLoading: (loading) => set({ loading }),

  refresh: async () => {
    const activeId = useAccounts.getState().activeId;
    if (!activeId) return;
    const client = createElysiaClient(activeId);

    set({ loading: true });

    try {
      const [profile, integrations] = await Promise.all([
        client.users.me(),
        client.auth.getMyIntegrations(),
      ]);

      const accountProfile: AccountProfile = {
        id: profile.id,
        name: profile.name,
        email: integrations.email,
        createdAt: profile.createdAt,
      };

      set({ profile: accountProfile, initialized: true });
    } catch (e) {
      console.error(e);
    } finally {
      set({ loading: false });
    }
  },

  clear: () =>
    set({
      profile: null,
      loading: false,
      initialized: false,
    }),
}));
