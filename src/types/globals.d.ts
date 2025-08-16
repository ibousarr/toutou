export {}

// Create a type for the roles
export type Roles = "admin" | "moderator" | "member" | "guest";

declare global {
  interface CustomJwtSessionClaims {
    metadata: {
      onboardingComplete?: boolean,
      role?: Roles,
    },
    
  }
  interface ClerkAuthorization {
    permission: 'org:quiz:create' | 'org:quiz:grade' | 'org:quiz:read' | 'org:quiz:fill'
    role: 'org:admin' | 'org:member'
  }
}