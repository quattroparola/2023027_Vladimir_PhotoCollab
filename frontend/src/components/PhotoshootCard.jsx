import { Link } from 'react-router-dom'
import { roleLabel } from '../utils/labels'

function PhotoshootCard({ photoshoot }) {
  return (
    <article className="card">
      {photoshoot.imageUrl && (
        <img className="card-image" src={photoshoot.imageUrl} alt={photoshoot.title} />
      )}
      <div className="card-body">
        <div className="card-topline">
          {photoshoot.status && <span>{photoshoot.status}</span>}
          {photoshoot.location?.city && <span>{photoshoot.location.city}</span>}
        </div>
        <h3>{photoshoot.title || 'Untitled photoshoot'}</h3>
        {photoshoot.description && <p>{photoshoot.description}</p>}
        {photoshoot.lookingFor && <p className="muted">Looking for: {roleLabel(photoshoot.lookingFor)}</p>}
        {photoshoot.styleTagIds?.length > 0 && (
          <div className="tag-row">
            {photoshoot.styleTagIds.map((tag) => (
              <span className="tag" key={tag._id}>
                {tag.name}
              </span>
            ))}
          </div>
        )}
        <Link className="text-link" to={`/photoshoots/${photoshoot._id}`}>
          View details
        </Link>
      </div>
    </article>
  )
}

export default PhotoshootCard
