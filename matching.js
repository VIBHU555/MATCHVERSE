export const ALL_INTERESTS = ['Music', 'Travel', 'Gaming', 'Sports', 'Movies', 'Fitness', 'Reading', 'Photography'];

export function getSharedInterests(userInterests, profileInterests) {
  return profileInterests.filter((interest) => userInterests.includes(interest));
}

export function getOverlapPercent(userInterests, profileInterests) {
  const shared = getSharedInterests(userInterests, profileInterests).length;
  const total = new Set([...userInterests, ...profileInterests]).size;
  if (total === 0) return 0;
  return Math.round((shared / total) * 100);
}
