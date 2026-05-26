import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        PhotoCollab
      </Link>
      <nav>
        {user && <NavLink to="/">Dashboard</NavLink>}
        <NavLink to="/photoshoots">Photoshoots</NavLink>
        <NavLink to="/profiles">Profiles</NavLink>
        <NavLink to="/showcases">Showcases</NavLink>
        {user && <NavLink to="/applications">Applications</NavLink>}
        {user && <NavLink to="/style-tags">Style Tags</NavLink>}
      </nav>
      <div className="auth-links">
        {user ? (
          <>
            <Link to="/account">{user.username}</Link>
            <button type="button" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link className="button-link" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  )
}

export default Navbar
