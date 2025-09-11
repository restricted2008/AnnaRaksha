import React from 'react'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Home, Package, PlusCircle, BarChart3 } from 'lucide-react'

/**
 * Mobile Bottom Navigation Component
 * Provides tab-based navigation for farmer role with icons and labels
 */
const BottomNav = ({ role = 'farmer' }) => {
  const { t } = useTranslation()

  // Navigation items based on role
  const getNavItems = () => {
    switch (role) {
      case 'farmer':
        return [
          {
            to: '/farmer/home',
            icon: Home,
            label: t('farmer.home'),
            key: 'home'
          },
          {
            to: '/farmer/products',
            icon: Package,
            label: t('farmer.products'),
            key: 'products'
          },
          {
            to: '/farmer/register-batch',
            icon: PlusCircle,
            label: t('farmer.newBatch'),
            key: 'new-batch'
          },
          {
            to: '/farmer/dashboard',
            icon: BarChart3,
            label: t('farmer.dashboard'),
            key: 'dashboard'
          }
        ]
      case 'distributor':
        return [
          {
            to: '/distributor/home',
            icon: Home,
            label: t('distributor.home'),
            key: 'home'
          }
        ]
      case 'consumer':
        return [
          {
            to: '/consumer/scan',
            icon: Home,
            label: t('consumer.scan'),
            key: 'scan'
          }
        ]
      case 'admin':
        return [
          {
            to: '/admin/dashboard',
            icon: BarChart3,
            label: t('admin.dashboard'),
            key: 'dashboard'
          }
        ]
      default:
        return []
    }
  }

  const navItems = getNavItems()

  // Don't render if no nav items
  if (navItems.length === 0) {
    return null
  }

  return (
    <nav className="bottom-nav">
      <div className="flex">
        {navItems.map(({ to, icon: Icon, label, key }) => (
          <NavLink
            key={key}
            to={to}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <Icon 
              size={20} 
              className="mb-1 transition-all duration-200" 
            />
            <span className="text-xs font-medium leading-none">
              {label}
            </span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export default BottomNav
