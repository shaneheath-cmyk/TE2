import { Link } from 'react-router-dom'
import logoPrimary from '../../assets/brand/logo-primary.png'
import logoMark from '../../assets/brand/logo-mark.png'
import { cn } from '../../lib/utils.js'

export function LogoLockup({ className }) {
  return (
    <Link to="/" aria-label="Tablelands Explosives.2 home" className={cn('block', className)}>
      <img src={logoPrimary} alt="Tablelands Explosives.2" className="h-10 w-auto md:h-12" />
    </Link>
  )
}

export function LogoMark({ className }) {
  return <img src={logoMark} alt="" aria-hidden="true" className={cn('h-10 w-10', className)} />
}
