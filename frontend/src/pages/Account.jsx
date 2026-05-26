import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'

function Account() {
  const { user, logout, fetchCurrentUser } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    username: user?.username || '',
    email: user?.email || '',
    role: user?.role || 'photographer',
    password: '',
  })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    try {
      const data = { ...form }
      if (!data.password) {
        delete data.password
      }
      await api.put('/users/me', data)
      await fetchCurrentUser()
      setForm({ ...form, password: '' })
      setMessage('Account updated')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update account')
    }
  }

  async function deleteAccount() {
    if (!confirm('Delete your account? This cannot be undone.')) return
    await api.delete('/users/me')
    logout()
    navigate('/register')
  }

  return (
    <main className="page narrow-page">
      <h1>Account</h1>
      <form className="form" onSubmit={handleSubmit}>
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
        <label>
          Username
          <input value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} required />
        </label>
        <label>
          Email
          <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
        </label>
        <label>
          Role
          <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
            <option value="photographer">Photographer</option>
            <option value="model">Model</option>
            <option value="both">Both</option>
          </select>
        </label>
        <label>
          New password
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            placeholder="Leave blank to keep current password"
          />
        </label>
        <div className="button-row">
          <button type="submit">Update account</button>
          <button type="button" className="danger" onClick={deleteAccount}>
            Delete account
          </button>
        </div>
      </form>
    </main>
  )
}

export default Account
