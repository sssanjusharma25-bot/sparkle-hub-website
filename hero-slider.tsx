'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Building2, Calculator, GraduationCap, Heart, Pause, Play, Sparkle } from 'lucide-react'
import { cn } from '@/lib/utils'

const SLIDE_MS = 7000

const slides = [
  {
    tab: 'Commercial cleaning',
    icon: Building2,
    title: 'Cleaner spaces.',
    accent: 'Stronger communities.',
    text: 'Professional cleaning and everyday community support for businesses, public services and homes across the West Midlands.',
    image: '/images/hero-window.png',
    alt: 'Smiling cleaner in a navy uniform wiping a large office window',
  },
  {
    tab: 'Community support',
    icon: Heart,
    title: 'Everyday help.',
    accent: 'Close to home.',
    text: 'Companionship, shopping and support getting to local activities — friendly, non-regulated help that keeps people connected.',
    image: '/images/hero-community.png',
    alt: 'Support worker helping an older man carry shopping to his front door',
  },
  {
    tab: 'Education cleaning',
    icon: GraduationCap,
    title: 'Brighter classrooms.',
    accent: 'Healthier schools.',
    text: 'Scheduled cleaning for classrooms, staff areas and shared facilities, planned around the school day and holidays.',
    image: '/images/school.png',
    alt: 'Cleaner mopping the floor of a bright primary school classroom',
  },
]

export function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    if (mq.matches) setPaused(true)
  }, [])

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS)
    return () => clearTimeout(t)
  }, [index, paused])

  const slide = slides[index]

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sparkle Hub services"
      className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground"
    >
      {slides.map((s, i) => (
        <Image
          key={s.image}
          src={s.image}
          alt={i === index ? s.alt : ''}
          aria-hidden={i !== index}
          fill
          priority={i === 0}
          sizes="100vw"
          className={cn(
            'object-cover object-right transition-opacity duration-1000',
            i === index ? 'opacity-100' : 'opacity-0',
          )}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/80 to-navy-deep/10" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep/80 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[38rem] max-w-7xl flex-col justify-between gap-12 px-6 pb-8 pt-20 md:min-h-[42rem] md:pt-28">
        <div key={index} aria-live="polite" className="flex max-w-2xl flex-col gap-6 animate-in fade-in slide-in-from-bottom-3 duration-700">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em]">
            <Sparkle className="size-4 fill-accent text-accent" aria-hidden="true" />
            Birmingham & West Midlands
          </p>
          <h1 className="text-balance text-5xl font-extrabold leading-[1.02] md:text-7xl">
            {slide.title}
            <span className="serif-accent mt-1 block text-accent">{slide.accent}</span>
          </h1>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-primary-foreground/85">{slide.text}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/#estimate"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              <Calculator className="size-4" aria-hidden="true" />
              Get instant estimate
            </Link>
            <Link
              href="/#services"
              className="inline-flex items-center rounded-full border border-primary-foreground/40 px-6 py-3.5 text-sm font-bold transition-colors hover:bg-primary-foreground/10"
            >
              Explore services
            </Link>
          </div>
        </div>

        <div className="flex items-end gap-4 md:gap-6">
          <div role="tablist" aria-label="Choose slide" className="grid flex-1 grid-cols-3 gap-3 md:gap-6">
            {slides.map((s, i) => {
              const Icon = s.icon
              const active = i === index
              return (
                <button
                  key={s.tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={s.tab}
                  onClick={() => setIndex(i)}
                  className="group flex flex-col gap-3 text-left"
                >
                  <span className="relative h-0.5 w-full overflow-hidden bg-primary-foreground/25">
                    {active && (
                      <span
                        key={`${index}-${paused}`}
                        className="absolute inset-y-0 left-0 bg-accent"
                        style={{
                          width: paused || reducedMotion ? '100%' : undefined,
                          animation: paused || reducedMotion ? undefined : `hero-progress ${SLIDE_MS}ms linear forwards`,
                        }}
                      />
                    )}
                  </span>
                  <span
                    className={cn(
                      'flex items-center gap-2.5 text-sm font-bold transition-colors md:text-base',
                      active ? 'text-primary-foreground' : 'text-primary-foreground/65 group-hover:text-primary-foreground',
                    )}
                  >
                    <Icon className={cn('size-5 shrink-0', active && 'text-accent')} aria-hidden="true" />
                    <span className="hidden sm:inline">{s.tab}</span>
                  </span>
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-primary-foreground/40 hover:bg-primary-foreground/10"
          >
            {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
            <span className="sr-only">{paused ? 'Play slideshow' : 'Pause slideshow'}</span>
          </button>
        </div>
      </div>
      <style>{`@keyframes hero-progress { from { width: 0% } to { width: 100% } }`}</style>
    </section>
  )
}
