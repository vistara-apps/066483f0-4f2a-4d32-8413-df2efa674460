'use client'

import { useState, useCallback } from 'react'
import { Recommendation, StylePreferences, PaymentTransaction } from '@/types'
import { generateRecommendations } from '@/lib/openai'
import { recommendationService, transactionService } from '@/lib/supabase'
import { generateId, getErrorMessage } from '@/lib/utils'

interface UseRecommendationsReturn {
  recommendations: Recommendation[]
  isLoading: boolean
  error: string | null
  generateNewRecommendations: (userId: string, preferences: StylePreferences, count?: number) => Promise<void>
  loadUserRecommendations: (userId: string) => Promise<void>
  clearRecommendations: () => void
  clearError: () => void
}

export function useRecommendations(): UseRecommendationsReturn {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateNewRecommendations = useCallback(async (
    userId: string,
    preferences: StylePreferences,
    count: number = 5
  ) => {
    setIsLoading(true)
    setError(null)

    try {
      // Generate recommendations using OpenAI
      const newRecommendations = await generateRecommendations(userId, preferences, count)
      
      // Save recommendations to database
      await recommendationService.createRecommendations(newRecommendations)
      
      // Update local state
      setRecommendations(prev => [...newRecommendations, ...prev])
      
    } catch (err) {
      const errorMessage = getErrorMessage(err)
      setError(errorMessage)
      console.error('Failed to generate recommendations:', err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const loadUserRecommendations = useCallback(async (userId: string) => {
    setIsLoading(true)
    setError(null)

    try {
      const userRecommendations = await recommendationService.getRecommendationsByUserId(userId)
      setRecommendations(userRecommendations)
    } catch (err) {
      const errorMessage = getErrorMessage(err)
      setError(errorMessage)
      console.error('Failed to load recommendations:', err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const clearRecommendations = useCallback(() => {
    setRecommendations([])
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    recommendations,
    isLoading,
    error,
    generateNewRecommendations,
    loadUserRecommendations,
    clearRecommendations,
    clearError,
  }
}

// Hook for managing payment transactions
interface UsePaymentReturn {
  isProcessing: boolean
  error: string | null
  processPayment: (userId: string, amount: number, recommendationCount: number) => Promise<boolean>
  clearError: () => void
}

export function usePayment(): UsePaymentReturn {
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const processPayment = useCallback(async (
    userId: string,
    amount: number,
    recommendationCount: number
  ): Promise<boolean> => {
    setIsProcessing(true)
    setError(null)

    try {
      // Create transaction record
      const transaction: PaymentTransaction = {
        transactionId: generateId('tx'),
        userId,
        amount,
        currency: 'USD',
        status: 'pending',
        timestamp: new Date().toISOString(),
        recommendationCount,
      }

      await transactionService.createTransaction(transaction)

      // In a real implementation, you would integrate with a payment processor here
      // For now, we'll simulate a successful payment
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Update transaction status to completed
      await transactionService.updateTransactionStatus(transaction.transactionId, 'completed')

      return true
    } catch (err) {
      const errorMessage = getErrorMessage(err)
      setError(errorMessage)
      console.error('Payment processing failed:', err)
      return false
    } finally {
      setIsProcessing(false)
    }
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    isProcessing,
    error,
    processPayment,
    clearError,
  }
}

// Hook for managing user's recommendation credits
interface UseCreditsReturn {
  credits: number
  isLoading: boolean
  error: string | null
  loadCredits: (userId: string) => Promise<void>
  consumeCredits: (count: number) => void
  addCredits: (count: number) => void
}

export function useCredits(): UseCreditsReturn {
  const [credits, setCredits] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadCredits = useCallback(async (userId: string) => {
    setIsLoading(true)
    setError(null)

    try {
      // Calculate credits based on successful transactions
      const transactionCount = await transactionService.getSuccessfulTransactionCount(userId)
      
      // Each successful transaction gives credits based on recommendation count
      // For simplicity, we'll assume each transaction gives 5 credits
      const totalCredits = transactionCount * 5
      
      // Give new users 3 free credits
      const freeCredits = transactionCount === 0 ? 3 : 0
      
      setCredits(totalCredits + freeCredits)
    } catch (err) {
      const errorMessage = getErrorMessage(err)
      setError(errorMessage)
      console.error('Failed to load credits:', err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const consumeCredits = useCallback((count: number) => {
    setCredits(prev => Math.max(0, prev - count))
  }, [])

  const addCredits = useCallback((count: number) => {
    setCredits(prev => prev + count)
  }, [])

  return {
    credits,
    isLoading,
    error,
    loadCredits,
    consumeCredits,
    addCredits,
  }
}
