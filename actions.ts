'use server'

import { company } from '@/lib/site'

export type EnquiryState = {
  status: 'idle' | 'success' | 'error' | 'fallback'
  message?: string
  fieldErrors?: Record<string, string>
  mailto?: string
}

const FORM_TYPES = {
  contact: 'General enquiry',
  quote: 'Quotation request',
  careers: 'Job application enquiry',
} as const

type FormType = keyof typeof FORM_TYPES

const FIELDS = ['name', 'email', 'phone', 'organisation', 'service', 'postcode', 'frequency', 'role', 'message'] as const
type Field = (typeof FIELDS)[number]

const MAX_LENGTH: Record<Field, number> = {
  name: 100,
  email: 160,
  phone: 30,
  organisation: 150,
  service: 80,
  postcode: 12,
  frequency: 60,
  role: 80,
  message: 3000,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[0-9+()\-\s]{7,30}$/

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: bots tend to fill every field.
  if (String(formData.get('company_website') ?? '').trim() !== '') {
    return { status: 'success', message: 'Thank you — your enquiry has been received.' }
  }

  const rawType = String(formData.get('formType') ?? 'contact')
  const formType: FormType = rawType in FORM_TYPES ? (rawType as FormType) : 'contact'

  const values = {} as Record<Field, string>
  const fieldErrors: Record<string, string> = {}

  for (const field of FIELDS) {
    const value = String(formData.get(field) ?? '').trim()
    if (value.length > MAX_LENGTH[field]) fieldErrors[field] = 'This entry is too long.'
    values[field] = value
  }

  if (values.name.length < 2) fieldErrors.name = 'Please enter your full name.'
  if (!EMAIL_RE.test(values.email)) fieldErrors.email = 'Please enter a valid email address.'
  if (values.phone && !PHONE_RE.test(values.phone)) fieldErrors.phone = 'Please enter a valid phone number.'
  if (formType === 'quote' && !values.service) fieldErrors.service = 'Please choose a service.'
  if (formType === 'careers' && !values.role) fieldErrors.role = 'Please choose a role.'
  if (values.message.length < 10) fieldErrors.message = 'Please tell us a little more (at least 10 characters).'
  if (formData.get('consent') !== 'on') fieldErrors.consent = 'Please confirm you agree to be contacted.'

  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Please check the highlighted fields.', fieldErrors }
  }

  const subject = `${FORM_TYPES[formType]} from ${values.name}`
  const lines = FIELDS.filter((f) => values[f]).map((f) => `${f[0].toUpperCase()}${f.slice(1)}: ${values[f]}`)

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    const body = lines.join('\n')
    return {
      status: 'fallback',
      message: 'Our online form is not connected to email yet. Please send your enquiry directly using the button below.',
      mailto: `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    }
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL ?? 'Sparkle Hub Website <onboarding@resend.dev>',
        to: [process.env.ENQUIRY_TO_EMAIL ?? company.email],
        reply_to: values.email,
        subject,
        text: lines.join('\n'),
        html: `<h2>${escapeHtml(subject)}</h2>${lines.map((l) => `<p>${escapeHtml(l)}</p>`).join('')}`,
      }),
    })
    if (!res.ok) throw new Error(`Email provider responded ${res.status}`)
  } catch (error) {
    console.error('[enquiry] failed to send', error)
    return {
      status: 'error',
      message: `Sorry, we could not send your enquiry. Please email us at ${company.email} or call ${company.phone}.`,
    }
  }

  return {
    status: 'success',
    message: 'Thank you — your enquiry has been received. A member of our team will be in touch within one working day.',
  }
}
