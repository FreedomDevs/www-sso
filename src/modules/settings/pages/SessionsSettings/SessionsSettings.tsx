import { FiLogOut, FiMonitor, FiSmartphone } from 'react-icons/fi';

import styles from './SessionsSettings.module.scss';

interface Session {
  id: string;
  device: 'desktop' | 'mobile';
  client: string;
  platform: string;
  ip: string;
  location: string;
  lastActive: string;
  current: boolean;
}

const sessions: Session[] = [
  {
    id: 'session-1',
    device: 'desktop',
    client: 'Firefox 159',
    platform: 'Linux',
    ip: '203.0.113.42',
    location: 'Берлин, Германия',
    lastActive: 'Сейчас',
    current: true,
  },
  {
    id: 'session-2',
    device: 'desktop',
    client: 'Chrome 131',
    platform: 'Windows 11',
    ip: '198.51.100.27',
    location: 'Москва, Россия',
    lastActive: 'Сегодня, 10:42',
    current: false,
  },
  {
    id: 'session-3',
    device: 'mobile',
    client: 'Safari',
    platform: 'iOS 18',
    ip: '192.0.2.86',
    location: 'Хельсинки, Финляндия',
    lastActive: 'Вчера, 18:25',
    current: false,
  },
];

export function SessionsSettings() {
  const sorted = [...sessions].sort(
    (a, b) => Number(b.current) - Number(a.current)
  );
  const hasOthers = sessions.some((session) => !session.current);

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <h1>Сессии</h1>
        <p>Устройства, на которых выполнен вход в ваш аккаунт.</p>
      </header>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h3>
            Устройства <span>{sessions.length}</span>
          </h3>

          {hasOthers && (
            <button type="button" className={styles.revokeAll}>
              Завершить все остальные
            </button>
          )}
        </div>

        <ul className={styles.list}>
          {sorted.map((session) => {
            const Icon = session.device === 'mobile' ? FiSmartphone : FiMonitor;

            return (
              <li key={session.id} className={styles.row}>
                <div className={styles.icon}>
                  <Icon />
                </div>

                <div className={styles.main}>
                  <div className={styles.name}>
                    <strong>{session.client}</strong>
                    {session.current && (
                      <span className={styles.current}>Это устройство</span>
                    )}
                  </div>
                  <span>
                    {session.platform} · {session.location}
                  </span>
                </div>

                <div className={styles.meta}>
                  <span className={session.current ? styles.online : undefined}>
                    {session.lastActive}
                  </span>
                  <code>{session.ip}</code>
                </div>

                {!session.current && (
                  <button
                    type="button"
                    className={styles.revoke}
                    aria-label={`Завершить сеанс ${session.client}`}
                  >
                    <FiLogOut />
                    <span>Завершить</span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
