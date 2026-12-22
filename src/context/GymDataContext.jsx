import { createContext, useContext, useEffect, useState } from 'react'
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../utils/storage'
import { generateId } from '../utils/helpers'
import { INITIAL_PROGRAMS } from '../data/programs'
import { INITIAL_BOXING_PROGRAMS } from '../data/boxing'
import { INITIAL_TRAINERS } from '../data/trainers'
import { INITIAL_SCHEDULE } from '../data/schedule'
import { INITIAL_MEMBERSHIP_PLANS } from '../data/memberships'
import {
  INITIAL_ADMIN_MEMBERS,
  INITIAL_BOOKINGS,
  INITIAL_BOXING_PROGRESS,
  INITIAL_EQUIPMENT,
  INITIAL_GOALS,
  INITIAL_PAYMENTS,
  INITIAL_WORKOUT_LOGS,
} from '../data/adminData'
import { CLUB_INFO } from '../data/clubInfo'

const GymDataContext = createContext(null)

export function GymDataProvider({ children }) {
  const [members, setMembers] = useState(() => loadFromStorage(STORAGE_KEYS.MEMBERS, INITIAL_ADMIN_MEMBERS))
  const [trainers, setTrainers] = useState(() => loadFromStorage(STORAGE_KEYS.TRAINERS, INITIAL_TRAINERS))
  const [programs, setPrograms] = useState(() => loadFromStorage(STORAGE_KEYS.PROGRAMS, INITIAL_PROGRAMS))
  const [boxingClasses, setBoxingClasses] = useState(() =>
    loadFromStorage(STORAGE_KEYS.BOXING_CLASSES, INITIAL_BOXING_PROGRAMS)
  )
  const [schedule, setSchedule] = useState(() => loadFromStorage(STORAGE_KEYS.SCHEDULE, INITIAL_SCHEDULE))
  const [bookings, setBookings] = useState(() => loadFromStorage(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS))
  const [equipment, setEquipment] = useState(() => loadFromStorage(STORAGE_KEYS.EQUIPMENT, INITIAL_EQUIPMENT))
  const [payments, setPayments] = useState(() => loadFromStorage(STORAGE_KEYS.PAYMENTS, INITIAL_PAYMENTS))
  const [plans, setPlans] = useState(() => loadFromStorage(STORAGE_KEYS.MEMBERSHIP_PLANS, INITIAL_MEMBERSHIP_PLANS))
  const [workoutLogs, setWorkoutLogs] = useState(() => loadFromStorage(STORAGE_KEYS.WORKOUT_LOGS, INITIAL_WORKOUT_LOGS))
  const [boxingProgress, setBoxingProgress] = useState(() =>
    loadFromStorage(STORAGE_KEYS.BOXING_PROGRESS, INITIAL_BOXING_PROGRESS)
  )
  const [goals, setGoals] = useState(() => loadFromStorage(STORAGE_KEYS.MEMBER_GOALS, INITIAL_GOALS))
  const [clubSettings, setClubSettings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CLUB_SETTINGS, {
      clubName: CLUB_INFO.brand,
      tagline: CLUB_INFO.tagline,
      phone: CLUB_INFO.phone,
      email: CLUB_INFO.email,
      address: CLUB_INFO.address,
      allowDemoBookings: true,
      maintenanceAlerts: true,
    })
  )

  useEffect(() => saveToStorage(STORAGE_KEYS.MEMBERS, members), [members])
  useEffect(() => saveToStorage(STORAGE_KEYS.TRAINERS, trainers), [trainers])
  useEffect(() => saveToStorage(STORAGE_KEYS.PROGRAMS, programs), [programs])
  useEffect(() => saveToStorage(STORAGE_KEYS.BOXING_CLASSES, boxingClasses), [boxingClasses])
  useEffect(() => saveToStorage(STORAGE_KEYS.SCHEDULE, schedule), [schedule])
  useEffect(() => saveToStorage(STORAGE_KEYS.BOOKINGS, bookings), [bookings])
  useEffect(() => saveToStorage(STORAGE_KEYS.EQUIPMENT, equipment), [equipment])
  useEffect(() => saveToStorage(STORAGE_KEYS.PAYMENTS, payments), [payments])
  useEffect(() => saveToStorage(STORAGE_KEYS.MEMBERSHIP_PLANS, plans), [plans])
  useEffect(() => saveToStorage(STORAGE_KEYS.WORKOUT_LOGS, workoutLogs), [workoutLogs])
  useEffect(() => saveToStorage(STORAGE_KEYS.BOXING_PROGRESS, boxingProgress), [boxingProgress])
  useEffect(() => saveToStorage(STORAGE_KEYS.MEMBER_GOALS, goals), [goals])
  useEffect(() => saveToStorage(STORAGE_KEYS.CLUB_SETTINGS, clubSettings), [clubSettings])

  // Generic CRUD helpers
  const makeCrud = (setter, prefix) => ({
    add: (item) => setter((prev) => [{ ...item, id: item.id || generateId(prefix) }, ...prev]),
    update: (id, patch) => setter((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it))),
    remove: (id) => setter((prev) => prev.filter((it) => it.id !== id)),
  })

  const bookScheduleClass = (slot, memberName = 'Guest Member') => {
    const existing = bookings.find(
      (b) => b.member === memberName && b.className === slot.className && b.day === slot.day && b.time === slot.time
    )
    if (existing) {
      return { ok: false, error: 'You already have a demo booking for this session.' }
    }
    if (slot.bookedSeats >= slot.totalSeats) {
      return { ok: false, error: 'This session is currently full.' }
    }
    setSchedule((prev) =>
      prev.map((s) => (s.id === slot.id ? { ...s, bookedSeats: Math.min(s.totalSeats, s.bookedSeats + 1) } : s))
    )
    const booking = {
      id: generateId('bk'),
      member: memberName,
      className: slot.className,
      day: slot.day,
      time: slot.time,
      trainer: slot.trainer,
      category: slot.category,
      status: 'Confirmed',
    }
    setBookings((prev) => [booking, ...prev])
    return { ok: true, booking }
  }

  const cancelBooking = (bookingId) => {
    const target = bookings.find((b) => b.id === bookingId)
    setBookings((prev) => prev.filter((b) => b.id !== bookingId))
    if (target) {
      setSchedule((prev) =>
        prev.map((s) =>
          s.className === target.className && s.day === target.day && s.time === target.time
            ? { ...s, bookedSeats: Math.max(0, s.bookedSeats - 1) }
            : s
        )
      )
    }
  }

  const bookQuickBoxingOrConsultation = ({ memberName, className, day, time, trainer, category }) => {
    const booking = {
      id: generateId('bk'),
      member: memberName || 'Demo Member',
      className,
      day: day || 'Flexible',
      time: time || 'TBD',
      trainer: trainer || 'MR.GYM Coach',
      category: category || 'Consultation',
      status: 'Confirmed',
    }
    setBookings((prev) => [booking, ...prev])
    return booking
  }

  const recordDemoPayment = ({ member, plan, amount, method = 'Demo UPI · member@upi' }) => {
    const entry = {
      id: generateId('pay'),
      member,
      plan,
      amount,
      date: new Date().toISOString().split('T')[0],
      method,
      status: 'Recorded (Demo)',
    }
    setPayments((prev) => [entry, ...prev])
    return entry
  }

  const updateBoxingSkill = (id, score) => {
    setBoxingProgress((prev) => prev.map((s) => (s.id === id ? { ...s, score: Number(score) } : s)))
  }

  const resetAllDemoData = () => {
    setMembers(INITIAL_ADMIN_MEMBERS)
    setTrainers(INITIAL_TRAINERS)
    setPrograms(INITIAL_PROGRAMS)
    setBoxingClasses(INITIAL_BOXING_PROGRAMS)
    setSchedule(INITIAL_SCHEDULE)
    setBookings(INITIAL_BOOKINGS)
    setEquipment(INITIAL_EQUIPMENT)
    setPayments(INITIAL_PAYMENTS)
    setPlans(INITIAL_MEMBERSHIP_PLANS)
    setWorkoutLogs(INITIAL_WORKOUT_LOGS)
    setBoxingProgress(INITIAL_BOXING_PROGRESS)
    setGoals(INITIAL_GOALS)
  }

  return (
    <GymDataContext.Provider
      value={{
        members,
        membersCrud: makeCrud(setMembers, 'mem'),
        trainers,
        trainersCrud: makeCrud(setTrainers, 'tr'),
        programs,
        programsCrud: makeCrud(setPrograms, 'prog'),
        boxingClasses,
        boxingCrud: makeCrud(setBoxingClasses, 'box'),
        schedule,
        scheduleCrud: makeCrud(setSchedule, 'sch'),
        bookings,
        bookingsCrud: makeCrud(setBookings, 'bk'),
        equipment,
        equipmentCrud: makeCrud(setEquipment, 'eq'),
        payments,
        paymentsCrud: makeCrud(setPayments, 'pay'),
        plans,
        plansCrud: makeCrud(setPlans, 'plan'),
        workoutLogs,
        workoutLogsCrud: makeCrud(setWorkoutLogs, 'wl'),
        boxingProgress,
        updateBoxingSkill,
        goals,
        goalsCrud: makeCrud(setGoals, 'gl'),
        clubSettings,
        setClubSettings,
        bookScheduleClass,
        cancelBooking,
        bookQuickBoxingOrConsultation,
        recordDemoPayment,
        resetAllDemoData,
      }}
    >
      {children}
    </GymDataContext.Provider>
  )
}

export function useGymData() {
  const ctx = useContext(GymDataContext)
  if (!ctx) throw new Error('useGymData must be used within GymDataProvider')
  return ctx
}
