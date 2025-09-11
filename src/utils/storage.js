/**
 * localStorage utility functions for ANNARAKSHA app
 * Provides type-safe localStorage operations with fallback handling
 */

// Key constants
export const STORAGE_KEYS = {
  AUTH: 'annaraksha-auth',
  USER: 'annaraksha-user',
  ROLE: 'annaraksha-role',
  LANGUAGE: 'annaraksha-language',
  FARMERS: 'annaraksha-farmers',
  BATCHES: 'annaraksha-batches',
  DISTRIBUTORS: 'annaraksha-distributors',
  CONSUMERS: 'annaraksha-consumers'
}

/**
 * Get item from localStorage with fallback
 * @param {string} key - Storage key
 * @param {*} fallback - Fallback value if not found
 * @returns {*} Parsed value or fallback
 */
export const getStorageItem = (key, fallback = null) => {
  try {
    const item = localStorage.getItem(key)
    if (item === null) return fallback
    return JSON.parse(item)
  } catch (error) {
    console.warn(`Error reading from localStorage key "${key}":`, error)
    return fallback
  }
}

/**
 * Set item in localStorage
 * @param {string} key - Storage key
 * @param {*} value - Value to store
 * @returns {boolean} Success status
 */
export const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error)
    return false
  }
}

/**
 * Remove item from localStorage
 * @param {string} key - Storage key
 * @returns {boolean} Success status
 */
export const removeStorageItem = (key) => {
  try {
    localStorage.removeItem(key)
    return true
  } catch (error) {
    console.error(`Error removing localStorage key "${key}":`, error)
    return false
  }
}

/**
 * Clear all app-related localStorage items
 * @returns {boolean} Success status
 */
export const clearAppStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
    return true
  } catch (error) {
    console.error('Error clearing app storage:', error)
    return false
  }
}

// Authentication helpers
export const isAuthenticated = () => {
  return getStorageItem(STORAGE_KEYS.AUTH) === true
}

export const setAuthenticated = (status = true) => {
  return setStorageItem(STORAGE_KEYS.AUTH, status)
}

export const getUserRole = () => {
  return getStorageItem(STORAGE_KEYS.ROLE)
}

export const setUserRole = (role) => {
  return setStorageItem(STORAGE_KEYS.ROLE, role)
}

export const getCurrentUser = () => {
  return getStorageItem(STORAGE_KEYS.USER)
}

export const setCurrentUser = (user) => {
  return setStorageItem(STORAGE_KEYS.USER, user)
}

// Data management helpers
export const getFarmers = () => {
  return getStorageItem(STORAGE_KEYS.FARMERS, [])
}

export const addFarmer = (farmer) => {
  const farmers = getFarmers()
  const newFarmer = {
    id: `farmer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    ...farmer
  }
  farmers.push(newFarmer)
  setStorageItem(STORAGE_KEYS.FARMERS, farmers)
  return newFarmer
}

export const getBatches = () => {
  return getStorageItem(STORAGE_KEYS.BATCHES, [])
}

export const addBatch = (batch) => {
  const batches = getBatches()
  const newBatch = {
    id: `batch_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    status: 'created',
    ...batch
  }
  batches.push(newBatch)
  setStorageItem(STORAGE_KEYS.BATCHES, batches)
  return newBatch
}

export const updateBatchStatus = (batchId, status) => {
  const batches = getBatches()
  const batchIndex = batches.findIndex(batch => batch.id === batchId)
  if (batchIndex !== -1) {
    batches[batchIndex].status = status
    batches[batchIndex].updatedAt = new Date().toISOString()
    setStorageItem(STORAGE_KEYS.BATCHES, batches)
    return batches[batchIndex]
  }
  return null
}

export const getBatchById = (batchId) => {
  const batches = getBatches()
  return batches.find(batch => batch.id === batchId) || null
}

export const getBatchesByFarmer = (farmerId) => {
  const batches = getBatches()
  return batches.filter(batch => batch.farmerId === farmerId)
}
