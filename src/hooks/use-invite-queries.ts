import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useInviteStore } from '@/store/invite-store'
import { mockFunders, mockBadges } from '@/data/mock-invite-data'

// Simulate API latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export function useInviteQueries() {
  const queryClient = useQueryClient()
  const store = useInviteStore()

  // Initialize mock data
  const initializeData = useMutation({
    mutationFn: async () => {
      await delay(Math.random() * 300 + 300) // 300-600ms
      return { funders: mockFunders, badges: mockBadges }
    },
    onSuccess: (data) => {
      useInviteStore.setState({ 
        funders: data.funders, 
        badges: data.badges 
      })
    }
  })

  // Create invite link
  const createLink = useMutation({
    mutationFn: async () => {
      await delay(Math.random() * 300 + 300)
      return true
    },
    onMutate: () => {
      store.createInviteLink()
    },
    onError: () => {
      // Revert optimistic update on error
      useInviteStore.setState({ inviteLink: null })
    }
  })

  // Regenerate invite link
  const regenerateLink = useMutation({
    mutationFn: async () => {
      await delay(Math.random() * 300 + 400)
      return true
    },
    onMutate: () => {
      const currentLink = store.inviteLink
      store.regenerateInviteLink()
      return { previousLink: currentLink }
    },
    onError: (_, __, context) => {
      // Revert on error
      if (context?.previousLink) {
        useInviteStore.setState({ inviteLink: context.previousLink })
      }
    }
  })

  // Regenerate founders invite link
  const regenerateFoundersLink = useMutation({
    mutationFn: async () => {
      await delay(Math.random() * 300 + 400)
      return true
    },
    onMutate: () => {
      const currentLink = store.foundersInviteLink
      store.regenerateFoundersInviteLink()
      return { previousLink: currentLink }
    },
    onError: (_, __, context) => {
      // Revert on error
      if (context?.previousLink) {
        useInviteStore.setState({ foundersInviteLink: context.previousLink })
      }
    }
  })

  // Update link settings
  const updateLinkSettings = useMutation({
    mutationFn: async (settings: any) => {
      await delay(Math.random() * 200 + 200)
      return settings
    },
    onMutate: (settings) => {
      const currentLink = store.inviteLink
      store.updateLinkSettings(settings)
      return { previousLink: currentLink }
    },
    onError: (_, __, context) => {
      if (context?.previousLink) {
        useInviteStore.setState({ inviteLink: context.previousLink })
      }
    }
  })

  // Update funder status
  const updateFunderStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string, status: string }) => {
      await delay(Math.random() * 200 + 200)
      return { id, status }
    },
    onSuccess: ({ id, status }) => {
      store.updateFunderStatus(id, status as any)
      queryClient.invalidateQueries({ queryKey: ['badges'] })
    }
  })

  // Add manual funder entry
  const addFunder = useMutation({
    mutationFn: async (funderData: any) => {
      await delay(Math.random() * 300 + 200)
      return funderData
    },
    onSuccess: (funderData) => {
      store.addFunder(funderData)
    }
  })

  // Copy to clipboard utility
  const copyToClipboard = useMutation({
    mutationFn: async (text: string) => {
      await navigator.clipboard.writeText(text)
      await delay(100) // Small delay for user feedback
      return text
    }
  })

  return {
    initializeData,
    createLink,
    regenerateLink,
    regenerateFoundersLink,
    updateLinkSettings,
    updateFunderStatus,
    addFunder,
    copyToClipboard
  }
}