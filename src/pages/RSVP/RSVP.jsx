import { useEffect, useRef, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { useForm } from '@formspree/react'
import { translations } from '../../i18n/translations.js'
import './RSVP.css'

export default function RSVP() {
  const { currentLanguage } = useOutletContext()
  const text = translations[currentLanguage].rsvp
  const [state, handleSubmit, reset] = useForm('mkjbokqv')
  const [attendance, setAttendance] = useState('')
  const [guestCount, setGuestCount] = useState('1')
  const [errors, setErrors] = useState({})
  const [networkError, setNetworkError] = useState(false)
  const submitting = useRef(false)
  const successHeading = useRef(null)
  const attending = attendance === 'yes'
  const companionsRequired = attending && Number(guestCount) > 1

  useEffect(() => {
    if (state.succeeded) successHeading.current?.focus()
  }, [state.succeeded])

  async function submit(event) {
    event.preventDefault()
    if (submitting.current || state.succeeded) return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const nextErrors = {}
    if (!data.full_name.trim()) nextErrors.full_name = 'requiredError'
    if (!attendance) nextErrors.attendance = 'attendanceError'
    if (attending && (!Number.isInteger(Number(guestCount)) || Number(guestCount) < 1 || Number(guestCount) > 10)) {
      nextErrors.guest_count = 'countError'
    }
    if (companionsRequired && !data.companion_names?.trim()) nextErrors.companion_names = 'requiredError'
    setErrors(nextErrors)
    setNetworkError(false)
    if (Object.keys(nextErrors).length) {
      form.querySelector(`[name="${Object.keys(nextErrors)[0]}"]`).focus()
      return
    }
    data.full_name = data.full_name.trim()
    data.guest_count = attending ? Number(guestCount) : 0
    if (!companionsRequired) delete data.companion_names
    data.language = currentLanguage.toUpperCase()
    submitting.current = true
    try {
      await handleSubmit(data)
    } catch {
      // A rejected network promise must also release the SDK's pending state.
      reset()
      setNetworkError(true)
    } finally {
      submitting.current = false
    }
  }

  function fieldError(name) {
    return errors[name] ? <p className="rsvp-error" id={`${name}-error`}>{text[errors[name]]}</p> : null
  }

  return (
    <main className="rsvp-page" lang={currentLanguage}>
      {state.succeeded ? (
        <section className="rsvp-success" aria-live="polite">
          <h1 ref={successHeading} tabIndex="-1">{attending ? text.successYes : text.successNo}</h1>
          <Link to="/">{text.back} <span aria-hidden="true">→</span></Link>
        </section>
      ) : (
        <>
          <header className="rsvp-header"><h1>{text.title}</h1><p>{text.intro}</p></header>
          <form onSubmit={submit} noValidate aria-busy={state.submitting}>
            <p className="rsvp-note">{text.required}</p>
            <fieldset disabled={state.submitting} className="rsvp-fields">
              <div className="rsvp-field">
                <label htmlFor="full_name">{text.full_name} *</label>
                <input id="full_name" name="full_name" autoComplete="name" required aria-invalid={Boolean(errors.full_name)} aria-describedby={errors.full_name ? 'full_name-error' : undefined} />
                {fieldError('full_name')}
              </div>
              <fieldset className="rsvp-attendance" aria-describedby={errors.attendance ? 'attendance-error' : undefined}>
                <legend>{text.attendance} *</legend>
                {['yes', 'no'].map(value => (
                  <label key={value}><input type="radio" name="attendance" value={value} required checked={attendance === value} onChange={() => setAttendance(value)} aria-invalid={Boolean(errors.attendance)} />{text[value]}</label>
                ))}
                {fieldError('attendance')}
              </fieldset>
              {attending && (
                <div className="rsvp-field">
                  <label htmlFor="guest_count">{text.guest_count} *</label>
                  <p className="rsvp-note" id="count-help">{text.countHelp}</p>
                  <input id="guest_count" name="guest_count" type="number" min="1" max="10" step="1" inputMode="numeric" required value={guestCount} onChange={event => setGuestCount(event.target.value)} aria-invalid={Boolean(errors.guest_count)} aria-describedby={`count-help${errors.guest_count ? ' guest_count-error' : ''}`} />
                  {fieldError('guest_count')}
                </div>
              )}
              {companionsRequired && (
                <div className="rsvp-field">
                  <label htmlFor="companion_names">{text.companion_names} *</label>
                  <p className="rsvp-note" id="companions-help">{text.companionHelp}</p>
                  <textarea id="companion_names" name="companion_names" rows="2" required aria-invalid={Boolean(errors.companion_names)} aria-describedby={`companions-help${errors.companion_names ? ' companion_names-error' : ''}`} />
                  {fieldError('companion_names')}
                </div>
              )}
              <div className="rsvp-field">
                <label htmlFor="comments">{text.comments}</label>
                <p className="rsvp-note" id="comments-help">{text.commentsHelp}</p>
                <textarea id="comments" name="comments" rows="3" aria-describedby="comments-help" />
              </div>
              <input type="text" name="_gotcha" className="rsvp-honeypot" tabIndex="-1" aria-hidden="true" autoComplete="off" />
              <input type="hidden" name="subject" value="Greek Wedding — RSVP confirmation" />
            </fieldset>
            <p className="rsvp-privacy">{text.privacy}</p>
            <div role="status" aria-live="polite" className="rsvp-status">
              {Object.keys(errors).length > 0 && <p>{text.validation}</p>}
              {(networkError || state.errors) && <p>{text.error}</p>}
              {state.submitting && <p>{text.submitting}</p>}
            </div>
            <button type="submit" disabled={state.submitting}>{state.submitting ? text.submitting : text.submit}</button>
          </form>
        </>
      )}
    </main>
  )
}
