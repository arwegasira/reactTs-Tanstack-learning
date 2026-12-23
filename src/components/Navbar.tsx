import { Link, linkOptions } from '@tanstack/react-router'
import { ThemeToggle } from '@/components/ThemeToggle'

const navItems = linkOptions([
  { to: '/meals', label: 'Meals' },
  { to: '/drinks', label: 'Drinks' },
])

export function Navbar() {
  return (
    <header className='border-b border-border bg-background'>
      <nav
        aria-label='Main'
        className='mx-auto flex max-w-5xl items-center gap-6 px-4 py-3'
      >
        <span className='font-semibold text-foreground'>Meals & Drinks</span>
        <ul className='flex items-center gap-1'>
          {navItems.map(({ label, ...option }) => (
            <li key={option.to}>
              <Link
                {...option}
                className='rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground'
                activeProps={{ className: 'bg-accent text-accent-foreground' }}
                inactiveProps={{ className: 'text-muted-foreground' }}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  )
}
