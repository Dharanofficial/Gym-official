export const STORAGE_KEYS = {
  AUTH: 'mrgym_in_v1_auth_user',
  USERS: 'mrgym_in_v1_registered_users',
  MEMBERS: 'mrgym_in_v1_members',
  TRAINERS: 'mrgym_in_v1_trainers',
  PROGRAMS: 'mrgym_in_v1_programs',
  BOXING_CLASSES: 'mrgym_in_v1_boxing_classes',
  SCHEDULE: 'mrgym_in_v1_schedule',
  BOOKINGS: 'mrgym_in_v1_bookings',
  EQUIPMENT: 'mrgym_in_v1_equipment',
  PAYMENTS: 'mrgym_in_v1_payments',
  MEMBERSHIP_PLANS: 'mrgym_in_v1_plans',
  WORKOUT_LOGS: 'mrgym_in_v1_workout_logs',
  BOXING_PROGRESS: 'mrgym_in_v1_boxing_progress',
  MEMBER_GOALS: 'mrgym_in_v1_member_goals',
  CLUB_SETTINGS: 'mrgym_in_v1_settings',
}

export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage quota errors in demo mode
  }
}
