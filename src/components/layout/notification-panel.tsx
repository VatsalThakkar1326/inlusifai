import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Bell, Clock, Calendar, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/store/app-store'
import { cn } from '@/lib/utils'

const notifications = [
  {
    id: '1',
    title: 'Deadline Approaching',
    message: 'TechStars application due in 2 days',
    type: 'deadline',
    icon: Clock,
    time: '2 hours ago',
    read: false,
    actionUrl: '/opportunities/1'
  },
  {
    id: '2',
    title: 'Meeting Reminder',
    message: 'Follow-up call with Angel Investors tomorrow at 2 PM',
    type: 'meeting',
    icon: Calendar,
    time: '5 hours ago',
    read: false,
    actionUrl: '/crm/meeting-2'
  },
  {
    id: '3',
    title: 'Document Generated',
    message: 'AI assistant completed your impact statement',
    type: 'document',
    icon: FileText,
    time: '1 day ago',
    read: true,
    actionUrl: '/documents/impact-statement'
  },
  {
    id: '4',
    title: 'Status Update',
    message: 'Innovation Grant moved to "Submitted" status',
    type: 'status',
    icon: Check,
    time: '2 days ago',
    read: true,
    actionUrl: '/opportunities/2'
  },
]

export function NotificationPanel() {
  const { notificationsPanelOpen, setNotificationsPanelOpen } = useAppStore()

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <AnimatePresence>
      {notificationsPanelOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
            onClick={() => setNotificationsPanelOpen(false)}
          />
          
          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-96 bg-card border-l border-border shadow-lg z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center space-x-2">
                <Bell className="w-5 h-5" />
                <h2 className="font-semibold">Notifications</h2>
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="h-5 text-xs">
                    {unreadCount}
                  </Badge>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setNotificationsPanelOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Actions */}
            <div className="p-4 border-b border-border">
              <Button variant="outline" size="sm" className="w-full">
                Mark all as read
              </Button>
            </div>

            {/* Notifications List */}
            <div className="flex-1 overflow-y-auto">
              {notifications.map((notification) => {
                const Icon = notification.icon
                return (
                  <div
                    key={notification.id}
                    className={cn(
                      "p-4 border-b border-border cursor-pointer hover:bg-accent/50 transition-colors",
                      !notification.read && "bg-accent/20"
                    )}
                    onClick={() => {
                      // Navigate to action URL and highlight target
                      setNotificationsPanelOpen(false)
                    }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={cn(
                        "p-2 rounded-md",
                        notification.type === 'deadline' && "bg-warning/20 text-warning",
                        notification.type === 'meeting' && "bg-primary/20 text-primary",
                        notification.type === 'document' && "bg-success/20 text-success",
                        notification.type === 'status' && "bg-trust/20 text-trust"
                      )}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm truncate">
                            {notification.title}
                          </h4>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-primary rounded-full ml-2" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}