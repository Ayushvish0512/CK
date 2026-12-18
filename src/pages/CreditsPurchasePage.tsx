import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Sparkles, CheckCircle2, Loader2, Shield, Zap, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/features/payment-ocr/AuthContext';

const PLANS = [
  {
    id: 'starter',
    name: 'Starter Pack',
    credits: 50,
    price: 500,
    priceDisplay: '₹500',
    popular: false,
    features: [
      '50 OCR credits',
      'Perfect for occasional use',
      'Valid for 1 year',
      'Email support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro Pack',
    credits: 100,
    price: 950,
    priceDisplay: '₹950',
    popular: true,
    features: [
      '100 OCR credits',
      'Best value for regular use',
      'Valid for 1 year',
      'Priority email support',
      'Batch processing (up to 10 images)',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Pack',
    credits: 200,
    price: 1800,
    priceDisplay: '₹1,800',
    popular: false,
    features: [
      '200 OCR credits',
      'For high-volume processing',
      'Valid for 1 year',
      'Priority support',
      'Batch processing (up to 10 images)',
      'API access',
    ],
  },
];

const CreditsPurchasePage = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<typeof PLANS[0] | null>(PLANS[1]); // Default to Pro
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingPlanId, setProcessingPlanId] = useState<string | null>(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login', { replace: true });
    }
  }, [user, authLoading, navigate]);

  const handlePurchase = async (plan: typeof PLANS[0]) => {
    setIsProcessing(true);
    setProcessingPlanId(plan.id);

    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          planId: plan.id,
          successUrl: `${window.location.origin}/credits?success=true`,
          cancelUrl: `${window.location.origin}/credits?canceled=true`,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      // Redirect to Stripe Checkout
      window.location.href = data.url;
    } catch (err) {
      console.error('Purchase error:', err);
      toast({
        title: 'Purchase Failed',
        description: err instanceof Error ? err.message : 'Unable to process payment. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
      setProcessingPlanId(null);
    }
  };

  const handleSuccess = () => {
    toast({
      title: 'Payment Successful!',
      description: 'Your credits have been added to your account.',
    });
    // Optionally refresh credits or redirect
  };

  const handleCancel = () => {
    toast({
      title: 'Payment Cancelled',
      description: 'You can try again anytime.',
    });
  };

  // Handle URL params from Stripe redirect
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('success') === 'true') {
      handleSuccess();
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (params.get('canceled') === 'true') {
      handleCancel();
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
      </div>
    );
  }

  if (!user) return null;

  const currentCredits = user ? (user.credits_balance ?? 0) : 0;

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-blue-500/30">
      <motion.button
        onClick={() => navigate(-1)}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-6 left-6 z-[100] p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl text-slate-200 hover:text-white hover:bg-white/10 transition-all shadow-lg hover:shadow-xl pointer-events-auto"
        aria-label="Go back"
      >
        <ArrowLeft className="w-5 h-5" />
      </motion.button>

      <section className="px-6 pt-20 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 backdrop-blur-sm mb-4">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Purchase Credits</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-white">
                Choose Your Plan
              </h1>
              <p className="text-slate-400 text-lg max-w-xl mx-auto">
                Buy credits to process receipts with Mirage Vision OCR. Credits never expire while your account is active.
              </p>
            </motion.div>

            {/* Current Balance */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="mt-8 inline-flex items-center gap-3 px-6 py-3 bg-slate-900/50 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-2 p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                <CreditCard className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-left">
                <p className="text-xs text-slate-400 uppercase tracking-wide">Current Balance</p>
                <p className="text-2xl font-bold text-white">{currentCredits} credits</p>
              </div>
            </motion.div>
          </div>

          {/* Plan Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
              >
                <CreditsPlanCard
                  plan={plan}
                  isSelected={selectedPlan?.id === plan.id}
                  onSelect={() => setSelectedPlan(plan)}
                  onPurchase={() => handlePurchase(plan)}
                  isProcessing={isProcessing && processingPlanId === plan.id}
                />
              </motion.div>
            ))}
          </div>

          {/* Security & Guarantee */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <FeatureCard icon={<Shield className="w-6 h-6" />} title="Secure Payments" description="Powered by Stripe. We never store your card details." />
            <FeatureCard icon={<Zap className="w-6 h-6" />} title="Instant Credits" description="Credits added immediately after successful payment." />
            <FeatureCard icon={<HelpCircle className="w-6 h-6" />} title="Support" description="Need help? Contact us at ayushvishwakarma0512@gmail.com" />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 bg-[#030712] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p>OCR powered by <span className="text-blue-400 font-medium">Mirage Vision</span> (cactus.Mirage, mirage.cact).</p>
          <p>© 2026 Ayush Vishwakarma</p>
        </div>
        <div className="max-w-6xl mx-auto mt-4 text-center text-xs text-slate-500">
          <p>💡 <strong>Demo mode:</strong> No real charges — just create a new account to get 10 free credits and test the OCR.</p>
        </div>
      </footer>
    </div>
  );
};

const CreditsPlanCard = ({ plan, isSelected, onSelect, onPurchase, isProcessing }: {
  plan: typeof PLANS[0];
  isSelected: boolean;
  onSelect: () => void;
  onPurchase: () => void;
  isProcessing: boolean;
}) => {
  return (
    <Card
      onClick={onSelect}
      className={`
        relative h-full transition-all duration-300
        ${isSelected
          ? 'border-blue-500/50 bg-gradient-to-br from-blue-500/10 to-blue-900/5 shadow-[0_0_30px_rgba(59,130,246,0.15)]'
          : 'border-slate-800 hover:border-blue-500/30 bg-slate-900/30'
        }
        cursor-pointer
      `}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="bg-blue-500 text-white px-3 py-1 text-xs font-medium">Most Popular</Badge>
        </div>
      )}

      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-bold text-white">{plan.name}</CardTitle>
        <CardDescription className="text-slate-400 mt-1">{plan.credits} OCR Credits</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="text-center">
          <div className="inline-flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-white">{plan.priceDisplay}</span>
            <span className="text-slate-400 text-sm mb-2">one-time</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">≈ ₹{Math.round(plan.price / plan.credits)}/credit</p>
        </div>

        <Separator />

        <ul className="space-y-3">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="pt-4">
        <Button
          onClick={(e) => { e.stopPropagation(); onPurchase(); }}
          disabled={isProcessing}
          className={`
            w-full py-3 rounded-xl font-semibold text-sm transition-all
            ${isSelected
              ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]'
              : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
            }
            ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Redirecting to Stripe...
            </>
          ) : (
            `Buy ${plan.credits} Credits for ${plan.priceDisplay}`
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <Card className="bg-slate-900/30 border border-slate-800 hover:border-slate-700 transition-colors">
    <CardContent className="pt-6">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl">
          {icon}
        </div>
        <div>
          <h4 className="font-semibold text-white mb-1">{title}</h4>
          <p className="text-sm text-slate-400">{description}</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default CreditsPurchasePage;