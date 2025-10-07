import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // Timer states
  const [seconds, setSeconds] = useState(25 * 60) // 25 minutes work
  const [isRunning, setIsRunning] = useState(false)
  const [mode, setMode] = useState('work') // 'work' or 'break'
  
  // Timer durations (in seconds)
  const workDuration = 25 * 60 // 25 minutes
  const breakDuration = 5 * 60 // 5 minutes

  // Format time as MM:SS
  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  // Handle timer completion
  const handleTimerComplete = () => {
    // Play completion sound
    const audio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==')
    audio.play().catch(e => console.log('Audio play failed:', e))
    
    // Switch mode
    if (mode === 'work') {
      setMode('break')
      setSeconds(breakDuration)
    } else {
      setMode('work')
      setSeconds(workDuration)
    }
    
    // Auto-start next session
    setIsRunning(true)
  }

  // Timer effect
  useEffect(() => {
    let intervalId = null

    if (isRunning && seconds > 0) {
      intervalId = setInterval(() => {
        setSeconds(prevSeconds => {
          if (prevSeconds <= 1) {
            handleTimerComplete()
            return 0
          }
          return prevSeconds - 1
        })
      }, 1000)
    }

    // Cleanup function
    return () => {
      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [isRunning, seconds, mode])

  // Control functions
  const startTimer = () => setIsRunning(true)
  const pauseTimer = () => setIsRunning(false)
  
  const resetTimer = () => {
    setIsRunning(false)
    setSeconds(mode === 'work' ? workDuration : breakDuration)
  }

  const switchMode = (newMode) => {
    setIsRunning(false)
    setMode(newMode)
    setSeconds(newMode === 'work' ? workDuration : breakDuration)
  }

  // Calculate progress percentage
  const progress = () => {
    const total = mode === 'work' ? workDuration : breakDuration
    return ((total - seconds) / total) * 100
  }

  return (
    <div className={`app ${mode}`}>
      <div className="container">
        <header className="header">
          <h1>🍅 Pomodoro Timer</h1>
          <p>Stay focused, stay productive</p>
        </header>

        <main className="main-content">
          {/* Mode Selector */}
          <div className="mode-selector">
            <button 
              className={`mode-btn ${mode === 'work' ? 'active' : ''}`}
              onClick={() => switchMode('work')}
              disabled={isRunning}
            >
              Work
            </button>
            <button 
              className={`mode-btn ${mode === 'break' ? 'active' : ''}`}
              onClick={() => switchMode('break')}
              disabled={isRunning}
            >
              Break
            </button>
          </div>

          {/* Timer Circle */}
          <div className="timer-container">
            <div className="timer-circle">
              <svg className="progress-ring" width="300" height="300">
                <circle
                  className="progress-ring-background"
                  strokeWidth="8"
                  fill="transparent"
                  r="140"
                  cx="150"
                  cy="150"
                />
                <circle
                  className="progress-ring-circle"
                  strokeWidth="8"
                  fill="transparent"
                  r="140"
                  cx="150"
                  cy="150"
                  strokeDasharray={880}
                  strokeDashoffset={880 - (880 * progress()) / 100}
                />
              </svg>
              <div className="timer-display">
                <div className="time">{formatTime(seconds)}</div>
                <div className="mode-indicator">
                  {mode === 'work' ? 'Time to Focus! 💪' : 'Time for a Break! ☕'}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="controls">
            {!isRunning ? (
              <button className="control-btn start" onClick={startTimer}>
                ▶ Start
              </button>
            ) : (
              <button className="control-btn pause" onClick={pauseTimer}>
                ⏸ Pause
              </button>
            )}
            <button className="control-btn reset" onClick={resetTimer}>
              🔄 Reset
            </button>
          </div>

          {/* Session Info */}
          <div className="session-info">
            <div className="info-card">
              <h3>Work Session</h3>
              <p>25 minutes</p>
            </div>
            <div className="info-card">
              <h3>Break Session</h3>
              <p>5 minutes</p>
            </div>
          </div>

          {/* Instructions */}
          <div className="instructions">
            <h3>How to Use:</h3>
            <ol>
              <li>Click <strong>Start</strong> to begin your work session</li>
              <li>Focus on your task for 25 minutes</li>
              <li>Take a 5-minute break when timer ends</li>
              <li>Repeat for maximum productivity!</li>
            </ol>
          </div>
        </main>

        <footer className="footer">
          <p>Built with React & Vite • Stay Productive! 🚀</p>
        </footer>
      </div>
    </div>
  )
}

export default App