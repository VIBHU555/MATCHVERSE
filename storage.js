const USERS_KEY = 'matchverse_users';
const SESSION_KEY = 'matchverse_session';
const actionsKey = (email) => `matchverse_actions_${email}`;

function safeParse(text, fallback) {
  try {
    const value = JSON.parse(text);
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

export function getUsers() {
  const users = safeParse(localStorage.getItem(USERS_KEY), []);
  return Array.isArray(users) ? users : [];
}

export function findUser(email) {
  const wanted = email.trim().toLowerCase();
  return getUsers().find((user) => user.email === wanted) || null;
}

export function saveUser(user) {
  localStorage.setItem(USERS_KEY, JSON.stringify([...getUsers(), user]));
}

export async function hashPassword(password, salt) {
  const bytes = new TextEncoder().encode(salt + password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function createSalt() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16))).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function startSession(email) {
  localStorage.setItem(SESSION_KEY, email);
  sessionStorage.setItem('matchverse_show_welcome', 'yes');
}

export function endSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function getCurrentUser() {
  const email = localStorage.getItem(SESSION_KEY);
  if (!email) return null;
  const user = findUser(email);
  if (!user || !Array.isArray(user.interests)) return null;
  return user;
}

export function getActions(email) {
  const data = safeParse(localStorage.getItem(actionsKey(email)), {});
  return {
    liked: Array.isArray(data.liked) ? data.liked : [],
    passed: Array.isArray(data.passed) ? data.passed : []
  };
}

export function saveActions(email, actions) {
  localStorage.setItem(actionsKey(email), JSON.stringify(actions));
}

export function updateUser(email, changes) {
  const users = getUsers().map((user) => (user.email === email ? { ...user, ...changes } : user));
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
