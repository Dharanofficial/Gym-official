import { createContext, useContext, useEffect, useState } from 'react'
import { loadFromStorage, saveToStorage } from '../utils/storage'
import { generateId } from '../utils/helpers'
import { INITIAL_LIVE_BOXING_CLASSES, INITIAL_VIDEO_LESSONS } from '../data/onlineBoxing'
import {
  DEFAULT_WEEKLY_PLAN,
  INITIAL_COACH_MESSAGES,
  INITIAL_WEIGHT_ENTRIES,
} from '../data/weightLoss'

const KEYS = {
  LESSONS: 'mrgym_online_v1_lessons',
  LIVE_CLASSES: 'mrgym_online_v1_live_classes',
  COMPLETED: 'mrgym_online_v1_completed_lessons',
  BOOKMARKS: 'mrgym_online_v1_bookmarked_lessons',
  LAST_WATCHED: 'mrgym_online_v1_last_watched',
  LIVE_BOOKINGS: 'mrgym_online_v1_live_bookings',
  ASSESSMENT: 'mrgym_online_v1_assessment',
  WEEKLY_PLAN: 'mrgym_online_v1_weekly_plan',
  WEIGHTS: 'mrgym_online_v1_weight_entries',
  PROGRESS_PHOTOS: 'mrgym_online_v1_progress_photos',
  WATER: 'mrgym_online_v1_water',
  MEAL_LOG: 'mrgym_online_v1_meal_log',
  DIET_PREFS: 'mrgym_online_v1_diet_prefs',
  MESSAGES: 'mrgym_online_v1_coach_messages',
  FEEDBACK: 'mrgym_online_v1_coach_feedback',
}

const OnlinePlatformContext = createContext(null)

