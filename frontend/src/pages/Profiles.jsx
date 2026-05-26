import { useEffect, useState } from 'react'
import api from '../api'
import ProfileCard from '../components/ProfileCard'

function Profiles() {
  const [profiles, setProfiles] = useState([])

  useEffect(() => {
    async function loadProfiles() {
      const response = await api.get('/profiles')
      setProfiles(response.data)
    }

    loadProfiles()
  }, [])

  return (
    <main className="page">
      <h1>Creative Profiles</h1>
      <div className="grid">
        {profiles.map((profile) => (
          <ProfileCard key={profile._id} profile={profile} />
        ))}
      </div>
    </main>
  )
}

export default Profiles
