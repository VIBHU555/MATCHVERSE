export function validateName(name) {
  if (name.trim().length < 2) return 'Enter your full name (at least 2 characters).';
  return '';
}

export function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(email.trim())) return 'Enter a valid email, like name@example.com.';
  return '';
}

export function validateAge(age) {
  const n = Number(age);
  if (!age || Number.isNaN(n)) return 'Enter your age as a number.';
  if (n < 18) return 'You must be at least 18 to use MatchVerse.';
  if (n > 100) return 'Enter an age of 100 or below.';
  return '';
}

export function validatePassword(password) {
  if (password.length < 8) return 'Use at least 8 characters.';
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) return 'Include at least one letter and one number.';
  return '';
}
