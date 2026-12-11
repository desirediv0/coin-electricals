'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Building,
  Check,
  Clock,
  Factory,
  Globe,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Store,
} from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { ease } from '@/components/motion/ease'
import { StaggerGroup, StaggerItem } from '@/components/motion/Stagger'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { categories } from '@/data/categories'
import { mailtoLink, site, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

const enquiryTypes = ['Product enquiry', 'Dealership', 'OEM & Private label', 'Support'] as const
type EnquiryType = (typeof enquiryTypes)[number]

type Values = {
  name: string
  phone: string
  email: string
  type: EnquiryType
  product: string
  message: string
}
type Errors = Partial<Record<keyof Values, string>>

const empty: Values = {
  name: '',
  phone: '',
  email: '',
  type: 'Product enquiry',
  product: '',
  message: '',
}

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[+\d][\d\s-]{7,}$/.test(v.phone.trim())) e.phone = 'Enter a valid phone number.'
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'That email doesn’t look right.'
  if (v.message.trim().length < 10) e.message = 'Tell us a little more (10+ characters).'
  return e
}

function compose(v: Values) {
  return [
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    ...(v.email ? [`Email: ${v.email}`] : []),
    `Enquiry type: ${v.type}`,
    ...(v.product ? [`Product of interest: ${v.product}`] : []),
    '',
    v.message,
  ].join('\n')
}

const audiences: { icon: typeof Store; title: string; copy: string; type: EnquiryType }[] = [
  {
    icon: Store,
    title: 'Dealers',
    copy: 'Dealer pricing, the full catalogue and support from our sales team.',
    type: 'Dealership',
  },
  {
    icon: Building,
    title: 'Architects & builders',
    copy: 'Project quantities, finishes and Atrio lighting layouts for your sites.',
    type: 'Product enquiry',
  },
  {
    icon: Factory,
    title: 'OEM & private label',
    copy: 'Switches, sockets and lighting made at our Delhi plant under your brand.',
    type: 'OEM & Private label',
  },
]

