import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { useInviteQueries } from '@/hooks/use-invite-queries'
import { useToast } from '@/hooks/use-toast'

interface LinkRegenerateModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LinkRegenerateModal({ open, onOpenChange }: LinkRegenerateModalProps) {
  const { regenerateLink } = useInviteQueries()
  const { toast } = useToast()

  const handleRegenerate = () => {
    regenerateLink.mutate(undefined, {
      onSuccess: () => {
        toast({
          title: "Link regenerated",
          description: "Your new invite link is ready. The previous link is now invalid.",
        })
        onOpenChange(false)
      },
      onError: () => {
        toast({
          title: "Regeneration failed",
          description: "Unable to generate new link. Please try again.",
          variant: "destructive"
        })
      }
    })
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Regenerate Invite Link?</AlertDialogTitle>
          <AlertDialogDescription>
            This will create a new invite link and invalidate the previous one. 
            Any existing links you've shared will stop working.
            
            <br /><br />
            
            <strong>This action cannot be undone.</strong>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={regenerateLink.isPending}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleRegenerate}
            disabled={regenerateLink.isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {regenerateLink.isPending ? "Regenerating..." : "Regenerate Link"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}