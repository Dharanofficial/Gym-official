import { useState } from 'react'
import DashboardSidebar from '../components/common/DashboardSidebar'
import DashboardHeader from '../components/common/DashboardHeader'

export default function DashboardLayout({ items, activeKey, onSelect, title, subtitle, actionLabel, onActionClick, children }) {
  const [mobileMenu, setMobileMenu] = useState(false)

  return (
    <div className="min-h-screen flex bg-[#080808] text-white">
      <DashboardSidebar
        items={items}
        activeKey={activeKey}
        onSelect={onSelect}
        title="Member Hub"
        accent="lime"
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
          accent="lime"
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">{children}</main>
      </div>
    </div>
  )
}
