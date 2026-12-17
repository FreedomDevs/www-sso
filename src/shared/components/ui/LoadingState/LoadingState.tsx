import { useEffect, useState, type CSSProperties } from 'react';

import styles from './LoadingState.module.scss';

export type LoadingStateProps = {
  /** Заголовок. Передайте null, чтобы скрыть. */
  title?: string | null;
  /** Пояснение под заголовком. Передайте null, чтобы скрыть. */
  description?: string | null;
  /** Размер спиннера и типографики */
  size?: 'sm' | 'md' | 'lg';
  /**
   * block      — центрируется в родителе (по умолчанию)
   * inline     — маленький индикатор в строку (для кнопок, строк таблиц)
   * overlay    — накрывает родителя (у родителя нужен position: relative)
   * fullscreen — на весь экран
   */
  variant?: 'block' | 'inline' | 'overlay' | 'fullscreen';
  /** Задержка показа в мс: быстрые загрузки не мигают спиннером */
  delay?: number;
  /** Через сколько мс показать сообщение «долго грузится». 0 — выключено */
  slowAfter?: number;
  slowMessage?: string;
  /** 0–100: если задан, вместо бесконечного спиннера рисуется прогресс */
  progress?: number;
  className?: string;
};

export function LoadingState({
  title = 'Загрузка...',
  description = 'Пожалуйста, подождите.',
  size = 'md',
  variant = 'block',
  delay = 0,
  slowAfter = 8000,
  slowMessage = 'Это занимает дольше обычного. Пожалуйста, подождите ещё немного.',
  progress,
  className,
}: LoadingStateProps) {
  const [visible, setVisible] = useState(delay <= 0);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (delay <= 0) return;
    const id = window.setTimeout(() => setVisible(true), delay);
    return () => window.clearTimeout(id);
  }, [delay]);

  useEffect(() => {
    if (slowAfter <= 0) return;
    const id = window.setTimeout(() => setSlow(true), slowAfter);
    return () => window.clearTimeout(id);
  }, [slowAfter]);

  const determinate = typeof progress === 'number';
  const value = determinate ? Math.min(100, Math.max(0, progress)) : 0;

  const rootClass = [styles.root, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');

  // Пока задержка не истекла, ничего не рисуем, но место под overlay/блок не прыгает
  if (!visible) return null;

  const text = slow ? slowMessage : description;

  return (
    <div
      className={rootClass}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-valuenow={determinate ? Math.round(value) : undefined}
    >
      <div className={styles.inner}>
        <span
          className={`${styles.spinner} ${determinate ? styles.determinate : ''}`}
          style={
            determinate ? ({ '--progress': value } as CSSProperties) : undefined
          }
          aria-hidden="true"
        >
          <svg viewBox="0 0 50 50" fill="none">
            <circle className={styles.track} cx="25" cy="25" r="20" />
            <circle
              className={styles.arc}
              cx="25"
              cy="25"
              r="20"
              pathLength={100}
            />
          </svg>
          {determinate && variant !== 'inline' && size !== 'sm' && (
            <span className={styles.percent}>{Math.round(value)}%</span>
          )}
        </span>

        {variant !== 'inline' && (title || text) ? (
          <div className={styles.content}>
            {title && <h2>{title}</h2>}
            {text && <p key={slow ? 'slow' : 'normal'}>{text}</p>}
          </div>
        ) : (
          variant === 'inline' &&
          title && <span className={styles.label}>{title}</span>
        )}
      </div>
    </div>
  );
}
