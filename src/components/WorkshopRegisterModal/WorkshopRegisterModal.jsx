import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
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
  const formRef = useRef(null)
  const firstInputRef = useRef(null)

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  const isValid = name.trim() && EMAIL_REGEX.test(email.trim()) && phone.trim().length >= 10

  useEffect(() => {
    if (!open) return
    setMessage(null)
    setSubmitted(false)
    setSending(false)
    const t = requestAnimationFrame(() => {
      firstInputRef.current?.focus()
    })
    return () => cancelAnimationFrame(t)
  }, [open])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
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
    if (sending || submitted || !isValid) return

    if (!serviceId || !templateId || !publicKey) {
      setMessage('Email service is not configured. Please add env variables.')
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
        setMessage('Registration successful! Please check your email for confirmation.')
        setName('')
        setEmail('')
        setPhone('')
        setTimeout(() => {
          onClose()
        }, 2200)
        return
      } catch (err) {
        lastError = err
        if (process.env.NODE_ENV !== 'production') {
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
      <div className={styles.modal}>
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
        <form ref={formRef} onSubmit={handleSubmit} className={styles.form} noValidate>
          <label className={styles.label}>
            Name <span className={styles.required}>*</span>
          </label>
          <input
            ref={firstInputRef}
            type="text"
            className={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
            autoComplete="name"
            disabled={sending}
          />
          <label className={styles.label}>
            Email <span className={styles.required}>*</span>
          </label>
          <input
            type="email"
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            autoComplete="email"
            disabled={sending}
          />
          <label className={styles.label}>
            Phone Number <span className={styles.required}>*</span>
          </label>
          <input
            type="tel"
            className={styles.input}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit phone number"
            required
            autoComplete="tel"
            disabled={sending}
            minLength={10}
          />
          {message && (
            <p className={isSuccess ? styles.messageSuccess : styles.messageError} role="status">
              {message}
            </p>
          )}
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={sending || !isValid}
          >
            {sending ? 'Sending…' : 'Register Now'}
          </button>
        </form>
      </div>
    </div>
  )
}
