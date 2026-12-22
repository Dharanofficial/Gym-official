import { useEffect, useMemo, useState } from 'react'
import {
  BarChart3,
  Calendar,
  CalendarCheck,
  CreditCard,
  Dumbbell,
  ImagePlus,
  LayoutDashboard,
  RotateCcw,
  Settings,
  Shield,
  Swords,
  UserCog,
  Users,
  Wrench,
} from 'lucide-react'
import AdminLayout from '../../layouts/AdminLayout'
import StatisticsCard from '../../components/common/StatisticsCard'
import ProgressChart from '../../components/common/ProgressChart'
import AdminCrudTable from './AdminCrudTable'
import Button from '../../components/common/Button'
import InputField from '../../components/common/InputField'
import Modal from '../../components/common/Modal'
import PhotoUpload from '../../components/forms/PhotoUpload'
import { getMedia } from '../../data/media'
import { useGymData } from '../../context/GymDataContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { REVENUE_CHART_DATA } from '../../data/adminData'
import { formatCurrency } from '../../utils/helpers'

function statusBadge(status) {
  const s = String(status || '').toLowerCase()
  const cls =
    s.includes('active') || s.includes('confirmed') || s.includes('excellent') || s.includes('recorded')
      ? 'bg-[#C6FF00]/12 text-[#C6FF00]'
      : s.includes('expired') || s.includes('past') || s.includes('maintenance')
        ? 'bg-[#F44336]/15 text-[#F44336]'
        : 'bg-white/10 text-zinc-200'
  return <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${cls}`}>{status}</span>
}

export default function AdminDashboard({ initialTab = 'overview' }) {
  const {
    members,
    membersCrud,
    trainers,
    trainersCrud,
    plans,
    plansCrud,
    programs,
    programsCrud,
    boxingClasses,
    boxingCrud,
    schedule,
    scheduleCrud,
    bookings,
    bookingsCrud,
    payments,
    paymentsCrud,
    equipment,
    equipmentCrud,
    clubSettings,
    setClubSettings,
    resetAllDemoData,
  } = useGymData()
  const { user, updateProfile } = useAuth()
  const { showToast } = useToast()

  const [tab, setTab] = useState(initialTab)

  useEffect(() => {
    setTab(initialTab)
  }, [initialTab])
  const [resetOpen, setResetOpen] = useState(false)
  const [studioMedia, setStudioMedia] = useState({
    trainerShot: '',
    galleryShot: getMedia('boxing'),
    bannerCover: getMedia('heroGym'),
  })
  const [adminProfileForm, setAdminProfileForm] = useState({
    name: user?.name || 'Vikram Malhotra',
    email: user?.email || 'admin@mrgym.club',
    phone: user?.phone || '+91 98110 22345',
  })

  const navItems = [
    { key: 'overview', label: 'Overview', icon: LayoutDashboard },
    { key: 'members', label: 'Members', icon: Users, badge: members.length },
    { key: 'trainers', label: 'Trainers', icon: UserCog, badge: trainers.length },
    { key: 'memberships', label: 'Memberships', icon: CreditCard },
    { key: 'programs', label: 'Workout Programs', icon: Dumbbell, badge: programs.length },
    { key: 'boxing', label: 'Boxing Classes', icon: Swords, badge: boxingClasses.length },
    { key: 'schedule', label: 'Schedule', icon: Calendar, badge: schedule.length },
    { key: 'bookings', label: 'Bookings', icon: CalendarCheck, badge: bookings.length },
    { key: 'payments', label: 'Payment Records', icon: CreditCard },
    { key: 'equipment', label: 'Equipment', icon: Wrench, badge: equipment.length },
    { key: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { key: 'media', label: 'Photo Studio', icon: ImagePlus },
    { key: 'profile', label: 'Admin Profile', icon: Shield },
    { key: 'settings', label: 'Settings', icon: Settings },
  ]

  const stats = useMemo(() => {
    const active = members.filter((m) => m.status === 'Active').length
    const expired = members.filter((m) => m.status === 'Expired').length
    const totalRevenue = payments
      .filter((p) => !String(p.status).toLowerCase().includes('past'))
      .reduce((acc, p) => acc + Number(p.amount || 0), 0)
    return { active, expired, totalRevenue }
  }, [members, payments])

  const planDistribution = useMemo(() => {
    const map = { BASIC: 0, PREMIUM: 0, ULTIMATE: 0 }
    members.forEach((m) => {
      if (map[m.plan] !== undefined) map[m.plan] += 1
    })
    return Object.entries(map).map(([plan, count]) => ({ plan, count }))
  }, [members])

  const notifyCrud = (label, fn) => (...args) => {
    fn(...args)
    showToast(`${label} updated in local demo storage.`, 'success', 'Saved')
  }

  return (
    <AdminLayout
      items={navItems}
      activeKey={tab}
      onSelect={setTab}
      title="Admin Console"
      subtitle="MR.GYM Operations · LocalStorage Demo Data"
      actionLabel="View Reports"
      onActionClick={() => setTab('reports')}
    >
      {/* 1. OVERVIEW */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatisticsCard label="Total Members" value={members.length} subtext="Demo directory records" trend="+8%" icon={Users} accent="lime" />
            <StatisticsCard label="Active / Expired" value={`${stats.active} / ${stats.expired}`} subtext="Membership statuses" icon={CreditCard} accent="lime" />
            <StatisticsCard label="Trainers & Classes" value={`${trainers.length} / ${schedule.length}`} subtext="Active coaching roster" icon={UserCog} accent="blue" />
            <StatisticsCard label="Recorded Revenue (Demo)" value={formatCurrency(stats.totalRevenue)} subtext="Sample ledger only" trend="+14%" icon={BarChart3} accent="crimson" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <ProgressChart
                title="Monthly Revenue Overview (Demo Data)"
                subtitle="Simulated club growth trend — no live payments processed"
                type="area"
                data={REVENUE_CHART_DATA}
                xKey="month"
                series={[{ key: 'revenue', name: 'Revenue (₹)', color: '#F44336' }]}
                height={280}
              />
            </div>
            <div className="lg:col-span-4">
              <ProgressChart
                title="Members by Plan"
                subtitle="Current demo directory breakdown"
                type="bar"
                data={planDistribution}
                xKey="plan"
                series={[{ key: 'count', name: 'Members', color: '#C6FF00' }]}
                height={280}
              />
            </div>
          </div>

          <div className="bg-[#161616] border border-white/8 rounded-2xl p-5">
            <h3 className="font-display text-xl font-bold uppercase text-white mb-3">Quick Management Jump</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { key: 'members', label: 'Members' },
                { key: 'trainers', label: 'Trainers' },
                { key: 'programs', label: 'Programs' },
                { key: 'boxing', label: 'Boxing' },
                { key: 'bookings', label: 'Bookings' },
                { key: 'equipment', label: 'Equipment' },
              ].map((q) => (
                <button
                  key={q.key}
                  type="button"
                  onClick={() => setTab(q.key)}
                  className="py-3 px-4 rounded-xl bg-[#111] border border-white/10 hover:border-[#F44336]/60 text-xs font-bold uppercase tracking-wider text-zinc-200 hover:text-white cursor-pointer transition-colors"
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. MEMBER MANAGEMENT */}
      {tab === 'members' && (
        <AdminCrudTable
          title="Member Management"
          subtitle="Search, sort, filter, add, edit, view, or delete member records."
          rows={members}
          exportName="mrgym-members-demo.csv"
          addLabel="Add Member"
          filterKey="status"
          filterOptions={['All', 'Active', 'Expired']}
          onAdd={notifyCrud('Member', (data) =>
            membersCrud.add({ ...data, joined: new Date().toISOString().split('T')[0] })
          )}
          onUpdate={notifyCrud('Member', membersCrud.update)}
          onDelete={notifyCrud('Member', membersCrud.remove)}
          columns={[
            { key: 'name', label: 'Name' },
            { key: 'email', label: 'Email' },
            { key: 'plan', label: 'Plan' },
            { key: 'level', label: 'Level' },
            { key: 'status', label: 'Status', render: (v) => statusBadge(v) },
            { key: 'expiry', label: 'Expiry' },
          ]}
          fields={[
            { key: 'name', label: 'Full Name' },
            { key: 'email', label: 'Email', type: 'email' },
            { key: 'phone', label: 'Phone' },
            { key: 'plan', label: 'Plan', as: 'select', options: ['BASIC', 'PREMIUM', 'ULTIMATE'] },
            { key: 'level', label: 'Level', as: 'select', options: ['Beginner', 'Intermediate', 'Advanced'] },
            { key: 'status', label: 'Status', as: 'select', options: ['Active', 'Expired'] },
            { key: 'expiry', label: 'Expiry Date', type: 'date', defaultValue: '2027-06-30' },
          ]}
        />
      )}

      {/* 3. TRAINER MANAGEMENT */}
      {tab === 'trainers' && (
        <AdminCrudTable
          title="Trainer Management"
          subtitle="Manage MR.GYM strength, bodybuilding, boxing, cardio & nutrition coaches."
          rows={trainers}
          exportName="mrgym-trainers-demo.csv"
          addLabel="Add Trainer"
          filterKey="category"
          filterOptions={['All', 'Personal Fitness Trainers', 'Bodybuilding Coaches', 'Strength Coaches', 'Boxing Coaches', 'Cardio Trainers', 'Nutrition Coaches']}
          onAdd={notifyCrud('Trainer', (data) =>
            trainersCrud.add({
              ...data,
              experience: Number(data.experience || 3),
              rating: Number(data.rating || 4.8),
              clients: 20,
              certifications: ['CPT Certified'],
              specialties: [data.role],
              imageKey: data.category === 'Boxing Coaches' ? 'trainerMaya' : 'trainerMarcus',
            })
          )}
          onUpdate={notifyCrud('Trainer', trainersCrud.update)}
          onDelete={notifyCrud('Trainer', trainersCrud.remove)}
          columns={[
            { key: 'name', label: 'Coach' },
            { key: 'role', label: 'Role' },
            { key: 'category', label: 'Category' },
            { key: 'experience', label: 'Exp (yrs)' },
            { key: 'rating', label: 'Rating' },
          ]}
          fields={[
            { key: 'name', label: 'Trainer Name' },
            { key: 'role', label: 'Title / Role' },
            { key: 'category', label: 'Category', as: 'select', options: ['Personal Fitness Trainers', 'Bodybuilding Coaches', 'Strength Coaches', 'Boxing Coaches', 'Cardio Trainers', 'Nutrition Coaches'] },
            { key: 'experience', label: 'Years Experience', type: 'number', defaultValue: 5 },
            { key: 'rating', label: 'Rating (1-5)', type: 'number', defaultValue: 4.8 },
            { key: 'availability', label: 'Availability', defaultValue: 'Mon – Fri · 09:00 – 17:00' },
            { key: 'bio', label: 'Short Biography', as: 'textarea', fullWidth: true },
          ]}
        />
      )}

      {/* 4. MEMBERSHIP PLANS */}
      {tab === 'memberships' && (
        <AdminCrudTable
          title="Membership Management"
          subtitle="Adjust sample membership tier pricing and taglines."
          rows={plans}
          disableAdd
          onUpdate={notifyCrud('Membership plan', (id, data) =>
            plansCrud.update(id, {
              ...data,
              monthlyPrice: Number(data.monthlyPrice),
              yearlyPrice: Number(data.yearlyPrice),
            })
          )}
          columns={[
            { key: 'displayName', label: 'Tier' },
            { key: 'monthlyPrice', label: 'Monthly (₹)', render: (v) => formatCurrency(v) },
            { key: 'yearlyPrice', label: 'Yearly / mo (₹)', render: (v) => formatCurrency(v) },
            { key: 'tagline', label: 'Tagline' },
          ]}
          fields={[
            { key: 'displayName', label: 'Display Name' },
            { key: 'monthlyPrice', label: 'Monthly Price (Sample)', type: 'number' },
            { key: 'yearlyPrice', label: 'Yearly Monthly Equivalent', type: 'number' },
            { key: 'tagline', label: 'Tagline', fullWidth: true },
          ]}
        />
      )}

      {/* 5. WORKOUT PROGRAMS */}
      {tab === 'programs' && (
        <AdminCrudTable
          title="Workout Program Management"
          subtitle="Full CRUD over MR.GYM's bodybuilding, strength, and conditioning programs."
          rows={programs}
          addLabel="Add Program"
          filterKey="level"
          filterOptions={['All', 'Beginner', 'Intermediate', 'Advanced']}
          onAdd={notifyCrud('Program', (data) =>
            programsCrud.add({ ...data, imageKey: 'strength', sessionsPerWeek: 4, highlights: ['Progressive overload'] })
          )}
          onUpdate={notifyCrud('Program', programsCrud.update)}
          onDelete={notifyCrud('Program', programsCrud.remove)}
          columns={[
            { key: 'name', label: 'Program' },
            { key: 'category', label: 'Category' },
            { key: 'level', label: 'Level' },
            { key: 'duration', label: 'Duration' },
            { key: 'coach', label: 'Lead Coach' },
          ]}
          fields={[
            { key: 'name', label: 'Program Name' },
            { key: 'category', label: 'Category', as: 'select', options: ['Bodybuilding', 'Strength', 'Conditioning', 'Athletic', 'Fat Loss'] },
            { key: 'level', label: 'Level', as: 'select', options: ['Beginner', 'Intermediate', 'Advanced'] },
            { key: 'duration', label: 'Duration', defaultValue: '8 Weeks' },
            { key: 'caloriesBurn', label: 'Calories / Session', defaultValue: '500 kcal / session' },
            { key: 'coach', label: 'Coach', defaultValue: 'Marcus Vance' },
            { key: 'shortDesc', label: 'Description', as: 'textarea', fullWidth: true },
          ]}
        />
      )}

      {/* 6. BOXING CLASSES */}
      {tab === 'boxing' && (
        <AdminCrudTable
          title="Boxing Class Management"
          subtitle="Manage non-contact fitness boxing, technical clinics, and supervised sparring tracks."
          rows={boxingClasses}
          addLabel="Add Boxing Class"
          filterKey="track"
          filterOptions={['All', 'Fitness Boxing', 'Technical', 'Conditioning', 'Supervised Sparring']}
          onAdd={notifyCrud('Boxing class', boxingCrud.add)}
          onUpdate={notifyCrud('Boxing class', boxingCrud.update)}
          onDelete={notifyCrud('Boxing class', boxingCrud.remove)}
          columns={[
            { key: 'name', label: 'Class Name' },
            { key: 'track', label: 'Track' },
            { key: 'level', label: 'Level' },
            { key: 'duration', label: 'Duration' },
            { key: 'coach', label: 'Coach' },
          ]}
          fields={[
            { key: 'name', label: 'Class Name' },
            { key: 'track', label: 'Track', as: 'select', options: ['Fitness Boxing', 'Technical', 'Conditioning', 'Supervised Sparring'] },
            { key: 'level', label: 'Level', as: 'select', options: ['Beginner', 'Intermediate', 'Advanced'] },
            { key: 'duration', label: 'Duration', defaultValue: '50 min' },
            { key: 'coach', label: 'Coach', defaultValue: 'Dante Reyes' },
            { key: 'equipment', label: 'Required Gear', defaultValue: 'Hand wraps + 14 oz gloves' },
            { key: 'supervision', label: 'Supervision Note', fullWidth: true, defaultValue: 'Coach-supervised session' },
            { key: 'desc', label: 'Description', as: 'textarea', fullWidth: true },
          ]}
        />
      )}

      {/* 7. SCHEDULE MANAGEMENT */}
      {tab === 'schedule' && (
        <AdminCrudTable
          title="Schedule Management"
          subtitle="Manage weekly timetable slots across every zone and discipline."
          rows={schedule}
          addLabel="Add Slot"
          filterKey="day"
          filterOptions={['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']}
          onAdd={notifyCrud('Schedule slot', (data) =>
            scheduleCrud.add({ ...data, totalSeats: Number(data.totalSeats || 16), bookedSeats: 0 })
          )}
          onUpdate={notifyCrud('Schedule slot', (id, data) =>
            scheduleCrud.update(id, { ...data, totalSeats: Number(data.totalSeats) })
          )}
          onDelete={notifyCrud('Schedule slot', scheduleCrud.remove)}
          columns={[
            { key: 'day', label: 'Day' },
            { key: 'time', label: 'Time' },
            { key: 'className', label: 'Class' },
            { key: 'category', label: 'Category' },
            { key: 'trainer', label: 'Trainer' },
            { key: 'totalSeats', label: 'Capacity' },
          ]}
          fields={[
            { key: 'day', label: 'Day', as: 'select', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
            { key: 'time', label: 'Time Range', defaultValue: '18:00 – 19:00' },
            { key: 'className', label: 'Class Name' },
            { key: 'category', label: 'Category', as: 'select', options: ['Weight Training', 'Cardio', 'Bodybuilding', 'Boxing', 'CrossFit', 'HIIT', 'Yoga', 'Strength Training', 'Personal Training'] },
            { key: 'trainer', label: 'Trainer' },
            { key: 'level', label: 'Level', as: 'select', options: ['Beginner', 'Intermediate', 'Advanced'] },
            { key: 'zone', label: 'Studio / Zone', defaultValue: 'Boxing Arena' },
            { key: 'totalSeats', label: 'Seat Capacity', type: 'number', defaultValue: 16 },
          ]}
        />
      )}

      {/* 8. BOOKINGS */}
      {tab === 'bookings' && (
        <AdminCrudTable
          title="Booking Management"
          subtitle="Monitor and manage all member class reservations and consultations."
          rows={bookings}
          exportName="mrgym-bookings-demo.csv"
          disableAdd
          filterKey="category"
          filterOptions={['All', 'Boxing', 'Strength Training', 'CrossFit', 'Consultation']}
          onUpdate={notifyCrud('Booking', bookingsCrud.update)}
          onDelete={notifyCrud('Booking', bookingsCrud.remove)}
          columns={[
            { key: 'member', label: 'Member' },
            { key: 'className', label: 'Class / Session' },
            { key: 'day', label: 'Day' },
            { key: 'time', label: 'Time' },
            { key: 'trainer', label: 'Coach' },
            { key: 'status', label: 'Status', render: (v) => statusBadge(v) },
          ]}
          fields={[
            { key: 'status', label: 'Status', as: 'select', options: ['Confirmed', 'Checked In', 'Cancelled'] },
            { key: 'day', label: 'Day' },
            { key: 'time', label: 'Time' },
          ]}
        />
      )}

      {/* 9. PAYMENTS (DEMO) */}
      {tab === 'payments' && (
        <div className="space-y-4">
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-3 text-xs text-amber-200">
            <strong>Demo Payment Ledger:</strong> All entries below are simulated mock records stored locally in your browser. No real payments are ever processed.
          </div>
          <AdminCrudTable
            title="Payment Records UI"
            subtitle="Track simulated billing invoices and membership renewals."
            rows={payments}
            exportName="mrgym-payments-demo.csv"
            addLabel="Record Demo Entry"
            filterKey="status"
            filterOptions={['All', 'Recorded (Demo)', 'Past Due (Demo)']}
            onAdd={notifyCrud('Payment record', (data) =>
              paymentsCrud.add({ ...data, amount: Number(data.amount || 0) })
            )}
            onUpdate={notifyCrud('Payment record', paymentsCrud.update)}
            onDelete={notifyCrud('Payment record', paymentsCrud.remove)}
            columns={[
              { key: 'member', label: 'Member' },
              { key: 'plan', label: 'Plan' },
              { key: 'amount', label: 'Amount', render: (v) => formatCurrency(v) },
              { key: 'date', label: 'Date' },
              { key: 'method', label: 'Method' },
              { key: 'status', label: 'Status', render: (v) => statusBadge(v) },
            ]}
            fields={[
              { key: 'member', label: 'Member Name' },
              { key: 'plan', label: 'Plan Label', defaultValue: 'PREMIUM (Monthly)' },
              { key: 'amount', label: 'Amount (INR)', type: 'number', defaultValue: 2999 },
              { key: 'date', label: 'Date', type: 'date', defaultValue: '2026-12-22' },
              { key: 'method', label: 'Method', defaultValue: 'Demo UPI · member@upi' },
              { key: 'status', label: 'Status', as: 'select', options: ['Recorded (Demo)', 'Past Due (Demo)'] },
            ]}
          />
        </div>
      )}

      {/* 10. EQUIPMENT */}
      {tab === 'equipment' && (
        <AdminCrudTable
          title="Gym Equipment Management"
          subtitle="Track machines, calibrated racks, boxing bags, and maintenance schedules."
          rows={equipment}
          exportName="mrgym-equipment-demo.csv"
          addLabel="Add Equipment"
          filterKey="condition"
          filterOptions={['All', 'Excellent', 'Good', 'Maintenance Due']}
          onAdd={notifyCrud('Equipment', (data) =>
            equipmentCrud.add({ ...data, quantity: Number(data.quantity || 1) })
          )}
          onUpdate={notifyCrud('Equipment', equipmentCrud.update)}
          onDelete={notifyCrud('Equipment', equipmentCrud.remove)}
          columns={[
            { key: 'name', label: 'Equipment' },
            { key: 'category', label: 'Category' },
            { key: 'quantity', label: 'Qty' },
            { key: 'zone', label: 'Zone' },
            { key: 'condition', label: 'Condition', render: (v) => statusBadge(v) },
            { key: 'lastService', label: 'Last Service' },
          ]}
          fields={[
            { key: 'name', label: 'Equipment Name' },
            { key: 'category', label: 'Category', as: 'select', options: ['Strength', 'Bodybuilding', 'Boxing', 'Cardio', 'Conditioning'] },
            { key: 'quantity', label: 'Quantity', type: 'number', defaultValue: 1 },
            { key: 'zone', label: 'Floor Zone', defaultValue: 'Strength Floor' },
            { key: 'condition', label: 'Condition', as: 'select', options: ['Excellent', 'Good', 'Maintenance Due'] },
            { key: 'lastService', label: 'Last Service Date', type: 'date', defaultValue: '2026-12-01' },
          ]}
        />
      )}

      {/* 11. REPORTS & ANALYTICS */}
      {tab === 'reports' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ProgressChart
              title="Revenue Growth Trend (Demo)"
              subtitle="6-month simulated revenue projection"
              type="area"
              data={REVENUE_CHART_DATA}
              xKey="month"
              series={[{ key: 'revenue', name: 'Revenue (₹)', color: '#C6FF00' }]}
            />
            <ProgressChart
              title="Total Active Club Growth"
              subtitle="Monthly active member trend"
              type="line"
              data={REVENUE_CHART_DATA}
              xKey="month"
              series={[{ key: 'members', name: 'Active Members', color: '#F44336' }]}
            />
          </div>
          <ProgressChart
            title="Membership Tier Mix"
            subtitle="Distribution of sample members across Basic, Premium, and Ultimate"
            type="bar"
            data={planDistribution}
            xKey="plan"
            series={[{ key: 'count', name: 'Members', color: '#C6FF00' }]}
            height={240}
          />
        </div>
      )}

      {/* PHOTO STUDIO — 3 Distinct Pro Upload Styles */}
      {tab === 'media' && (
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold uppercase text-white">
              Photo Upload <span className="text-[#C6FF00]">Studio</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Three distinct professional upload styles tailored for avatars, trainer/equipment shots, and wide club banners.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#161616] border border-white/8 rounded-2xl p-6 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6FF00]">
                Style 01 · Conic Ring Avatar
              </span>
              <PhotoUpload
                variant="avatar"
                accent="lime"
                label="Member / Coach Portrait"
                hint="Square portrait · electric lime neon ring hover"
                value={user?.avatar || ''}
                defaultValue={getMedia('strength')}
                onChange={(url) => {
                  updateProfile({ avatar: url })
                  showToast('Portrait updated locally.', 'success', 'Uploaded')
                }}
              />
            </div>

            <div className="bg-[#161616] border border-white/8 rounded-2xl p-6 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F44336]">
                Style 01B · Boxing Crimson Ring
              </span>
              <PhotoUpload
                variant="avatar"
                accent="crimson"
                label="Boxing Coach Portrait"
                hint="Crimson accent ring · drag & drop ready"
                value={studioMedia.trainerShot || getMedia('charDarius')}
                defaultValue={getMedia('charDarius')}
                onChange={(url) => {
                  setStudioMedia((prev) => ({ ...prev, trainerShot: url }))
                  showToast('Coach portrait preview updated.', 'success', 'Uploaded')
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#161616] border border-white/8 rounded-2xl p-6 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6FF00]">
                Style 02 · Industrial Reticle Dropzone (Lime)
              </span>
              <PhotoUpload
                variant="dropzone"
                accent="lime"
                label="Drop Equipment or Facility Photo"
                hint="Corner-reticle dashed frame with carbon stripe sheen and instant preview"
                value=""
                onChange={(url) => {
                  setStudioMedia((prev) => ({ ...prev, galleryShot: url }))
                  showToast('Gallery photo staged locally.', 'success', 'Uploaded')
                }}
              />
            </div>

            <div className="bg-[#161616] border border-white/8 rounded-2xl p-6 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F44336]">
                Style 02B · Boxing Arena Dropzone (Crimson)
              </span>
              <PhotoUpload
                variant="dropzone"
                accent="crimson"
                label="Upload Boxing Class Photo"
                hint="Replace or remove with instant side-by-side preview"
                value={studioMedia.galleryShot}
                defaultValue={getMedia('boxing')}
                onChange={(url) => {
                  setStudioMedia((prev) => ({ ...prev, galleryShot: url }))
                  showToast('Boxing photo updated locally.', 'success', 'Uploaded')
                }}
              />
            </div>
          </div>

          <div className="bg-[#161616] border border-white/8 rounded-2xl p-6 space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6FF00]">
              Style 03 · Cinematic Wide Banner Cover (Glass Action Bar)
            </span>
            <PhotoUpload
              variant="banner"
              accent="lime"
              label="Club Hero / Campaign Cover"
              value={studioMedia.bannerCover}
              defaultValue={getMedia('heroGym')}
              onChange={(url) => {
                setStudioMedia((prev) => ({ ...prev, bannerCover: url }))
                showToast('Wide banner cover updated locally.', 'success', 'Banner Ready')
              }}
            />
          </div>
        </div>
      )}

      {/* 12. ADMIN PROFILE */}
      {tab === 'profile' && (
        <div className="max-w-xl bg-[#181818] border border-white/8 rounded-2xl p-6 space-y-5">
          <h3 className="font-display text-2xl font-bold uppercase text-white">Admin Profile</h3>
          <PhotoUpload
            variant="avatar"
            accent="crimson"
            label="Admin Avatar"
            hint="Drag & drop or click to replace your admin photo"
            value={user?.avatar || ''}
            defaultValue={getMedia('strength')}
            onChange={(url) => {
              updateProfile({ avatar: url })
              showToast('Admin avatar saved locally.', 'success', 'Avatar Updated')
            }}
          />
          <form
            onSubmit={(e) => {
              e.preventDefault()
              updateProfile(adminProfileForm)
              showToast('Admin profile updated locally.', 'success', 'Saved')
            }}
            className="space-y-4"
          >
            <InputField
              label="Full Name"
              value={adminProfileForm.name}
              onChange={(e) => setAdminProfileForm({ ...adminProfileForm, name: e.target.value })}
            />
            <InputField
              label="Email"
              type="email"
              value={adminProfileForm.email}
              onChange={(e) => setAdminProfileForm({ ...adminProfileForm, email: e.target.value })}
            />
            <InputField
              label="Phone"
              value={adminProfileForm.phone}
              onChange={(e) => setAdminProfileForm({ ...adminProfileForm, phone: e.target.value })}
            />
            <Button type="submit" variant="crimson">Save Admin Profile</Button>
          </form>
        </div>
      )}

      {/* 13. SETTINGS */}
      {tab === 'settings' && (
        <div className="max-w-2xl space-y-6">
          <div className="bg-[#181818] border border-white/8 rounded-2xl p-6 space-y-4">
            <h3 className="font-display text-2xl font-bold uppercase text-white">Club Settings</h3>
            <InputField
              label="Club Name"
              value={clubSettings.clubName}
              onChange={(e) => setClubSettings({ ...clubSettings, clubName: e.target.value })}
            />
            <InputField
              label="Brand Tagline"
              value={clubSettings.tagline}
              onChange={(e) => setClubSettings({ ...clubSettings, tagline: e.target.value })}
            />
            <InputField
              label="Sample Contact Phone"
              value={clubSettings.phone}
              onChange={(e) => setClubSettings({ ...clubSettings, phone: e.target.value })}
            />
            <InputField
              label="Sample Contact Email"
              value={clubSettings.email}
              onChange={(e) => setClubSettings({ ...clubSettings, email: e.target.value })}
            />
            <Button
              onClick={() => showToast('Club settings saved to local demo storage.', 'success', 'Settings Updated')}
            >
              Save Settings
            </Button>
          </div>

          <div className="bg-[#191010] border border-[#F44336]/35 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-display text-xl font-bold uppercase text-white">Reset All Local Demo Data</h4>
              <p className="text-xs text-zinc-400 mt-0.5">
                Restores default members, bookings, trainers, schedule, equipment, and payment records.
              </p>
            </div>
            <Button variant="crimson" icon={RotateCcw} onClick={() => setResetOpen(true)}>
              Reset Demo
            </Button>
          </div>
        </div>
      )}

      <Modal
        isOpen={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Reset Demo Data?"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setResetOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="crimson"
              onClick={() => {
                resetAllDemoData()
                setResetOpen(false)
                showToast('All MR.GYM demo data restored to defaults.', 'info', 'Data Reset')
              }}
            >
              Confirm Reset
            </Button>
          </>
        }
      >
        <p className="text-sm text-zinc-300">
          This replaces all edits made in the admin and member dashboards with the original mock datasets.
        </p>
      </Modal>
    </AdminLayout>
  )
}
