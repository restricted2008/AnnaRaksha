import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Upload, Calendar, QrCode } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import BottomNav from '../../components/BottomNav'
import { addBatch } from '../../utils/storage'
import { cropCategories } from '../../utils/mockData'

const RegisterBatch = () => {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    crop: '',
    quantity: '',
    pricePerKg: '',
    harvestDate: '',
    photos: []
  })
  const [generatedBatch, setGeneratedBatch] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const totalValue = formData.quantity && formData.pricePerKg 
    ? (parseFloat(formData.quantity) * parseFloat(formData.pricePerKg)).toFixed(2)
    : '0'

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newBatch = addBatch({
      farmerId: 'farmer_demo_001',
      crop: formData.crop,
      quantity: parseFloat(formData.quantity),
      pricePerKg: parseFloat(formData.pricePerKg),
      totalValue: parseFloat(totalValue),
      harvestDate: formData.harvestDate,
      photos: formData.photos,
      location: 'Demo Location'
    })
    
    setGeneratedBatch(newBatch)
  }

  if (generatedBatch) {
    return (
      <div className="mobile-page pb-20 fade-in text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-6">
          Batch Generated Successfully!
        </h1>
        
        <div className="card mb-6">
          <div className="text-center mb-4">
            <QRCodeSVG
              value={generatedBatch.id}
              size={200}
              className="mx-auto mb-4"
            />
            <p className="text-sm text-text-secondary mb-2">Batch ID:</p>
            <p className="font-mono text-sm bg-gray-100 p-2 rounded">{generatedBatch.id}</p>
          </div>
          
          <div className="text-left space-y-2">
            <div className="flex justify-between">
              <span>Crop:</span>
              <span className="font-semibold">{generatedBatch.crop}</span>
            </div>
            <div className="flex justify-between">
              <span>Quantity:</span>
              <span className="font-semibold">{generatedBatch.quantity} kg</span>
            </div>
            <div className="flex justify-between">
              <span>Total Value:</span>
              <span className="font-semibold">₹{generatedBatch.totalValue}</span>
            </div>
          </div>
        </div>
        
        <button
          onClick={() => {
            setGeneratedBatch(null)
            setFormData({
              crop: '',
              quantity: '',
              pricePerKg: '',
              harvestDate: '',
              photos: []
            })
          }}
          className="btn-primary"
        >
          Register Another Batch
        </button>
        
        <BottomNav role="farmer" />
      </div>
    )
  }

  return (
    <div className="mobile-page pb-20 fade-in">
      <h1 className="text-2xl font-bold text-text-primary mb-6">
        {t('batch.register')}
      </h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            {t('batch.crop')}
          </label>
          <select
            name="crop"
            value={formData.crop}
            onChange={handleInputChange}
            className="form-input custom-select"
            required
          >
            <option value="">Select crop type</option>
            {cropCategories.map(crop => (
              <option key={crop.value} value={crop.label}>
                {crop.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            {t('batch.quantity')}
          </label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Enter quantity in kg"
            min="1"
            step="0.1"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            {t('batch.pricePerKg')}
          </label>
          <input
            type="number"
            name="pricePerKg"
            value={formData.pricePerKg}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Enter price per kg"
            min="1"
            step="0.01"
            required
          />
        </div>

        {totalValue !== '0' && (
          <div className="card-green">
            <div className="flex justify-between items-center">
              <span className="font-medium">{t('batch.total')}:</span>
              <span className="text-2xl font-bold text-primary">₹{totalValue}</span>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            {t('batch.harvestDate')}
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="date"
              name="harvestDate"
              value={formData.harvestDate}
              onChange={handleInputChange}
              className="form-input pl-12"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            {t('batch.photos')}
          </label>
          <button
            type="button"
            className="btn-outline flex items-center justify-center gap-2"
            onClick={() => alert('Photo upload feature coming soon!')}
          >
            <Upload className="w-5 h-5" />
            Upload Photos
          </button>
        </div>

        <button type="submit" className="btn-primary flex items-center justify-center gap-2">
          <QrCode className="w-5 h-5" />
          {t('batch.generateQR')}
        </button>
      </form>
      
      <BottomNav role="farmer" />
    </div>
  )
}

export default RegisterBatch
