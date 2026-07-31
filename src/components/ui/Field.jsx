import { cn } from '../../lib/utils.js'

export default function Field({ label, name, type = 'text', required, className, dark = false, as = 'input', children, ...props }) {
  const inputClasses = cn(
    'mt-2 w-full border px-3.5 py-3 text-sm outline-none transition-colors focus:border-te-red',
    dark ? 'border-white/25 bg-white/5 text-white placeholder:text-white/40' : 'border-black/20 bg-white text-te-black',
  )

  return (
    <label className={cn('block text-xs font-display font-semibold uppercase tracking-wide', dark ? 'text-white' : 'text-te-black', className)}>
      {label}
      {as === 'textarea' ? (
        <textarea id={name} name={name} required={required} className={cn(inputClasses, 'resize-y')} rows={4} {...props} />
      ) : as === 'select' ? (
        <select id={name} name={name} required={required} className={inputClasses} {...props}>
          {children}
        </select>
      ) : (
        <input id={name} name={name} type={type} required={required} className={inputClasses} {...props} />
      )}
    </label>
  )
}
