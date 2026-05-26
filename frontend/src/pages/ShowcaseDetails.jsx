import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'

function ShowcaseDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [showcase, setShowcase] = useState(null)

  useEffect(() => {
    async function loadShowcase() {
      const response = await api.get(`/showcases/${id}`)
      setShowcase(response.data)
    }

    loadShowcase()
  }, [id])

  async function deleteShowcase() {
    if (!confirm('Delete this showcase?')) return
    await api.delete(`/showcases/${id}`)
    navigate('/showcases')
  }

  if (!showcase) {
    return <main className="page">Loading...</main>
  }

  return (
    <main className="page">
      {showcase.coverImageUrl && <img className="hero-image" src={showcase.coverImageUrl} alt={showcase.title} />}
      <div className="section-title">
        <h1>{showcase.title}</h1>
        {user && (
          <div className="button-row">
            <Link className="button-link secondary" to={`/showcases/${id}/edit`}>
              Edit
            </Link>
            <button type="button" className="danger" onClick={deleteShowcase}>
              Delete
            </button>
          </div>
        )}
      </div>
      <p>{showcase.description}</p>
      <p className="muted">Credits: {showcase.credits}</p>
      <p className="muted">Photoshoot: {showcase.photoshootId?.title}</p>
      <section>
        <h2>Images</h2>
        <div className="image-grid">
          {showcase.imageUrls?.map((imageUrl) => (
            <img key={imageUrl} src={imageUrl} alt={showcase.title} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default ShowcaseDetails
