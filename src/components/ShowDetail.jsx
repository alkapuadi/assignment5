import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ShowInfo from './ShowInfo.jsx'
import CastList from './CastList.jsx'
import { fetchJson, getCast, orFallback } from '../utils.js'

function ShowDetail() {
  const { id } = useParams()
  const [show, setShow] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [cast, setCast] = useState([])
  const [castStatus, setCastStatus] = useState('loading')
  const [castError, setCastError] = useState('')

  useEffect(() => {
    let ignore = false

    if (!/^\d+$/.test(id)) {
      setStatus('error')
      setError(`"${id}" is not a valid show ID.`)
      return
    }

    setStatus('loading')
    setCastStatus('loading')

    fetchJson(`https://api.tvmaze.com/shows/${id}`)
      .then((data) => {
        if (ignore) return
        setShow(data)
        setStatus('success')
      })
      .catch((err) => {
        if (ignore) return
        setError(err.message === 'Not found.' ? `No show exists with ID ${id}.` : err.message)
        setStatus('error')
      })

    getCast(id)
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
  }, [id])

  const backLink = <Link to="/" className="back-link">&larr; Back to gallery</Link>

  if (status === 'loading') {
    return <main>{backLink}<p className="message">Loading show...</p></main>
  }
  if (status === 'error') {
    return <main>{backLink}<p className="message error">Could not load this show. {error}</p></main>
  }

  const channel = show.network?.name || show.webChannel?.name

  return (
    <main className="show-detail">
      {backLink}
      <h1>{show.name}</h1>
      <ShowInfo show={show} fullSummary />
      <p><strong>Status:</strong> {orFallback(show.status)}</p>
      <p><strong>Network / channel:</strong> {orFallback(channel)}</p>
      <a href={show.url} target="_blank" rel="noreferrer">View on TVmaze</a>
      <h2>Cast</h2>
      <CastList cast={cast} status={castStatus} error={castError} limit={15} showCharacters />
    </main>
  )
}

export default ShowDetail
