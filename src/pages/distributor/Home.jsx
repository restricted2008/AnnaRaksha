import React from 'react'
import { useTranslation } from 'react-i18next'

const DistributorHome = () => {
  const { t } = useTranslation()

  return (
    <div className="mobile-page fade-in">
      <h1 className="text-2xl font-bold text-text-primary mb-6">
        {t('distributor.home')}
      </h1>
      
      <div className="card text-center py-12">
        <p className="text-text-secondary">Distributor features coming soon...</p>
      </div>
    </div>
  )
}

export default DistributorHome
