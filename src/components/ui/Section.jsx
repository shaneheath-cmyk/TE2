import { cn } from '../../lib/utils.js'

export function Section({ id, className, containerClassName, children }) {
  return (
    <section id={id} className={cn('py-20 md:py-28', className)}>
      <div className={cn('mx-auto w-[min(1240px,calc(100%-40px))]', containerClassName)}>{children}</div>
    </section>
  )
}

export function Eyebrow({ children, light = false }) {
  return (
    <p className={cn('font-display text-xs font-semibold uppercase tracking-[0.24em]', light ? 'text-te-yellow' : 'text-te-red')}>
      {children}
    </p>
  )
}

export function SectionHeading({ eyebrow, title, description, light = false, className }) {
  return (
    <div className={cn('mb-12 max-w-2xl', className)}>
      {eyebrow ? <Eyebrow light={light}>{eyebrow}</Eyebrow> : null}
      <h2 className={cn('mt-3 font-display text-3xl font-semibold uppercase tracking-tight md:text-4xl', light ? 'text-white' : 'text-te-black')}>
        {title}
      </h2>
      {description ? <p className={cn('mt-4 text-base leading-relaxed', light ? 'text-white/75' : 'text-te-gray/80')}>{description}</p> : null}
    </div>
  )
}
