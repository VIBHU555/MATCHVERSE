import { createContext, useContext, useState } from 'react';
import { findUser, saveUser, updateUser, hashPassword, createSalt, startSession, endSession, getCurrentUser } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser());

  async function login(email, password) {
    const found = findUser(email);
    const hash = found ? await hashPassword(password, found.salt) : '';
    if (!found || hash !== found.passwordHash) {
      return { error: 'Email or password is incorrect. If you are new, create an account first.' };
    }
    startSession(found.email);
    setUser(found);
    return {};
  }

  async function signup(data) {
    if (findUser(data.email)) return { error: 'An account with this email already exists. Try logging in.' };
    const salt = createSalt();
    const passwordHash = await hashPassword(data.password, salt);
    const email = data.email.trim().toLowerCase();
    saveUser({ name: data.name.trim(), age: Number(data.age), email, gender: data.gender, interests: data.interests, salt, passwordHash });
    startSession(email);
    setUser(getCurrentUser());
    return {};
  }

  function logout() {
    endSession();
    setUser(null);
  }

  function updateProfile(changes) {
    updateUser(user.email, changes);
    setUser(getCurrentUser());
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
