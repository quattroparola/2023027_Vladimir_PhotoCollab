import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api'
import { readImageFile } from '../utils/imageHelpers'
import { roleValue } from '../utils/labels'

const emptyForm = {
  title: '',
  description: '',
  date: '',
  status: 'Open',
  lookingFor: 'model',
  moodDescription: '',
  imageUrl: '',
  location: {
    city: '',
    areaHint: '',
    locationType: 'Outdoor',
    publicDescription: '',
    privateAddress: '',
    visibility: 'Public',
  },
  styleTagIds: [],
}

function PhotoshootForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)
  const [form, setForm] = useState(emptyForm)
  const [styleTags, setStyleTags] = useState([])
  const [error, setError] = useState('')
  const [imageError, setImageError] = useState('')

  useEffect(() => {
    async function loadData() {
      const tagRes = await api.get('/style-tags')
      setStyleTags(tagRes.data)

      if (isEditing) {
        const photoshootRes = await api.get(`/photoshoots/${id}`)
        const photoshoot = photoshootRes.data
        setForm({
          title: photoshoot.title || '',
          description: photoshoot.description || '',
          date: photoshoot.date ? photoshoot.date.slice(0, 10) : '',
          status: photoshoot.status || 'Open',
          lookingFor: roleValue(photoshoot.lookingFor, 'model'),
          moodDescription: photoshoot.moodDescription || '',
          imageUrl: photoshoot.imageUrl || '',
          location: {
            city: photoshoot.location?.city || '',
            areaHint: photoshoot.location?.areaHint || '',
            locationType: photoshoot.location?.locationType || 'Outdoor',
            publicDescription: photoshoot.location?.publicDescription || '',
            privateAddress: photoshoot.location?.privateAddress || '',
            visibility: photoshoot.location?.visibility || 'Public',
          },
          styleTagIds: photoshoot.styleTagIds?.map((tag) => tag._id) || [],
        })
      }
    }

    loadData()
  }, [id, isEditing])

  function updateLocation(field, value) {
    setForm({ ...form, location: { ...form.location, [field]: value } })
  }

  function toggleTag(tagId) {
    if (form.styleTagIds.includes(tagId)) {
      setForm({ ...form, styleTagIds: form.styleTagIds.filter((idValue) => idValue !== tagId) })
    } else {
      setForm({ ...form, styleTagIds: [...form.styleTagIds, tagId] })
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    try {
      if (isEditing) {
        await api.put(`/photoshoots/${id}`, form)
      } else {
        await api.post('/photoshoots', form)
      }
      navigate('/photoshoots')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save photoshoot')
    }
  }

  async function handleImageChange(event) {
    setImageError('')
    try {
      const imageData = await readImageFile(event.target.files[0])
      setForm({ ...form, imageUrl: imageData })
    } catch (error) {
      setImageError(error.message)
    }
  }

  return (
    <main className="page">
      <h1>{isEditing ? 'Edit Photoshoot' : 'Create Photoshoot'}</h1>
      <div className="two-column">
        <form className="form" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}
          <label>
            Title
            <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
          </label>
          <label>
            Description
            <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} required />
          </label>
          <label>
            Date
            <input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
          </label>
          <label>
            Status
            <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
              <option>Open</option>
              <option>Planning</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </label>
          <label>
            Looking for
            <select value={form.lookingFor} onChange={(event) => setForm({ ...form, lookingFor: event.target.value })}>
              <option value="photographer">Photographer</option>
              <option value="model">Model</option>
            </select>
          </label>
          <label>
            Mood description
            <input value={form.moodDescription} onChange={(event) => setForm({ ...form, moodDescription: event.target.value })} />
          </label>
          <label>
            Photoshoot image
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </label>
          {imageError && <p className="error">{imageError}</p>}
          <fieldset>
            <legend>Location</legend>
            <input placeholder="City" value={form.location.city} onChange={(event) => updateLocation('city', event.target.value)} />
            <input placeholder="Area hint" value={form.location.areaHint} onChange={(event) => updateLocation('areaHint', event.target.value)} />
            <input placeholder="Location type" value={form.location.locationType} onChange={(event) => updateLocation('locationType', event.target.value)} />
            <input placeholder="Public description" value={form.location.publicDescription} onChange={(event) => updateLocation('publicDescription', event.target.value)} />
            <input placeholder="Private address" value={form.location.privateAddress} onChange={(event) => updateLocation('privateAddress', event.target.value)} />
            <select value={form.location.visibility} onChange={(event) => updateLocation('visibility', event.target.value)}>
              <option>Public</option>
              <option>Private</option>
            </select>
          </fieldset>
          <fieldset>
            <legend>Style tags</legend>
            <div className="filter-tags">
              {styleTags.map((tag) => (
                <label className="check-label" key={tag._id}>
                  <input
                    type="checkbox"
                    checked={form.styleTagIds.includes(tag._id)}
                    onChange={() => toggleTag(tag._id)}
                  />
                  {tag.name}
                </label>
              ))}
            </div>
          </fieldset>
          <button type="submit">Save photoshoot</button>
        </form>
        <aside className="preview-panel">
          <h2>Image preview</h2>
          {form.imageUrl ? (
            <img className="preview-image" src={form.imageUrl} alt="Photoshoot preview" />
          ) : (
            <p className="muted">Choose an image to preview it.</p>
          )}
        </aside>
      </div>
    </main>
  )
}

export default PhotoshootForm
