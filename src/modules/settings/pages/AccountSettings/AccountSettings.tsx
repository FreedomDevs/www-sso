'use client';

import { useEffect, useRef, useState } from 'react';
import {
  FiAtSign,
  FiCheck,
  FiCalendar,
  FiClock,
  FiCopy,
  FiEdit2,
  FiHash,
  FiMail,
} from 'react-icons/fi';

import styles from './AccountSettings.module.scss';
import { LoadingState } from '@/shared/components/ui/LoadingState';
import { useAccounts } from '@/core/auth/accounts.store';
import { useProfile } from '../../store/AccountSettings/profile.store';
import { useNames } from '../../store/AccountSettings/names.store';
import { ChangeUsernameModal } from '../../components/ChangeUsernameModal/ChangeUsernameModal';

function formatRegistrationDate(iso: string) {
  const date = new Date(iso);

  const day = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);

  const time = new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);

  return `${day} в ${time}`;
}

export function AccountSettings() {
  const [historyOpen, setHistoryOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeId = useAccounts((s) => s.activeId);

  // Profile store
  const profile = useProfile((s) => s.profile);
  const profileLoading = useProfile((s) => s.loading);
  const profileInitialized = useProfile((s) => s.initialized);
  const refreshProfile = useProfile((s) => s.refresh);

  // Names store
  const nameHistory = useNames((s) => s.nameHistory);
  const namesLoading = useNames((s) => s.loading);
  const namesInitialized = useNames((s) => s.initialized);
  const namesError = useNames((s) => s.error);
  const refreshNames = useNames((s) => s.refresh);

  const refreshStarted = useRef<string | null>(null);

  const [usernameModalOpen, setUsernameModalOpen] = useState(false);

  useEffect(() => {
    if (!activeId || profileInitialized) return;
    if (refreshStarted.current === activeId) return;

    refreshStarted.current = activeId;
    void refreshProfile();
  }, [activeId, profileInitialized, refreshProfile]);

  const handleHistoryToggle = () => {
    const nextOpen = !historyOpen;

    setHistoryOpen(nextOpen);

    if (nextOpen && !namesInitialized && !namesLoading) {
      void refreshNames();
    }
  };

  const handleHistoryRetry = () => {
    void refreshNames();
  };

  const handleProfileRetry = () => {
    if (activeId) {
      refreshStarted.current = activeId;
    }

    void refreshProfile();
  };

  const handleCopy = async () => {
    if (!profile) return;

    try {
      await navigator.clipboard.writeText(profile.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard недоступен */
    }
  };

  if (!profile && (profileLoading || !profileInitialized)) {
    return (
      <div className={styles.page}>
        <LoadingState
          title="Загружаем профиль"
          description="Получаем данные вашей учётной записи."
          delay={150}
        />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className={styles.page}>
        <p>Не удалось загрузить профиль.</p>
        <button
          type="button"
          className={styles.button}
          onClick={handleProfileRetry}
        >
          Повторить
        </button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <h1>Аккаунт</h1>
        <p>
          Управляйте данными своей учётной записи, контактной информацией и
          настройками профиля.
        </p>
      </header>

      <section className={styles.profile}>
        <div className={styles.banner} />

        <div className={styles.profileBody}>
          <div className={styles.avatar}>
            {/* eslint-disable-next-line @next/next/no-img-element,jsx-a11y/alt-text */}
            <img src={`https://minotar.net/avatar/${profile.name}/80`} />
          </div>

          <div className={styles.profileInfo}>
            <h2>{profile.name}</h2>
            <span>{profile.email}</span>
          </div>
        </div>
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h3>Данные профиля</h3>
          <p>Информация, связанная с вашей учётной записью ElysiaID.</p>
        </div>

        <dl className={styles.list}>
          <div className={styles.row}>
            <dt>
              <FiAtSign />
              Логин
            </dt>

            <dd>{profile.name}</dd>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.link}
                aria-expanded={historyOpen}
                aria-controls="username-history"
                onClick={handleHistoryToggle}
              >
                <FiClock />
                История
              </button>

              <button
                type="button"
                className={styles.link}
                onClick={() => setUsernameModalOpen(true)}
              >
                <FiEdit2 />
                Изменить
              </button>
            </div>

            {historyOpen && (
              <div id="username-history" className={styles.history}>
                {namesLoading ? (
                  <p>Загружаем историю...</p>
                ) : namesError ? (
                  <div>
                    <p>{namesError}</p>
                    <button
                      type="button"
                      className={styles.link}
                      onClick={handleHistoryRetry}
                    >
                      Повторить
                    </button>
                  </div>
                ) : nameHistory?.names.length ? (
                  <ul>
                    {nameHistory.names.map((item, index) => (
                      <li key={`${item.name}-${index}`}>
                        <span>@{item.name}</span>
                        <time>{formatRegistrationDate(item.changedAt)}</time>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>Вы ещё не меняли логин.</p>
                )}
              </div>
            )}
          </div>

          <div className={styles.row}>
            <dt>
              <FiMail />
              Почта
            </dt>

            <dd>{profile.email}</dd>

            {/*<div className={styles.actions}>*/}
            {/*  <button type="button" className={styles.link}>*/}
            {/*    <FiEdit2 />*/}
            {/*    Изменить*/}
            {/*  </button>*/}
            {/*</div>*/}
          </div>

          <div className={styles.row}>
            <dt>
              <FiCalendar />
              Регистрация
            </dt>

            <dd suppressHydrationWarning>
              {formatRegistrationDate(profile.createdAt)}
            </dd>
          </div>
        </dl>
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h3>Идентификатор</h3>
          <p>Используйте этот идентификатор при обращении в поддержку.</p>
        </div>

        <div className={styles.idBlock}>
          <code>
            <FiHash />
            {profile.id}
          </code>

          <button type="button" className={styles.button} onClick={handleCopy}>
            {copied ? <FiCheck /> : <FiCopy />}
            {copied ? 'Скопировано' : 'Копировать'}
          </button>
        </div>
      </section>

      <ChangeUsernameModal
        open={usernameModalOpen}
        currentName={profile.name}
        onClose={() => setUsernameModalOpen(false)}
        onSubmit={async (username) => {
          console.log('New username:', username);
        }}
      />
    </div>
  );
}
