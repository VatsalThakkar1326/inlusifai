import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

interface AuthLayoutProps {
  children: React.ReactNode
  title: string
  subtitle: string
  showBackButton?: boolean
}

export function AuthLayout({ children, title, subtitle, showBackButton }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-subtle px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">InclusifAI</h1>
          <p className="text-muted-foreground">Funding Navigator</p>
        </div>

        {/* Main Card */}
        <div className="bg-card rounded-lg shadow-elevated p-8 border">
          {showBackButton && (
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="mb-4 -mt-2 -ml-2"
            >
              <Link to="/login">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to login
              </Link>
            </Button>
          )}

          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold text-foreground mb-2">{title}</h2>
            <p className="text-muted-foreground">{subtitle}</p>
          </div>

          {children}
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-muted-foreground">
          © 2024 InclusifAI. All rights reserved.
        </div>
      </motion.div>
    </div>
  )
}