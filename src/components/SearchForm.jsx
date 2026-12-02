function SearchForm({ value, onChange, onSubmit }) {
  function handleSubmit(e) {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label htmlFor="search">Search shows: </label>
      <input
        id="search"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. friends"
      />
      <button type="submit">Search</button>
    </form>
  )
}

export default SearchForm
