'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  FiUser,
  FiShield,
  FiMonitor,
  FiSun,
  FiLogOut,
  FiUsers,
} from 'react-icons/fi';

import styles from './SettingsLayout.module.scss';

interface Props {
  children: ReactNode;
}

const navigation = [
  { label: 'Аккаунт', href: '/settings/account', icon: FiUser },
  { label: 'Безопасность', href: '/settings/security', icon: FiShield },
  { label: 'Сессии', href: '/settings/sessions', icon: FiMonitor },
];

export function SettingsLayout({ children }: Props) {
  const pathname = usePathname();

  const handleSwitchAccount = () => {
    // TODO: переход на выбор аккаунта
  };

  const handleLogout = () => {
    // TODO: выход из аккаунта
  };

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.container}>
          <Link href="/settings/account" className={styles.logo}>
            Elysia<span>ID</span>
          </Link>

          <div className={styles.headerRight}>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Тема оформления"
            >
              <FiSun />
            </button>

            <div className={styles.user}>
              <div className={styles.userAvatar}>F</div>
              <span className={styles.userName}>Foksik</span>
            </div>
          </div>
        </div>
      </header>

      <div className={`${styles.container} ${styles.workspace}`}>
        <aside className={styles.sidebar}>
          <nav className={styles.navigation} aria-label="Настройки">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.navItem} ${
                    active ? styles.navItemActive : ''
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon className={styles.navIcon} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className={styles.account}>
            <button
              type="button"
              className={styles.accountButton}
              onClick={handleSwitchAccount}
            >
              <FiUsers />
              Сменить аккаунт
            </button>

            <button
              type="button"
              className={`${styles.accountButton} ${styles.accountDanger}`}
              onClick={handleLogout}
            >
              <FiLogOut />
              Выйти
            </button>
          </div>
        </aside>

        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
