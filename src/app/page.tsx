'use client'

import { useState, useEffect } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ProfileForm } from '@/components/forms/profile-form'
import { RecommendationCard } from '@/components/cards/recommendation-card'
import { useRecommendations, useCredits, usePayment } from '@/hooks/use-recommendations'
import { User, StylePreferences, Recommendation } from '@/types'
import { userService } from '@/lib/supabase'
import { getErrorMessage } from '@/lib/utils'
import { Leaf, Sparkles, CreditCard, User as UserIcon, Settings } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type AppState = 'loading' | 'onboarding' | 'profile-setup' | 'dashboard' | 'recommendations'

export default function HomePage() {
  const { login, logout, authenticated, user: privyUser } = usePrivy()
  const [appState, setAppState] = useState<AppState>('loading')
  const [user, setUser] = useState<User | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  const {
    recommendations,
    isLoading: recommendationsLoading,
    error: recommendationsError,
    generateNewRecommendations,
    loadUserRecommendations,
    clearError: clearRecommendationsError,
  } = useRecommendations()

  const {
    credits,
    isLoading: creditsLoading,
    loadCredits,
    consumeCredits,
    addCredits,
  } = useCredits()

  const {
    isProcessing: paymentProcessing,
    error: paymentError,
    processPayment,
    clearError: clearPaymentError,
  } = usePayment()

  // Initialize app state based on authentication and user data
  useEffect(() => {
    const initializeApp = async () => {
      if (!authenticated || !privyUser) {
        setAppState('onboarding')
        return
      }

      try {
        // Load user data
        const userData = await userService.getUserById(privyUser.id)
        
        if (!userData || !userData.stylePreferences) {
          setAppState('profile-setup')
        } else {
          setUser(userData)
          setAppState('dashboard')
          
          // Load user's recommendations and credits
          await Promise.all([
            loadUserRecommendations(privyUser.id),
            loadCredits(privyUser.id),
          ])
        }
      } catch (err) {
        console.error('Failed to initialize app:', err)
        setError(getErrorMessage(err))
        setAppState('onboarding')
      }
    }

    initializeApp()
  }, [authenticated, privyUser, loadUserRecommendations, loadCredits])

  const handleProfileSave = async (preferences: StylePreferences) => {
    if (!privyUser) return

    try {
      const userData: User = {
        userId: privyUser.id,
        stylePreferences: preferences,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      const savedUser = await userService.upsertUser(userData)
      setUser(savedUser)
      
      // Load credits for new user
      await loadCredits(privyUser.id)
      
      setAppState('dashboard')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  const handleGenerateRecommendations = async () => {
    if (!user || !privyUser) return

    // Check if user has credits
    if (credits < 1) {
      setShowPaymentModal(true)
      return
    }

    try {
      await generateNewRecommendations(privyUser.id, user.stylePreferences, 5)
      consumeCredits(1)
      setAppState('recommendations')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  const handlePurchaseCredits = async (creditCount: number) => {
    if (!privyUser) return

    const amount = creditCount === 1 ? 0.5 : 5 // $0.50 for 1 credit, $5 for 12 credits
    const actualCredits = creditCount === 1 ? 1 : 12

    try {
      const success = await processPayment(privyUser.id, amount, actualCredits)
      if (success) {
        addCredits(actualCredits)
        setShowPaymentModal(false)
        
        // Generate recommendations if user just bought credits
        if (appState === 'dashboard') {
          await generateNewRecommendations(privyUser.id, user!.stylePreferences, 5)
          setAppState('recommendations')
        }
      }
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  const renderOnboarding = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container-padding min-h-screen flex items-center justify-center"
    >
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
            <Leaf className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-display">EcoStyle Match</CardTitle>
          <p className="text-body text-text-secondary">
            Discover eco-friendly fashion that perfectly matches your style.
          </p>
        </CardHeader>
        <CardContent>
          <Button onClick={login} size="lg" className="w-full">
            Get Started
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )

  const renderProfileSetup = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container-padding py-8"
    >
      <div className="text-center mb-8">
        <h1 className="text-display mb-2">Welcome to EcoStyle Match!</h1>
        <p className="text-body text-text-secondary">
          Let's create your style profile to get personalized eco-friendly recommendations.
        </p>
      </div>
      
      <ProfileForm
        mode="editMode"
        onSave={handleProfileSave}
        isLoading={false}
      />
    </motion.div>
  )

  const renderDashboard = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container-padding py-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-display mb-2">Your Style Dashboard</h1>
          <p className="text-body text-text-secondary">
            Ready to discover your next eco-friendly fashion find?
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            {credits} credits
          </Badge>
          <Button variant="outline" size="sm" onClick={() => setAppState('profile-setup')}>
            <Settings className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
          <Button variant="outline" size="sm" onClick={logout}>
            <UserIcon className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Leaf className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-caption">Total Recommendations</p>
                <p className="text-heading">{recommendations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-caption">Available Credits</p>
                <p className="text-heading">{credits}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <UserIcon className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-caption">Style Preferences</p>
                <p className="text-heading">{user?.stylePreferences.brands.length || 0} brands</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Action */}
      <Card className="mb-8">
        <CardContent className="p-8 text-center">
          <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="text-heading mb-2">Get New Recommendations</h2>
          <p className="text-body text-text-secondary mb-6">
            Discover 5 new eco-friendly items that match your style preferences.
          </p>
          
          <Button
            onClick={handleGenerateRecommendations}
            disabled={recommendationsLoading}
            size="lg"
            className="min-w-[200px]"
          >
            {recommendationsLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Get Recommendations ({credits > 0 ? '1 credit' : '$0.50'})
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Recent Recommendations */}
      {recommendations.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-heading">Recent Recommendations</h2>
            <Button
              variant="outline"
              onClick={() => setAppState('recommendations')}
            >
              View All
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.slice(0, 6).map((recommendation) => (
              <RecommendationCard
                key={recommendation.recommendationId}
                variant="compact"
                recommendation={recommendation}
              />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )

  const renderRecommendations = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container-padding py-8"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-display mb-2">Your Recommendations</h1>
          <p className="text-body text-text-secondary">
            Eco-friendly fashion picks tailored to your style.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => setAppState('dashboard')}>
            Back to Dashboard
          </Button>
          <Button onClick={handleGenerateRecommendations} disabled={recommendationsLoading}>
            {recommendationsLoading ? 'Generating...' : 'Get More'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {recommendations.map((recommendation, index) => (
            <motion.div
              key={recommendation.recommendationId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <RecommendationCard
                variant="withImage"
                recommendation={recommendation}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {recommendations.length === 0 && (
        <div className="text-center py-12">
          <Leaf className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-heading mb-2">No recommendations yet</h3>
          <p className="text-body text-text-secondary mb-6">
            Generate your first set of personalized eco-friendly recommendations.
          </p>
          <Button onClick={handleGenerateRecommendations}>
            Get Started
          </Button>
        </div>
      )}
    </motion.div>
  )

  // Payment Modal
  const PaymentModal = () => (
    <AnimatePresence>
      {showPaymentModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowPaymentModal(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Purchase Credits</CardTitle>
                <p className="text-body text-text-secondary">
                  You need credits to generate recommendations.
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Button
                    onClick={() => handlePurchaseCredits(1)}
                    disabled={paymentProcessing}
                    variant="outline"
                    className="w-full justify-between"
                  >
                    <span>1 Recommendation</span>
                    <span>$0.50</span>
                  </Button>
                  
                  <Button
                    onClick={() => handlePurchaseCredits(12)}
                    disabled={paymentProcessing}
                    className="w-full justify-between"
                  >
                    <span>12 Recommendations</span>
                    <span>$5.00</span>
                  </Button>
                </div>
                
                {paymentError && (
                  <p className="text-sm text-red-600">{paymentError}</p>
                )}
                
                <Button
                  variant="ghost"
                  onClick={() => setShowPaymentModal(false)}
                  className="w-full"
                >
                  Cancel
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  // Error display
  if (error) {
    return (
      <div className="container-padding min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md text-center">
          <CardContent className="p-6">
            <p className="text-body text-red-600 mb-4">{error}</p>
            <Button onClick={() => setError(null)}>Try Again</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Loading state
  if (appState === 'loading') {
    return (
      <div className="container-padding min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-body text-text-secondary">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      {appState === 'onboarding' && renderOnboarding()}
      {appState === 'profile-setup' && renderProfileSetup()}
      {appState === 'dashboard' && renderDashboard()}
      {appState === 'recommendations' && renderRecommendations()}
      <PaymentModal />
    </>
  )
}
