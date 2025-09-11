import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Eye, EyeOff, Smartphone, Lock, Leaf, LogIn } from 'lucide-react'
import { setAuthenticated, setCurrentUser, setUserRole } from '../utils/storage'
import { initializeMockData } from '../utils/mockData'

const Login = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    mobileNumber: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    initializeMockData()
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = t('common.required')
    } else if (!/^[+]?[0-9]{10,14}$/.test(formData.mobileNumber.replace(/[-\s]/g, ''))) {
      newErrors.mobileNumber = 'Invalid mobile number format'
    }

    if (!formData.password) {
      newErrors.password = t('common.required')
    } else if (formData.password.length < 8) {
      newErrors.password = t('auth.passwordHelper')
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1500))

      const mockCredentials = {
        '+91-9876543210': { role: 'farmer', name: 'राम कुमार शर्मा' },
        '+91-9876543211': { role: 'farmer', name: 'सुनीता देवी' },
        '+91-9876543220': { role: 'distributor', name: 'अजय ट्रांसपोर्ट कंपनी' },
        '+91-9876543230': { role: 'consumer', name: 'प्रिया गुप्ता' },
        'admin@annaraksha.com': { role: 'admin', name: 'System Admin' }
      }

      const userInfo = mockCredentials[formData.mobileNumber]
      
      if (userInfo && formData.password === '12345678') {
        setAuthenticated(true)
        setUserRole(userInfo.role)
        setCurrentUser({
          mobileNumber: formData.mobileNumber,
          name: userInfo.name,
          role: userInfo.role
        })

        navigate(`/${userInfo.role}/home`, { replace: true })
      } else {
        setErrors({
          submit: 'Invalid credentials. Use demo credentials:\n+91-9876543210 / 12345678 (Farmer)\n+91-9876543220 / 12345678 (Distributor)'
        })
      }
    } catch (error) {
      setErrors({ submit: 'Login failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  return (
    <div className="mobile-page min-h-screen flex flex-col justify-center fade-in">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-full mb-4 bounce-in">
          <Leaf className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          {t('app.name')}
        </h1>
        <p className="text-text-secondary">
          {t('app.tagline')}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2 slide-in-up" style={{animationDelay: '0.1s'}}>
          <label className="block text-sm font-medium text-text-primary">
            {t('auth.mobileNumber')}
          </label>
          <div className="relative">
            <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="tel"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={handleInputChange}
              className={`form-input pl-12 ${errors.mobileNumber ? 'border-red-500' : ''}`}
              placeholder="+91-9876543210"
              maxLength="15"
            />
          </div>
          {errors.mobileNumber && (
            <p className="text-sm text-red-600">{errors.mobileNumber}</p>
          )}
        </div>

        <div className="space-y-2 slide-in-up" style={{animationDelay: '0.2s'}}>
          <label className="block text-sm font-medium text-text-primary">
            {t('auth.password')}
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={`form-input pl-12 pr-12 ${errors.password ? 'border-red-500' : ''}`}
              placeholder="••••••••"
              maxLength="32"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          <p className="text-sm text-text-secondary">{t('auth.passwordHelper')}</p>
          {errors.password && (
            <p className="text-sm text-red-600">{errors.password}</p>
          )}
        </div>

        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-3">
            <p className="text-sm text-red-700 whitespace-pre-line">{errors.submit}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className={`btn-primary slide-in-up flex items-center justify-center gap-2 ${
            isLoading ? 'opacity-75 cursor-not-allowed' : ''
          }`}
          style={{animationDelay: '0.3s'}}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Signing In...</span>
            </>
          ) : (
            <>
              <LogIn className="w-5 h-5" />
              <span>{t('auth.loginButton')}</span>
            </>
          )}
        </button>

        <div className="text-center slide-in-up" style={{animationDelay: '0.4s'}}>
          <button
            type="button"
            className="text-primary hover:text-primary-600 text-sm font-medium"
            onClick={() => {
              alert('Forgot password feature coming soon!')
            }}
          >
            {t('auth.forgotPassword')}
          </button>
        </div>
      </form>

      <div className="mt-8 text-center slide-in-up" style={{animationDelay: '0.5s'}}>
        <p className="text-text-secondary text-sm">
          {t('auth.dontHaveAccount')}{' '}
          <Link
            to="/register"
            className="text-primary hover:text-primary-600 font-medium"
          >
            {t('auth.register')}
          </Link>
        </p>
      </div>

      <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 slide-in-up" style={{animationDelay: '0.6s'}}>
        <h4 className="text-sm font-medium text-green-800 mb-2">Demo Credentials:</h4>
        <div className="text-xs text-green-700 space-y-1">
          <div><strong>Farmer:</strong> +91-9876543210 / 12345678</div>
          <div><strong>Distributor:</strong> +91-9876543220 / 12345678</div>
          <div><strong>Consumer:</strong> +91-9876543230 / 12345678</div>
        </div>
      </div>
    </div>
  )
}

export default Login
