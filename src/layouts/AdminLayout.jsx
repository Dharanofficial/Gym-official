import { useState } from 'react'
import DashboardSidebar from '../components/common/DashboardSidebar'
import DashboardHeader from '../components/common/DashboardHeader'

export default function AdminLayout({ items, activeKey, onSelect, title, subtitle, actionLabel, onActionClick, children }) {
  const [mobileMenu, setMobileMenu] = useState(false)

  return (
    <div className="min-h-screen flex bg-[#080808] text-white">
      <DashboardSidebar
        items={items}
        activeKey={activeKey}
        onSelect={onSelect}
        title="Admin Control"
        accent="crimson"
        isOpenMobile={mobileMenu}
        onCloseMobile={() => setMobileMenu(false)}
      />
      <div className="flex-1 min-w-0 flex flex-col">
        <DashboardHeader
          title={title}
          subtitle={subtitle}
          actionLabel={actionLabel}
          onActionClick={onActionClick}
          onOpenMenu={() => setMobileMenu(true)}
          accent="crimson"
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>
    </div>
  )
}
