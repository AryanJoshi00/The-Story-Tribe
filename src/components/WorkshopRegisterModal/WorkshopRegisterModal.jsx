import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import { useDialog } from '../../utils/useDialog'
import styles from './WorkshopRegisterModal.module.css'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function WorkshopRegisterModal({ open, onClose, workshopTitle }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [message, setMessage] = useState(null)
  const [isSuccess, setIsSuccess] = useState(false)
  const [showErrors, setShowErrors] = useState(false)
  const dialogRef = useDialog(open, onClose)

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  const phoneDigits = phone.replace(/\D/g, '')
  const errors = {
    name: name.trim() ? null : 'Enter your name.',
    email: EMAIL_REGEX.test(email.trim()) ? null : 'Enter a valid email address.',
    phone:
      /^[+\d\s().-]+$/.test(phone.trim()) && phoneDigits.length >= 10 && phoneDigits.length <= 15
        ? null
        : 'Enter a phone number with at least 10 digits.',
  }
  const isValid = !errors.name && !errors.email && !errors.phone

  useEffect(() => {
    if (!open) return
    setMessage(null)
    setSubmitted(false)
    setSending(false)
    setShowErrors(false)
  }, [open])

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  const sendEmail = () =>
    emailjs.send(
      serviceId,
      templateId,
      {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        ...(workshopTitle ? { workshop: workshopTitle } : {}),
      },
      publicKey
    )

  const isNetworkError = (err) =>
    err?.message === 'Failed to fetch' ||
    (err?.name === 'TypeError' && typeof err?.message === 'string' && err.message.toLowerCase().includes('fetch'))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (sending || submitted) return
    if (!isValid) {
      setShowErrors(true)
      const firstInvalid = Object.keys(errors).find((key) => errors[key])
      document.getElementById(`register-${firstInvalid}`)?.focus()
      return
    }

    if (!serviceId || !templateId || !publicKey) {
      setMessage('Registration is not available right now. Please contact us instead.')
      setIsSuccess(false)
      return
    }

    setSending(true)
    setMessage(null)
    const maxAttempts = 2
    let lastError

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        await sendEmail()
        setSending(false)
        setSubmitted(true)
        setIsSuccess(true)
        setMessage('Thank you, your registration has been sent. We will be in touch.')
        setName('')
        setEmail('')
        setPhone('')
        return
      } catch (err) {
        lastError = err
        if (import.meta.env.DEV) {
          console.error('EmailJS error:', err)
        }
        if (attempt < maxAttempts && isNetworkError(err)) {
          await new Promise((r) => setTimeout(r, 800))
          continue
        }
        break
      }
    }

    setIsSuccess(false)
    setMessage(
      isNetworkError(lastError)
        ? 'Connection error. Please check your internet and try again.'
        : 'Something went wrong. Please try again.'
    )
    setSending(false)
  }

  if (!open) return null

  return (
    <div
      className={styles.overlay}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-modal-title"
    >
      <div ref={dialogRef} className={styles.modal}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close registration form"
        >
          ×
        </button>
        <h2 id="register-modal-title" className={styles.title}>
          Register for {workshopTitle || 'Workshop'}
        </h2>
        {submitted ? (
          <div className={styles.form}>
            <p className={styles.messageSuccess} role="status">
              {message}
            </p>
            <button type="button" className={styles.submitBtn} onClick={onClose} autoFocus>
              Close
            </button>
          </div>
        ) : (
        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <label htmlFor="register-name" className={styles.label}>
            Name <span className={styles.required}>*</span>
          </label>
          <input
            id="register-name"
            type="text"
            aria-invalid={Boolean(showErrors && errors.name)}
            aria-describedby={showErrors && errors.name ? 'register-name-error' : undefined}
            className={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
            autoComplete="name"
            disabled={sending}
          />
          {showErrors && errors.name && (
            <p id="register-name-error" className={styles.messageError}>{errors.name}</p>
          )}
          <label htmlFor="register-email" className={styles.label}>
            Email <span className={styles.required}>*</span>
          </label>
          <input
            id="register-email"
            type="email"
            aria-invalid={Boolean(showErrors && errors.email)}
            aria-describedby={showErrors && errors.email ? 'register-email-error' : undefined}
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            autoComplete="email"
            disabled={sending}
          />
          {showErrors && errors.email && (
            <p id="register-email-error" className={styles.messageError}>{errors.email}</p>
          )}
          <label htmlFor="register-phone" className={styles.label}>
            Phone Number <span className={styles.required}>*</span>
          </label>
          <input
            id="register-phone"
            type="tel"
            aria-invalid={Boolean(showErrors && errors.phone)}
            aria-describedby={showErrors && errors.phone ? 'register-phone-error' : undefined}
            className={styles.input}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit phone number"
            required
            autoComplete="tel"
            disabled={sending}
          />
          {showErrors && errors.phone && (
            <p id="register-phone-error" className={styles.messageError}>{errors.phone}</p>
          )}
          {message && !isSuccess && (
            <p className={styles.messageError} role="alert">
              {message}
            </p>
          )}
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={sending}
          >
            {sending ? 'Sending…' : 'Register Now'}
          </button>
        </form>
        )}
      </div>
    </div>
  )
}
