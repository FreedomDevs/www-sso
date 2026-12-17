'use client';

import { useSyncExternalStore } from 'react';
import { FiInfo } from 'react-icons/fi';

import { Button } from '@/shared/components/ui';
import styles from './CookieNotice.module.scss';

const STORAGE_KEY = 'elysia_cookie_notice';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);

  return () => {
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) !== 'accepted';
}

function getServerSnapshot() {
  return false;
}

export function CookieNotice() {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const handleAccept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    window.dispatchEvent(new Event('storage'));
  };

  if (!visible) return null;

  return (
    <div
      className={styles.notice}
      role="dialog"
      aria-label="Уведомление о cookies"
    >
      <div className={styles.icon}>
        <FiInfo size={20} />
      </div>

      <div className={styles.content}>
        <h3>Печенюшки {'>_<'}</h3>
        <p>Cookies нужны, чтобы ElysiaID помнил тебя и твои настройки.</p>
      </div>

      <Button variant="primary" size="sm" onClick={handleAccept}>
        Окей, понял :3
      </Button>
    </div>
  );
}
