import { z } from 'zod'

export const profileSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  
  email: z.string()
    .email('Please enter a valid email address')
    .max(100, 'Email must be less than 100 characters'),
  
  bio: z.string()
    .max(500, 'Bio must be less than 500 characters')
    .optional(),
  
  role: z.string()
    .min(2, 'Role must be at least 2 characters')
    .max(50, 'Role must be less than 50 characters'),
  
  organization: z.string()
    .min(2, 'Organization must be at least 2 characters')
    .max(100, 'Organization must be less than 100 characters'),
  
  location: z.string()
    .max(100, 'Location must be less than 100 characters')
    .optional(),
})

export type ProfileFormData = z.infer<typeof profileSchema>

export const validateField = (field: keyof ProfileFormData, value: string) => {
  try {
    const fieldSchema = profileSchema.shape[field]
    fieldSchema.parse(value)
    return null
  } catch (error) {
    if (error instanceof z.ZodError) {
      return error.errors[0]?.message || 'Invalid value'
    }
    return 'Invalid value'
  }
}

export const validateForm = (data: ProfileFormData) => {
  try {
    profileSchema.parse(data)
    return { isValid: true, errors: {} }
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {}
      error.errors.forEach((err) => {
        if (err.path[0]) {
          errors[err.path[0] as string] = err.message
        }
      })
      return { isValid: false, errors }
    }
    return { isValid: false, errors: { general: 'Validation failed' } }
  }
}