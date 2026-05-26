import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import { roleLabel } from '../utils/labels'

function PhotoshootDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [photoshoot, setPhotoshoot] = useState(null)
  const [application, setApplication] = useState({
    message: '',
    requestedRole: 'model',
  })
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function loadPhotoshoot() {
      const response = await api.get(`/photoshoots/${id}`)
      setPhotoshoot(response.data)
    }

    loadPhotoshoot()
  }, [id])

  async function applyToPhotoshoot(event) {
    event.preventDefault()
    await api.post('/applications', {
      photoshootId: id,
      ...application,
    })
    setMessage('Application sent')
    setApplication({ message: '', requestedRole: 'model' })
  }

  async function deletePhotoshoot() {
    if (!confirm('Delete this photoshoot?')) return
    await api.delete(`/photoshoots/${id}`)
    navigate('/photoshoots')
  }

  if (!photoshoot) {
    return <main className="page">Loading...</main>
  }

  return (
    <main className="page">
      <div className="details-layout">
        <section>
          {photoshoot.imageUrl && <img className="hero-image" src={photoshoot.imageUrl} alt={photoshoot.title} />}
          <div className="section-title">
            <h1>{photoshoot.title}</h1>
            {user && (
              <div className="button-row">
                <Link className="button-link secondary" to={`/photoshoots/${id}/edit`}>
                  Edit
                </Link>
                <button type="button" className="danger" onClick={deletePhotoshoot}>
                  Delete
                </button>
              </div>
            )}
          </div>
          <p>{photoshoot.description}</p>
          <p className="muted">Status: {photoshoot.status}</p>
          <p className="muted">Looking for: {roleLabel(photoshoot.lookingFor)}</p>
          <p className="muted">Mood: {photoshoot.moodDescription}</p>
          <div className="tag-row">
            {photoshoot.styleTagIds?.map((tag) => (
              <span className="tag" key={tag._id}>
                {tag.name}
              </span>
            ))}
          </div>
          <h2>Location</h2>
          <p>
            {photoshoot.location?.city}, {photoshoot.location?.areaHint}
          </p>
          <p>{photoshoot.location?.publicDescription}</p>
          <p className="muted">Type: {photoshoot.location?.locationType}</p>
          <h2>Creator</h2>
          <p>{photoshoot.creatorProfileId?.displayName}</p>
          <p className="muted">{roleLabel(photoshoot.creatorProfileId?.profileType)}</p>
        </section>

        <aside className="side-panel">
          <h2>Apply</h2>
          {user ? (
            <form className="form compact-form" onSubmit={applyToPhotoshoot}>
              {message && <p className="success">{message}</p>}
              <label>
                Requested role
                <select
                  value={application.requestedRole}
                  onChange={(event) => setApplication({ ...application, requestedRole: event.target.value })}
                >
                  <option value="photographer">Photographer</option>
                  <option value="model">Model</option>
                </select>
              </label>
              <label>
                Message
                <textarea
                  value={application.message}
                  onChange={(event) => setApplication({ ...application, message: event.target.value })}
                  required
                />
              </label>
              <button type="submit">Send application</button>
            </form>
          ) : (
            <p className="muted">Login to apply.</p>
          )}
        </aside>
      </div>
    </main>
  )
}

export default PhotoshootDetails
