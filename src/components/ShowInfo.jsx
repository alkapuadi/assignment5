import { stripHtml, shorten, formatDate, formatTimestamp, formatGenres, formatRating } from '../utils.js'

// Fields shared by the card and the detail page
function ShowInfo({ show, fullSummary = false }) {
  const summary = stripHtml(show.summary)
  return (
    <>
      {show.image ? (
        <img className="poster" src={show.image.medium} alt={`Poster for ${show.name}`} />
      ) : (
        <div className="poster no-image">No image available</div>
      )}
      <p>{fullSummary ? summary : shorten(summary)}</p>
      <p><strong>Premiered:</strong> {formatDate(show.premiered)}</p>
      <p><strong>Last updated:</strong> {formatTimestamp(show.updated)}</p>
      <p><strong>Genres:</strong> {formatGenres(show.genres)}</p>
      <p><strong>Rating:</strong> {formatRating(show.rating)}</p>
    </>
  )
}

export default ShowInfo
