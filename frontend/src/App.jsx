import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [health, setHealth] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('http://localhost:8080/api/health')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        return response.json()
      })
      .then((data) => setHealth(data))
      .catch((requestError) => setError(requestError.message))
  }, [])

  return (
    <main>
      <h1>Student LMS</h1>
      <section>
        <h2>Backend health</h2>
        {health && <p>Status: {health.status}</p>}
        {error && <p role="alert">Could not reach backend: {error}</p>}
        {!health && !error && <p>Checking backend...</p>}
      </section>
    </main>
  )
}

export default App
