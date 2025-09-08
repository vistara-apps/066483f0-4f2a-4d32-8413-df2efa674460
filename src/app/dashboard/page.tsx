'use client';

import { useState, useEffect } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RecommendationCard } from '@/components/cards/recommendation-card';
import { ProfileForm } from '@/components/forms/profile-form';
import { useRecommendations } from '@/hooks/use-recommendations';
import { useCredits } from '@/hooks/use-credits';
import { usePayment } from '@/hooks/use-payment';
import { UserProfile, Recommendation } from '@/types';
import { Sparkles, CreditCard, User, Leaf } from 'lucide-react';

export default function Dashboard() {
  const { user, authenticated } = usePrivy();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const userId = user?.id || '';
  const { credits, addCredits, useCredit } = useCredits(userId);
  const { recommendations, generateRecommendations, isLoading } = useRecommendations();
  const { processPayment, isProcessing } = usePayment();

  useEffect(() => {
    if (authenticated && userId) {
      fetchUserProfile();
    }
  }, [authenticated, userId]);

  const fetchUserProfile = async () => {
    try {
      const response = await fetch(`/api/users/${userId}`);
      if (response.ok) {
        const profile = await response.json();
        setUserProfile(profile);
      }
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
    }
  };

  const handleProfileSave = async (profile: UserProfile) => {
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...profile, userId }),
      });

      if (response.ok) {
        const savedProfile = await response.json();
        setUserProfile(savedProfile);
        setShowProfileForm(false);
      }
    } catch (error) {
      console.error('Failed to save profile:', error);
    }
  };

  const handleGenerateRecommendations = async () => {
    if (!userProfile) {
      setShowProfileForm(true);
      return;
    }

    if (credits <= 0) {
      setShowPaymentModal(true);
      return;
    }

    const success = await useCredit();
    if (success) {
      await generateRecommendations(userProfile);
    }
  };

  const handlePayment = async (amount: number, creditAmount: number) => {
    const result = await processPayment({
      amount,
      credits: creditAmount,
      description: `${creditAmount} recommendation credits`,
    });

    if (result.success) {
      await addCredits(creditAmount);
      setShowPaymentModal(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-teal-50">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Leaf className="w-6 h-6 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Welcome to EcoStyle Match</CardTitle>
            <p className="text-gray-600">
              Discover eco-friendly fashion that perfectly matches your style
            </p>
          </CardHeader>
          <CardContent>
            <p className="text-center text-sm text-gray-500">
              Please connect your wallet to continue
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">EcoStyle Match</h1>
            <p className="text-gray-600">Sustainable fashion recommendations</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm">
              <CreditCard className="w-4 h-4 text-green-600" />
              <span className="font-medium">{credits} credits</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowProfileForm(true)}
            >
              <User className="w-4 h-4 mr-2" />
              Profile
            </Button>
          </div>
        </div>

        {/* Profile Setup */}
        {!userProfile && !showProfileForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Get Started</CardTitle>
              <p className="text-gray-600">
                Create your style profile to receive personalized eco-friendly recommendations
              </p>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setShowProfileForm(true)}>
                <User className="w-4 h-4 mr-2" />
                Create Style Profile
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Profile Form Modal */}
        {showProfileForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <ProfileForm
                initialProfile={userProfile}
                onSave={handleProfileSave}
                onCancel={() => setShowProfileForm(false)}
              />
            </div>
          </div>
        )}

        {/* Payment Modal */}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Purchase Credits</CardTitle>
                <p className="text-gray-600">
                  You need credits to generate recommendations
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Button
                    className="w-full justify-between"
                    onClick={() => handlePayment(0.5, 1)}
                    disabled={isProcessing}
                  >
                    <span>1 Recommendation</span>
                    <span>$0.50</span>
                  </Button>
                  <Button
                    className="w-full justify-between"
                    variant="outline"
                    onClick={() => handlePayment(5, 12)}
                    disabled={isProcessing}
                  >
                    <span>12 Recommendations</span>
                    <span className="text-green-600">$5.00 (Save $1)</span>
                  </Button>
                </div>
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => setShowPaymentModal(false)}
                >
                  Cancel
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content */}
        {userProfile && (
          <div className="space-y-8">
            {/* Generate Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-green-600" />
                  Generate Recommendations
                </CardTitle>
                <p className="text-gray-600">
                  Get personalized eco-friendly fashion recommendations based on your style profile
                </p>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={handleGenerateRecommendations}
                  disabled={isLoading}
                  className="w-full sm:w-auto"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Recommendations
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Recommendations */}
            {recommendations.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold mb-6">Your Recommendations</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendations.map((recommendation) => (
                    <RecommendationCard
                      key={recommendation.id}
                      recommendation={recommendation}
                      variant="withImage"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
