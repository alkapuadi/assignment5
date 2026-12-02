import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import GalleryPage from './components/GalleryPage.jsx'
import ShowDetail from './components/ShowDetail.jsx'
import Footer from './components/Footer.jsx'
import { fetchJson } from './utils.js'

const DEFAULT_SEARCH = 'office'

function App() {
  // text currently typed in the input
  const [query, setQuery] = useState(DEFAULT_SEARCH)
  // the term that was actually submitted (drives the fetch)
  const [searchTerm, setSearchTerm] = useState(DEFAULT_SEARCH)
  const [results, setResults] = useState([])
  // 'loading' | 'success' | 'error' | 'empty'
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!searchTerm) return
    let ignore = false

    setStatus('loading')
    setError('')

    fetchJson(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(searchTerm)}`)
      .then((data) => {
        if (ignore) return
        setResults(data.slice(0, 10).map((item) => item.show))
        setStatus('success')
      })
      .catch((err) => {
        if (ignore) return
        setResults([])
        setError(err.message)
        setStatus('error')
      })

    return () => {
      ignore = true
    }
  }, [searchTerm])

  function handleSearch() {
    const trimmed = query.trim()
    if (!trimmed) {
      setSearchTerm('')
      setResults([])
      setStatus('empty')
      return
    }
    setSearchTerm(trimmed)
  }

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={
            <GalleryPage
              query={query}
              onQueryChange={setQuery}
              onSearch={handleSearch}
              searchTerm={searchTerm}
              results={results}
              status={status}
              error={error}
            />
          }
        />
        <Route path="/shows/:id" element={<ShowDetail />} />
        <Route path="*" element={<p className="message">Page not found.</p>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
