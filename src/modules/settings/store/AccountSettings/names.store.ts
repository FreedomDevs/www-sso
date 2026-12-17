'use client';

import { create } from 'zustand';
import { createElysiaClient } from '@/core/elysia/client';
import { useAccounts } from '@/core/auth/accounts.store';
import { useProfile } from './profile.store';

type NameHistoryEntry = {
  name: string;
  changedAt: string;
};

export type NameHistory = {
  accountId: string;
  names: NameHistoryEntry[];
};

type NamesState = {
  nameHistory: NameHistory | null;
  loading: boolean;
  changingName: boolean;
  initialized: boolean;
  error: string | null;

  setNameHistory: (history: NameHistory) => void;
  refresh: () => Promise<void>;
  changeName: (name: string) => Promise<void>;
  clear: () => void;
};

export const useNames = create<NamesState>()((set, get) => ({
  nameHistory: null,
  loading: false,
  changingName: false,
  initialized: false,
  error: null,

  setNameHistory: (nameHistory) => set({ nameHistory }),

  refresh: async () => {
    const activeId = useAccounts.getState().activeId;
    if (!activeId) return;

    const client = createElysiaClient(activeId);

    set({ loading: true, error: null });

    try {
      const response = await client.users.getMyNameHistory();

      if (useAccounts.getState().activeId !== activeId) return;

      const nameHistory: NameHistory = {
        accountId: activeId,
        names: response.history.map((entry) => ({
          name: entry.name,
          changedAt: entry.changedAt,
        })),
      };

      set({
        nameHistory: nameHistory.names.length > 0 ? nameHistory : null,
        initialized: true,
      });
    } catch (error) {
      console.error(error);

      if (useAccounts.getState().activeId === activeId) {
        set({ error: 'Не удалось загрузить историю имён.' });
      }
    } finally {
      if (useAccounts.getState().activeId === activeId) {
        set({ loading: false });
      }
    }
  },

  changeName: async (name) => {
    const activeId = useAccounts.getState().activeId;
    if (!activeId || get().changingName) return;

    const client = createElysiaClient(activeId);

    set({ changingName: true, error: null });

    try {
      await client.users.updateMyName({name})

      if (useAccounts.getState().activeId !== activeId) return;

      await Promise.all([get().refresh(), useProfile.getState().refresh()]);
    } catch (error) {
      console.error(error);

      if (useAccounts.getState().activeId === activeId) {
        set({ error: 'Не удалось изменить имя.' });
      }
    } finally {
      if (useAccounts.getState().activeId === activeId) {
        set({ changingName: false });
      }
    }
  },

  clear: () =>
    set({
      nameHistory: null,
      loading: false,
      changingName: false,
      initialized: false,
      error: null,
    }),
}));
