/**
 * Mock data for ANNARAKSHA app
 * Initialize sample farmers, distributors, and batches for demo purposes
 */

import { 
  getFarmers, 
  getBatches, 
  setStorageItem, 
  STORAGE_KEYS 
} from './storage.js'

// Sample farmers data
const mockFarmers = [
  {
    id: 'farmer_demo_001',
    fullName: 'राम कुमार शर्मा',
    mobileNumber: '+91-9876543210',
    idType: 'aadhaar',
    idNumber: '123456789012',
    photoUrl: '/api/placeholder/farmer1.jpg',
    location: {
      state: 'Uttar Pradesh',
      district: 'Meerut',
      village: 'Rampur'
    },
    crops: ['Wheat', 'Rice', 'Sugarcane'],
    totalBatches: 5,
    totalRevenue: 45000,
    createdAt: '2024-01-15T08:30:00.000Z'
  },
  {
    id: 'farmer_demo_002',
    fullName: 'सुनीता देवी',
    mobileNumber: '+91-9876543211',
    idType: 'aadhaar',
    idNumber: '123456789013',
    photoUrl: '/api/placeholder/farmer2.jpg',
    location: {
      state: 'Punjab',
      district: 'Ludhiana',
      village: 'Khanna'
    },
    crops: ['Cotton', 'Mustard', 'Wheat'],
    totalBatches: 3,
    totalRevenue: 32000,
    createdAt: '2024-02-01T10:15:00.000Z'
  }
]

// Sample batches data
const mockBatches = [
  {
    id: 'batch_demo_001',
    farmerId: 'farmer_demo_001',
    crop: 'Wheat',
    quantity: 500,
    pricePerKg: 25,
    totalValue: 12500,
    harvestDate: '2024-03-15',
    photos: ['/api/placeholder/wheat1.jpg', '/api/placeholder/wheat2.jpg'],
    status: 'created',
    qrCode: 'batch_demo_001_qr',
    location: 'Rampur, Meerut, UP',
    createdAt: '2024-03-15T14:20:00.000Z',
    updatedAt: '2024-03-15T14:20:00.000Z'
  },
  {
    id: 'batch_demo_002',
    farmerId: 'farmer_demo_001',
    crop: 'Rice',
    quantity: 300,
    pricePerKg: 30,
    totalValue: 9000,
    harvestDate: '2024-03-10',
    photos: ['/api/placeholder/rice1.jpg'],
    status: 'inTransit',
    qrCode: 'batch_demo_002_qr',
    location: 'Rampur, Meerut, UP',
    createdAt: '2024-03-10T16:45:00.000Z',
    updatedAt: '2024-03-20T09:30:00.000Z'
  },
  {
    id: 'batch_demo_003',
    farmerId: 'farmer_demo_002',
    crop: 'Cotton',
    quantity: 200,
    pricePerKg: 80,
    totalValue: 16000,
    harvestDate: '2024-03-12',
    photos: ['/api/placeholder/cotton1.jpg', '/api/placeholder/cotton2.jpg'],
    status: 'stored',
    qrCode: 'batch_demo_003_qr',
    location: 'Khanna, Ludhiana, Punjab',
    createdAt: '2024-03-12T11:00:00.000Z',
    updatedAt: '2024-03-25T15:20:00.000Z'
  }
]

// Sample distributors data
const mockDistributors = [
  {
    id: 'distributor_demo_001',
    fullName: 'अजय ट्रांसपोर्ट कंपनी',
    mobileNumber: '+91-9876543220',
    idType: 'pan',
    idNumber: 'ABCDE1234F',
    location: 'Delhi',
    vehicleNumber: 'DL01AB1234',
    capacity: 1000,
    currentLoad: 750,
    totalDeliveries: 25,
    createdAt: '2024-01-20T12:00:00.000Z'
  }
]

// Sample consumers data
const mockConsumers = [
  {
    id: 'consumer_demo_001',
    fullName: 'प्रिया गुप्ता',
    mobileNumber: '+91-9876543230',
    location: 'Mumbai',
    totalScans: 12,
    createdAt: '2024-02-10T18:30:00.000Z'
  }
]

