export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  subscriptionTier: 'free' | 'pro' | 'premium';
}

export interface AITool {
  id: string;
  name: string;
  description: string;
  icon: string;
  provider: string;
  category: string;
  features: string[];
  requiredTier: 'free' | 'pro' | 'premium';
  apiKey?: string;
}

export interface AuthSession {
  user: User | null;
  isAuthenticated: boolean;
}
