function CastList({ cast, status, error, limit, showCharacters = false }) {
  if (status === 'loading') return <p className="small">Loading cast...</p>
  if (status === 'error') return <p className="small error">Cast unavailable: {error}</p>
  if (cast.length === 0) return <p className="small">No cast information available.</p>

  return (
    <ul className="cast-list">
      {cast.slice(0, limit).map((member) => (
        <li key={`${member.person.id}-${member.character.id}`}>
          {member.person.name}
          {showCharacters && <> as {member.character.name || 'Unknown character'}</>}
        </li>
      ))}
    </ul>
  )
}

export default CastList