// Crop categories for dropdown options
export const cropCategories = [
  // Cereals
  { value: 'wheat', label: 'Wheat (गेहूं)', category: 'Cereals' },
  { value: 'rice', label: 'Rice (चावल)', category: 'Cereals' },
  { value: 'corn', label: 'Corn (मक्का)', category: 'Cereals' },
  { value: 'barley', label: 'Barley (जौ)', category: 'Cereals' },
  
  // Pulses
  { value: 'lentil', label: 'Lentil (मसूर)', category: 'Pulses' },
  { value: 'chickpea', label: 'Chickpea (चना)', category: 'Pulses' },
  { value: 'peas', label: 'Peas (मटर)', category: 'Pulses' },
  
  // Vegetables
  { value: 'potato', label: 'Potato (आलू)', category: 'Vegetables' },
  { value: 'onion', label: 'Onion (प्याज)', category: 'Vegetables' },
  { value: 'tomato', label: 'Tomato (टमाटर)', category: 'Vegetables' },
  { value: 'carrot', label: 'Carrot (गाजर)', category: 'Vegetables' },
  
  // Fruits
  { value: 'apple', label: 'Apple (सेब)', category: 'Fruits' },
  { value: 'mango', label: 'Mango (आम)', category: 'Fruits' },
  { value: 'banana', label: 'Banana (केला)', category: 'Fruits' },
  
  // Cash Crops
  { value: 'cotton', label: 'Cotton (कपास)', category: 'Cash Crops' },
  { value: 'sugarcane', label: 'Sugarcane (गन्ना)', category: 'Cash Crops' },
  { value: 'jute', label: 'Jute (जूट)', category: 'Cash Crops' },
  
  // Spices
  { value: 'turmeric', label: 'Turmeric (हल्दी)', category: 'Spices' },
  { value: 'chili', label: 'Chili (मिर्च)', category: 'Spices' },
  { value: 'coriander', label: 'Coriander (धनिया)', category: 'Spices' },
]

// ID validation patterns
export const idValidationPatterns = {
  aadhaar: {
    pattern: /^\d{12}$/,
    message: 'Aadhaar must be exactly 12 digits',
    placeholder: '1234 5678 9012'
  },
  pan: {
    pattern: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
    message: 'PAN must be in format: ABCDE1234F',
    placeholder: 'ABCDE1234F'
  },
  passport: {
    pattern: /^[A-Z][0-9]{7}$/,
    message: 'Passport must be 1 letter followed by 7 digits',
    placeholder: 'A1234567'
  },
  voterId: {
    pattern: /^[A-Z]{3}[0-9]{7}$/,
    message: 'Voter ID must be 3 letters followed by 7 digits',
    placeholder: 'ABC1234567'
  }
}

/**
 * Initialize mock data if not already present
 * This function runs on app startup to seed the localStorage with demo data
 */
export const initializeMockData = () => {
  try {
    // Only initialize if no data exists
    const existingFarmers = getFarmers()
    const existingBatches = getBatches()
    
    if (existingFarmers.length === 0) {
      setStorageItem(STORAGE_KEYS.FARMERS, mockFarmers)
      console.log('✓ Initialized mock farmers data')
    }
    
    if (existingBatches.length === 0) {
      setStorageItem(STORAGE_KEYS.BATCHES, mockBatches)
      console.log('✓ Initialized mock batches data')
    }
    
    // Always set distributors and consumers for demo
    setStorageItem(STORAGE_KEYS.DISTRIBUTORS, mockDistributors)
    setStorageItem(STORAGE_KEYS.CONSUMERS, mockConsumers)
    
    console.log('✓ Mock data initialization completed')
    return true
  } catch (error) {
    console.error('Error initializing mock data:', error)
    return false
  }
}

/**
 * Reset all data to initial mock state
 * Useful for demo purposes or testing
 */
export const resetToMockData = () => {
  try {
    setStorageItem(STORAGE_KEYS.FARMERS, mockFarmers)
    setStorageItem(STORAGE_KEYS.BATCHES, mockBatches)
    setStorageItem(STORAGE_KEYS.DISTRIBUTORS, mockDistributors)
    setStorageItem(STORAGE_KEYS.CONSUMERS, mockConsumers)
    
    console.log('✓ Reset to mock data completed')
    return true
  } catch (error) {
    console.error('Error resetting to mock data:', error)
    return false
  }
}

// Export mock data for direct access if needed
export { 
  mockFarmers, 
  mockBatches, 
  mockDistributors, 
  mockConsumers 
}
