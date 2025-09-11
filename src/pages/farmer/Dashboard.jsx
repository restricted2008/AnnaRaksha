import React from 'react'
import { useTranslation } from 'react-i18next'
import BottomNav from '../../components/BottomNav'

const FarmerDashboard = () => {
  const { t } = useTranslation()

  return (
    <div className="mobile-page pb-20 fade-in">
      <h1 className="text-2xl font-bold text-text-primary mb-6">
        {t('farmer.dashboard')}
      </h1>
      
      <div className="card text-center py-12">
        <p className="text-text-secondary">Dashboard analytics coming soon...</p>
      </div>
      
      <BottomNav role="farmer" />
    </div>
  )
}

export default FarmerDashboard
