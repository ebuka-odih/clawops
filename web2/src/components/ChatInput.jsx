import { useEffect, useState } from 'react'

export function ChatInput({ placeholders, value, onChange, onSubmit }) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPlaceholderIndex((index) => (index + 1) % placeholders.length)
    }, 2600)

    return () => window.clearInterval(timer)
  }, [placeholders.length])

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form className="chat-intake" onSubmit={handleSubmit}>
      <div className="input-frame">
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholders[placeholderIndex]}
          rows={4}
          aria-label="Describe your business or paste a URL"
        />
        <button className="btn btn-primary" type="submit" disabled={!value.trim()}>
          Analyze
        </button>
      </div>
      <p className="helper-text">No signup required. Try it first.</p>
    </form>
  )
}
