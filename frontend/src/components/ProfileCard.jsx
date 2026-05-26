import { roleLabel } from '../utils/labels'

function ProfileCard({ profile }) {
  return (
    <article className="card profile-card">
      {profile.avatarUrl && <img className="avatar" src={profile.avatarUrl} alt={profile.displayName} />}
      <div>
        <h3>{profile.displayName || 'Creative profile'}</h3>
        <p className="muted">
          {roleLabel(profile.profileType)} in {profile.city || 'No city listed'}
        </p>
        {profile.bio && <p>{profile.bio}</p>}
        {profile.experienceLevel && <p className="muted">Experience: {profile.experienceLevel}</p>}
      </div>
    </article>
  )
}

export default ProfileCard
