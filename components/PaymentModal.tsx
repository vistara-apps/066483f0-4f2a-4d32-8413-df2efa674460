'use client';

import { useState } from 'react';
import { PRICING } from '@/lib/constants';
import { X, CreditCard, Package } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPayment: (amount: number, type: 'single' | 'bundle') => void;
}

export function PaymentModal({ isOpen, onClose, onPayment }: PaymentModalProps) {
  const [selectedOption, setSelectedOption] = useState<'single' | 'bundle'>('single');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const amount = selectedOption === 'single' 
        ? PRICING.SINGLE_RECOMMENDATION 
        : PRICING.BUNDLE_12;
      
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      onPayment(amount, selectedOption);
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="glass-card p-6 rounded-xl max-w-md w-full animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">
            Get More Recommendations
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          {/* Single Recommendation */}
          <div
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
              selectedOption === 'single'
                ? 'border-primary bg-green-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setSelectedOption('single')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <CreditCard className="w-5 h-5 text-primary mr-3" />
                <div>
                  <h3 className="font-medium text-text-primary">
                    Single Recommendation
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Perfect for trying out the service
                  </p>
                </div>
              </div>
              <span className="text-lg font-bold text-primary">
                ${PRICING.SINGLE_RECOMMENDATION}
              </span>
            </div>
          </div>

          {/* Bundle */}
          <div
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
              selectedOption === 'bundle'
                ? 'border-primary bg-green-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setSelectedOption('bundle')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Package className="w-5 h-5 text-primary mr-3" />
                <div>
                  <h3 className="font-medium text-text-primary">
                    Bundle of 12
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Save ${(PRICING.SINGLE_RECOMMENDATION * PRICING.BUNDLE_SIZE - PRICING.BUNDLE_12).toFixed(2)} with bulk pricing
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-primary">
                  ${PRICING.BUNDLE_12}
                </span>
                <p className="text-xs text-text-secondary">
                  ${(PRICING.BUNDLE_12 / PRICING.BUNDLE_SIZE).toFixed(2)} each
                </p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Processing...
            </div>
          ) : (
            `Pay $${selectedOption === 'single' ? PRICING.SINGLE_RECOMMENDATION : PRICING.BUNDLE_12}`
          )}
        </button>

        <p className="text-xs text-text-secondary text-center mt-4">
          Secure payment powered by Base network
        </p>
      </div>
    </div>
  );
}
