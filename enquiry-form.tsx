'use client'

import { useActionState } from 'react'
import { CheckCircle2, Loader2, Mail } from 'lucide-react'
import { submitEnquiry, type EnquiryState } from '@/app/actions'
import { allServices } from '@/lib/site'
import { cn } from '@/lib/utils'

const initialState: EnquiryState = { status: 'idle' }

const roles = ['Cleaner', 'Cleaning Supervisor', 'Community Support Worker', 'Caretaker / Site Assistant', 'Other']
const frequencies = ['One-off', 'Daily', 'Several times a week', 'Weekly', 'Fortnightly', 'Monthly', 'Not sure yet']

type FormType = 'contact' | 'quote' | 'careers'

export function EnquiryForm({ type, defaultService }: { type: FormType; defaultService?: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, initialState)
  const errors = state.fieldErrors ?? {}
  const id = (name: string) => `${type}-${name}`

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-xl border bg-secondary p-8">
        <CheckCircle2 className="size-10 text-teal" aria-hidden="true" />
        <h3 className="text-xl font-bold text-primary">Enquiry sent</h3>
        <p className="leading-relaxed text-muted-foreground">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-5">
      <input type="hidden" name="formType" value={type} />
      <div className="hidden" aria-hidden="true">
        <label htmlFor={id('company_website')}>Leave this field empty</label>
        <input id={id('company_website')} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" id={id('name')} error={errors.name} required autoComplete="name" />
        <Field
          label="Email address"
          name="email"
          id={id('email')}
          type="email"
          error={errors.email}
          required
          autoComplete="email"
        />
        <Field label="Phone number" name="phone" id={id('phone')} type="tel" error={errors.phone} autoComplete="tel" />
        {type === 'careers' ? (
          <SelectField label="Role of interest" name="role" id={id('role')} options={roles} error={errors.role} required />
        ) : (
          <Field
            label="Organisation"
            name="organisation"
            id={id('organisation')}
            error={errors.organisation}
            autoComplete="organization"
            placeholder="Optional"
          />
        )}
      </div>

      {type === 'quote' && (
        <div className="grid gap-5 sm:grid-cols-3">
          <SelectField
            label="Service required"
            name="service"
            id={id('service')}
            options={allServices.map((s) => s.label)}
            defaultValue={defaultService}
            error={errors.service}
            required
          />
          <SelectField label="Frequency" name="frequency" id={id('frequency')} options={frequencies} error={errors.frequency} />
          <Field label="Site postcode" name="postcode" id={id('postcode')} error={errors.postcode} autoComplete="postal-code" />
        </div>
      )}

      {type === 'careers' && (
        <Field label="Postcode" name="postcode" id={id('postcode')} error={errors.postcode} autoComplete="postal-code" />
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor={id('message')} className="text-sm font-semibold text-primary">
          {type === 'quote'
            ? 'Tell us about your site'
            : type === 'careers'
              ? 'Tell us about your experience and availability'
              : 'Your message'}{' '}
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id={id('message')}
          name="message"
          rows={5}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? id('message-error') : undefined}
          placeholder={
            type === 'quote'
              ? 'Type of building, size, number of floors or blocks, preferred cleaning times…'
              : undefined
          }
          className={inputClass(Boolean(errors.message))}
        />
        {errors.message && <FieldError id={id('message-error')}>{errors.message}</FieldError>}
      </div>

      <div className="flex flex-col gap-2">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={Boolean(errors.consent)}
            className="mt-1 size-4 shrink-0 accent-[var(--accent)]"
          />
          I agree to Sparkle Hub Services Ltd using these details to respond to my enquiry, in line with the privacy
          policy.
        </label>
        {errors.consent && <FieldError>{errors.consent}</FieldError>}
      </div>

      {state.status === 'error' && state.message && (
        <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      {state.status === 'fallback' && (
        <div role="alert" className="flex flex-col gap-3 rounded-md border bg-secondary px-4 py-4 text-sm">
          <p className="leading-relaxed text-foreground">{state.message}</p>
          <a
            href={state.mailto}
            className="inline-flex w-fit items-center gap-2 rounded-md bg-primary px-4 py-2.5 font-semibold text-primary-foreground"
          >
            <Mail className="size-4" aria-hidden="true" /> Email my enquiry
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground transition-colors hover:bg-accent/90 disabled:opacity-70"
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {type === 'quote' ? 'Request my free quote' : type === 'careers' ? 'Submit application enquiry' : 'Send enquiry'}
      </button>
    </form>
  )
}

function inputClass(invalid: boolean) {
  return cn(
    'w-full rounded-md border bg-background px-4 py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent focus:ring-2 focus:ring-ring/30 md:text-sm',
    invalid ? 'border-destructive' : 'border-input',
  )
}

function FieldError({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <p id={id} className="text-sm text-destructive">
      {children}
    </p>
  )
}

function Field({
  label,
  name,
  id,
  error,
  required,
  type = 'text',
  autoComplete,
  placeholder,
}: {
  label: string
  name: string
  id: string
  error?: string
  required?: boolean
  type?: string
  autoComplete?: string
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-primary">
        {label}{' '}
        {required && (
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass(Boolean(error))}
      />
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  )
}

function SelectField({
  label,
  name,
  id,
  options,
  error,
  required,
  defaultValue,
}: {
  label: string
  name: string
  id: string
  options: string[]
  error?: string
  required?: boolean
  defaultValue?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-primary">
        {label}{' '}
        {required && (
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue ?? ''}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass(Boolean(error))}
      >
        <option value="">Please select</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  )
}
