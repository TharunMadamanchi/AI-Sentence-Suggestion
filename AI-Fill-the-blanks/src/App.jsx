import { useState, useEffect, useRef } from 'react'
import './App.css'
import Gemini from './api/Gemini'

function App() {
  const [inputText, setInputText] = useState('')
  const [suggestedText, setSuggestedText] = useState('')
  const [loading, setLoading] = useState(false)
  const debounceTimer = useRef(null)

  useEffect(() => {
    if (!inputText.trim()) {
      setSuggestedText('')
      return
    }

    clearTimeout(debounceTimer.current)
    setLoading(true)

    debounceTimer.current = setTimeout(async () => {
      try {
        const gemini = new Gemini()
        const content = await gemini.generateContent({ message: inputText })
        setSuggestedText(content || '')
      } catch (error) {
        console.error('Error fetching suggestion:', error)
      } finally {
        setLoading(false)
      }
    }, 1000) // 1 second debounce
  }, [inputText])

  const handleChange = (e) => {
    setInputText(e.target.value)
    setSuggestedText('') // Clear suggestion while typing
  }

  const applySuggestion = () => {
    setInputText((prev) => prev + ' ' + suggestedText)
    setSuggestedText('')
  }

  return (
    <div className="app-container">
      <h1>AI Sentence Completer</h1>
      <textarea
        className="input-box"
        placeholder="Start typing..."
        value={inputText}
        onChange={handleChange}
      />
      {loading && <div className="loading">Thinking...</div>}
      {!loading && suggestedText && (
        <div className="suggestion-box">
          <strong>AI Suggestion:</strong> {suggestedText}
          <button className="apply-btn" onClick={applySuggestion}>
            Apply
          </button>
        </div>
      )}
    </div>
  )
}

export default App
