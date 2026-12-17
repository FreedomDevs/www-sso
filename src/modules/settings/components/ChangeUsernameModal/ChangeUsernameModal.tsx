'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FiAtSign, FiInfo, FiAlertTriangle } from 'react-icons/fi';

import { Button, Modal } from '@/shared/components/ui';
import styles from './ChangeUsernameModal.module.scss';

type FormValues = {
  username: string;
};

type ChangeUsernameModalProps = {
  open: boolean;
  currentName: string;
  onClose: () => void;
  onSubmit: (username: string) => void | Promise<void>;
  isSubmitting?: boolean;
};

export function ChangeUsernameModal({
  open,
  currentName,
  onClose,
  onSubmit,
  isSubmitting = false,
}: ChangeUsernameModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<FormValues>({
    mode: 'onChange',
    defaultValues: {
      username: currentName,
    },
  });

  useEffect(() => {
    if (open) {
      reset({ username: currentName });
    }
  }, [open, currentName, reset]);

  const submit = handleSubmit(async ({ username }) => {
    await onSubmit(username.trim());
  });

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Изменение логина"
      description="Укажите новый логин для своей учётной записи."
      size="sm"
    >
      <form className={styles.form} onSubmit={submit}>


        <div className={styles.field}>
          <label htmlFor="username" className={styles.label}>
            Новый логин
          </label>

          <div className={styles.inputWrapper}>
            <FiAtSign className={styles.inputIcon} />

            <input
              id="username"
              type="text"
              autoComplete="off"
              placeholder="Например, elysia_player"
              maxLength={16}
              aria-invalid={Boolean(errors.username)}
              aria-describedby={
                errors.username ? 'username-error' : 'username-hint'
              }
              {...register('username', {
                required: 'Укажи новый логин.',
                minLength: {
                  value: 3,
                  message: 'Логин должен содержать минимум 3 символа.',
                },
                maxLength: {
                  value: 16,
                  message: 'Логин не должен превышать 16 символов.',
                },
                pattern: {
                  value: /^[a-zA-Z0-9_]+$/,
                  message: 'Допустимы только латинские буквы, цифры и _. ',
                },
                validate: (value) =>
                  value.trim() !== currentName ||
                  'Новый логин совпадает с текущим.',
              })}
            />
          </div>

          {errors.username ? (
            <p className={styles.error} id="username-error">
              {errors.username.message}
            </p>
          ) : (
            <p className={styles.hint} id="username-hint">
              От 3 до 16 символов: латинские буквы, цифры и нижнее
              подчёркивание.
            </p>
          )}
        </div>

        <div className={styles.restriction}>
          <FiAlertTriangle />
          <div>
            <strong>Ограничение на изменение</strong>
            <p>Игровое имя можно изменять только один раз в 30 дней.</p>
          </div>
        </div>

        <div className={styles.actions}>
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Отмена
          </Button>

          <Button
            type="submit"
            variant="primary"
            loading={isSubmitting}
            disabled={!isDirty || Boolean(errors.username)}
          >
            Сохранить
          </Button>
        </div>
      </form>
    </Modal>
  );
}
