import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ShowInfo from './ShowInfo.jsx'
import CastList from './CastList.jsx'
import { getCast } from '../utils.js'

function ShowCard({ show }) {
  const [cast, setCast] = useState([])
  const [castStatus, setCastStatus] = useState('loading')
  const [castError, setCastError] = useState('')

  useEffect(() => {
    let ignore = false
    setCastStatus('loading')

    getCast(show.id)
      .then((data) => {
        if (ignore) return
        setCast(data)
        setCastStatus('success')
      })
      .catch((err) => {
        if (ignore) return
        setCastError(err.message)
        setCastStatus('error')
      })

    return () => {
      ignore = true
    }
  }, [show.id])

  return (
    <article className="show-card">
      <h2>
        <Link to={`/shows/${show.id}`}>{show.name}</Link>
      </h2>
      <ShowInfo show={show} />
      <h3>Main cast</h3>
      <CastList cast={cast} status={castStatus} error={castError} limit={5} />
      <a href={show.url} target="_blank" rel="noreferrer">View on TVmaze</a>
    </article>
  )
}

export default ShowCard
