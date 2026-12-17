import type { ReactNode } from 'react';
import { SettingsLayout } from '@/modules/settings/components/SettingsLayout/SettingsLayout';

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  return <SettingsLayout>{children}</SettingsLayout>;
}
