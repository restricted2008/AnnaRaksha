import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'

const LanguageSelection = () => {
  const { i18n, t } = useTranslation()
  const navigate = useNavigate()

  const languages = [
    { code: 'en', name: t('languages.english'), nativeName: 'English' },
    { code: 'hi', name: t('languages.hindi'), nativeName: 'हिन्दी' }
  ]

  const handleLanguageSelect = (languageCode) => {
    i18n.changeLanguage(languageCode)
    // Navigate back or to login after language selection
    navigate('/login')
  }

  return (
    <div className="mobile-page min-h-screen flex flex-col justify-center fade-in">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          {t('languages.title')}
        </h1>
        <p className="text-text-secondary">
          Select your preferred language
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {languages.map((language, index) => (
          <button
            key={language.code}
            onClick={() => handleLanguageSelect(language.code)}
            className={`p-4 rounded-xl border-2 transition-all duration-200 slide-in-up ${
              i18n.language === language.code
                ? 'border-primary bg-primary-50'
                : 'border-gray-200 bg-white hover:border-primary hover:bg-primary-50'
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between">
              <div className="text-left">
                <div className="font-semibold text-text-primary">
                  {language.nativeName}
                </div>
                <div className="text-sm text-text-secondary">
                  {language.name}
                </div>
              </div>
              {i18n.language === language.code && (
                <Check className="w-5 h-5 text-primary" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default LanguageSelection
