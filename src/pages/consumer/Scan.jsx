import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { QrCode, CheckCircle, XCircle } from 'lucide-react'
import { getBatchById } from '../../utils/storage'

const ConsumerScan = () => {
  const { t } = useTranslation()
  const [batchId, setBatchId] = useState('')
  const [verificationResult, setVerificationResult] = useState(null)

  const handleScan = () => {
    if (!batchId.trim()) return
    
    const batch = getBatchById(batchId.trim())
    setVerificationResult({
      found: !!batch,
      batch: batch
    })
  }

  return (
    <div className="mobile-page fade-in">
      <h1 className="text-2xl font-bold text-text-primary mb-6">
        {t('consumer.scan')}
      </h1>
      
      <div className="space-y-6">
        <div className="card text-center py-8">
          <QrCode className="w-16 h-16 mx-auto mb-4 text-primary" />
          <p className="text-text-secondary mb-4">
            {t('consumer.scanInstruction')}
          </p>
          <button
            className="btn-outline"
            onClick={() => alert('QR Scanner coming soon!')}
          >
            Open Camera
          </button>
        </div>

        <div className="text-center text-text-secondary">
          <span>or</span>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            value={batchId}
            onChange={(e) => setBatchId(e.target.value)}
            placeholder="Enter Batch ID"
            className="form-input"
          />
          <button
            onClick={handleScan}
            className="btn-primary"
            disabled={!batchId.trim()}
          >
            Verify Product
          </button>
        </div>

        {verificationResult && (
          <div className={`card ${verificationResult.found ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
            <div className="text-center">
              {verificationResult.found ? (
                <>
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-600" />
                  <h3 className="text-lg font-semibold text-green-800 mb-2">
                    {t('consumer.verified')}
                  </h3>
                  <div className="text-left space-y-2 mt-4">
                    <div className="flex justify-between">
                      <span>Crop:</span>
                      <span className="font-semibold">{verificationResult.batch.crop}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Quantity:</span>
                      <span className="font-semibold">{verificationResult.batch.quantity} kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Harvest Date:</span>
                      <span className="font-semibold">{verificationResult.batch.harvestDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span className="font-semibold capitalize">{verificationResult.batch.status}</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <XCircle className="w-16 h-16 mx-auto mb-4 text-red-600" />
                  <h3 className="text-lg font-semibold text-red-800 mb-2">
                    {t('consumer.notFound')}
                  </h3>
                  <p className="text-red-600">
                    Please check the batch ID and try again.
                  </p>
                </>
              )}
            </div>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h4 className="text-sm font-medium text-blue-800 mb-2">Demo Batch IDs:</h4>
          <div className="text-xs text-blue-700 space-y-1">
            <div>batch_demo_001 - Wheat</div>
            <div>batch_demo_002 - Rice</div>
            <div>batch_demo_003 - Cotton</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConsumerScan
