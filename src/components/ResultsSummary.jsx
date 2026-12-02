function ResultsSummary({ term, count }) {
  return (
    <p className="summary">
      Showing {count} result{count === 1 ? '' : 's'} for "{term}"
    </p>
  )
}

export default ResultsSummary
