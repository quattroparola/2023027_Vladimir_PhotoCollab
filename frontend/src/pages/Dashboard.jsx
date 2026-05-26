import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import PhotoshootCard from '../components/PhotoshootCard'
import ProfileCard from '../components/ProfileCard'
import ShowcaseCard from '../components/ShowcaseCard'
import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const { user } = useAuth()
  const [photoshoots, setPhotoshoots] = useState([])
  const [profiles, setProfiles] = useState([])
  const [showcases, setShowcases] = useState([])

  useEffect(() => {
    async function loadData() {
      const [photoshootRes, profileRes, showcaseRes] = await Promise.all([
        api.get('/photoshoots'),
        api.get('/profiles'),
        api.get('/showcases'),
      ])
      setPhotoshoots(photoshootRes.data)
      setProfiles(profileRes.data)
      setShowcases(showcaseRes.data)
    }

    loadData()
  }, [])

  return (
    <main className="page">
      <section className="intro">
        <div>
          <p className="eyebrow">Photo collaboration workspace</p>
          <h1>PhotoCollab</h1>
          <p>
            Plan shoots, find collaborators, and turn finished sessions into polished showcases.
          </p>
        </div>
        <div className="quick-actions">
          {user ? (
            <>
              <Link className="button-link" to="/photoshoots/new">
                Create photoshoot
              </Link>
              <Link className="button-link secondary" to="/profile">
                Edit profile
              </Link>
              <Link className="button-link secondary" to="/showcases/new">
                Create showcase
              </Link>
            </>
          ) : (
            <>
              <Link className="button-link" to="/register">
                Register
              </Link>
              <Link className="button-link secondary" to="/login">
                Login
              </Link>
            </>
          )}
        </div>
      </section>

      <section>
        <div className="section-title">
          <h2>Open photoshoots</h2>
          <Link to="/photoshoots">Browse all</Link>
        </div>
        <div className="grid">
          {photoshoots.slice(0, 3).map((photoshoot) => (
            <PhotoshootCard key={photoshoot._id} photoshoot={photoshoot} />
          ))}
        </div>
      </section>

      <section>
        <div className="section-title">
          <h2>Creative profiles</h2>
          <Link to="/profiles">Browse all</Link>
        </div>
        <div className="grid">
          {profiles.slice(0, 3).map((profile) => (
            <ProfileCard key={profile._id} profile={profile} />
          ))}
        </div>
      </section>

      <section>
        <div className="section-title">
          <h2>Recent showcases</h2>
          <Link to="/showcases">Browse all</Link>
        </div>
        <div className="grid">
          {showcases.slice(0, 2).map((showcase) => (
            <ShowcaseCard key={showcase._id} showcase={showcase} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default Dashboard
