export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(dateString) {
  if (!dateString) return '—'
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return dateString
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function calculateBMI(weightKg, heightCm) {
  const w = Number(weightKg)
  const h = Number(heightCm) / 100
  if (!w || !h || w <= 0 || h <= 0) return null
  const bmi = w / (h * h)
  let category = 'Normal'
  let color = '#C6FF00'
  if (bmi < 18.5) {
    category = 'Underweight'
    color = '#60A5FA'
  } else if (bmi < 25) {
    category = 'Optimal / Normal'
    color = '#C6FF00'
  } else if (bmi < 30) {
    category = 'Elevated / Athletic Build'
    color = '#F59E0B'
  } else {
    category = 'High BMI Range'
    color = '#F44336'
  }
  return {
    value: Number(bmi.toFixed(1)),
    category,
    color,
  }
}

export function calculateCalories({ weightKg, heightCm, age, gender, activityFactor, goal }) {
  const w = Number(weightKg)
  const h = Number(heightCm)
  const a = Number(age)
  if (!w || !h || !a) return null
  const base = 10 * w + 6.25 * h - 5 * a + (gender === 'female' ? -161 : 5)
  const tdee = Math.round(base * Number(activityFactor || 1.55))
  let target = tdee
  if (goal === 'cut') target = tdee - 450
  if (goal === 'bulk') target = tdee + 350
  return {
    bmr: Math.round(base),
    maintenance: tdee,
    target,
    proteinG: Math.round(w * 2),
    carbsG: Math.round((target * 0.4) / 4),
    fatsG: Math.round((target * 0.25) / 9),
  }
}

export function exportCsv(filename, rows) {
  if (!rows || !rows.length) return
  const headers = Object.keys(rows[0])
  const csv = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((h) => {
          const val = String(row[h] ?? '').replace(/"/g, '""')
          return `"${val}"`
        })
        .join(',')
    ),
  ].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}
