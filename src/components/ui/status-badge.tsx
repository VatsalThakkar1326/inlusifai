import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const statusBadgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        saved: "bg-muted text-muted-foreground",
        "in-progress": "bg-warning/10 text-warning-foreground",
        submitted: "bg-trust/10 text-trust-foreground",
        won: "bg-success/10 text-success-foreground",
        rejected: "bg-destructive/10 text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "saved",
    },
  }
)

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statusBadgeVariants> {}

function StatusBadge({ className, variant, ...props }: StatusBadgeProps) {
  return (
    <div className={cn(statusBadgeVariants({ variant }), className)} {...props} />
  )
}

export { StatusBadge, statusBadgeVariants }