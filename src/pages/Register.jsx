import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { User, Smartphone, Lock, CreditCard, Camera, Upload } from 'lucide-react'
import { idValidationPatterns } from '../utils/mockData'
import { setAuthenticated, setCurrentUser } from '../utils/storage'

const Register = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    password: '',
    confirmPassword: '',
    idType: 'aadhaar',
    idNumber: '',
    photo: null
  })

  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const idTypes = [
    { value: 'aadhaar', label: 'Aadhaar Card' },
    { value: 'pan', label: 'PAN Card' },
    { value: 'passport', label: 'Passport' },
    { value: 'voterId', label: 'Voter ID' }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData(prev => ({ ...prev, photo: file }))
      if (errors.photo) {
        setErrors(prev => ({ ...prev, photo: '' }))
      }
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = t('common.required')
    }

    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = t('common.required')
    }

    if (!formData.password) {
      newErrors.password = t('common.required')
    } else if (formData.password.length < 8) {
      newErrors.password = t('auth.passwordHelper')
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (!formData.idNumber.trim()) {
      newErrors.idNumber = t('common.required')
    } else {
      const pattern = idValidationPatterns[formData.idType]
      if (!pattern.pattern.test(formData.idNumber)) {
        newErrors.idNumber = t(`registration.validation.${formData.idType}`)
      }
    }

    if (!formData.photo) {
      newErrors.photo = t('registration.photoRequired')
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
      
      setAuthenticated(true)
      setCurrentUser({
        mobileNumber: formData.mobileNumber,
        name: formData.fullName,
        idType: formData.idType,
        idNumber: formData.idNumber
      })
      
      navigate('/role', { replace: true })
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="mobile-page min-h-screen py-8 fade-in">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          {t('auth.register')}
        </h1>
        <p className="text-text-secondary">
          Create your ANNARAKSHA account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            {t('auth.fullName')}
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className={`form-input pl-12 ${errors.fullName ? 'border-red-500' : ''}`}
              placeholder="Enter your full name"
            />
          </div>
          {errors.fullName && (
            <p className="text-sm text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div className="space-y-2">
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
            />
          </div>
          {errors.mobileNumber && (
            <p className="text-sm text-red-600">{errors.mobileNumber}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            {t('auth.password')}
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={`form-input pl-12 ${errors.password ? 'border-red-500' : ''}`}
              placeholder="••••••••"
            />
          </div>
          <p className="text-sm text-text-secondary">{t('auth.passwordHelper')}</p>
          {errors.password && (
            <p className="text-sm text-red-600">{errors.password}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            {t('auth.confirmPassword')}
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className={`form-input pl-12 ${errors.confirmPassword ? 'border-red-500' : ''}`}
              placeholder="••••••••"
            />
          </div>
          {errors.confirmPassword && (
            <p className="text-sm text-red-600">{errors.confirmPassword}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            {t('registration.idType')}
          </label>
          <select
            name="idType"
            value={formData.idType}
            onChange={handleInputChange}
            className="form-input custom-select"
          >
            {idTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            {t('registration.idNumber')}
          </label>
          <div className="relative">
            <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="idNumber"
              value={formData.idNumber}
              onChange={handleInputChange}
              className={`form-input pl-12 ${errors.idNumber ? 'border-red-500' : ''}`}
              placeholder={idValidationPatterns[formData.idType]?.placeholder}
            />
          </div>
          {errors.idNumber && (
            <p className="text-sm text-red-600">{errors.idNumber}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            {t('registration.uploadPhoto')}
          </label>
          <div className="space-y-3">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
              id="photo-upload"
            />
            <div className="flex gap-2">
              <label
                htmlFor="photo-upload"
                className="flex-1 btn-outline flex items-center justify-center gap-2 cursor-pointer"
              >
                <Upload className="w-5 h-5" />
                {t('registration.chooseFromGallery')}
              </label>
              <button
                type="button"
                className="flex-1 btn-outline flex items-center justify-center gap-2"
                onClick={() => alert('Camera feature coming soon!')}
              >
                <Camera className="w-5 h-5" />
                {t('registration.takePhoto')}
              </button>
            </div>
            {formData.photo && (
              <p className="text-sm text-green-600">
                ✓ Photo selected: {formData.photo.name}
              </p>
            )}
          </div>
          {errors.photo && (
            <p className="text-sm text-red-600">{errors.photo}</p>
          )}
        </div>

        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-3">
            <p className="text-sm text-red-700">{errors.submit}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className={`btn-primary ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Creating Account...
            </div>
          ) : (
            t('common.next')
          )}
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-text-secondary text-sm">
          {t('auth.alreadyHaveAccount')}{' '}
          <Link to="/login" className="text-primary hover:text-primary-600 font-medium">
            {t('auth.login')}
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register
