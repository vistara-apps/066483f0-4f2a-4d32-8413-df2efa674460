'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name } from '@coinbase/onchainkit/identity';
import { ProfileForm } from '@/components/ProfileForm';
import { RecommendationCard } from '@/components/RecommendationCard';
import { PaymentModal } from '@/components/PaymentModal';
import { generateRecommendations } from '@/lib/openai';
import { StylePreferences, ViewMode } from '@/lib/types';
import { Leaf, ArrowLeft, Settings2, Sparkles } from 'lucide-react';

export default function Home() {
  const { setFrameReady } = useMiniKit();
  const [currentView, setCurrentView] = useState<ViewMode>('profile');
  const [userPreferences, setUserPreferences] = useState<StylePreferences | null>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [recommendationCredits, setRecommendationCredits] = useState(3); // Free credits

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const handleProfileSubmit = async (preferences: StylePreferences) => {
    setUserPreferences(preferences);
    setIsLoading(true);
    
    try {
      const newRecommendations = await generateRecommendations(preferences);
      setRecommendations(newRecommendations);
      setCurrentView('recommendations');
    } catch (error) {
      console.error('Failed to generate recommendations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetMoreRecommendations = () => {
    if (recommendationCredits > 0) {
      // Use free credits
      generateMoreRecommendations();
    } else {
      // Show payment modal
      setShowPaymentModal(true);
    }
  };

  const generateMoreRecommendations = async () => {
    if (!userPreferences) return;
    
    setIsLoading(true);
    try {
      const newRecommendations = await generateRecommendations(userPreferences);
      setRecommendations(prev => [...prev, ...newRecommendations]);
      setRecommendationCredits(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Failed to generate recommendations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePayment = (amount: number, type: 'single' | 'bundle') => {
    // In a real app, this would integrate with Base network payments
    console.log(`Payment of $${amount} for ${type}`);
    
    // Add credits based on payment type
    const creditsToAdd = type === 'single' ? 1 : 12;
    setRecommendationCredits(prev => prev + creditsToAdd);
    
    setShowPaymentModal(false);
    generateMoreRecommendations();
  };

  const handleViewMore = (recommendation: any) => {
    // In a real app, this would open the brand's website or product page
    console.log('View more for:', recommendation);
    alert(`This would open ${recommendation.brandName}'s website to view the ${recommendation.itemName}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-text-secondary">
            Finding your perfect eco-friendly matches...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass-card p-4 mb-6 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {currentView !== 'profile' && (
              <button
                onClick={() => setCurrentView('profile')}
                className="p-2 hover:bg-gray-100 rounded-lg mr-2 transition-colors duration-200"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="flex items-center">
              <Leaf className="w-6 h-6 text-primary mr-2" />
              <h1 className="text-xl font-bold text-text-primary">EcoStyle</h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {recommendationCredits > 0 && (
              <span className="eco-tag eco-tag-positive">
                {recommendationCredits} credits
              </span>
            )}
            <Wallet>
              <ConnectWallet>
                <Name />
              </ConnectWallet>
            </Wallet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-8">
        {currentView === 'profile' && (
          <ProfileForm
            onSubmit={handleProfileSubmit}
            initialPreferences={userPreferences || undefined}
            mode={userPreferences ? 'edit' : 'create'}
          />
        )}

        {currentView === 'recommendations' && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Your Eco-Friendly Matches
              </h2>
              <p className="text-text-secondary">
                Curated sustainable fashion that fits your style
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
              {recommendations.map((recommendation, index) => (
                <RecommendationCard
                  key={index}
                  recommendation={recommendation}
                  onViewMore={() => handleViewMore(recommendation)}
                />
              ))}
            </div>

            <div className="text-center space-y-4">
              <button
                onClick={handleGetMoreRecommendations}
                className="btn-primary flex items-center mx-auto"
                disabled={isLoading}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Get More Recommendations
              </button>
              
              <button
                onClick={() => setCurrentView('profile')}
                className="btn-secondary flex items-center mx-auto"
              >
                <Settings2 className="w-4 h-4 mr-2" />
                Update Style Profile
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onPayment={handlePayment}
      />
    </div>
  );
}
