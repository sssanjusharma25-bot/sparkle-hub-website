'use client'

import Link from 'next/link'
import { useId, useMemo, useState } from 'react'
import { ArrowRight, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

type ServiceKey = 'office' | 'school' | 'communal' | 'healthcare' | 'deep' | 'support'

const SERVICES: Record<
  ServiceKey,
  { label: string; rate: number; sqftPerHour?: number; oneOffOnly?: boolean; hourly?: boolean }
> = {
  office: { label: 'Commercial / office cleaning', rate: 19, sqftPerHour: 1800 },
  school: { label: 'School cleaning', rate: 19, sqftPerHour: 2000 },
  communal: { label: 'Communal area cleaning', rate: 20, sqftPerHour: 1500 },
  healthcare: { label: 'Healthcare (non-clinical) cleaning', rate: 21, sqftPerHour: 1400 },
  deep: { label: 'Deep clean (one-off)', rate: 24, sqftPerHour: 600, oneOffOnly: true },
  support: { label: 'Community support', rate: 21, hourly: true },
}

const FREQUENCIES = [
  { value: 0, label: 'One-off' },
  { value: 1, label: '1× week' },
  { value: 2, label: '2× week' },
  { value: 3, label: '3× week' },
  { value: 5, label: '5× week' },
]

const WEEKS_PER_MONTH = 4.33
const MIN_HOURS = 2

const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 })

export function PriceCalculator() {
  const uid = useId()
  const [service, setService] = useState<ServiceKey>('office')
  const [area, setArea] = useState(2500)
  const [hours, setHours] = useState(2)
  const [frequency, setFrequency] = useState(2)
  const [outOfHours, setOutOfHours] = useState(false)
  const [weekend, setWeekend] = useState(false)
  const [consumables, setConsumables] = useState(false)

  const config = SERVICES[service]
  const visitsPerWeek = config.oneOffOnly ? 0 : frequency

  const estimate = useMemo(() => {
    const labourHours = config.hourly
      ? hours
      : Math.max(MIN_HOURS, Math.ceil(((area / (config.sqftPerHour ?? 1500)) * 2)) / 2)
    let perVisit = labourHours * config.rate
    if (visitsPerWeek === 0 && !config.oneOffOnly) perVisit *= 1.2
    if (outOfHours) perVisit *= 1.15
    if (weekend) perVisit *= 1.25
    if (consumables && !config.hourly) perVisit += 6
    const monthly = visitsPerWeek > 0 ? perVisit * visitsPerWeek * WEEKS_PER_MONTH : null
    return { labourHours, low: perVisit * 0.9, high: perVisit * 1.1, monthly }
  }, [config, area, hours, visitsPerWeek, outOfHours, weekend, consumables])

  return (
    <div className="grid overflow-hidden rounded-3xl border bg-card lg:grid-cols-5">
      <form className="flex flex-col gap-7 p-6 md:p-10 lg:col-span-3" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${uid}-service`} className="text-sm font-bold text-primary">
            What do you need?
          </label>
          <select
            id={`${uid}-service`}
            value={service}
            onChange={(e) => setService(e.target.value as ServiceKey)}
            className="h-12 rounded-xl border border-input bg-secondary px-4 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {Object.entries(SERVICES).map(([key, s]) => (
              <option key={key} value={key}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {config.hourly ? (
          <RangeField
            id={`${uid}-hours`}
            label="Hours per visit"
            value={hours}
            min={1}
            max={8}
            step={1}
            onChange={setHours}
            display={`${hours} ${hours === 1 ? 'hour' : 'hours'}`}
          />
        ) : (
          <RangeField
            id={`${uid}-area`}
            label="Approximate area to clean"
            value={area}
            min={500}
            max={20000}
            step={250}
            onChange={setArea}
            display={`${area.toLocaleString('en-GB')} sq ft`}
            hint={`Roughly ${Math.round(area / 10.764).toLocaleString('en-GB')} m². A typical 20-desk office is about 2,000 sq ft.`}
          />
        )}

        {!config.oneOffOnly && (
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-sm font-bold text-primary">How often?</legend>
            <div className="flex flex-wrap gap-2">
              {FREQUENCIES.map((f) => (
                <label
                  key={f.value}
                  className={cn(
                    'cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                    frequency === f.value
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'bg-background text-primary hover:border-primary',
                  )}
                >
                  <input
                    type="radio"
                    name={`${uid}-frequency`}
                    value={f.value}
                    checked={frequency === f.value}
                    onChange={() => setFrequency(f.value)}
                    className="sr-only"
                  />
                  {f.label}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 text-sm font-bold text-primary">Extras</legend>
          <Toggle label="Early morning or evening visits" note="+15%" checked={outOfHours} onChange={setOutOfHours} />
          <Toggle label="Weekend visits" note="+25%" checked={weekend} onChange={setWeekend} />
          {!config.hourly && (
            <Toggle
              label="Supply washroom consumables"
              note="+£6 per visit"
              checked={consumables}
              onChange={setConsumables}
            />
          )}
        </fieldset>
      </form>

      <div className="flex flex-col justify-between gap-8 bg-primary p-6 text-primary-foreground md:p-10 lg:col-span-2">
        <div className="flex flex-col gap-6" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Your estimate</p>
          <div className="flex flex-col gap-1">
            <p className="text-4xl font-extrabold md:text-5xl">
              {gbp.format(estimate.low)} – {gbp.format(estimate.high)}
            </p>
            <p className="text-sm text-primary-foreground/75">per visit, excluding VAT</p>
          </div>
          {estimate.monthly !== null && (
            <div className="flex flex-col gap-1 border-t border-primary-foreground/15 pt-6">
              <p className="text-2xl font-extrabold">
                approx. {gbp.format(estimate.monthly * 0.9)} – {gbp.format(estimate.monthly * 1.1)}
              </p>
              <p className="text-sm text-primary-foreground/75">per month at {visitsPerWeek}× a week</p>
            </div>
          )}
          <dl className="grid grid-cols-2 gap-4 border-t border-primary-foreground/15 pt-6 text-sm">
            <div className="flex flex-col gap-1">
              <dt className="text-primary-foreground/65">Est. time on site</dt>
              <dd className="font-bold">{estimate.labourHours} hrs / visit</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-primary-foreground/65">Rate from</dt>
              <dd className="font-bold">{gbp.format(config.rate)} / hour</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col gap-4">
          <Link
            href="/#quote"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            Get a fixed quote <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <p className="flex gap-2 text-xs leading-relaxed text-primary-foreground/70">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Indicative guide only. Final pricing is confirmed after a free site visit and depends on access, condition and
            specification. Minimum {MIN_HOURS}-hour visit for cleaning.
          </p>
        </div>
      </div>
    </div>
  )
}

function RangeField({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
  hint,
}: {
  id: string
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  display: string
  hint?: string
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-bold text-primary">
          {label}
        </label>
        <output htmlFor={id} className="text-sm font-bold text-teal">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer accent-[var(--primary)]"
      />
      {hint && <p className="text-xs leading-relaxed text-muted-foreground">{hint}</p>}
    </div>
  )
}

function Toggle({
  label,
  note,
  checked,
  onChange,
}: {
  label: string
  note: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-3 text-sm has-[:checked]:border-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
      <span className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="size-4 accent-[var(--primary)]"
        />
        <span className="font-semibold text-primary">{label}</span>
      </span>
      <span className="text-muted-foreground">{note}</span>
    </label>
  )
}
