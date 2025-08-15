import { EmailTemplate } from '@/types/invite'

export const emailTemplates: Record<string, Omit<EmailTemplate, 'fromName'>> = {
  concise: {
    subject: '{StartupName} funding opportunity',
    message: `Hi,

{FounderName} here from {StartupName}.

{ShortPitch}

Explore the opportunity: {InviteLink}

Best,
{FounderName}`,
    tone: 'concise'
  },
  friendly: {
    subject: 'Exciting funding opportunity from {StartupName}',
    message: `Hi there!

I'm {FounderName}, founder of {StartupName}. I wanted to share an exciting funding opportunity with you.

{ShortPitch}

You can learn more and explore investment opportunities here: {InviteLink}

I'd love to discuss how we can work together to make an impact.

Best regards,
{FounderName}`,
    tone: 'friendly'
  },
  formal: {
    subject: 'Investment Opportunity: {StartupName}',
    message: `Dear Investor,

I am {FounderName}, Founder and CEO of {StartupName}. I would like to present an investment opportunity that may align with your portfolio interests.

{ShortPitch}

We invite you to review our detailed business profile and financials at: {InviteLink}

I would welcome the opportunity to discuss this investment further at your convenience.

Sincerely,
{FounderName}
Founder & CEO, {StartupName}`,
    tone: 'formal'
  }
}

export const defaultTokenValues = {
  FounderName: 'Sarah Johnson',
  StartupName: 'InclusifAI',
  ShortPitch: 'We\'re revolutionizing funding accessibility for underrepresented founders through AI-powered matching and application assistance. Our platform has helped 200+ startups secure over $50M in funding.',
  InviteLink: '[Your invite link will appear here]'
}