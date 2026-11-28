
import { useMemo, useState } from 'react'
import './App.css'

const modes = [
  { name: 'All', icon: '✨' },
  { name: 'Bike', icon: '🏍️' },
  { name: 'Auto', icon: '🛺' },
  { name: 'Cab', icon: '🚕' },
  { name: 'Bus', icon: '🚌' },
  { name: 'Metro', icon: '🚇' }
]

// Sample figures for the prototype only.
// Replace these with authorised live data integrations later.
const demoOptions = [
  {
    id: 1, provider: 'Rapido', mode: 'Bike', icon: '🏍️',
    fare: 68, pickup: 4, duration: 24, distance: 8.2,
    details: 'Bike taxi · Demo quote'
  },
  {
    id: 2, provider: 'Uber', mode: 'Bike', icon: '🏍️',
    fare: 75, pickup: 6, duration: 23, distance: 8.2,
    details: 'Bike ride · Demo quote'
  },
  {
    id: 3, provider: 'Rapido', mode: 'Auto', icon: '🛺',
    fare: 115, pickup: 5, duration: 29, distance: 8.2,
    details: 'Auto ride · Demo quote'
  },
  {
    id: 4, provider: 'Namma Yatri', mode: 'Auto', icon: '🛺',
    fare: 108, pickup: 7, duration: 30, distance: 8.2,
    details: 'Auto ride · Demo quote'
  },
  {
    id: 5, provider: 'Uber', mode: 'Auto', icon: '🛺',
    fare: 125, pickup: 4, duration: 28, distance: 8.2,
    details: 'Auto ride · Demo quote'
  },
  {
    id: 6, provider: 'Ola', mode: 'Auto', icon: '🛺',
    fare: 120, pickup: 8, duration: 31, distance: 8.2,
    details: 'Auto ride · Demo quote'
  },
  {
    id: 7, provider: 'Uber', mode: 'Cab', icon: '🚕',
    fare: 210, pickup: 6, duration: 25, distance: 8.2,
    details: 'Cab ride · Demo quote'
  },
  {
    id: 8, provider: 'Ola', mode: 'Cab', icon: '🚕',
    fare: 195, pickup: 9, duration: 27, distance: 8.2,
    details: 'Cab ride · Demo quote'
  },
  {
    id: 9, provider: 'BMTC', mode: 'Bus', icon: '🚌',
    fare: 25, pickup: 12, duration: 42, distance: 9.1,
    details: 'Public bus · Demo estimate'
  },
  {
    id: 10, provider: 'Namma Metro', mode: 'Metro', icon: '🚇',
    fare: 35, pickup: 9, duration: 22, distance: 7.8,
    details: 'Metro · Demo estimate'
  }
]

