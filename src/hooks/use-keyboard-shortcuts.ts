import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '@/store/app-store'

export function useKeyboardShortcuts() {
  const navigate = useNavigate()
  const { setCommandMenuOpen, setGlobalSearchOpen } = useAppStore()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore if user is typing in an input field
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement ||
        (event.target as HTMLElement)?.contentEditable === 'true'
      ) {
        return
      }

      // Command Menu (Cmd/Ctrl + K)
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault()
        setCommandMenuOpen(true)
        return
      }

      // Global Search (/)
      if (event.key === '/') {
        event.preventDefault()
        setGlobalSearchOpen(true)
        return
      }

      // Help (?)
      if (event.key === '?') {
        event.preventDefault()
        // TODO: Open help modal
        return
      }

      // Navigation shortcuts (g + letter)
      if (event.key === 'g') {
        // Set up a temporary listener for the next key
        const handleNextKey = (nextEvent: KeyboardEvent) => {
          switch (nextEvent.key) {
            case 'd':
              navigate('/dashboard')
              break
            case 'o':
              navigate('/opportunities')
              break
            case 'c':
              navigate('/crm')
              break
            case 'a':
              navigate('/ai')
              break
            case 'f':
              navigate('/documents')
              break
            case 'n':
              navigate('/analytics')
              break
          }
          document.removeEventListener('keydown', handleNextKey)
        }
        
        document.addEventListener('keydown', handleNextKey)
        
        // Remove listener after 2 seconds if no key is pressed
        setTimeout(() => {
          document.removeEventListener('keydown', handleNextKey)
        }, 2000)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [navigate, setCommandMenuOpen, setGlobalSearchOpen])
}