import { createClient } from '@supabase/supabase-js'
import { User, Recommendation, PaymentTransaction } from '@/types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database table names
const TABLES = {
  USERS: 'users',
  RECOMMENDATIONS: 'recommendations',
  TRANSACTIONS: 'transactions',
} as const

// User operations
export const userService = {
  async createUser(user: User): Promise<User> {
    const { data, error } = await supabase
      .from(TABLES.USERS)
      .insert([user])
      .select()
      .single()

    if (error) throw new Error(`Failed to create user: ${error.message}`)
    return data
  },

  async getUserById(userId: string): Promise<User | null> {
    const { data, error } = await supabase
      .from(TABLES.USERS)
      .select('*')
      .eq('userId', userId)
      .single()

    if (error && error.code !== 'PGRST116') {
      throw new Error(`Failed to get user: ${error.message}`)
    }
    return data
  },

  async updateUser(userId: string, updates: Partial<User>): Promise<User> {
    const { data, error } = await supabase
      .from(TABLES.USERS)
      .update({ ...updates, updatedAt: new Date().toISOString() })
      .eq('userId', userId)
      .select()
      .single()

    if (error) throw new Error(`Failed to update user: ${error.message}`)
    return data
  },

  async upsertUser(user: User): Promise<User> {
    const { data, error } = await supabase
      .from(TABLES.USERS)
      .upsert([user], { onConflict: 'userId' })
      .select()
      .single()

    if (error) throw new Error(`Failed to upsert user: ${error.message}`)
    return data
  },
}

// Recommendation operations
export const recommendationService = {
  async createRecommendations(recommendations: Recommendation[]): Promise<Recommendation[]> {
    const { data, error } = await supabase
      .from(TABLES.RECOMMENDATIONS)
      .insert(recommendations)
      .select()

    if (error) throw new Error(`Failed to create recommendations: ${error.message}`)
    return data
  },

  async getRecommendationsByUserId(userId: string, limit = 20): Promise<Recommendation[]> {
    const { data, error } = await supabase
      .from(TABLES.RECOMMENDATIONS)
      .select('*')
      .eq('userId', userId)
      .order('timestamp', { ascending: false })
      .limit(limit)

    if (error) throw new Error(`Failed to get recommendations: ${error.message}`)
    return data || []
  },

  async getRecommendationById(recommendationId: string): Promise<Recommendation | null> {
    const { data, error } = await supabase
      .from(TABLES.RECOMMENDATIONS)
      .select('*')
      .eq('recommendationId', recommendationId)
      .single()

    if (error && error.code !== 'PGRST116') {
      throw new Error(`Failed to get recommendation: ${error.message}`)
    }
    return data
  },
}

// Transaction operations
export const transactionService = {
  async createTransaction(transaction: PaymentTransaction): Promise<PaymentTransaction> {
    const { data, error } = await supabase
      .from(TABLES.TRANSACTIONS)
      .insert([transaction])
      .select()
      .single()

    if (error) throw new Error(`Failed to create transaction: ${error.message}`)
    return data
  },

  async updateTransactionStatus(
    transactionId: string,
    status: PaymentTransaction['status']
  ): Promise<PaymentTransaction> {
    const { data, error } = await supabase
      .from(TABLES.TRANSACTIONS)
      .update({ status })
      .eq('transactionId', transactionId)
      .select()
      .single()

    if (error) throw new Error(`Failed to update transaction: ${error.message}`)
    return data
  },

  async getTransactionsByUserId(userId: string): Promise<PaymentTransaction[]> {
    const { data, error } = await supabase
      .from(TABLES.TRANSACTIONS)
      .select('*')
      .eq('userId', userId)
      .order('timestamp', { ascending: false })

    if (error) throw new Error(`Failed to get transactions: ${error.message}`)
    return data || []
  },

  async getSuccessfulTransactionCount(userId: string): Promise<number> {
    const { count, error } = await supabase
      .from(TABLES.TRANSACTIONS)
      .select('*', { count: 'exact', head: true })
      .eq('userId', userId)
      .eq('status', 'completed')

    if (error) throw new Error(`Failed to get transaction count: ${error.message}`)
    return count || 0
  },
}

// Database initialization
export const initializeDatabase = async () => {
  try {
    // Check if tables exist and create them if they don't
    // This would typically be done via Supabase migrations
    console.log('Database connection established')
  } catch (error) {
    console.error('Failed to initialize database:', error)
    throw error
  }
}
