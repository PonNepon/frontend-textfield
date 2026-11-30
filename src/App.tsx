import { useState } from 'react'
import { TextField } from './components/TextField/TextField'
import { Button } from './components/Button/Button.tsx' // Импорт из скопированной папки
import './App.css'

export function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  
  const [nameError, setNameError] = useState<string>()
  const [emailError, setEmailError] = useState<string>()
  
  const [successMessage, setSuccessMessage] = useState('')

  // Обработчики изменения полей (сбрасывают ошибку при вводе)
  const handleNameChange = (value: string) => {
    setName(value)
    if (nameError) setNameError(undefined)
  }

  const handleEmailChange = (value: string) => {
    setEmail(value)
    if (emailError) setEmailError(undefined)
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    setSuccessMessage('')

    let isValid = true

    // Валидация имени
    if (name.trim() === '') {
      setNameError('Укажите имя')
      isValid = false
    }

    // Валидация почты
    if (!email.includes('@')) {
      setEmailError('Почта должна содержать @')
      isValid = false
    }

    // Если ошибок нет — очищаем поля и показываем успех
    if (isValid) {
      setSuccessMessage(`Заявка отправлена: ${name}`)
      setName('')
      setEmail('')
    }
  }

  return (
    <div className="app-container">
      <h1>Заявка</h1>
      
      <form onSubmit={handleSubmit} noValidate>
        <TextField
          label="Имя"
          value={name}
          onChange={handleNameChange}
          required
          maxLength={40}
          error={nameError}
        />

        <TextField
          label="Почта"
          type="email"
          value={email}
          onChange={handleEmailChange}
          hint="На неё придёт ответ"
          error={emailError}
        />

        <Button type="submit">Отправить</Button>
      </form>

      {successMessage && (
        <p style={{ color: 'green', marginTop: '16px', fontWeight: 'bold' }}>
          {successMessage}
        </p>
      )}
    </div>
  )
}