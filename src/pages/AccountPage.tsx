import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, Lock, Eye, EyeOff, User, AlertCircle, CreditCard, 
  ArrowRight, Settings, Shield, RefreshCw, LogOut, 
  HelpCircle, Bell, Key, UserCheck, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/features/payment-ocr/AuthContext';
import { toast } from 'sonner';
import CreditsPurchasePage from './CreditsPurchasePage';

const AccountPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, token, loading: authLoading, login, register, logout, refreshUser } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [shouldNavigate, setShouldNavigate] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'credits' | 'security' | 'settings'>('overview');

  // Navigate when user is available after successful auth
  useEffect(() => {
    if (shouldNavigate && user) {
      navigate('/account');
      setShouldNavigate(false);
    }
  }, [user, shouldNavigate, navigate]);

  // Reset form when switching between login/register
  useEffect(() => {
    setError('');
    setEmail('');
    setPassword('');
    setName('');
  }, [isRegister]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegister) {
        await register(email, password, name);
        toast.success('Account created! Welcome!');
      } else {
        await login(email, password);
        toast.success('Welcome back!');
      }
      setShouldNavigate(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleRefreshCredits = async () => {
    try {
      await refreshUser();
      toast.success('Credits refreshed!');
    } catch (err) {
      toast.error('Failed to refresh credits');
    }
  };

  const handleResetPassword = () => {
    toast({
      title: 'Demo Mode',
      description: 'Password reset would send an email with a reset link. In production, this would call the backend /auth/forgot-password endpoint.',
      duration: 5000,
    });
  };

  // Show auth form if not logged in
  if (authLoading) {
    console.log('[AccountPage] Auth loading...');
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
      </div>
    );
  }

  console.log('[AccountPage] Auth loaded, token:', token ? 'yes' : 'no', 'user:', user ? user.email : null);

  if (!token || !user) {
    console.log('[AccountPage] No token/user, showing login form');
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-[#030712] flex items-center justify-center px-4 py-12"
      >
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
          <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-6">
              <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                <span className="text-white font-black text-xl">P</span>
              </span>
              PaymentOCR
            </Link>
            <h1 className="text-3xl font-bold text-white mb-2">
              {isRegister ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="text-slate-400">
              {isRegister 
                ? 'Join to process payment receipts with AI OCR' 
                : 'Sign in to access your OCR dashboard'}
            </p>
          </div>

          <Card className="bg-slate-900/40 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur-xl">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-xl">{isRegister ? 'Sign Up' : 'Sign In'}</CardTitle>
              <CardDescription className="text-slate-400">
                {isRegister 
                  ? 'Enter your details to create an account' 
                  : 'Enter your credentials to access your account'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <form onSubmit={handleAuthSubmit}>
                {error && (
                  <div className="flex items-center gap-2 p-3 bg-rose-500/10 border border-rose-500/30 rounded-lg text-rose-400 text-sm">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {isRegister && (
                  <div className="relative">
                    <Label htmlFor="name" className="text-sm font-medium text-slate-300">Full Name</Label>
                    <div className="relative mt-1">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder-slate-500"
                        required
                        autoComplete="name"
                        disabled={loading}
                      />
                    </div>
                  </div>
                )}

                <div className="relative">
                  <Label htmlFor="email" className="text-sm font-medium text-slate-300">Email</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder-slate-500"
                      required
                      autoComplete="email"
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex justify-between mb-1">
                    <Label htmlFor="password" className="text-sm font-medium text-slate-300">Password</Label>
                    {isRegister && <span className="text-xs text-slate-500">Min 8 characters</span>}
                  </div>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 bg-slate-800/50 border-slate-700 text-white placeholder-slate-500"
                      required
                      autoComplete={isRegister ? 'new-password' : 'current-password'}
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {!isRegister && (
                  <div className="text-right">
                    <button
                      type="button"
                      onClick={handleResetPassword}
                      className="text-sm text-blue-400 hover:text-blue-300 underline"
                    >
                      Forgot password? (Demo)
                    </button>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-[0_0_20px_rgba(59,130,246,0.35)] disabled:opacity-50"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      {isRegister ? 'Creating account...' : 'Signing in...'}
                    </span>
                  ) : (
                    isRegister ? 'Create Account' : 'Sign In'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <p className="text-center text-slate-400 text-sm mt-6">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={() => { setIsRegister(!isRegister); setError(''); }}
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              {isRegister ? 'Sign In' : 'Create Account'}
            </button>
          </p>

          <div className="mt-6 text-center text-xs text-slate-500">
            <Link to="/payment-ocr" className="text-slate-400 hover:text-slate-300 underline">
              Continue as Guest →
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  // User is authenticated - show account dashboard
  const creditsBalance = user.credits_balance ?? 0;
  const totalPurchased = user.total_purchased ?? 0;
  const tier = user.tier ?? 'free';
  const tierLabels = {
    free: 'Free',
    starter: 'Starter',
    pro: 'Pro',
    enterprise: 'Enterprise',
  };
  const tierColors = {
    free: 'text-slate-400 bg-slate-800',
    starter: 'text-emerald-400 bg-emerald-500/10',
    pro: 'text-blue-400 bg-blue-500/10',
    enterprise: 'text-purple-400 bg-purple-500/10',
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-blue-500/30">
      <section className="px-6 pt-20 pb-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 backdrop-blur-sm mb-4">
                  <UserCheck className="w-4 h-4" />
                  <span className="text-sm font-medium">Account Dashboard</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-white">
                  Welcome, {user.full_name ?? user.name ?? 'User'}
                </h1>
                <p className="text-slate-400 text-lg max-w-xl">
                  Manage your account, credits, and settings
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" onClick={handleRefreshCredits} className="gap-2">
                  <RefreshCw className="w-4 h-4" /> Refresh Credits
                </Button>
                <Button variant="outline" onClick={handleLogout} className="gap-2 border-rose-500/30 text-rose-400 hover:bg-rose-500/10">
                  <LogOut className="w-4 h-4" /> Logout
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Tab Navigation */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
            <div className="flex gap-2 bg-slate-900/50 border border-slate-800 rounded-2xl p-2">
              <TabButton 
                id="overview" 
                label="Overview" 
                icon={<User className="w-4 h-4" />} 
                active={activeTab === 'overview'} 
                onClick={() => setActiveTab('overview')} 
              />
              <TabButton 
                id="credits" 
                label="Credits" 
                icon={<CreditCard className="w-4 h-4" />} 
                active={activeTab === 'credits'} 
                onClick={() => setActiveTab('credits')} 
                badge={creditsBalance}
              />
              <TabButton 
                id="security" 
                label="Security" 
                icon={<Shield className="w-4 h-4" />} 
                active={activeTab === 'security'} 
                onClick={() => setActiveTab('security')} 
              />
              <TabButton 
                id="settings" 
                label="Settings" 
                icon={<Settings className="w-4 h-4" />} 
                active={activeTab === 'settings'} 
                onClick={() => setActiveTab('settings')} 
              />
            </div>
          </motion.div>

          {/* Tab Content */}
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ delay: 0.2 }}
              className="lg:col-span-8 space-y-6"
            >
              {activeTab === 'overview' && <OverviewTab user={user} creditsBalance={creditsBalance} />}
              {activeTab === 'credits' && <CreditsTab />}
              {activeTab === 'security' && <SecurityTab />}
              {activeTab === 'settings' && <SettingsTab user={user} />}
            </motion.div>

            {/* Sidebar - Quick Stats */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ delay: 0.15 }}
              className="lg:col-span-4 space-y-6"
            >
              <AccountSidebar user={user} creditsBalance={creditsBalance} tier={tier} tierLabels={tierLabels} tierColors={tierColors} />
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 bg-[#030712] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p>OCR powered by <span className="text-blue-400 font-medium">Mirage Vision</span> (cactus.Mirage, mirage.cact).</p>
          <p>© 2026 Ayush Vishwakarma</p>
        </div>
      </footer>
    </div>
  );
};

const TabButton = ({ id, label, icon, active, onClick, badge }: { 
  id: string; 
  label: string; 
  icon: React.ReactNode; 
  active: boolean; 
  onClick: () => void; 
  badge?: number;
}) => (
  <button
    onClick={onClick}
    className={`
      flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all
      ${active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25' 
        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
      }
    `}
  >
    {icon}
    {label}
    {badge !== undefined && badge > 0 && (
      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${active ? 'bg-white/20' : 'bg-blue-500/20 text-blue-400'}`}>
        {badge}
      </span>
    )}
  </button>
);

const OverviewTab = ({ user, creditsBalance }: { user: any; creditsBalance: number }) => (
  <div className="space-y-6">
    {/* Account Info Card */}
    <Card className="bg-slate-900/30 border border-slate-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <User className="w-5 h-5" /> Account Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <InfoRow label="Full Name" value={user.full_name ?? user.name ?? '—'} icon={<User className="w-4 h-4" />} />
        <InfoRow label="Email" value={user.email ?? '—'} icon={<Mail className="w-4 h-4" />} />
        <InfoRow label="User ID" value={user.userid ?? '—'} icon={<HelpCircle className="w-4 h-4" />} copyable />
        <InfoRow label="Role" value={user.role ?? 'user'} icon={<Shield className="w-4 h-4" />} />
        <InfoRow label="Status" value={
          <Badge variant={user.is_active ? 'default' : 'destructive'} className="gap-1">
            {user.is_active ? <UserCheck className="w-3 h-3" /> : null} {user.is_active ? 'Active' : 'Inactive'}
          </Badge>
        } icon={<UserCheck className="w-4 h-4" />} />
        <InfoRow label="Verified" value={
          <Badge variant={user.is_verified ? 'default' : 'outline'} className="gap-1">
            {user.is_verified ? <UserCheck className="w-3 h-3" /> : null} {user.is_verified ? 'Yes' : 'No'}
          </Badge>
        } icon={<Shield className="w-4 h-4" />} />
        <InfoRow label="Member Since" value={user.created_at ? new Date(user.created_at).toLocaleDateString() : '—'} icon={<HelpCircle className="w-4 h-4" />} />
      </CardContent>
    </Card>

    {/* Quick Actions */}
    <Card className="bg-slate-900/30 border border-slate-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <ArrowRight className="w-5 h-5" /> Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid sm:grid-cols-2 gap-4">
          <Link to="/credits">
            <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center gap-3 p-6 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all">
              <CreditCard className="w-8 h-8 text-blue-400" />
              <span className="font-medium">Purchase Credits</span>
              <span className="text-xs text-slate-400">Current: {creditsBalance}</span>
            </Button>
          </Link>
          <Link to="/payment-ocr">
            <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center gap-3 p-6 hover:border-green-500/50 hover:bg-green-500/10 transition-all">
              <ArrowRight className="w-8 h-8 text-emerald-400" />
              <span className="font-medium">Start OCR Processing</span>
              <span className="text-xs text-slate-400">Upload receipts</span>
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  </div>
);

const CreditsTab = () => (
  <div>
    <CreditsPurchasePage />
  </div>
);

const SecurityTab = () => (
  <div className="space-y-6">
    <Card className="bg-slate-900/30 border border-slate-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Shield className="w-5 h-5" /> Password & Security
        </CardTitle>
        <CardDescription className="text-slate-400">
          Manage your password and account security settings
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <Key className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h4 className="font-medium text-white">Change Password</h4>
              <p className="text-sm text-slate-400">Update your account password</p>
            </div>
          </div>
          <Button variant="outline" className="text-sm">Change Password (Demo)</Button>
        </div>

        <Separator />

        <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-500/10 border border-rose-500/30 rounded-lg">
              <HelpCircle className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <h4 className="font-medium text-white">Forgot Password</h4>
              <p className="text-sm text-slate-400">Reset your password via email</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => toast({ title: 'Demo', description: 'Password reset email would be sent to your registered email address.', duration: 4000 })} className="text-sm">
            Reset Password (Demo)
          </Button>
        </div>

        <Separator />

        <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
              <Bell className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="font-medium text-white">Security Notifications</h4>
              <p className="text-sm text-slate-400">Get notified of suspicious login attempts</p>
            </div>
          </div>
          <Button variant="ghost" className="text-sm text-slate-400">Not Available (Demo)</Button>
        </div>
      </CardContent>
    </Card>

    <Card className="bg-slate-900/30 border border-slate-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Shield className="w-5 h-5" /> Account Security Tips
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 text-sm text-slate-300">
          <li className="flex items-center gap-2"><UserCheck className="w-4 h-4 text-emerald-400" /> Use a unique, strong password (12+ characters)</li>
          <li className="flex items-center gap-2"><UserCheck className="w-4 h-4 text-emerald-400" /> Don't share your login credentials</li>
          <li className="flex items-center gap-2"><UserCheck className="w-4 h-4 text-emerald-400" /> Log out from shared devices</li>
          <li className="flex items-center gap-2"><UserCheck className="w-4 h-4 text-emerald-400" /> Contact support if you notice unusual activity</li>
        </ul>
      </CardContent>
    </Card>
  </div>
);

const SettingsTab = ({ user }: { user: any }) => (
  <div className="space-y-6">
    <Card className="bg-slate-900/30 border border-slate-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Settings className="w-5 h-5" /> Profile Settings
        </CardTitle>
        <CardDescription className="text-slate-400">
          Update your personal information
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="relative">
            <Label htmlFor="profile-name" className="text-sm font-medium text-slate-300">Full Name</Label>
            <div className="relative mt-1">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <Input
                id="profile-name"
                type="text"
                defaultValue={user.full_name ?? user.name ?? ''}
                className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder-slate-500"
              />
            </div>
          </div>
          <div className="relative">
            <Label htmlFor="profile-email" className="text-sm font-medium text-slate-300">Email</Label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <Input
                id="profile-email"
                type="email"
                defaultValue={user.email ?? ''}
                className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder-slate-500"
                disabled
              />
            </div>
          </div>
        </div>
        <Separator />
        <Button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          Save Changes (Demo)
        </Button>
      </CardContent>
    </Card>

    <Card className="bg-slate-900/30 border border-slate-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Bell className="w-5 h-5" /> Notifications
        </CardTitle>
        <CardDescription className="text-slate-400">
          Configure how you receive updates
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <NotificationToggle label="Email notifications" description="Receive updates about your credits and processing" />
        <NotificationToggle label="Processing complete" description="Get notified when OCR jobs finish" />
        <NotificationToggle label="Low credits warning" description="Alert when credits drop below 10" />
        <NotificationToggle label="Security alerts" description="New login attempts and password changes" />
        <NotificationToggle label="Weekly summary" description="Weekly usage report via email" defaultChecked />
      </CardContent>
    </Card>

    <Card className="bg-slate-900/30 border border-slate-800 border-rose-500/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-rose-400">
          <AlertCircle className="w-5 h-5" /> Danger Zone
        </CardTitle>
        <CardDescription className="text-slate-400">
          Irreversible actions
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-between p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl">
        <div>
          <h4 className="font-medium text-rose-400">Delete Account</h4>
          <p className="text-sm text-slate-400">Permanently delete your account and all data</p>
        </div>
        <Button variant="destructive" className="text-sm">Delete Account (Demo)</Button>
      </CardContent>
    </Card>
  </div>
);

const NotificationToggle = ({ label, description, defaultChecked = false }: { label: string; description: string; defaultChecked?: boolean }) => {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl border border-slate-700">
      <div>
        <h4 className="font-medium text-white">{label}</h4>
        <p className="text-sm text-slate-400">{description}</p>
      </div>
      <button
        onClick={() => setChecked(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors ${checked ? 'bg-blue-500' : 'bg-slate-600'}`}
        aria-checked={checked}
      >
        <span className={`absolute top-0.5 transition-transform ${checked ? 'translate-x-5' : 'translate-x-0.5'} w-5 h-5 rounded-full bg-white`} />
      </button>
    </div>
  );
};

const InfoRow = ({ label, value, icon, copyable }: { label: string; value: React.ReactNode; icon: React.ReactNode; copyable?: boolean }) => (
  <div className="flex items-center gap-4 p-3 bg-slate-800/50 rounded-xl border border-slate-700">
    <div className="p-2 bg-slate-900/50 border border-slate-700 rounded-lg">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</p>
      <p className="text-sm text-white truncate">{value}</p>
    </div>
    {copyable && (
      <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white" onClick={() => toast.success('Copied!')}>
        <HelpCircle className="w-4 h-4" />
      </Button>
    )}
  </div>
);

const AccountSidebar = ({ user, creditsBalance, tier, tierLabels, tierColors }: { 
  user: any; 
  creditsBalance: number; 
  tier: string; 
  tierLabels: Record<string, string>;
  tierColors: Record<string, string>;
}) => (
  <div className="space-y-6">
    {/* Credits Balance Card */}
    <Card className="bg-slate-900/30 border border-slate-800">
      <CardContent className="pt-6">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/30 mb-4">
            <CreditCard className="w-8 h-8 text-blue-400" />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Available Credits</p>
          <p className="text-4xl font-bold text-white mb-1">{creditsBalance}</p>
          <p className="text-sm text-slate-400">OCR Credits</p>
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <Link to="/credits">
          <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <ArrowRight className="w-4 h-4 mr-2" /> Purchase More
          </Button>
        </Link>
      </CardFooter>
    </Card>

    {/* Tier Badge */}
    <Card className="bg-slate-900/30 border border-slate-800">
      <CardContent className="pt-6">
        <div className="text-center">
          <Badge className={`${tierColors[tier] || tierColors.free} px-4 py-2 text-lg font-semibold`}>
            {tierLabels[tier] || 'Free'} Tier
          </Badge>
          <p className="text-xs text-slate-400 mt-2">Based on total purchased: {user.total_purchased ?? 0} credits</p>
          <div className="mt-4 pt-4 border-t border-slate-700 space-y-2 text-xs text-slate-400">
            <p>Free: 0+ credits</p>
            <p>Starter: 50+ credits</p>
            <p>Pro: 100+ credits</p>
            <p>Enterprise: 200+ credits</p>
          </div>
        </div>
      </CardContent>
    </Card>

    {/* Lifetime Stats */}
    <Card className="bg-slate-900/30 border border-slate-800">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-400">Lifetime Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <StatRow label="Total Purchased" value={user.total_purchased ?? 0} suffix="credits" icon={<ArrowRight className="w-4 h-4" />} />
        <StatRow label="Total Used" value={user.total_used ?? 0} suffix="credits" icon={<HelpCircle className="w-4 h-4" />} />
        <StatRow label="Account Age" value={user.created_at ? Math.floor((Date.now() - new Date(user.created_at).getTime()) / (1000 * 60 * 60 * 24)) : 0} suffix="days" icon={<User className="w-4 h-4" />} />
      </CardContent>
    </Card>
  </div>
);

const StatRow = ({ label, value, suffix, icon }: { label: string; value: number; suffix: string; icon: React.ReactNode }) => (
  <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl border border-slate-700">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-slate-900/50 border border-slate-700 rounded-lg">
        {icon}
      </div>
      <span className="text-sm text-slate-400">{label}</span>
    </div>
    <span className="font-mono text-lg font-bold text-white">{value} <span className="text-slate-400 font-normal">{suffix}</span></span>
  </div>
);

export default AccountPage;