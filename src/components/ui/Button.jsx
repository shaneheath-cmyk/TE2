import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils.js'

const VARIANTS = {
  primary: 'bg-te-red text-white hover:bg-te-red/90 border border-te-red',
  dark: 'bg-te-black text-white hover:bg-te-black/85 border border-te-black',
  outline: 'bg-transparent text-te-black border border-te-black hover:bg-te-black hover:text-white',
  ghost: 'bg-transparent text-white border border-white/60 hover:bg-white/10',
}

export default function Button({ to, href, variant = 'primary', className, children, ...props }) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wide transition-colors',
    VARIANTS[variant],
    className,
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
