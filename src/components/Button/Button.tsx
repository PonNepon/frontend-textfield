import type { ReactNode } from 'react'
import styles from './Button.module.css'

type ButtonProps = {
  // Текст или любая разметка между <Button> и </Button>
  children: ReactNode
  // Знак | означает «одно из»: другие строки TypeScript не пропустит
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  // Знак ? после имени: свойство можно не передавать
  disabled?: boolean
  loading?: boolean
  // Значок слева от текста, например <span>+</span> или иконка из библиотеки
  icon?: ReactNode
  fullWidth?: boolean
  type?: 'button' | 'submit'
  // Функция без аргументов, которая ничего не возвращает
  onClick?: () => void
}

export function Button({
  children,
  // Значения по умолчанию: используются, если свойство не передано
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
  type = 'button',
  onClick,
}: ButtonProps) {
  // Классы кнопки: общий, вариант и размер, например styles.primary и styles.md
  const classes = [styles.button, styles[variant], styles[size]]
  if (fullWidth) classes.push(styles.fullWidth)

  return (
    <button
      type={type}
      className={classes.join(' ')}
      // Во время загрузки кнопка тоже неактивна, и браузер не вызовет onClick
      disabled={disabled || loading}
      // aria-busy сообщает программам чтения с экрана, что идёт загрузка
      aria-busy={loading}
      onClick={onClick}
    >
      {/* Содержимое остаётся на месте и только прячется, поэтому ширина не меняется */}
      <span className={loading ? `${styles.content} ${styles.hidden}` : styles.content}>
        {icon}
        {children}
      </span>
      {/* && выводит индикатор, только когда loading равно true */}
      {loading && <span className={styles.spinner} aria-hidden="true" />}
    </button>
  )
}