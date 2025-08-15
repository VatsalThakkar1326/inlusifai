import { useEffect, useRef } from 'react'

export function useFormPersistence<T>(
  key: string, 
  formData: T, 
  isEditing: boolean
) {
  const timeoutRef = useRef<NodeJS.Timeout>()

  // Auto-save to localStorage when form data changes
  useEffect(() => {
    if (!isEditing) return

    // Debounce saves to avoid excessive localStorage writes
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      localStorage.setItem(`form-draft-${key}`, JSON.stringify(formData))
    }, 1000)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [formData, isEditing, key])

  // Load saved draft
  const loadDraft = (): T | null => {
    try {
      const saved = localStorage.getItem(`form-draft-${key}`)
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  }

  // Clear saved draft
  const clearDraft = () => {
    localStorage.removeItem(`form-draft-${key}`)
  }

  // Check if there's a saved draft
  const hasDraft = (): boolean => {
    return localStorage.getItem(`form-draft-${key}`) !== null
  }

  return {
    loadDraft,
    clearDraft,
    hasDraft,
  }
}