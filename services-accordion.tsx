'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useId, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

const items = [
  {
    title: 'Commercial cleaning',
    text: 'Office desks, kitchens, washrooms and reception areas, scheduled around your working hours.',
    href: '/commercial-cleaning',
    image: '/images/commercial.png',
    alt: 'Cleaner operating a floor scrubber in a commercial building',
  },
  {
    title: 'Community support',
    text: 'Companionship, help with shopping and support getting to local activities. Non-regulated — no personal care.',
    href: '/community-support',
    image: '/images/support.png',
    alt: 'Support worker chatting with an older woman on a sofa',
  },
  {
    title: 'School cleaning',
    text: 'Cleaning for classrooms, staff areas and shared facilities in schools and community centres.',
    href: '/commercial-cleaning',
    image: '/images/school.png',
    alt: 'Cleaner mopping a primary school classroom',
  },
  {
    title: 'Communal cleaning',
    text: 'Regular attention to entrances, stairwells and shared spaces in residential buildings.',
    href: '/communal-area-cleaning',
    image: '/images/hero-communal.png',
    alt: 'Cleaner mopping a communal hallway in an apartment building',
  },
  {
    title: 'Healthcare cleaning',
    text: 'Non-clinical cleaning for reception desks, waiting rooms and public corridors.',
    href: '/commercial-cleaning',
    image: '/images/healthcare.png',
    alt: 'Cleaner wiping chairs in a GP surgery waiting room',
  },
  {
    title: 'Tailored cleaning',
    text: 'Tell us about your home or site so we can plan a visit — including one-off deep cleans — around your priorities.',
    href: '/deep-cleaning',
    image: '/images/deep-cleaning.png',
    alt: 'Cleaner deep cleaning a kitchen',
  },
]

export function ServicesAccordion() {
  const [open, setOpen] = useState(0)
  const uid = useId()
  const active = items[open]

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="relative aspect-[4/3.6] lg:aspect-auto lg:min-h-[28rem]">
        <div className="absolute inset-0 overflow-hidden rounded-3xl rounded-br-[6rem]">
          {items.map((item, i) => (
            <Image
              key={item.title}
              src={item.image}
              alt={i === open ? item.alt : ''}
              aria-hidden={i !== open}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className={cn('object-cover transition-opacity duration-500', i === open ? 'opacity-100' : 'opacity-0')}
            />
          ))}
        </div>
        <svg
          viewBox="0 0 40 40"
          aria-hidden="true"
          className="absolute -bottom-6 -right-3 size-20 fill-accent drop-shadow-sm"
        >
          <path d="M20 0c1.8 10.5 9.5 18.2 20 20-10.5 1.8-18.2 9.5-20 20-1.8-10.5-9.5-18.2-20-20C10.5 18.2 18.2 10.5 20 0Z" />
        </svg>
      </div>

      <div className="flex flex-col">
        {items.map((item, i) => {
          const isOpen = i === open
          return (
            <div key={item.title} className="border-b">
              <h3>
                <button
                  type="button"
                  id={`${uid}-h-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-p-${i}`}
                  onClick={() => setOpen(i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-bold text-primary md:text-xl"
                >
                  {item.title}
                  <span
                    className={cn(
                      'inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors',
                      isOpen ? 'bg-accent text-accent-foreground' : 'bg-secondary text-primary',
                    )}
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                  </span>
                </button>
              </h3>
              <div
                id={`${uid}-p-${i}`}
                role="region"
                aria-labelledby={`${uid}-h-${i}`}
                hidden={!isOpen}
                className="flex flex-col gap-4 pb-6"
              >
                <p className="max-w-md leading-relaxed text-muted-foreground">{item.text}</p>
                <div className="flex flex-wrap gap-6 text-sm font-bold">
                  <Link href="/#quote" className="text-primary underline decoration-accent decoration-2 underline-offset-[6px]">
                    Request a quote
                  </Link>
                  <Link href={item.href} className="text-teal hover:underline hover:underline-offset-4">
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <span className="sr-only" aria-live="polite">
        {active.title} selected
      </span>
    </div>
  )
}
