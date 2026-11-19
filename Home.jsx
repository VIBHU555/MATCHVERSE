import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProfileCard from '../components/ProfileCard';
import WelcomeModal from '../components/WelcomeModal';
import EmptyState from '../components/EmptyState';
import InterestTag from '../components/InterestTag';
import { useAuth } from '../context/AuthContext';
import { loadActions, likeProfile, passProfile, unlikeProfile, resetActions } from '../store/matchesSlice';
import { sampleProfiles } from '../utils/profiles';
import { getSharedInterests, getOverlapPercent } from '../utils/matching';
import { getActions } from '../utils/storage';
import '../styles/Home.css';

function Home() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const matches = useSelector((state) => state.matches);

  const [onlyShared, setOnlyShared] = useState(false);
  const [showWelcome, setShowWelcome] = useState(
    () => sessionStorage.getItem('matchverse_show_welcome') === 'yes'
  );

  useEffect(() => {
    dispatch(loadActions({ email: user.email, ...getActions(user.email) }));
  }, [dispatch, user.email]);

  const actions = { liked: matches.liked, passed: matches.passed };
  if (matches.owner !== user.email) return null;

  function closeWelcome() {
    sessionStorage.removeItem('matchverse_show_welcome');
    setShowWelcome(false);
  }

  const handleLike = (id) => dispatch(likeProfile(id));
  const handlePass = (id) => dispatch(passProfile(id));
  const handleUnlike = (id) => dispatch(unlikeProfile(id));

  function handleReset() {
    dispatch(resetActions());
    setOnlyShared(false);
  }

  const scored = sampleProfiles.map((profile) => ({
    profile,
    shared: getSharedInterests(user.interests, profile.interests),
    percent: getOverlapPercent(user.interests, profile.interests)
  }));
  const notReviewed = scored.filter(
    (item) => !actions.liked.includes(item.profile.id) && !actions.passed.includes(item.profile.id)
  );
  const visible = notReviewed
    .filter((item) => !onlyShared || item.shared.length > 0)
    .sort((a, b) => b.percent - a.percent);

  const likedProfiles = sampleProfiles.filter((profile) => actions.liked.includes(profile.id));

  return (
    <>
      {showWelcome && (
        <WelcomeModal title={`Welcome, ${user.name.split(' ')[0]}`} buttonLabel="Start browsing" onClose={closeWelcome}>
          <p>
            MatchVerse shows you people who share your interests. Profiles are ordered by interest
            overlap, and the interests you have in common are highlighted.
          </p>
          <p className="modal-note">This is a demo, so the profiles are fictional samples.</p>
        </WelcomeModal>
      )}

      <main className="dashboard">
        <section className="summary" aria-label="Your profile">
          <div className="avatar avatar-lg" style={{ '--hue': 340 }} aria-hidden="true">{user.name[0]}</div>
          <div className="summary-text">
            <h1>Hello, {user.name.split(' ')[0]}</h1>
            <p>{user.age} &middot; {user.gender}</p>
            <div className="tag-list">
              {user.interests.map((interest) => <InterestTag key={interest} label={interest} />)}
            </div>
          </div>
          <dl className="stats">
            <div><dt>Left to review</dt><dd>{notReviewed.length}</dd></div>
            <div><dt>Liked</dt><dd>{likedProfiles.length}</dd></div>
          </dl>
        </section>

        <section aria-labelledby="discover-title">
          <div className="section-head">
            <div>
              <h2 id="discover-title">People you may like</h2>
              <p>Percent in common = interests you share divided by all the different interests you both have.</p>
            </div>
            <div className="section-tools">
              <button className={onlyShared ? 'btn btn-primary' : 'btn btn-ghost'} aria-pressed={onlyShared}
                onClick={() => setOnlyShared(!onlyShared)}>
                {onlyShared ? 'Showing shared interests only' : 'Only shared interests'}
              </button>
              <button className="btn btn-ghost" onClick={handleReset}>Reset demo</button>
            </div>
          </div>

          {notReviewed.length === 0 ? (
            <EmptyState title="You have reviewed everyone"
              message="That is all the sample profiles. Reset the demo to go through them again."
              actionLabel="Reset demo" onAction={handleReset} />
          ) : visible.length === 0 ? (
            <EmptyState title="No one shares your interests here"
              message="None of the remaining profiles has an interest in common with you. Show everyone to keep browsing."
              actionLabel="Show everyone" onAction={() => setOnlyShared(false)} />
          ) : (
            <div className="cards-grid">
              {visible.map((item) => (
                <ProfileCard key={item.profile.id} profile={item.profile} shared={item.shared}
                  percent={item.percent} onLike={handleLike} onPass={handlePass} />
              ))}
            </div>
          )}
        </section>

        <section className="liked" aria-labelledby="liked-title">
          <h2 id="liked-title">People you liked</h2>
          {likedProfiles.length === 0 ? (
            <EmptyState title="No likes yet" message="Press Like on a profile and it will be saved here." />
          ) : (
            <ul className="liked-list">
              {likedProfiles.map((profile) => (
                <li key={profile.id} className="liked-item">
                  <div className="avatar" style={{ '--hue': profile.hue }} aria-hidden="true">{profile.name[0]}</div>
                  <div>
                    <strong>{profile.name}, {profile.age}</strong>
                    <span>{profile.city}</span>
                  </div>
                  <button className="btn btn-ghost btn-sm" onClick={() => handleUnlike(profile.id)}>Remove</button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

    </>
  );
}

export default Home;
