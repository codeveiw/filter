import { useRef, type ChangeEvent } from 'react'
import { MdSearch, MdClose } from 'react-icons/md'

// ─── Types ────────────────────────────────────────────────────────────────────

interface SearchInputProps {
  value:        string
  onChange:     (value: string) => void
  placeholder?: string
  className?:   string
  autoFocus?:   boolean
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * SearchInput — search field with clear button.
 *
 * Uncontrolled internally but externally controlled via value/onChange.
 * The clear button (×) appears only when there's text.
 *
 * Designed to work with useDebounce:
 * @example
 * const [query, setQuery] = useState('')
 * const debouncedQuery = useDebounce(query, 300)
 *
 * <SearchInput
 *   value={query}
 *   onChange={setQuery}
 *   placeholder="Search by name or phone…"
 * />
 */
export function SearchInput({
  value,
  onChange,
  placeholder = 'Search…',
  className   = '',
  autoFocus   = false,
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  const handleClear = () => {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <div
      className={[
        'relative flex items-center',
        'bg-white dark:bg-slate-800',
        'border border-slate-200 dark:border-slate-700',
        'rounded-2xl',
        'focus-within:ring-2 focus-within:ring-primary-500/30',
        'focus-within:border-primary-500 dark:focus-within:border-primary-400',
        'transition-all duration-150',
        className,
      ].join(' ')}
    >
      {/* Search icon */}
      <MdSearch className="absolute left-3 text-xl text-slate-400 dark:text-slate-500 pointer-events-none" />

      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        className="
          w-full h-11 pl-10 pr-10
          bg-transparent text-sm
          text-slate-900 dark:text-white
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          outline-none rounded-2xl
          [&::-webkit-search-cancel-button]:hidden
        "
      />

      {/* Clear button — only when there's a value */}
      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="
            absolute right-2
            w-7 h-7 rounded-xl
            flex items-center justify-center
            text-slate-400 dark:text-slate-500
            hover:text-slate-600 dark:hover:text-slate-300
            hover:bg-slate-100 dark:hover:bg-slate-700
            transition-colors duration-150
            active:scale-90
          "
        >
          <MdClose className="text-lg" />
        </button>
      )}
    </div>
  )
}
