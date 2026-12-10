import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import GalleryPage from './components/GalleryPage.jsx'
import ShowDetail from './components/ShowDetail.jsx'
import Footer from './components/Footer.jsx'
import { fetchJson } from './utils.js'

function App() {
  // all the search state lives here so the form and the summary can both use it
  const [query, setQuery] = useState('office') // what's typed in the box
  const [searchTerm, setSearchTerm] = useState('office') // what was actually searched
  const [results, setResults] = useState([])
  const [status, setStatus] = useState('loading') // loading, success, error, or empty
  const [error, setError] = useState('')

  // runs on first load and every time a new search is submitted
  useEffect(() => {
    if (!searchTerm) {
      setResults([])
      setStatus('empty')
      return
    }

    let ignore = false // so an old request can't overwrite a newer one
    setStatus('loading')

    fetchJson(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(searchTerm)}`)
      .then((data) => {
        if (ignore) return
        setResults(data.slice(0, 10).map((item) => item.show))
        setStatus('success')
      })
      .catch((err) => {
        if (ignore) return
        setError(err.message)
        setStatus('error')
      })

    return () => { ignore = true }
  }, [searchTerm])

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={
            <GalleryPage
              query={query}
              onQueryChange={setQuery}
              onSearch={() => setSearchTerm(query.trim())}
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
