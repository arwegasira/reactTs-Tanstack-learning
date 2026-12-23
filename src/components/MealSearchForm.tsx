import type { FormEvent } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { Search } from 'lucide-react'

type MealSearchFormProps = {
  searchTerm: string
}

export function MealSearchForm({ searchTerm }: MealSearchFormProps) {
  const navigate = useNavigate()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('s')
    const s = typeof value === 'string' ? value.trim() : ''
    navigate({ to: '/meals', search: { s: s || undefined } })
  }

  return (
    <form
      role='search'
      onSubmit={handleSubmit}
      className='my-4 flex items-center gap-2'
    >
      <div className='relative max-w-sm flex-1'>
        <Search
          aria-hidden='true'
          className='pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground'
        />
        {/* The key resets the input when the URL changes (Clear, back/forward). */}
        <input
          key={searchTerm}
          type='search'
          name='s'
          defaultValue={searchTerm}
          aria-label='Search meals by name'
          placeholder='Search meals by name…'
          className='w-full rounded-md border border-input bg-background py-1.5 pr-3 pl-9 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'
        />
      </div>
      <button
        type='submit'
        className='rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90'
      >
        Search
      </button>
      {searchTerm && (
        <Link
          to='/meals'
          className='rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground'
        >
          Clear
        </Link>
      )}
    </form>
  )
}
