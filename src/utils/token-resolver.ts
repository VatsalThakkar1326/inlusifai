export interface TokenValues {
  FounderName: string
  StartupName: string
  ShortPitch: string
  InviteLink: string
  recipientEmail?: string
  recipientName?: string
  companyName?: string
}

export function resolveTokens(text: string, values: Partial<TokenValues>): string {
  let resolved = text
  
  Object.entries(values).forEach(([key, value]) => {
    if (value) {
      const regex = new RegExp(`\\{${key}\\}`, 'g')
      resolved = resolved.replace(regex, value)
    }
  })
  
  return resolved
}

export function extractTokens(text: string): string[] {
  const tokenRegex = /\{([^}]+)\}/g
  const tokens: string[] = []
  let match
  
  while ((match = tokenRegex.exec(text)) !== null) {
    if (!tokens.includes(match[1])) {
      tokens.push(match[1])
    }
  }
  
  return tokens
}

export function validateTokens(text: string, availableTokens: string[]): string[] {
  const usedTokens = extractTokens(text)
  return usedTokens.filter(token => !availableTokens.includes(token))
}