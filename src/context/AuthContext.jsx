import { createContext, useContext, useEffect, useState } from 'react'
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../utils/storage'
import { generateId } from '../utils/helpers'
import { getMedia } from '../data/media'

/*
  Non-cryptographic demo digest solely to avoid persisting raw password strings
  in browser LocalStorage. Real production auth MUST use a secure backend with
  bcrypt / Argon2 hashing and HTTP-only session cookies or JWTs.
*/
function demoDigest(input) {
  let hash = 5381
  const str = `mrgym_demo_salt::${input}`
  for (let i = 0; i < str.length; i += 1) {
    hash = ((hash << 5) + hash) ^ str.charCodeAt(i)
  }
  return `demo_${(hash >>> 0).toString(16)}`
}

const DEMO_USERS = [
  {
    id: 'usr-member-1',
    name: 'Arjun Sharma',
    email: 'member@mrgym.club',
    passwordDigest: demoDigest('Password123!'),
    role: 'member',
    phone: '+91 98201 44510',
    membershipPlan: 'ULTIMATE',
    membershipStatus: 'Active',
    membershipExpiry: '2027-06-30',
    trainingLevel: 'Intermediate',
    joinDate: '2025-01-12',
    heightCm: 179,
    weightKg: 80,
    goal: 'Build Lean Muscle & Boxing Conditioning',
    avatar: getMedia('trainerMarcus'),
  },
  {
    id: 'usr-admin-1',
    name: 'Vikram Malhotra',
    email: 'admin@mrgym.club',
    passwordDigest: demoDigest('Admin123!'),
    role: 'admin',
    phone: '+91 98110 22345',
    membershipPlan: 'CLUB DIRECTOR',
    membershipStatus: 'Active',
    membershipExpiry: '2030-12-31',
    trainingLevel: 'Advanced',
    joinDate: '2016-03-01',
    heightCm: 182,
    weightKg: 86,
    goal: 'Club Operations & Coaching Oversight',
    avatar: getMedia('strength'),
  },
  {
    id: 'usr-trainer-1',
    name: 'Dante Reyes',
    email: 'trainer@mrgym.club',
    passwordDigest: demoDigest('Trainer123!'),
    role: 'trainer',
    phone: '+91 98204 55110',
    membershipPlan: 'HEAD COACH',
    membershipStatus: 'Active',
    membershipExpiry: '2030-12-31',
    trainingLevel: 'Advanced',
    joinDate: '2018-06-15',
    heightCm: 180,
    weightKg: 79,
    goal: 'Boxing & Conditioning Coaching',
    avatar: getMedia('charDarius'),
  },
  {
    id: 'usr-coach-1',
    name: 'Sofia Mendez',
    email: 'coach@mrgym.club',
    passwordDigest: demoDigest('Coach123!'),
    role: 'coach',
    phone: '+91 98451 77220',
    membershipPlan: 'NUTRITION COACH',
    membershipStatus: 'Active',
    membershipExpiry: '2030-12-31',
    trainingLevel: 'Intermediate',
    joinDate: '2020-02-01',
    heightCm: 168,
    weightKg: 60,
    goal: 'Sustainable Nutrition & Habit Coaching',
    avatar: getMedia('trainerMaya'),
  },
]

function sanitizeUser(record) {
  if (!record) return null
  const { password: _pw, passwordDigest: _pd, ...safeUser } = record
  return safeUser
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const stored = loadFromStorage(STORAGE_KEYS.USERS, DEMO_USERS)
    // Migrate any legacy demo records missing passwordDigest
    return stored.map((u) => {
      if (u.passwordDigest) return u
      if (u.password) {
        const { password, ...rest } = u
        return { ...rest, passwordDigest: demoDigest(password) }
      }
      return u
    })
  })
  const [currentUser, setCurrentUser] = useState(() => loadFromStorage(STORAGE_KEYS.AUTH, null))

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.USERS, users)
  }, [users])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.AUTH, currentUser)
  }, [currentUser])

  const login = (email, password, remember = true) => {
    const normalized = email.trim().toLowerCase()
    const found =
      users.find((u) => u.email.toLowerCase() === normalized) ||
      DEMO_USERS.find((u) => u.email.toLowerCase() === normalized)
    if (!found) {
      return { ok: false, error: 'No demo account found for that email address.' }
    }
    if (found.passwordDigest !== demoDigest(password)) {
      return { ok: false, error: 'Incorrect password. Try one of the demo credentials below.' }
    }
    const safeUser = sanitizeUser(found)
    setCurrentUser({ ...safeUser, remember })
    return { ok: true, user: safeUser }
  }

  const demoQuickLogin = (role = 'member') => {
    const found =
      users.find((u) => u.role === role) ||
      DEMO_USERS.find((u) => u.role === role) ||
      DEMO_USERS[0]
    const safeUser = sanitizeUser(found)
    setCurrentUser({ ...safeUser, remember: true })
    return safeUser
  }

  const register = ({ name, email, password, phone, plan = 'BASIC' }) => {
    const normalized = email.trim().toLowerCase()
    if (users.some((u) => u.email.toLowerCase() === normalized)) {
      return { ok: false, error: 'An account with this email already exists in local demo storage.' }
    }
    const expiryDate = new Date()
    expiryDate.setMonth(expiryDate.getMonth() + 1)
    const newUser = {
      id: generateId('usr'),
      name: name.trim(),
      email: normalized,
      passwordDigest: demoDigest(password),
      role: 'member',
      phone: phone?.trim() || '+91 98201 00000',
      membershipPlan: plan.toUpperCase(),
      membershipStatus: 'Active',
      membershipExpiry: expiryDate.toISOString().split('T')[0],
      trainingLevel: 'Beginner',
      joinDate: new Date().toISOString().split('T')[0],
      heightCm: 175,
      weightKg: 74,
      goal: 'Strength & General Fitness',
      avatar: getMedia('trainerMarcus'),
    }
    setUsers((prev) => [...prev, newUser])
    const safeUser = sanitizeUser(newUser)
    setCurrentUser({ ...safeUser, remember: true })
    return { ok: true, user: safeUser }
  }

  const logout = () => {
    setCurrentUser(null)
  }

  const updateProfile = (patch) => {
    if (!currentUser) return
    const updated = { ...currentUser, ...patch }
    setCurrentUser(updated)
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, ...patch } : u)))
  }

  return (
    <AuthContext.Provider
      value={{
        user: currentUser,
        isAuthenticated: Boolean(currentUser),
        login,
        demoQuickLogin,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
