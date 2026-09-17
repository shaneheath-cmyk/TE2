import { cn } from '../../lib/utils.js'

export function Card({ className, children }) {
  return <div className={cn('border border-black/10 bg-white p-7', className)}>{children}</div>
}

export function DarkCard({ className, children }) {
  return <div className={cn('border border-white/10 bg-te-gray p-7 text-white', className)}>{children}</div>
}