export function OnlinePlatformProvider({ children }) {
  const [lessons, setLessons] = useState(() => loadFromStorage(KEYS.LESSONS, INITIAL_VIDEO_LESSONS))
  const [liveClasses, setLiveClasses] = useState(() => loadFromStorage(KEYS.LIVE_CLASSES, INITIAL_LIVE_BOXING_CLASSES))
  const [completedLessons, setCompletedLessons] = useState(() => loadFromStorage(KEYS.COMPLETED, ['vid-1', 'vid-2']))
  const [bookmarkedLessons, setBookmarkedLessons] = useState(() => loadFromStorage(KEYS.BOOKMARKS, ['vid-3', 'vid-7']))
  const [lastWatchedId, setLastWatchedId] = useState(() => loadFromStorage(KEYS.LAST_WATCHED, 'vid-3'))
  const [liveBookings, setLiveBookings] = useState(() => loadFromStorage(KEYS.LIVE_BOOKINGS, ['live-2']))
  const [assessment, setAssessment] = useState(() =>
    loadFromStorage(KEYS.ASSESSMENT, {
      name: 'Arjun Sharma',
      age: 27,
      heightCm: 179,
      currentWeightKg: 80,
      targetWeightKg: '',
      experience: 'Intermediate',
      location: 'Hybrid (Home + Gym)',
      daysPerWeek: 5,
      dailyMinutes: 45,
      preferences: ['Boxing Fitness', 'Weight Training', 'Cardio Training'],
      equipment: 'Dumbbells & hand wraps',
      limitations: 'None reported',
    })
  )
  const [weeklyPlan, setWeeklyPlan] = useState(() => loadFromStorage(KEYS.WEEKLY_PLAN, DEFAULT_WEEKLY_PLAN))
  const [weightEntries, setWeightEntries] = useState(() => loadFromStorage(KEYS.WEIGHTS, INITIAL_WEIGHT_ENTRIES))
  const [progressPhotos, setProgressPhotos] = useState(() => loadFromStorage(KEYS.PROGRESS_PHOTOS, []))
  const [waterGlasses, setWaterGlasses] = useState(() => loadFromStorage(KEYS.WATER, 5))
  const [mealLog, setMealLog] = useState(() =>
    loadFromStorage(KEYS.MEAL_LOG, [
      { id: 'ml-1', slot: 'Breakfast', name: 'Moong Dal Chilla + Mint Chutney', calories: 310, protein: 19, carbs: 42, fat: 7, fibre: 9 },
      { id: 'ml-2', slot: 'Lunch', name: 'Paneer Bhurji + 2 Phulka + Kachumber Salad', calories: 490, protein: 28, carbs: 44, fat: 20, fibre: 8 },
    ])
  )
  const [dietPrefs, setDietPrefs] = useState(() =>
    loadFromStorage(KEYS.DIET_PREFS, {
      preference: 'Vegetarian',
      allergies: '',
      avoidFoods: '',
      nutritionNote: 'Balanced home-cooked meals with steady protein and fibre.',
    })
  )
  const [coachMessages, setCoachMessages] = useState(() => loadFromStorage(KEYS.MESSAGES, INITIAL_COACH_MESSAGES))
  const [coachFeedback, setCoachFeedback] = useState(() =>
    loadFromStorage(KEYS.FEEDBACK, [
      { id: 'fb-1', member: 'Arjun Sharma', author: 'Dante Reyes', note: 'Great hip rotation on the 1-2-3 combo. Keep your rear hand protecting your jaw on exits.', date: '2026-12-21' },
      { id: 'fb-2', member: 'Arjun Sharma', author: 'Sofia Mendez', note: 'Hydration streak is solid — aim for 2.5–3L daily on heavy conditioning days.', date: '2026-12-19' },
    ])
  )

  useEffect(() => saveToStorage(KEYS.LESSONS, lessons), [lessons])
  useEffect(() => saveToStorage(KEYS.LIVE_CLASSES, liveClasses), [liveClasses])
  useEffect(() => saveToStorage(KEYS.COMPLETED, completedLessons), [completedLessons])
  useEffect(() => saveToStorage(KEYS.BOOKMARKS, bookmarkedLessons), [bookmarkedLessons])
  useEffect(() => saveToStorage(KEYS.LAST_WATCHED, lastWatchedId), [lastWatchedId])
  useEffect(() => saveToStorage(KEYS.LIVE_BOOKINGS, liveBookings), [liveBookings])
  useEffect(() => saveToStorage(KEYS.ASSESSMENT, assessment), [assessment])
  useEffect(() => saveToStorage(KEYS.WEEKLY_PLAN, weeklyPlan), [weeklyPlan])
  useEffect(() => saveToStorage(KEYS.WEIGHTS, weightEntries), [weightEntries])
  useEffect(() => saveToStorage(KEYS.PROGRESS_PHOTOS, progressPhotos), [progressPhotos])
  useEffect(() => saveToStorage(KEYS.WATER, waterGlasses), [waterGlasses])
  useEffect(() => saveToStorage(KEYS.MEAL_LOG, mealLog), [mealLog])
  useEffect(() => saveToStorage(KEYS.DIET_PREFS, dietPrefs), [dietPrefs])
  useEffect(() => saveToStorage(KEYS.MESSAGES, coachMessages), [coachMessages])
  useEffect(() => saveToStorage(KEYS.FEEDBACK, coachFeedback), [coachFeedback])

  const toggleLessonComplete = (id) => {
    setCompletedLessons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const toggleLessonBookmark = (id) => {
    setBookmarkedLessons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const bookLiveClass = (classId) => {
    if (liveBookings.includes(classId)) return { ok: false, error: 'Already booked.' }
    const target = liveClasses.find((c) => c.id === classId)
    if (!target || target.booked >= target.capacity || target.status === 'Full') {
      return { ok: false, error: 'This live class is full.' }
    }
    setLiveBookings((prev) => [...prev, classId])
    setLiveClasses((prev) => prev.map((c) => (c.id === classId ? { ...c, booked: c.booked + 1 } : c)))
    return { ok: true }
  }

  const cancelLiveClass = (classId) => {
    setLiveBookings((prev) => prev.filter((id) => id !== classId))
    setLiveClasses((prev) =>
      prev.map((c) => (c.id === classId ? { ...c, booked: Math.max(0, c.booked - 1) } : c))
    )
  }

  const addVideoLesson = (lesson) => setLessons((prev) => [{ ...lesson, id: generateId('vid') }, ...prev])
  const deleteVideoLesson = (id) => setLessons((prev) => prev.filter((l) => l.id !== id))

  const addLiveClass = (cls) => setLiveClasses((prev) => [{ ...cls, id: generateId('live'), booked: 0 }, ...prev])
  const deleteLiveClass = (id) => setLiveClasses((prev) => prev.filter((c) => c.id !== id))

  const toggleWorkoutDone = (dayId) =>
    setWeeklyPlan((prev) => prev.map((d) => (d.id === dayId ? { ...d, done: !d.done } : d)))

  const updateWorkoutDay = (dayId, patch) =>
    setWeeklyPlan((prev) => prev.map((d) => (d.id === dayId ? { ...d, ...patch } : d)))

  const addWeightEntry = (entry) =>
    setWeightEntries((prev) => [...prev, { ...entry, id: generateId('we'), weight: Number(entry.weight) }])

  const deleteWeightEntry = (id) => setWeightEntries((prev) => prev.filter((e) => e.id !== id))

  const addProgressPhoto = (photo) =>
    setProgressPhotos((prev) => [{ ...photo, id: generateId('pp'), date: new Date().toISOString().split('T')[0] }, ...prev])

  const deleteProgressPhoto = (id) => setProgressPhotos((prev) => prev.filter((p) => p.id !== id))

  const addMealToLog = (food) => setMealLog((prev) => [...prev, { ...food, id: generateId('ml') }])
  const removeMealFromLog = (id) => setMealLog((prev) => prev.filter((m) => m.id !== id))

  const sendCoachMessage = (sender, role, text) =>
    setCoachMessages((prev) => [
      ...prev,
      { id: generateId('msg'), sender, role, text, time: 'Just now (Demo)' },
    ])

  const addCoachFeedback = ({ member, author, note }) =>
    setCoachFeedback((prev) => [
      { id: generateId('fb'), member, author, note, date: new Date().toISOString().split('T')[0] },
      ...prev,
    ])

  return (
    <OnlinePlatformContext.Provider
      value={{
        lessons,
        addVideoLesson,
        deleteVideoLesson,
        liveClasses,
        addLiveClass,
        deleteLiveClass,
        completedLessons,
        toggleLessonComplete,
        bookmarkedLessons,
        toggleLessonBookmark,
        lastWatchedId,
        setLastWatchedId,
        liveBookings,
        bookLiveClass,
        cancelLiveClass,
        assessment,
        setAssessment,
        weeklyPlan,
        toggleWorkoutDone,
        updateWorkoutDay,
        weightEntries,
        addWeightEntry,
        deleteWeightEntry,
        progressPhotos,
        addProgressPhoto,
        deleteProgressPhoto,
        waterGlasses,
        setWaterGlasses,
        mealLog,
        addMealToLog,
        removeMealFromLog,
        dietPrefs,
        setDietPrefs,
        coachMessages,
        sendCoachMessage,
        coachFeedback,
        addCoachFeedback,
      }}
    >
      {children}
    </OnlinePlatformContext.Provider>
  )
}

export function useOnlinePlatform() {
  const ctx = useContext(OnlinePlatformContext)
  if (!ctx) throw new Error('useOnlinePlatform must be used within OnlinePlatformProvider')
  return ctx
}
