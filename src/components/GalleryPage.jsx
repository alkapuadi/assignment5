import SearchForm from './SearchForm.jsx'
import ResultsSummary from './ResultsSummary.jsx'
import ShowList from './ShowList.jsx'

function GalleryPage({ query, onQueryChange, onSearch, searchTerm, results, status, error }) {
  let content
  if (status === 'loading') {
    content = <p className="message">Loading shows...</p>
  } else if (status === 'error') {
    content = <p className="message error">Something went wrong: {error}</p>
  } else if (status === 'empty') {
    content = <p className="message">Please type a show title or keyword to search.</p>
  } else if (results.length === 0) {
    content = <p className="message">No shows found for "{searchTerm}". Try another search.</p>
  } else {
    content = <ShowList shows={results} />
  }

  return (
    <main>
      <h1>TV Show Gallery</h1>
      <SearchForm value={query} onChange={onQueryChange} onSubmit={onSearch} />
      {status === 'success' && <ResultsSummary term={searchTerm} count={results.length} />}
      {content}
    </main>
  )
}

export default GalleryPage
