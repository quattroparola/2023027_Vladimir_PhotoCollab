import { useEffect, useState } from 'react'
import api from '../api'
import { useAuth } from '../context/AuthContext'

function StyleTags() {
  const { user } = useAuth()
  const [tags, setTags] = useState([])
  const [form, setForm] = useState({ name: '', description: '' })
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  async function loadTags() {
    const response = await api.get('/style-tags')
    setTags(response.data)
  }

  useEffect(() => {
    loadTags()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    try {
      if (editingId) {
        await api.put(`/style-tags/${editingId}`, form)
      } else {
        await api.post('/style-tags', form)
      }
      setForm({ name: '', description: '' })
      setEditingId(null)
      loadTags()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save style tag')
    }
  }

  function startEditing(tag) {
    setEditingId(tag._id)
    setForm({ name: tag.name, description: tag.description || '' })
  }

  async function deleteTag(id) {
    if (!confirm('Delete this style tag?')) return
    await api.delete(`/style-tags/${id}`)
    loadTags()
  }

  return (
    <main className="page">
      <h1>Style Tags</h1>
      <div className="two-column">
        <section>
          <div className="list-stack">
            {tags.map((tag) => (
              <article className="list-item" key={tag._id}>
                <div>
                  <h3>{tag.name}</h3>
                  <p>{tag.description}</p>
                </div>
                {user && (
                  <div className="button-row">
                    <button type="button" className="secondary-button" onClick={() => startEditing(tag)}>
                      Edit
                    </button>
                    <button type="button" className="danger" onClick={() => deleteTag(tag._id)}>
                      Delete
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <aside className="side-panel">
          <h2>{editingId ? 'Edit tag' : 'Create tag'}</h2>
          {user ? (
            <form className="form compact-form" onSubmit={handleSubmit}>
              {error && <p className="error">{error}</p>}
              <label>
                Name
                <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
              </label>
              <label>
                Description
                <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
              </label>
              <div className="button-row">
                <button type="submit">Save tag</button>
                {editingId && (
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => {
                      setEditingId(null)
                      setForm({ name: '', description: '' })
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          ) : (
            <p className="muted">Login to manage tags.</p>
          )}
        </aside>
      </div>
    </main>
  )
}

export default StyleTags
