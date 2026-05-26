import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import ShowcaseCard from '../components/ShowcaseCard'
import { useAuth } from '../context/AuthContext'

function ShowcasesList() {
  const { user } = useAuth()
  const [showcases, setShowcases] = useState([])

  useEffect(() => {
    async function loadShowcases() {
      const response = await api.get('/showcases')
      setShowcases(response.data)
    }

    loadShowcases()
  }, [])

  return (
    <main className="page">
      <div className="section-title">
        <h1>Showcases</h1>
        {user && (
          <Link className="button-link" to="/showcases/new">
            New showcase
          </Link>
        )}
      </div>
      <div className="grid">
        {showcases.map((showcase) => (
          <ShowcaseCard key={showcase._id} showcase={showcase} />
        ))}
      </div>
    </main>
  )
}

export default ShowcasesList