export function ContactSection() {
  const reduce = useReducedMotion()
  const formRef = useRef<HTMLDivElement>(null)
  const [values, setValues] = useState<Values>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('sending')
    setTimeout(() => {
      window.location.href = mailtoLink(`${values.type} — ${values.name}`, compose(values))
      setStatus('sent')
    }, 700)
  }

  function pick(type: EnquiryType) {
    setValues((v) => ({ ...v, type }))
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <section className="container-page grid grid-cols-1 gap-8 py-12 md:py-16 lg:grid-cols-[1.35fr_1fr]">
        <div
          ref={formRef}
          className="min-w-0 scroll-mt-24 rounded-xl border border-line bg-soft p-5 sm:p-6 md:p-9"
        >
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div
                key="sent"
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease }}
                className="flex min-h-96 flex-col items-center justify-center text-center"
              >
                <motion.span
                  initial={reduce ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
                  className="grid size-16 place-items-center rounded-full bg-coin text-white"
                >
                  <Check className="size-8" strokeWidth={3} />
                </motion.span>
                <h2 className="mt-6 text-4xl font-bold">Your email is ready.</h2>
                <p className="mt-2 max-w-sm text-sm text-body">
                  We opened your email app with everything filled in — just press send. Prefer
                  WhatsApp? Send the same message there.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappLink(compose(values))}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[13px] font-semibold text-white hover:bg-coin"
                  >
                    <MessageCircle className="size-4" /> Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setValues(empty)
                      setStatus('idle')
                    }}
                    className="h-12 rounded-full border border-ink/15 px-6 text-[13px] font-semibold hover:border-ink"
                  >
                    New enquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h2 className="text-4xl font-bold">Send an enquiry</h2>
                <p className="mt-1 text-sm text-body">We reply within one working day.</p>

                <fieldset className="mt-6">
                  <legend className="mb-2 text-xs font-semibold text-body">Enquiry type</legend>
                  <div className="flex flex-wrap gap-1.5">
                    {enquiryTypes.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => set('type')(t)}
                        aria-pressed={values.type === t}
                        className={cn(
                          'relative rounded-full border px-4 py-2 text-xs font-semibold transition-colors',
                          values.type === t
                            ? 'border-transparent text-white'
                            : 'border-line bg-white text-body hover:text-ink',
                        )}
                      >
                        {values.type === t && (
                          <motion.span
                            layoutId="enquiry-type"
                            className="absolute inset-0 rounded-full bg-coin"
                            transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                          />
                        )}
                        <span className="relative">{t}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Your name"
                    name="name"
                    value={values.name}
                    onChange={set('name')}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <Field
                    label="Phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={set('phone')}
                    error={errors.phone}
                    autoComplete="tel"
                  />
                  <Field
                    label="Email (optional)"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={set('email')}
                    error={errors.email}
                    autoComplete="email"
                  />
                  <div className="relative">
                    <select
                      id="product"
                      value={values.product}
                      onChange={(e) => set('product')(e.target.value)}
                      className="peer h-14 w-full appearance-none rounded-lg border border-line bg-white px-4 pt-4 text-sm transition-all outline-none focus:border-coin focus:ring-4 focus:ring-coin/10"
                    >
                      <option value="">Any / not sure</option>
                      {categories.map((c) => (
                        <optgroup key={c.slug} label={c.name}>
                          {c.groups.map((g) => (
                            <option key={g} value={`${c.shortName} — ${g}`}>
                              {g}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <label
                      htmlFor="product"
                      className="pointer-events-none absolute top-2 left-4 text-[10px] font-semibold text-muted"
                    >
                      Product of interest
                    </label>
                  </div>
                  <Field
                    label="Message"
                    name="message"
                    value={values.message}
                    onChange={set('message')}
                    error={errors.message}
                    multiline
                    className="sm:col-span-2"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-coin px-7 text-[13px] font-semibold text-white shadow-[0_10px_30px_-10px_rgb(227_30_36/0.6)] transition-colors hover:bg-coin-dark disabled:opacity-80"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="size-4 animate-spin" /> Preparing…
                      </>
                    ) : (
                      <>
                        Send enquiry
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                  <a
                    href={whatsappLink(
                      values.message
                        ? compose(values)
                        : 'Hello Coin Electricals, I have an enquiry.',
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/15 px-6 text-[13px] font-semibold hover:border-ink"
                  >
                    <MessageCircle className="size-4" /> Send on WhatsApp
                  </a>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-line bg-white p-6 md:p-8">
            <p className="eyebrow text-[9px] text-coin">Head office & plant</p>
            <h2 className="mt-2 text-3xl leading-none font-bold">{site.legalName}</h2>
            <ul className="mt-6 divide-y divide-line text-sm">
              <InfoRow icon={MapPin}>
                <address className="not-italic">{site.address.join(', ')}</address>
              </InfoRow>
              <InfoRow icon={Phone}>
                <a href={site.phoneHref} className="font-medium hover:text-coin">
                  {site.phoneDisplay}
                </a>
              </InfoRow>
              <InfoRow icon={Mail}>
                <a href={`mailto:${site.email}`} className="font-medium hover:text-coin">
                  {site.email}
                </a>
              </InfoRow>
              <InfoRow icon={Globe}>
                <a href={site.url} className="font-medium hover:text-coin">
                  www.coinelectrical.com
                </a>
              </InfoRow>
              <InfoRow icon={Clock}>
                <span className="text-body">Mon – Sat · call to confirm timings</span>
              </InfoRow>
            </ul>
            <div className="mt-6 flex gap-2">
              {(
                [
                  ['Facebook', site.social.facebook],
                  ['LinkedIn', site.social.linkedin],
                  ['X', site.social.twitter],
                ] as const
              ).map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-body transition-all hover:-translate-y-0.5 hover:border-coin hover:text-coin"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="border-t border-line bg-soft py-12 md:py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Who we work with" title="Built for" muted="partners." />
          <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-3">
            {audiences.map(({ icon: Icon, title, copy, type }) => (
              <StaggerItem key={title}>
                <button
                  type="button"
                  onClick={() => pick(type)}
                  className="group flex h-full w-full flex-col rounded-xl border border-line bg-white p-7 text-left transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="grid size-11 place-items-center rounded-lg bg-coin/10 text-coin transition-colors group-hover:bg-coin group-hover:text-white">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-8 text-3xl font-bold">{title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-body">{copy}</p>
                  <span className="mt-6 flex items-center gap-2 border-t border-line pt-4 text-xs font-semibold group-hover:text-coin">
                    Start a {type.toLowerCase()}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  )
}

type FieldProps = {
  label: string
  name: keyof Values
  value: string
  onChange: (value: string) => void
  error?: string
  type?: string
  autoComplete?: string
  multiline?: boolean
  className?: string
}

/** Input with a floating label and inline error. */
function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
  multiline,
  className,
}: FieldProps) {
  const shared = cn(
    'peer w-full rounded-lg border bg-white px-4 pt-5 pb-2 text-sm transition-all outline-none placeholder:text-transparent focus:ring-4',
    error ? 'border-coin focus:ring-coin/15' : 'border-line focus:border-coin focus:ring-coin/10',
  )
  const props = {
    id: name,
    name,
    value,
    placeholder: label,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${name}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(e.target.value),
  }
  return (
    <div className={cn('relative', className)}>
      {multiline ? (
        <textarea {...props} rows={5} className={cn(shared, 'resize-none')} />
      ) : (
        <input {...props} type={type} autoComplete={autoComplete} className={cn(shared, 'h-14')} />
      )}
      <label
        htmlFor={name}
        className="pointer-events-none absolute top-2 left-4 text-[10px] font-semibold text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:text-coin"
      >
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${name}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-xs font-medium text-coin"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function InfoRow({ icon: Icon, children }: { icon: typeof Phone; children: React.ReactNode }) {
  return (
    <li className="flex gap-3 py-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-coin" />
      {children}
    </li>
  )
}
