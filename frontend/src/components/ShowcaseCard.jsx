import { Link } from 'react-router-dom'

function ShowcaseCard({ showcase }) {
  return (
    <article className="card">
      {showcase.coverImageUrl && (
        <img className="card-image" src={showcase.coverImageUrl} alt={showcase.title} />
      )}
      <div className="card-body">
        <h3>{showcase.title || 'Untitled showcase'}</h3>
        {showcase.description && <p>{showcase.description}</p>}
        {showcase.credits && <p className="muted">{showcase.credits}</p>}
        <Link className="text-link" to={`/showcases/${showcase._id}`}>
          View showcase
        </Link>
      </div>
    </article>
  )
}

export default ShowcaseCard
