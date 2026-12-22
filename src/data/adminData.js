export const INITIAL_ADMIN_MEMBERS = [
  { id: 'mem-101', name: 'Arjun Sharma', email: 'member@mrgym.club', phone: '+91 98201 44510', plan: 'ULTIMATE', status: 'Active', expiry: '2027-06-30', level: 'Intermediate', joined: '2025-01-12' },
  { id: 'mem-102', name: 'Priya Nair', email: 'priya.demo@mrgym.in', phone: '+91 98450 21890', plan: 'PREMIUM', status: 'Active', expiry: '2027-03-15', level: 'Intermediate', joined: '2025-04-02' },
  { id: 'mem-103', name: 'Rohan Kulkarni', email: 'rohan.demo@mrgym.in', phone: '+91 97650 33412', plan: 'ULTIMATE', status: 'Active', expiry: '2027-09-01', level: 'Advanced', joined: '2024-08-19' },
  { id: 'mem-104', name: 'Ananya Deshmukh', email: 'ananya.demo@mrgym.in', phone: '+91 98111 76234', plan: 'BASIC', status: 'Expired', expiry: '2026-11-30', level: 'Beginner', joined: '2025-11-30' },
  { id: 'mem-105', name: 'Siddharth Rao', email: 'siddharth.demo@mrgym.in', phone: '+91 99001 55821', plan: 'ULTIMATE', status: 'Active', expiry: '2027-05-20', level: 'Advanced', joined: '2024-02-11' },
  { id: 'mem-106', name: 'Kavya Iyer', email: 'kavya.demo@mrgym.in', phone: '+91 98840 12098', plan: 'PREMIUM', status: 'Active', expiry: '2027-04-12', level: 'Beginner', joined: '2026-01-08' },
  { id: 'mem-107', name: 'Devendra Singh', email: 'devendra.demo@mrgym.in', phone: '+91 98330 90451', plan: 'BASIC', status: 'Expired', expiry: '2026-10-15', level: 'Beginner', joined: '2025-10-15' },
  { id: 'mem-108', name: 'Zara Khan', email: 'zara.demo@mrgym.in', phone: '+91 98209 67123', plan: 'PREMIUM', status: 'Active', expiry: '2027-08-22', level: 'Intermediate', joined: '2025-07-04' },
]

export const INITIAL_EQUIPMENT = [
  { id: 'eq-1', name: 'Calibrated Competition Power Rack', category: 'Strength', quantity: 18, condition: 'Excellent', lastService: '2026-11-12', zone: 'Strength Floor' },
  { id: 'eq-2', name: '70 kg Pro Leather Heavy Bag', category: 'Boxing', quantity: 24, condition: 'Good', lastService: '2026-12-01', zone: 'Boxing Arena' },
  { id: 'eq-3', name: 'Curved Manual Sprint Treadmill', category: 'Cardio', quantity: 12, condition: 'Excellent', lastService: '2026-10-28', zone: 'Cardio Studio' },
  { id: 'eq-4', name: 'Air Assault Bike Pro', category: 'Cardio', quantity: 10, condition: 'Maintenance Due', lastService: '2026-08-19', zone: 'Turf Zone' },
  { id: 'eq-5', name: 'Plate-Loaded Chest Press', category: 'Bodybuilding', quantity: 6, condition: 'Excellent', lastService: '2026-11-24', zone: 'Free Weights' },
  { id: 'eq-6', name: 'Hardwood Speed Bag Platform', category: 'Boxing', quantity: 8, condition: 'Good', lastService: '2026-11-05', zone: 'Boxing Arena' },
  { id: 'eq-7', name: 'Weighted Prowler Turf Sled', category: 'Conditioning', quantity: 6, condition: 'Excellent', lastService: '2026-12-03', zone: 'Turf Zone' },
]

export const INITIAL_PAYMENTS = [
  { id: 'pay-901', member: 'Arjun Sharma', plan: 'ULTIMATE (Annual)', amount: 52788, date: '2026-12-18', method: 'Demo UPI · arjun@upi', status: 'Recorded (Demo)' },
  { id: 'pay-902', member: 'Priya Nair', plan: 'PREMIUM (Monthly)', amount: 2999, date: '2026-12-15', method: 'Demo UPI · priya@upi', status: 'Recorded (Demo)' },
  { id: 'pay-903', member: 'Rohan Kulkarni', plan: 'ULTIMATE (Monthly)', amount: 5499, date: '2026-12-12', method: 'Demo NetBanking (HDFC)', status: 'Recorded (Demo)' },
  { id: 'pay-904', member: 'Siddharth Rao', plan: 'ULTIMATE (Monthly)', amount: 5499, date: '2026-12-09', method: 'Demo RuPay ···· 9011', status: 'Recorded (Demo)' },
  { id: 'pay-905', member: 'Ananya Deshmukh', plan: 'BASIC (Monthly)', amount: 1499, date: '2026-11-02', method: 'Demo UPI · ananya@ybl', status: 'Past Due (Demo)' },
  { id: 'pay-906', member: 'Kavya Iyer', plan: 'PREMIUM (Annual)', amount: 28788, date: '2026-12-04', method: 'Demo Visa ···· 7729', status: 'Recorded (Demo)' },
]