function App() {
  const [destination, setDestination] = useState('')
  const [message, setMessage] = useState('')
  const [listening, setListening] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [selectedMode, setSelectedMode] = useState('All')
  const [sortBy, setSortBy] = useState('recommended')
  const [selectedOption, setSelectedOption] = useState(null)

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setMessage('Voice input is not supported in this browser. Please type your destination.')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'en-IN'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onstart = () => {
      setListening(true)
      setMessage('Listening... Please say your destination.')
    }

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript
      setDestination(spokenText)
      setMessage(`I heard: "${spokenText}". Please check the destination.`)
    }

    recognition.onerror = () => {
      setMessage('I could not hear that clearly. Please try again or type instead.')
    }

    recognition.onend = () => {
      setListening(false)
    }

    recognition.start()
  }

  function findRoutes(event) {
    event.preventDefault()

    if (!destination.trim()) {
      setMessage('Please enter or speak your destination first.')
      return
    }

    setShowResults(true)
    setSelectedMode('All')
    setSortBy('recommended')
    setSelectedOption(null)
    setMessage('')
  }

  const visibleOptions = useMemo(() => {
    let results = demoOptions.filter(option =>
      selectedMode === 'All' || option.mode === selectedMode
    )

    if (sortBy === 'cheapest') {
      results = [...results].sort((a, b) => a.fare - b.fare)
    } else if (sortBy === 'pickup') {
      results = [...results].sort((a, b) => a.pickup - b.pickup)
    } else if (sortBy === 'duration') {
      results = [...results].sort((a, b) => a.duration - b.duration)
    }

    return results
  }, [selectedMode, sortBy])

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">RAAHI <span>✦</span></div>
        <p>Your journey, made simpler.</p>
      </nav>

      <main className="hero">
        <div className="tag">YOUR AI-POWERED TRAVEL COMPANION</div>

        <h1>
          Every journey<br />
          begins with <span>RAAHI.</span>
        </h1>

        <p className="description">
          One destination. Multiple ways to get there.
          Compare your travel options in one place.
        </p>

        <form className="search-box" onSubmit={findRoutes}>
          <input
            value={destination}
            onChange={event => setDestination(event.target.value)}
            placeholder="Where would you like to go?"
            aria-label="Enter your destination"
          />
          <button type="submit">Compare Routes →</button>
        </form>

        <button
          className="voice-button"
          onClick={startListening}
          disabled={listening}
        >
          🎙 {listening ? 'Listening...' : 'Speak your destination'}
        </button>

        <p className="hint">Just speak. RAAHI will help you explore your options.</p>

        {message && <p className="status-message">{message}</p>}
      </main>

      {showResults && (
        <section className="compare-section">
          <div className="tag">RAAHI SMART COMPARE · BENGALURU DEMO</div>
          <h2>Compare all your travel options</h2>

          <p className="route-destination">
            Your destination: <strong>{destination}</strong>
          </p>

          <div className="demo-warning">
            <strong>Prototype data:</strong> All fares, pickup times and journey
            durations below are sample estimates, not live provider quotes.
            Actual values may vary by location, traffic and availability.
          </div>

          <h3 className="section-heading">1. Choose a travel mode</h3>

          <div className="mode-grid">
            {modes.map(mode => (
              <button
                key={mode.name}
                className={`mode-button ${selectedMode === mode.name ? 'active' : ''}`}
                onClick={() => {
                  setSelectedMode(mode.name)
                  setSelectedOption(null)
                }}
              >
                <span>{mode.icon}</span>
                {mode.name}
              </button>
            ))}
          </div>

          <div className="results-heading">
            <div>
              <h3 className="section-heading">2. Available demo options</h3>
              <p className="results-count">
                Showing {visibleOptions.length} sample options
              </p>
            </div>

            <label className="sort-control">
              Sort by
              <select
                value={sortBy}
                onChange={event => setSortBy(event.target.value)}
              >
                <option value="recommended">Recommended</option>
                <option value="cheapest">Lowest fare</option>
                <option value="pickup">Fastest pickup</option>
                <option value="duration">Shortest journey</option>
              </select>
            </label>
          </div>

          <div className="comparison-grid">
            {visibleOptions.map(option => (
              <article
                className={`comparison-card ${selectedOption === option.id ? 'selected' : ''}`}
                key={option.id}
              >
                <div className="option-top">
                  <span className="option-icon">{option.icon}</span>
                  <div>
                    <h3>{option.provider}</h3>
                    <p>{option.details}</p>
                  </div>
                </div>

                <div className="fare">
                  ₹{option.fare}
                  <span> estimated fare</span>
                </div>

                <div className="metrics">
                  <div>
                    <span>🕒</span>
                    <strong>{option.pickup} min</strong>
                    <small>Pickup / wait</small>
                  </div>
                  <div>
                    <span>⏱️</span>
                    <strong>{option.duration} min</strong>
                    <small>Journey time</small>
                  </div>
                  <div>
                    <span>📍</span>
                    <strong>{option.distance} km</strong>
                    <small>Distance</small>
                  </div>
                </div>

                <button
                  className="details-button"
                  onClick={() => setSelectedOption(
                    selectedOption === option.id ? null : option.id
                  )}
                >
                  {selectedOption === option.id ? 'Hide details' : 'View comparison details'}
                </button>

                {selectedOption === option.id && (
                  <div className="option-details">
                    <p><strong>Mode:</strong> {option.mode}</p>
                    <p><strong>Provider:</strong> {option.provider}</p>
                    <p><strong>Fare:</strong> Sample estimate only</p>
                    <p><strong>Availability:</strong> Not checked live</p>
                  </div>
                )}
              </article>
            ))}
          </div>

          <section className="safety-section">
            <div className="safety-title">
              <span>🛡️</span>
              <div>
                <h2>Travel Safety Checklist</h2>
                <p>Important checks before starting a ride</p>
              </div>
            </div>

            <div className="safety-grid">
              <div className="safety-card">
                <span>👤</span>
                <h3>Check driver details</h3>
                <p>Confirm that the driver's name and photo match the details shown in the official provider app.</p>
              </div>

              <div className="safety-card">
                <span>🔢</span>
                <h3>Verify the vehicle</h3>
                <p>Check that the vehicle registration number matches the booking details before entering.</p>
              </div>

              <div className="safety-card">
                <span>📲</span>
                <h3>Share trip details</h3>
                <p>Where available, use the provider's trip-sharing feature so a trusted person knows your journey details.</p>
              </div>

              <div className="safety-card">
                <span>☎️</span>
                <h3>Know your support options</h3>
                <p>Check the provider app for its official help and emergency-support options before travelling.</p>
              </div>
            </div>

            <p className="safety-disclaimer">
              Safety reminder: These are general checks, not a driver background
              check or a safety guarantee by RAAHI. Always verify details through
              the official provider.
            </p>
          </section>
        </section>
      )}

      <section className="features">
        <div className="feature-card">
          <span>🚌</span>
          <h3>Smart Routes</h3>
          <p>Explore different ways to reach your destination.</p>
        </div>

        <div className="feature-card">
          <span>🤝</span>
          <h3>RAAHI Share</h3>
          <p>Discover the idea of sharing journeys along similar routes.</p>
        </div>

        <div className="feature-card">
          <span>🌐</span>
          <h3>Speak Your Language</h3>
          <p>Voice-first assistance for easier communication.</p>
        </div>

        <div className="feature-card">
          <span>💚</span>
          <h3>Accessible Travel</h3>
          <p>Simple controls and voice input for different users, including elderly travellers.</p>
        </div>
      </section>

      <footer>
        Made for easier journeys. Made with RAAHI.
      </footer>
    </div>
  )
}

export default App
