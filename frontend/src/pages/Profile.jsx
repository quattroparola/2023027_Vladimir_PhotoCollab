import { useEffect, useState } from 'react'
import api from '../api'
import { joinLines, splitLines } from '../utils/formHelpers'
import { readImageFile } from '../utils/imageHelpers'
import { roleLabel, roleValue } from '../utils/labels'

function Profile() {
  const [form, setForm] = useState({
    displayName: '',
    bio: '',
    city: '',
    profileType: 'photographer',
    avatarUrl: '',
    experienceLevel: 'Beginner',
    portfolioLinks: '',
    socialLinks: '',
  })
  const [message, setMessage] = useState('')
  const [imageError, setImageError] = useState('')

  useEffect(() => {
    async function loadProfile() {
      const response = await api.get('/profiles/me')
      if (response.data) {
        setForm({
          displayName: response.data.displayName || '',
          bio: response.data.bio || '',
          city: response.data.city || '',
          profileType: roleValue(response.data.profileType),
          avatarUrl: response.data.avatarUrl || '',
          experienceLevel: response.data.experienceLevel || 'Beginner',
          portfolioLinks: joinLines(response.data.portfolioLinks),
          socialLinks: joinLines(response.data.socialLinks),
        })
      }
    }

    loadProfile()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    await api.put('/profiles/me', {
      ...form,
      portfolioLinks: splitLines(form.portfolioLinks),
      socialLinks: splitLines(form.socialLinks),
    })
    setMessage('Profile saved')
  }

  async function handleDelete() {
    if (!confirm('Delete your profile?')) return
    await api.delete('/profiles/me')
    setForm({
      displayName: '',
      bio: '',
      city: '',
      profileType: 'photographer',
      avatarUrl: '',
      experienceLevel: 'Beginner',
      portfolioLinks: '',
      socialLinks: '',
    })
    setMessage('Profile deleted')
  }

  async function handleAvatarChange(event) {
    setImageError('')
    try {
      const imageData = await readImageFile(event.target.files[0])
      setForm({ ...form, avatarUrl: imageData })
    } catch (error) {
      setImageError(error.message)
    }
  }

  return (
    <main className="page">
      <h1>My Profile</h1>
      <div className="two-column">
        <form className="form" onSubmit={handleSubmit}>
          {message && <p className="success">{message}</p>}
          <label>
            Display name
            <input value={form.displayName} onChange={(event) => setForm({ ...form, displayName: event.target.value })} required />
          </label>
          <label>
            Bio
            <textarea value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} />
          </label>
          <label>
            City
            <input value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} />
          </label>
          <label>
            Profile type
            <select value={form.profileType} onChange={(event) => setForm({ ...form, profileType: event.target.value })}>
              <option value="photographer">Photographer</option>
              <option value="model">Model</option>
              <option value="both">Both</option>
            </select>
          </label>
          <label>
            Avatar image
            <input type="file" accept="image/*" onChange={handleAvatarChange} />
          </label>
          {imageError && <p className="error">{imageError}</p>}
          <label>
            Experience level
            <select value={form.experienceLevel} onChange={(event) => setForm({ ...form, experienceLevel: event.target.value })}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </label>
          <label>
            Portfolio links, one per line
            <textarea value={form.portfolioLinks} onChange={(event) => setForm({ ...form, portfolioLinks: event.target.value })} />
          </label>
          <label>
            Social links, one per line
            <textarea value={form.socialLinks} onChange={(event) => setForm({ ...form, socialLinks: event.target.value })} />
          </label>
          <div className="button-row">
            <button type="submit">Save profile</button>
            <button type="button" className="danger" onClick={handleDelete}>
              Delete profile
            </button>
          </div>
        </form>
        <aside className="preview-panel">
          <h2>Preview</h2>
          {form.avatarUrl && <img className="preview-image" src={form.avatarUrl} alt="Profile preview" />}
          <h3>{form.displayName || 'Display name'}</h3>
          <p>{form.bio || 'Your bio will appear here.'}</p>
          <p className="muted">{roleLabel(form.profileType)} in {form.city || 'your city'}</p>
        </aside>
      </div>
    </main>
  )
}

export default Profile
