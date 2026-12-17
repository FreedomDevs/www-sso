import { FiLock, FiMessageCircle, FiSend, FiShield } from 'react-icons/fi';

import styles from './SecuritySettings.module.scss';

type Messenger = 'telegram' | 'discord';

const security = {
  telegram: { connected: false, username: null as string | null },
  discord: { connected: false, username: null as string | null },
  twoFactor: { enabled: false, method: null as Messenger | null },
};

const messengerNames: Record<Messenger, string> = {
  telegram: 'Telegram',
  discord: 'Discord',
};

const services = [
  { key: 'telegram' as const, icon: FiSend, iconClass: styles.telegram },
  { key: 'discord' as const, icon: FiMessageCircle, iconClass: styles.discord },
];

export function SecuritySettings() {
  const hasLinkedMessenger =
    security.telegram.connected || security.discord.connected;

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <h1>Безопасность</h1>
        <p>Пароль, подключённые сервисы и двухфакторная защита.</p>
      </header>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <FiLock />
          <div>
            <h3>Пароль</h3>
            <p>Не менее 12 символов. Не используйте его на других сайтах.</p>
          </div>
        </div>

        <div className={styles.form}>
          <label className={styles.field}>
            <span>Текущий пароль</span>
            <input type="password" autoComplete="current-password" />
          </label>

          <div className={styles.fieldGrid}>
            <label className={styles.field}>
              <span>Новый пароль</span>
              <input type="password" autoComplete="new-password" />
            </label>

            <label className={styles.field}>
              <span>Повторите пароль</span>
              <input type="password" autoComplete="new-password" />
            </label>
          </div>

          <div className={styles.formFooter}>
            <button type="button" className={styles.button}>
              Изменить пароль
            </button>
          </div>
        </div>
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <FiMessageCircle />
          <div>
            <h3>Связанные сервисы</h3>
            <p>Мессенджеры для кодов подтверждения при входе.</p>
          </div>
        </div>

        <ul className={styles.services}>
          {services.map(({ key, icon: Icon, iconClass }) => {
            const { connected, username } = security[key];

            return (
              <li key={key} className={styles.service}>
                <div className={`${styles.serviceIcon} ${iconClass}`}>
                  <Icon />
                </div>

                <div className={styles.serviceInfo}>
                  <strong>{messengerNames[key]}</strong>
                  <span className={connected ? styles.connected : undefined}>
                    {connected ? username : 'Не подключён'}
                  </span>
                </div>

                <button type="button" className={styles.buttonOutline}>
                  {connected ? 'Отвязать' : 'Привязать'}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <FiShield />
          <div>
            <h3>Двухфакторная аутентификация</h3>
            <p>
              {security.twoFactor.enabled && security.twoFactor.method
                ? `Коды приходят в ${messengerNames[security.twoFactor.method]}.`
                : 'При входе потребуется одноразовый код из мессенджера.'}
            </p>
          </div>

          <span
            className={`${styles.badge} ${
              security.twoFactor.enabled ? styles.badgeOn : ''
            }`}
          >
            {security.twoFactor.enabled ? 'Включена' : 'Отключена'}
          </span>
        </div>

        <div className={styles.twoFactorBody}>
          {security.twoFactor.enabled ? (
            <button type="button" className={styles.buttonOutline}>
              Изменить способ
            </button>
          ) : (
            <>
              <button
                type="button"
                className={styles.button}
                disabled={!hasLinkedMessenger}
              >
                Включить
              </button>

              {!hasLinkedMessenger && (
                <span className={styles.hint}>
                  Сначала привяжите Telegram или Discord.
                </span>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
