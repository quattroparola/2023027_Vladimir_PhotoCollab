import { useEffect, useState } from 'react'
import api from '../api'
import { roleLabel } from '../utils/labels'

function Applications() {
  const [applications, setApplications] = useState([])
  const [photoshoots, setPhotoshoots] = useState([])
  const [form, setForm] = useState({
    photoshootId: '',
    requestedRole: 'model',
    message: '',
  })
  const [error, setError] = useState('')

  async function loadData() {
    const [applicationRes, photoshootRes] = await Promise.all([
      api.get('/applications'),
      api.get('/photoshoots'),
    ])
    setApplications(applicationRes.data)
    setPhotoshoots(photoshootRes.data)
    if (!form.photoshootId && photoshootRes.data[0]) {
      setForm((current) => ({ ...current, photoshootId: photoshootRes.data[0]._id }))
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  async function createApplication(event) {
    event.preventDefault()
    setError('')
    try {
      await api.post('/applications', form)
      setForm({ ...form, message: '' })
      loadData()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create application')
    }
  }

  async function updateStatus(id, status) {
    await api.put(`/applications/${id}`, { status })
    loadData()
  }

  async function deleteApplication(id) {
    if (!confirm('Delete this application?')) return
    await api.delete(`/applications/${id}`)
    loadData()
  }

  return (
    <main className="page">
      <h1>Applications</h1>
      <p className="muted">Applications are requests from users who want to join a photoshoot.</p>
      <div className="two-column">
        <section>
          <h2>All applications</h2>
          <div className="list-stack">
            {applications.map((application) => (
              <article className="list-item" key={application._id}>
                <div>
                  <h3>{application.photoshootId?.title || 'Photoshoot'}</h3>
                  {application.message && <p>{application.message}</p>}
                  <p className="muted">Applicant: {application.applicantProfileId?.displayName || 'Profile'}</p>
                  <p className="muted">Requested role: {roleLabel(application.requestedRole)}</p>
                  <p className="muted">Status: {application.status}</p>
                </div>
                <div className="button-row">
                  <select
                    value={application.status}
                    onChange={(event) => updateStatus(application._id, event.target.value)}
                  >
                    <option>Pending</option>
                    <option>Accepted</option>
                    <option>Rejected</option>
                  </select>
                  <button type="button" className="danger" onClick={() => deleteApplication(application._id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="side-panel">
          <h2>Create application</h2>
          <form className="form compact-form" onSubmit={createApplication}>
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
              Requested role
              <select value={form.requestedRole} onChange={(event) => setForm({ ...form, requestedRole: event.target.value })}>
                <option value="photographer">Photographer</option>
                <option value="model">Model</option>
              </select>
            </label>
            <label>
              Message
              <textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} required />
            </label>
            <button type="submit">Create application</button>
          </form>
        </aside>
      </div>
    </main>
  )
}

export default Applications
