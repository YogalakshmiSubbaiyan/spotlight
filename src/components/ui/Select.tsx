import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import type { SelectOption } from '../../types/event'

interface SelectProps<T extends string> {
  label: string
  value: T
  options: SelectOption<T>[]
  onChange: (value: T) => void
  className?: string
}

export function Select<T extends string>({
  label,
  value,
  options,
  onChange,
  className = '',
}: SelectProps<T>) {
  const [open, setOpen] = useState(false)
  const [highlightIndex, setHighlightIndex] = useState(0)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const labelId = useId()
  const listboxId = useId()

  const selectedLabel = options.find((o) => o.value === value)?.label ?? value

  const close = useCallback(() => {
    setOpen(false)
    buttonRef.current?.focus()
  }, [])

  const selectOption = useCallback(
    (index: number) => {
      const option = options[index]
      if (option) {
        onChange(option.value)
        close()
      }
    },
    [options, onChange, close],
  )

  useEffect(() => {
    if (open) {
      const currentIndex = options.findIndex((o) => o.value === value)
      setHighlightIndex(currentIndex >= 0 ? currentIndex : 0)
    }
  }, [open, options, value])

  useEffect(() => {
    if (!open) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        !buttonRef.current?.contains(event.target as Node) &&
        !listRef.current?.contains(event.target as Node)
      ) {
        close()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open, close])

  const handleKeyDown = (event: KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        if (!open) {
          setOpen(true)
        } else {
          setHighlightIndex((i) => (i + 1) % options.length)
        }
        break
      case 'ArrowUp':
        event.preventDefault()
        if (!open) {
          setOpen(true)
        } else {
          setHighlightIndex((i) => (i - 1 + options.length) % options.length)
        }
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (open) {
          selectOption(highlightIndex)
        } else {
          setOpen(true)
        }
        break
      case 'Escape':
        event.preventDefault()
        close()
        break
      case 'Home':
        if (open) {
          event.preventDefault()
          setHighlightIndex(0)
        }
        break
      case 'End':
        if (open) {
          event.preventDefault()
          setHighlightIndex(options.length - 1)
        }
        break
    }
  }

  return (
    <div className={`relative ${className}`}>
      <span id={labelId} className="mb-1.5 block text-sm font-medium text-text">
        {label}
      </span>
      <button
        ref={buttonRef}
        type="button"
        role="combobox"
        aria-labelledby={labelId}
        aria-controls={listboxId}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className="flex w-full min-w-[160px] items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-left text-sm text-text shadow-sm transition hover:border-spotlight-500 focus:border-spotlight-500 focus:outline-none focus:ring-2 focus:ring-spotlight-500/20"
      >
        <span>{selectedLabel}</span>
        <svg
          className={`h-4 w-4 shrink-0 text-text-muted transition ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-border bg-surface py-1 shadow-lg"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value
            const isHighlighted = index === highlightIndex

            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                id={`${listboxId}-option-${index}`}
                onMouseEnter={() => setHighlightIndex(index)}
                onClick={() => selectOption(index)}
                className={`cursor-pointer px-3 py-2 text-sm transition ${
                  isHighlighted
                    ? 'bg-spotlight-50 text-spotlight-700'
                    : 'text-text hover:bg-slate-50'
                } ${isSelected ? 'font-medium' : ''}`}
              >
                {option.label}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
