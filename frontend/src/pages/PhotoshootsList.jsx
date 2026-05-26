import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import PhotoshootCard from '../components/PhotoshootCard'
import { useFilters } from '../context/FilterContext'
import { useAuth } from '../context/AuthContext'

function PhotoshootsList() {
  const { user } = useAuth()
  const [photoshoots, setPhotoshoots] = useState([])
  const [styleTags, setStyleTags] = useState([])
  const {
    searchText,
    selectedCity,
    selectedStatus,
    selectedRole,
    selectedTags,
    setSearchText,
    setSelectedCity,
    setSelectedStatus,
    setSelectedRole,
    setSelectedTags,
    clearFilters,
  } = useFilters()

  useEffect(() => {
    async function loadData() {
      const [photoshootRes, tagRes] = await Promise.all([
        api.get('/photoshoots'),
        api.get('/style-tags'),
      ])
      setPhotoshoots(photoshootRes.data)
      setStyleTags(tagRes.data)
    }

    loadData()
  }, [])

  const cityOptions = useMemo(() => {
    const cities = photoshoots.map((item) => item.location?.city).filter(Boolean)
    return [...new Set(cities)].sort()
  }, [photoshoots])

  const filteredPhotoshoots = photoshoots.filter((item) => {
    const text = `${item.title} ${item.description} ${item.moodDescription}`.toLowerCase()
    const tagIds = item.styleTagIds?.map((tag) => tag._id) || []
    const matchesSearch = text.includes(searchText.toLowerCase())
    const matchesCity = !selectedCity || item.location?.city === selectedCity
    const matchesStatus = !selectedStatus || item.status === selectedStatus
    const matchesRole = !selectedRole || item.lookingFor === selectedRole
    const matchesTags = selectedTags.length === 0 || selectedTags.every((tagId) => tagIds.includes(tagId))
    return matchesSearch && matchesCity && matchesStatus && matchesRole && matchesTags
  })

  function toggleTag(tagId) {
    if (selectedTags.includes(tagId)) {
      setSelectedTags(selectedTags.filter((id) => id !== tagId))
    } else {
      setSelectedTags([...selectedTags, tagId])
    }
  }

  return (
    <main className="page">
      <div className="section-title">
        <h1>Photoshoots</h1>
        {user && (
          <Link className="button-link" to="/photoshoots/new">
            New photoshoot
          </Link>
        )}
      </div>

      <section className="filter-box">
        <label>
          Search
          <input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder="Title, mood, description" />
        </label>
        <label>
          City
          <select value={selectedCity} onChange={(event) => setSelectedCity(event.target.value)}>
            <option value="">All cities</option>
            {cityOptions.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value)}>
            <option value="">All statuses</option>
            <option>Open</option>
            <option>Planning</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
        </label>
        <label>
          Looking for
          <select value={selectedRole} onChange={(event) => setSelectedRole(event.target.value)}>
            <option value="">Any role</option>
            <option value="photographer">Photographer</option>
            <option value="model">Model</option>
          </select>
        </label>
        <div className="filter-tags">
          {styleTags.map((tag) => (
            <label className="check-label" key={tag._id}>
              <input
                type="checkbox"
                checked={selectedTags.includes(tag._id)}
                onChange={() => toggleTag(tag._id)}
              />
              {tag.name}
            </label>
          ))}
        </div>
        <button type="button" className="secondary-button" onClick={clearFilters}>
          Clear filters
        </button>
      </section>

      <p className="muted">{filteredPhotoshoots.length} photoshoots found</p>
      <div className="grid">
        {filteredPhotoshoots.map((photoshoot) => (
          <PhotoshootCard key={photoshoot._id} photoshoot={photoshoot} />
        ))}
      </div>
    </main>
  )
}

export default PhotoshootsList
