function InterestTag({ label, shared = false }) {
  return <span className={shared ? 'tag tag-shared' : 'tag'}>{shared ? `${label} (shared)` : label}</span>;
}

export default InterestTag;
