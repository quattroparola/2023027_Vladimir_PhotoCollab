import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api'
import { readImageFile, readMultipleImageFiles } from '../utils/imageHelpers'

const emptyForm = {
  photoshootId: '',
  title: '',
  description: '',
  coverImageUrl: '',
  imageUrls: [],
  credits: '',
  isPublic: true,
}

function ShowcaseForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)
  const [form, setForm] = useState(emptyForm)
  const [photoshoots, setPhotoshoots] = useState([])
  const [error, setError] = useState('')
  const [imageError, setImageError] = useState('')

  useEffect(() => {
    async function loadData() {
      const photoshootRes = await api.get('/photoshoots')
      setPhotoshoots(photoshootRes.data)

      if (isEditing) {
        const showcaseRes = await api.get(`/showcases/${id}`)
        const showcase = showcaseRes.data
        setForm({
          photoshootId: showcase.photoshootId?._id || showcase.photoshootId || '',
          title: showcase.title || '',
          description: showcase.description || '',
          coverImageUrl: showcase.coverImageUrl || '',
          imageUrls: showcase.imageUrls || [],
          credits: showcase.credits || '',
          isPublic: showcase.isPublic,
        })
      } else if (photoshootRes.data[0]) {
        setForm((current) => ({ ...current, photoshootId: photoshootRes.data[0]._id }))
      }
    }

    loadData()
  }, [id, isEditing])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    try {
      if (isEditing) {
        await api.put(`/showcases/${id}`, form)
      } else {
        await api.post('/showcases', form)
      }
      navigate('/showcases')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save showcase')
    }
  }

  async function handleCoverChange(event) {
    setImageError('')
    try {
      const imageData = await readImageFile(event.target.files[0])
      setForm({ ...form, coverImageUrl: imageData })
    } catch (error) {
      setImageError(error.message)
    }
  }

  async function handleGalleryChange(event) {
    setImageError('')
    try {
      const imageData = await readMultipleImageFiles(event.target.files, 4)
      setForm({ ...form, imageUrls: imageData })
    } catch (error) {
      setImageError(error.message)
    }
  }

  return (
    <main className="page">
      <h1>{isEditing ? 'Edit Showcase' : 'Create Showcase'}</h1>
      <div className="two-column">
        <form className="form" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}
          <label>
            Photoshoot
            <select value={form.photoshootId} onChange={(event) => setForm({ ...form, photoshootId: event.target.value })}>
              {photoshoots.map((photoshoot) => (
                <option key={photoshoot._id} value={photoshoot._id}>
                  {photoshoot.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Title
            <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
          </label>
          <label>
            Description
            <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
          </label>
          <label>
            Cover image
            <input type="file" accept="image/*" onChange={handleCoverChange} />
          </label>
          <label>
            Gallery images
            <input type="file" accept="image/*" multiple onChange={handleGalleryChange} />
          </label>
          {imageError && <p className="error">{imageError}</p>}
          <label>
            Credits
            <input value={form.credits} onChange={(event) => setForm({ ...form, credits: event.target.value })} />
          </label>
          <label className="check-label">
            <input
              type="checkbox"
              checked={form.isPublic}
              onChange={(event) => setForm({ ...form, isPublic: event.target.checked })}
            />
            Public showcase
          </label>
          <button type="submit">Save showcase</button>
        </form>
        <aside className="preview-panel">
          <h2>Cover preview</h2>
          {form.coverImageUrl ? (
            <img className="preview-image" src={form.coverImageUrl} alt="Showcase preview" />
          ) : (
            <p className="muted">Choose a cover image to preview it.</p>
          )}
          {form.imageUrls.length > 0 && (
            <>
              <h3>Gallery preview</h3>
              <div className="image-grid">
                {form.imageUrls.map((imageUrl) => (
                  <img key={imageUrl} src={imageUrl} alt="Gallery preview" />
                ))}
              </div>
            </>
          )}
        </aside>
      </div>
    </main>
  )
}

export default ShowcaseForm
