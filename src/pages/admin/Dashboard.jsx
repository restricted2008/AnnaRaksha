import React from 'react'
import { useTranslation } from 'react-i18next'
import { Users, Truck, Package } from 'lucide-react'

const AdminDashboard = () => {
  const { t } = useTranslation()

  const stats = [
    {
      title: t('admin.totalFarmers'),
      value: '2',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: t('admin.totalDistributors'),
      value: '1',
      icon: Truck,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: t('admin.totalBatches'),
      value: '3',
      icon: Package,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ]

  return (
    <div className="mobile-page fade-in">
      <h1 className="text-2xl font-bold text-text-primary mb-6">
        {t('admin.dashboard')}
      </h1>
      
      <div className="grid grid-cols-1 gap-4 mb-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon
          return (
            <div
              key={stat.title}
              className="stat-card slide-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-full ${stat.bgColor} flex items-center justify-center`}>
                  <IconComponent className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="card text-center py-12">
        <p className="text-text-secondary">Advanced analytics coming soon...</p>
      </div>
    </div>
  )
}

export default AdminDashboard
