import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Plus, Package, TrendingUp, Clock } from 'lucide-react'
import BottomNav from '../../components/BottomNav'
import { getCurrentUser, getBatchesByFarmer } from '../../utils/storage'

const FarmerHome = () => {
  const { t } = useTranslation()
  const [user, setUser] = useState(null)
  const [batches, setBatches] = useState([])

  useEffect(() => {
    const currentUser = getCurrentUser()
    setUser(currentUser)
    
    if (currentUser) {
      // For demo, use demo farmer ID
      const farmerBatches = getBatchesByFarmer('farmer_demo_001')
      setBatches(farmerBatches)
    }
  }, [])

  const stats = [
    {
      title: t('farmer.totalBatches'),
      value: batches.length.toString(),
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: t('farmer.activeBatches'),
      value: batches.filter(b => b.status !== 'sold').length.toString(),
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: t('farmer.revenue'),
      value: `₹${batches.reduce((sum, b) => sum + b.totalValue, 0).toLocaleString()}`,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'created': return 'bg-gray-100 text-gray-800'
      case 'inTransit': return 'bg-blue-100 text-blue-800'
      case 'stored': return 'bg-yellow-100 text-yellow-800'
      case 'sold': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="mobile-page pb-20 fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary mb-1">
          {t('farmer.welcomeBack')}
        </h1>
        <p className="text-text-secondary">
          {user?.name || 'Farmer'}
        </p>
      </div>

      {/* Quick Action */}
      <Link
        to="/farmer/register-batch"
        className="block w-full mb-6 p-4 bg-gradient-to-r from-primary to-primary-600 rounded-xl shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
      >
        <div className="flex items-center justify-between text-white">
          <div>
            <h3 className="font-semibold text-lg mb-1">Register New Batch</h3>
            <p className="text-green-100 text-sm">Add your fresh produce</p>
          </div>
          <Plus className="w-8 h-8" />
        </div>
      </Link>

      {/* Stats Cards */}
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

      {/* Recent Batches */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">
            {t('farmer.recentBatches')}
          </h2>
          <Link
            to="/farmer/products"
            className="text-primary hover:text-primary-600 text-sm font-medium"
          >
            View All
          </Link>
        </div>

        <div className="space-y-3">
          {batches.slice(0, 3).map((batch, index) => (
            <div
              key={batch.id}
              className="card slide-in-up"
              style={{ animationDelay: `${(index + 3) * 0.1}s` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-text-primary mb-1">
                    {batch.crop}
                  </h3>
                  <p className="text-sm text-text-secondary mb-2">
                    {batch.quantity}kg • ₹{batch.totalValue.toLocaleString()}
                  </p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(batch.status)}`}>
                    {t(`batch.${batch.status}`)}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-xs text-text-secondary">
                    {new Date(batch.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav role="farmer" />
    </div>
  )
}

export default FarmerHome
