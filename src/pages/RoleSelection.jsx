import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Leaf, Truck, ShoppingCart } from 'lucide-react'
import { setUserRole } from '../utils/storage'

const RoleSelection = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const roles = [
    {
      id: 'farmer',
      title: t('roles.farmer'),
      description: t('roles.farmerDesc'),
      icon: Leaf,
      color: 'from-green-500 to-green-600',
      route: '/farmer/home'
    },
    {
      id: 'distributor',
      title: t('roles.distributor'),
      description: t('roles.distributorDesc'),
      icon: Truck,
      color: 'from-blue-500 to-blue-600',
      route: '/distributor/home'
    },
    {
      id: 'consumer',
      title: t('roles.consumer'),
      description: t('roles.consumerDesc'),
      icon: ShoppingCart,
      color: 'from-purple-500 to-purple-600',
      route: '/consumer/scan'
    }
  ]

  const handleRoleSelect = (role) => {
    setUserRole(role.id)
    navigate(role.route, { replace: true })
  }

  return (
    <div className="mobile-page min-h-screen flex flex-col justify-center fade-in">
      <div className="text-center mb-12">
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          {t('roles.title')}
        </h1>
        <p className="text-text-secondary">
          Choose your role to get started
        </p>
      </div>

      <div className="space-y-4">
        {roles.map((role, index) => {
          const IconComponent = role.icon
          return (
            <button
              key={role.id}
              onClick={() => handleRoleSelect(role)}
              className="w-full p-6 bg-white rounded-xl shadow-md hover:shadow-lg border-2 border-transparent hover:border-primary transition-all duration-300 transform hover:scale-105 slide-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-16 h-16 bg-gradient-to-br ${role.color} rounded-full flex items-center justify-center`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-lg font-semibold text-text-primary mb-1">
                    {role.title}
                  </h3>
                  <p className="text-sm text-text-secondary">
                    {role.description}
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default RoleSelection
