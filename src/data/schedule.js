export const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const SCHEDULE_CATEGORIES = [
  'All',
  'Weight Training',
  'Cardio',
  'Bodybuilding',
  'Boxing',
  'CrossFit',
  'HIIT',
  'Yoga',
  'Strength Training',
  'Personal Training',
]

export const INITIAL_SCHEDULE = [
  { id: 'sch-1', day: 'Monday', time: '06:30 – 07:30', className: 'Iron Foundation Lift', category: 'Strength Training', trainer: 'Marcus Vance', level: 'Beginner', totalSeats: 18, bookedSeats: 12, zone: 'Strength Floor' },
  { id: 'sch-2', day: 'Monday', time: '09:00 – 09:45', className: 'Heavy Bag Power Rounds', category: 'Boxing', trainer: 'Maya Alvarez', level: 'Beginner', totalSeats: 20, bookedSeats: 15, zone: 'Boxing Arena' },
  { id: 'sch-3', day: 'Monday', time: '12:00 – 12:50', className: 'Metabolic Burn HIIT', category: 'HIIT', trainer: 'Elena Rostova', level: 'Intermediate', totalSeats: 16, bookedSeats: 11, zone: 'Turf Zone' },
  { id: 'sch-4', day: 'Monday', time: '18:00 – 19:00', className: 'Hypertrophy Chest & Back', category: 'Bodybuilding', trainer: 'Devon Carter', level: 'Intermediate', totalSeats: 14, bookedSeats: 10, zone: 'Free Weights' },
  { id: 'sch-5', day: 'Monday', time: '19:30 – 20:30', className: 'Technical Boxing & Mitts', category: 'Boxing', trainer: 'Dante Reyes', level: 'Intermediate', totalSeats: 12, bookedSeats: 9, zone: 'Boxing Ring' },

  { id: 'sch-6', day: 'Tuesday', time: '07:00 – 08:00', className: 'CrossFit Engine WOD', category: 'CrossFit', trainer: 'Tarek Hassan', level: 'Advanced', totalSeats: 16, bookedSeats: 13, zone: 'Turf Zone' },
  { id: 'sch-7', day: 'Tuesday', time: '10:30 – 11:15', className: 'Curved Treadmill Sprint Lab', category: 'Cardio', trainer: 'Elena Rostova', level: 'Beginner', totalSeats: 15, bookedSeats: 8, zone: 'Cardio Studio' },
  { id: 'sch-8', day: 'Tuesday', time: '17:30 – 18:30', className: 'Boxing HIIT Express', category: 'Boxing', trainer: 'Victor Okafor', level: 'Beginner', totalSeats: 20, bookedSeats: 14, zone: 'Boxing Arena' },
  { id: 'sch-9', day: 'Tuesday', time: '19:00 – 20:00', className: 'Powerlifting Squat Wave', category: 'Strength Training', trainer: 'Marcus Vance', level: 'Advanced', totalSeats: 10, bookedSeats: 7, zone: 'Rack Bay' },

  { id: 'sch-10', day: 'Wednesday', time: '06:30 – 07:30', className: 'Full-Body Weight Training', category: 'Weight Training', trainer: 'Devon Carter', level: 'Beginner', totalSeats: 16, bookedSeats: 9, zone: 'Free Weights' },
  { id: 'sch-11', day: 'Wednesday', time: '12:15 – 13:00', className: 'Athletic Core & Mobility Yoga', category: 'Yoga', trainer: 'Sofia Mendez', level: 'Beginner', totalSeats: 22, bookedSeats: 12, zone: 'Recovery Studio' },
  { id: 'sch-12', day: 'Wednesday', time: '18:00 – 19:00', className: 'Boxing Footwork & Speed Bag', category: 'Boxing', trainer: 'Victor Okafor', level: 'Intermediate', totalSeats: 14, bookedSeats: 8, zone: 'Boxing Arena' },
  { id: 'sch-13', day: 'Wednesday', time: '19:30 – 20:30', className: 'Conditioning Sled & Ropes', category: 'HIIT', trainer: 'Tarek Hassan', level: 'Advanced', totalSeats: 16, bookedSeats: 13, zone: 'Turf Zone' },

  { id: 'sch-14', day: 'Thursday', time: '07:00 – 08:00', className: 'Upper Body Specialization', category: 'Bodybuilding', trainer: 'Devon Carter', level: 'Advanced', totalSeats: 12, bookedSeats: 9, zone: 'Free Weights' },
  { id: 'sch-15', day: 'Thursday', time: '11:00 – 12:00', className: '1-on-1 Personal Training Slot', category: 'Personal Training', trainer: 'Marcus Vance', level: 'Beginner', totalSeats: 4, bookedSeats: 2, zone: 'PT Bay' },
  { id: 'sch-16', day: 'Thursday', time: '18:00 – 19:00', className: 'Pro Boxing Fitness', category: 'Boxing', trainer: 'Maya Alvarez', level: 'Intermediate', totalSeats: 18, bookedSeats: 13, zone: 'Boxing Arena' },
  { id: 'sch-17', day: 'Thursday', time: '19:30 – 20:45', className: 'Supervised Defensive Sparring', category: 'Boxing', trainer: 'Dante Reyes', level: 'Advanced', totalSeats: 8, bookedSeats: 6, zone: 'Competition Ring' },

  { id: 'sch-18', day: 'Friday', time: '06:30 – 07:30', className: 'Heavy Deadlift Clinic', category: 'Strength Training', trainer: 'Marcus Vance', level: 'Intermediate', totalSeats: 12, bookedSeats: 8, zone: 'Rack Bay' },
  { id: 'sch-19', day: 'Friday', time: '12:00 – 12:45', className: 'Zone-2 & Assault Bike Engine', category: 'Cardio', trainer: 'Elena Rostova', level: 'Intermediate', totalSeats: 16, bookedSeats: 10, zone: 'Cardio Studio' },
  { id: 'sch-20', day: 'Friday', time: '17:30 – 18:30', className: 'Friday Night Fight Conditioning', category: 'Boxing', trainer: 'Dante Reyes', level: 'Intermediate', totalSeats: 20, bookedSeats: 16, zone: 'Boxing Arena' },
  { id: 'sch-21', day: 'Friday', time: '19:00 – 20:00', className: 'CrossFit Benchmark WOD', category: 'CrossFit', trainer: 'Tarek Hassan', level: 'Advanced', totalSeats: 16, bookedSeats: 11, zone: 'Turf Zone' },

  { id: 'sch-22', day: 'Saturday', time: '08:30 – 09:30', className: 'Weekend Bodybuilding Pump', category: 'Bodybuilding', trainer: 'Devon Carter', level: 'Intermediate', totalSeats: 16, bookedSeats: 11, zone: 'Free Weights' },
  { id: 'sch-23', day: 'Saturday', time: '10:00 – 11:00', className: 'Beginner Boxing Fundamentals', category: 'Boxing', trainer: 'Maya Alvarez', level: 'Beginner', totalSeats: 20, bookedSeats: 14, zone: 'Boxing Arena' },
  { id: 'sch-24', day: 'Saturday', time: '11:30 – 12:30', className: 'Barbell & Kettlebell Flow', category: 'Weight Training', trainer: 'Tarek Hassan', level: 'Beginner', totalSeats: 16, bookedSeats: 9, zone: 'Turf Zone' },

  { id: 'sch-25', day: 'Sunday', time: '09:30 – 10:30', className: 'Fighter Mobility & Yoga Reset', category: 'Yoga', trainer: 'Sofia Mendez', level: 'Beginner', totalSeats: 24, bookedSeats: 13, zone: 'Recovery Studio' },
  { id: 'sch-26', day: 'Sunday', time: '11:00 – 12:00', className: 'Open Heavy Bag Conditioning', category: 'Boxing', trainer: 'Victor Okafor', level: 'Beginner', totalSeats: 20, bookedSeats: 11, zone: 'Boxing Arena' },
  { id: 'sch-27', day: 'Sunday', time: '14:00 – 15:00', className: 'Personal Training Assessment', category: 'Personal Training', trainer: 'Devon Carter', level: 'Beginner', totalSeats: 6, bookedSeats: 3, zone: 'PT Bay' },
]
