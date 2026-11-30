import { useId } from 'react'
import styles from './TextField.module.css'

type TextFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  hint?: string
  error?: string
  maxLength?: number
  required?: boolean
  disabled?: boolean
  type?: 'text' | 'email' | 'password'
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  maxLength,
  required,
  disabled,
  type = 'text',
}: TextFieldProps) {
  const id = useId()
  // Генерируем отдельный id для текста ошибки или подсказки
  const descriptionId = `${id}-description`
  
  // Определяем, что показывать под полем: ошибку или подсказку
  const description = error || hint

  return (
    <div className={styles.field}>
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      
      <div className={styles.inputWrapper}>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          required={required}
          disabled={disabled}
          // Стилизация красной рамки при ошибке (зависит от вашего CSS)
          className={error ? styles.inputError : ''}
          // Атрибуты доступности
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={description ? descriptionId : undefined}
        />
      </div>

      <div className={styles.bottomRow}>
        {/* Текст ошибки или подсказки */}
        <small 
          id={descriptionId} 
          className={error ? styles.errorText : styles.hintText}
        >
          {description}
        </small>

        {/* Счётчик символов, если задан maxLength */}
        {maxLength !== undefined && (
          <small className={styles.counter}>
            {value.length} / {maxLength}
          </small>
        )}
      </div>
    </div>
  )
}