import { useState, useEffect } from 'react'
import { Camera, Mail, MapPin, Calendar, Edit2, Save, X, AlertTriangle, Undo2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useToast } from '@/hooks/use-toast'
import { AvatarUploadModal } from '@/components/profile/avatar-upload-modal'
import { validateField, validateForm, type ProfileFormData } from '@/components/profile/profile-form-validation'
import { useFormPersistence } from '@/hooks/use-form-persistence'

export default function Profile() {
  const { toast } = useToast()
  const [isEditing, setIsEditing] = useState(false)
  const [originalData, setOriginalData] = useState<ProfileFormData>({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@inclusifai.com',
    bio: 'Passionate about inclusive technology and sustainable innovation. Leading initiatives to democratize access to AI-powered business tools.',
    role: 'Product Manager',
    organization: 'InclusifAI',
    location: 'San Francisco, CA',
  })
  const [formData, setFormData] = useState<ProfileFormData>(originalData)
  const [avatar, setAvatar] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [avatarModalOpen, setAvatarModalOpen] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  
  const { loadDraft, clearDraft, hasDraft } = useFormPersistence('profile', formData, isEditing)

  // Check for unsaved changes
  useEffect(() => {
    const hasChanges = JSON.stringify(formData) !== JSON.stringify(originalData)
    setHasUnsavedChanges(hasChanges && isEditing)
  }, [formData, originalData, isEditing])

  // Load draft on component mount
  useEffect(() => {
    if (hasDraft()) {
      const draft = loadDraft()
      if (draft) {
        setFormData(draft)
        toast({
          title: "Draft restored",
          description: "Your unsaved changes have been restored.",
        })
      }
    }
  }, [])

  const handleFieldChange = (field: keyof ProfileFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Real-time validation
    const error = validateField(field, value)
    setErrors(prev => ({
      ...prev,
      [field]: error || ''
    }))
  }

  const handleSave = async () => {
    const validation = validateForm(formData)
    
    if (!validation.isValid) {
      setErrors(validation.errors)
      toast({
        title: "Validation failed",
        description: "Please fix the errors before saving.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setOriginalData(formData)
      setIsEditing(false)
      setErrors({})
      clearDraft()
      
      toast({
        title: "Profile updated",
        description: "Your profile information has been successfully updated.",
      })
    } catch (error) {
      toast({
        title: "Update failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    if (hasUnsavedChanges) {
      // The AlertDialog will handle this
      return
    }
    
    setFormData(originalData)
    setIsEditing(false)
    setErrors({})
    clearDraft()
  }

  const handleForceCancel = () => {
    setFormData(originalData)
    setIsEditing(false)
    setErrors({})
    clearDraft()
    setHasUnsavedChanges(false)
  }

  const handleEdit = () => {
    setIsEditing(true)
    setErrors({})
  }

  const handleAvatarUpdate = (newAvatar: string) => {
    setAvatar(newAvatar)
  }

  const handleRestoreDraft = () => {
    const draft = loadDraft()
    if (draft) {
      setFormData(draft)
      setIsEditing(true)
    }
  }

  return (
      <div className="container mx-auto py-8 px-4 max-w-4xl">
        {/* Draft restoration banner */}
        {!isEditing && hasDraft() && (
          <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Undo2 className="w-4 h-4 text-amber-600" />
                <p className="text-sm text-amber-800 dark:text-amber-200">
                  You have unsaved changes from a previous session.
                </p>
              </div>
              <Button size="sm" variant="outline" onClick={handleRestoreDraft}>
                Restore Draft
              </Button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Profile</h1>
            <p className="text-muted-foreground">Manage your personal information and preferences</p>
          </div>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                {hasUnsavedChanges ? (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" disabled={isLoading}>
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Discard changes?</AlertDialogTitle>
                        <AlertDialogDescription>
                          You have unsaved changes. Are you sure you want to discard them?
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Keep Editing</AlertDialogCancel>
                        <AlertDialogAction onClick={handleForceCancel}>
                          Discard Changes
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                ) : (
                  <Button variant="outline" onClick={handleCancel} disabled={isLoading}>
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                )}
                <Button onClick={handleSave} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 mr-2 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
              </>
            ) : (
              <Button onClick={handleEdit}>
                <Edit2 className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Profile Picture Section */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Picture</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="relative group">
              <Avatar className="w-32 h-32">
                <AvatarImage src={avatar} />
                <AvatarFallback className="text-2xl">
                  {formData.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              {isEditing && (
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute bottom-0 right-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => setAvatarModalOpen(true)}
                >
                  <Camera className="w-4 h-4" />
                </Button>
              )}
            </div>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              {isEditing ? 'Click the camera icon to update your profile picture' : 'Your profile picture'}
            </p>
          </CardContent>
        </Card>

        {/* Main Profile Information */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Your basic profile information visible to team members
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  {isEditing ? (
                    <div className="space-y-1">
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        className={errors.name ? 'border-destructive' : ''}
                      />
                      {errors.name && (
                        <p className="text-xs text-destructive flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          {errors.name}
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm p-2">{formData.name}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  {isEditing ? (
                    <div className="space-y-1">
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        className={errors.email ? 'border-destructive' : ''}
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-sm p-2">
                      <Mail className="w-4 h-4" />
                      {formData.email}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="bio">Bio</Label>
                {isEditing ? (
                  <div className="space-y-1">
                    <Textarea
                      id="bio"
                      value={formData.bio || ''}
                      onChange={(e) => handleFieldChange('bio', e.target.value)}
                      rows={3}
                      placeholder="Tell us about yourself..."
                      className={errors.bio ? 'border-destructive' : ''}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{errors.bio && <span className="text-destructive">{errors.bio}</span>}</span>
                      <span>{formData.bio?.length || 0}/500</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm p-2">{formData.bio || 'No bio provided'}</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Work Information</CardTitle>
              <CardDescription>
                Your role and organization details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="role">Role</Label>
                  {isEditing ? (
                    <div className="space-y-1">
                      <Input
                        id="role"
                        value={formData.role}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                        className={errors.role ? 'border-destructive' : ''}
                      />
                      {errors.role && (
                        <p className="text-xs text-destructive flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          {errors.role}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="p-2">
                      <Badge variant="secondary">{formData.role}</Badge>
                    </div>
                  )}
                </div>
                <div>
                  <Label htmlFor="organization">Organization</Label>
                  {isEditing ? (
                    <div className="space-y-1">
                      <Input
                        id="organization"
                        value={formData.organization}
                        onChange={(e) => handleFieldChange('organization', e.target.value)}
                        className={errors.organization ? 'border-destructive' : ''}
                      />
                      {errors.organization && (
                        <p className="text-xs text-destructive flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          {errors.organization}
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm p-2">{formData.organization}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label>Location</Label>
                  {isEditing ? (
                    <div className="space-y-1">
                      <Input
                        value={formData.location || ''}
                        onChange={(e) => handleFieldChange('location', e.target.value)}
                        placeholder="City, Country"
                        className={errors.location ? 'border-destructive' : ''}
                      />
                      {errors.location && (
                        <p className="text-xs text-destructive flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          {errors.location}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-sm p-2">
                      <MapPin className="w-4 h-4" />
                      {formData.location || 'Not specified'}
                    </div>
                  )}
                </div>
                <div>
                  <Label>Member Since</Label>
                  <div className="flex items-center gap-2 text-sm p-2">
                    <Calendar className="w-4 h-4" />
                    March 15, 2023
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Avatar Upload Modal */}
      <AvatarUploadModal
        open={avatarModalOpen}
        onOpenChange={setAvatarModalOpen}
        currentAvatar={avatar}
        userName={formData.name}
        onAvatarUpdate={handleAvatarUpdate}
      />
    </div>
  )
}