export const INITIAL_BOOKINGS = [
  { id: 'bk-1', member: 'Arjun Sharma', className: 'Technical Boxing & Mitts', day: 'Monday', time: '19:30 – 20:30', trainer: 'Dante Reyes', category: 'Boxing', status: 'Confirmed' },
  { id: 'bk-2', member: 'Arjun Sharma', className: 'Powerlifting Squat Wave', day: 'Tuesday', time: '19:00 – 20:00', trainer: 'Marcus Vance', category: 'Strength Training', status: 'Confirmed' },
  { id: 'bk-3', member: 'Priya Nair', className: 'Heavy Bag Power Rounds', day: 'Monday', time: '09:00 – 09:45', trainer: 'Maya Alvarez', category: 'Boxing', status: 'Confirmed' },
  { id: 'bk-4', member: 'Rohan Kulkarni', className: 'CrossFit Engine WOD', day: 'Tuesday', time: '07:00 – 08:00', trainer: 'Tarek Hassan', category: 'CrossFit', status: 'Confirmed' },
]

export const REVENUE_CHART_DATA = [
  { month: 'Jul', revenue: 1840000, members: 2120 },
  { month: 'Aug', revenue: 1980000, members: 2210 },
  { month: 'Sep', revenue: 2125000, members: 2290 },
  { month: 'Oct', revenue: 2290000, members: 2375 },
  { month: 'Nov', revenue: 2460000, members: 2440 },
  { month: 'Dec', revenue: 2680000, members: 2518 },
]

export const MEMBER_PROGRESS_DATA = {
  weightHistory: [
    { week: 'W1', weight: 82.4, target: 78 },
    { week: 'W2', weight: 81.9, target: 78 },
    { week: 'W3', weight: 81.3, target: 78 },
    { week: 'W4', weight: 80.7, target: 78 },
    { week: 'W5', weight: 80.2, target: 78 },
    { week: 'W6', weight: 79.8, target: 78 },
  ],
  workoutFrequency: [
    { day: 'Mon', minutes: 70, calories: 580 },
    { day: 'Tue', minutes: 60, calories: 510 },
    { day: 'Wed', minutes: 45, calories: 410 },
    { day: 'Thu', minutes: 75, calories: 640 },
    { day: 'Fri', minutes: 65, calories: 550 },
    { day: 'Sat', minutes: 80, calories: 720 },
    { day: 'Sun', minutes: 35, calories: 260 },
  ],
  strengthHistory: [
    { month: 'Jul', squat: 120, bench: 85, deadlift: 150 },
    { month: 'Aug', squat: 125, bench: 87.5, deadlift: 157.5 },
    { month: 'Sep', squat: 130, bench: 90, deadlift: 165 },
    { month: 'Oct', squat: 135, bench: 95, deadlift: 172.5 },
    { month: 'Nov', squat: 140, bench: 97.5, deadlift: 180 },
    { month: 'Dec', squat: 145, bench: 100, deadlift: 185 },
  ],
}

export const INITIAL_WORKOUT_LOGS = [
  { id: 'wl-1', date: '2026-12-20', exercise: 'Barbell Back Squat', sets: 4, reps: 6, weight: '125 kg', notes: 'Clean depth, explosive bar speed' },
  { id: 'wl-2', date: '2026-12-19', exercise: 'Heavy Bag Power Rounds', sets: 8, reps: '3 min', weight: '14 oz', notes: 'Focused on jab-cross-lead hook exits' },
  { id: 'wl-3', date: '2026-12-17', exercise: 'Romanian Deadlift', sets: 4, reps: 8, weight: '102.5 kg', notes: 'Slow eccentric, strong hinge' },
]

export const INITIAL_BOXING_PROGRESS = [
  { id: 'bp-1', skill: 'Jab Speed & Snap', score: 82 },
  { id: 'bp-2', skill: 'Guard Discipline', score: 76 },
  { id: 'bp-3', skill: 'Footwork & Angles', score: 71 },
  { id: 'bp-4', skill: 'Heavy Bag Output', score: 88 },
  { id: 'bp-5', skill: 'Combo Flow (1-2-3-2)', score: 79 },
]

export const INITIAL_GOALS = [
  { id: 'gl-1', title: 'Hit 195 kg Conventional Deadlift', progress: 84, target: 'Q1 2027' },
  { id: 'gl-2', title: 'Complete 12 Boxing Rounds Unbroken', progress: 67, target: 'Feb 2027' },
  { id: 'gl-3', title: 'Log 5 Weekly Sessions Consistently', progress: 90, target: 'Weekly Habit' },
]
