import InterestTag from './InterestTag';

function ProfileCard({ profile, shared, percent, onLike, onPass }) {
  return (
    <article className="profile-card">
      <div className="avatar" style={{ '--hue': profile.hue }} aria-hidden="true">{profile.name[0]}</div>
      <div className="profile-card-body">
        <p className="sample-label">Sample profile</p>
        <h3>{profile.name}, {profile.age}</h3>
        <p className="profile-city">{profile.city}</p>
        <p className="profile-bio">{profile.bio}</p>

        <div className="tag-list">
          {profile.interests.map((interest) => (
            <InterestTag key={interest} label={interest} shared={shared.includes(interest)} />
          ))}
        </div>

        <p className="overlap">
          <strong>{percent}% interests in common</strong>
          <span>{shared.length} shared of {profile.interests.length}</span>
        </p>

        <div className="card-actions">
          <button className="btn btn-ghost" onClick={() => onPass(profile.id)} aria-label={`Pass on ${profile.name}`}>Pass</button>
          <button className="btn btn-primary" onClick={() => onLike(profile.id)} aria-label={`Like ${profile.name}`}>Like</button>
        </div>
      </div>
    </article>
  );
}

export default ProfileCard;
