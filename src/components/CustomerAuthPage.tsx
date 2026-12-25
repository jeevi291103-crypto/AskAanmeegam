import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { CustomerUser, Language } from '../types';
import { ASSETS } from '../data/spiritualData';
import { customerAuthApi } from '../services/api';

export type CustomerAuthMode = 'login' | 'register' | 'forgot';

interface CustomerAuthPageProps {
  language: Language;
  initialMode?: CustomerAuthMode;
  onToggleLanguage: () => void;
  onAuthenticated: (user: CustomerUser) => void;
  onOpenAdminPage?: () => void;
}

export const CustomerAuthPage: React.FC<CustomerAuthPageProps> = ({
  language,
  initialMode = 'login',
  onToggleLanguage,
  onAuthenticated,
  onOpenAdminPage,
}) => {
  const [mode, setMode] = useState<CustomerAuthMode>(initialMode);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirm, setShowRegConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [duplicateEmailPrompt, setDuplicateEmailPrompt] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Registration form state
  const [fullName, setFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  // Forgot password state
  const [forgotStep, setForgotStep] = useState<'identify' | 'reset'>('identify');
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [forgotVerificationId, setForgotVerificationId] = useState('');
  const [forgotOtpCode, setForgotOtpCode] = useState('');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState('');
  const [forgotPreviewOtp, setForgotPreviewOtp] = useState<string | null>(null);
  const [forgotDeliveryChannel, setForgotDeliveryChannel] = useState<'email' | 'preview'>('preview');
  const [otpExpirySeconds, setOtpExpirySeconds] = useState(0);

  useEffect(() => {
    setMode(initialMode);
    setError('');
    setDuplicateEmailPrompt(false);
    setSuccessMsg('');
  }, [initialMode]);

  useEffect(() => {
    if (otpExpirySeconds <= 0) return;
    const timer = window.setInterval(() => {
      setOtpExpirySeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [otpExpirySeconds]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const switchMode = (next: CustomerAuthMode, prefillEmail?: string) => {
    setMode(next);
    setError('');
    setDuplicateEmailPrompt(false);
    setSuccessMsg('');
    if (next === 'login' && prefillEmail) {
      setLoginEmail(prefillEmail);
    }
    if (next === 'forgot') {
      setForgotStep('identify');
      if (loginEmail.trim()) {
        setForgotIdentifier(loginEmail.trim());
      }
    }
    if (typeof window !== 'undefined') {
      const targetPath = next === 'register' ? '/register' : next === 'forgot' ? '/#forgot' : '/login';
      window.history.replaceState({ page: 'customer-auth', mode: next }, '', targetPath);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setDuplicateEmailPrompt(false);
    setSuccessMsg('');

    const cleanEmail = loginEmail.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setError(
        language === 'ta'
          ? 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    if (!loginPassword) {
      setError(
        language === 'ta'
          ? 'உங்கள் கடவுச்சொல்லை உள்ளிடவும்.'
          : 'Please enter your password.'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await customerAuthApi.login({
        email: cleanEmail,
        password: loginPassword,
      });
      onAuthenticated(res.user);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : language === 'ta'
          ? 'உள்நுழைவு தோல்வியடைந்தது.'
          : 'Login failed.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setDuplicateEmailPrompt(false);
    setSuccessMsg('');

    const cleanName = fullName.trim();
    const cleanEmail = regEmail.trim().toLowerCase();
    const cleanMobile = regMobile.trim();

    if (cleanName.length < 2) {
      setError(
        language === 'ta'
          ? 'உங்கள் முழுப் பெயரை (குறைந்தது 2 எழுத்துகள்) உள்ளிடவும்.'
          : 'Please enter your full name (at least 2 characters).'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setError(
        language === 'ta'
          ? 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    if (cleanMobile) {
      const digits = cleanMobile.replace(/\D/g, '');
      if (digits.length < 8 || digits.length > 15) {
        setError(
          language === 'ta'
            ? 'சரியான கைபேசி எண்ணை உள்ளிடவும் அல்லது காலியாக விடவும்.'
            : 'Please enter a valid mobile number or leave it blank.'
        );
        return;
      }
    }
    if (regPassword.length < 8) {
      setError(
        language === 'ta'
          ? 'கடவுச்சொல் குறைந்தது 8 எழுத்துகள் இருக்க வேண்டும்.'
          : 'Password must be at least 8 characters long.'
      );
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setError(
        language === 'ta'
          ? 'கடவுச்சொல்லும் உறுதிப்படுத்தல் கடவுச்சொல்லும் பொருந்தவில்லை.'
          : 'Password and Confirm Password do not match.'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await customerAuthApi.register({
        fullName: cleanName,
        email: cleanEmail,
        mobile: cleanMobile,
        password: regPassword,
        confirmPassword: regConfirmPassword,
      });
      onAuthenticated(res.user);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Registration failed.';
      setError(message);
      if (message.toLowerCase().includes('already registered')) {
        setDuplicateEmailPrompt(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotIdentifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    if (!forgotIdentifier.trim()) {
      setError(
        language === 'ta'
          ? 'உங்கள் பதிவு செய்யப்பட்ட மின்னஞ்சல் முகவரியை உள்ளிடவும்.'
          : 'Please enter your registered email address.'
      );
      return;
    }
    setLoading(true);
    try {
      const res = await customerAuthApi.requestForgotOtp(forgotIdentifier.trim());
      setForgotVerificationId(res.verificationId);
      setForgotPreviewOtp(res.previewOtp || null);
      setForgotDeliveryChannel(res.deliveryChannel);
      setOtpExpirySeconds(res.expiresInSeconds || 300);
      setForgotOtpCode('');
      setForgotStep('reset');
      setSuccessMsg(
        language === 'ta'
          ? 'OTP குறியீடு அனுப்பப்பட்டது. புதிய கடவுச்சொல்லை அமைக்கவும்.'
          : 'Reset OTP issued. Enter the OTP and choose your new password.'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send reset OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    if (!/^\d{6}$/.test(forgotOtpCode.trim())) {
      setError(
        language === 'ta' ? '6 இலக்க OTP குறியீட்டை உள்ளிடவும்.' : 'Please enter the 6-digit OTP code.'
      );
      return;
    }
    if (forgotNewPassword.length < 8) {
      setError(
        language === 'ta'
          ? 'புதிய கடவுச்சொல் குறைந்தது 8 எழுத்துகள் இருக்க வேண்டும்.'
          : 'New password must be at least 8 characters long.'
      );
      return;
    }
    if (forgotNewPassword !== forgotConfirmPassword) {
      setError(
        language === 'ta' ? 'புதிய கடவுச்சொற்கள் பொருந்தவில்லை.' : 'New passwords do not match.'
      );
      return;
    }
    setLoading(true);
    try {
      await customerAuthApi.resetPasswordWithOtp({
        verificationId: forgotVerificationId,
        otpCode: forgotOtpCode.trim(),
        newPassword: forgotNewPassword,
      });
      setMode('login');
      setForgotStep('identify');
      setForgotOtpCode('');
      setForgotNewPassword('');
      setForgotConfirmPassword('');
      if (forgotIdentifier.includes('@')) {
        setLoginEmail(forgotIdentifier.trim());
      }
      setSuccessMsg(
        language === 'ta'
          ? 'கடவுச்சொல் மாற்றப்பட்டது. இப்போது உள்நுழையலாம்.'
          : 'Password updated successfully. You can now log in.'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reset password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      data-testid="customer-auth-page"
      className={`min-h-screen bg-[#FFF8F2] text-[#3B1F14] flex flex-col ${
        language === 'ta' ? 'lang-ta' : 'lang-en'
      }`}
    >
      {/* Top Sacred Strip */}
      <header className="w-full bg-[#3B1F14] border-b border-[#D9A18B]/30 px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FFF8F2] border border-[#D9A18B]/70 shadow-xs shrink-0">
              <img
                src={ASSETS.logo}
                alt="Ask Aanmeegam Logo"
                className="h-9 sm:h-11 w-auto max-w-[130px] object-contain"
              />
            </div>
            <div className="hidden sm:block min-w-0">
              <p className="text-xs font-tamil font-semibold text-[#FF7A59]">ஓம் நமச்சிவாய</p>
              <p className="text-xs text-[#F4E4DC] truncate">
                {language === 'ta'
                  ? 'Ask ஆன்மீகம் — அருள் · அறிவு · ஆன்மீகம்'
                  : 'Ask Aanmeegam — Sacred Spiritual Sanctuary'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#6B3A24] hover:bg-[#FF7A59] text-[#FFF8F2] border border-[#D9A18B]/60 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#FF7A59]" />
              <span>{language === 'ta' ? 'English' : 'தமிழ்'}</span>
            </button>
            {onOpenAdminPage && (
              <button
                type="button"
                onClick={onOpenAdminPage}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold text-[#D9A18B] hover:text-[#FF7A59] border border-[#D9A18B]/30 hover:border-[#FF7A59] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#FF7A59]" />
                <span>{language === 'ta' ? 'நிர்வாகம்' : 'Admin'}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Auth Container */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Sacred Welcome Panel */}
          <section className="lg:col-span-5 rounded-2xl bg-[#7A2E1E] text-[#FFF8F2] p-6 sm:p-8 flex flex-col justify-between border border-[#D9A18B]/50 shadow-lg">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#3B1F14]/80 border border-[#D9A18B]/40 text-xs font-semibold text-[#F4E4DC]">
                <Sparkles className="w-3.5 h-3.5 text-[#FF7A59]" />
                <span>
                  {language === 'ta' ? 'பக்தர்கள் நுழைவு வாயில்' : 'Devotee Member Portal'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-heading font-bold leading-snug text-[#FFF8F2]">
                {language === 'ta'
                  ? 'Ask ஆன்மீகம் உலகத்திற்கு அன்புடன் வரவேற்கிறோம்'
                  : 'Welcome to Ask Aanmeegam Spiritual Portal'}
              </h1>

              <p className="text-sm text-[#F4E4DC] leading-relaxed">
                {language === 'ta'
                  ? 'தினசரி பஞ்சாங்கம், பண்டிகை விவரங்கள், ஆலய தரிசன வழிகாட்டி, சித்தர் வழிபாடு மற்றும் பூஜை பதிவுகளை அணுக உங்கள் கணக்கில் உள்நுழையவும்.'
                  : 'Sign in once to explore daily panchangam updates, temple heritage guides, Siddhar wisdom, curated spiritual videos, and sacred Pooja services.'}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#D9A18B]/30 space-y-2.5 text-xs sm:text-sm text-[#F4E4DC]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF7A59] shrink-0 mt-0.5" />
                <span>
                  {language === 'ta'
                    ? 'புதிய பக்தர்கள் விரைவாகக் கணக்கு உருவாக்கி உடனே முகப்புப் பக்கத்திற்குச் செல்லலாம்.'
                    : 'New devotees create an account once and enter the website immediately.'}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF7A59] shrink-0 mt-0.5" />
                <span>
                  {language === 'ta'
                    ? 'ஏற்கனவே பதிவு செய்தவர்கள் மின்னஞ்சல் & கடவுச்சொல்லுடன் நேரடியாக உள்நுழையலாம்.'
                    : 'Returning members stay signed in automatically across visits until logout.'}
                </span>
              </div>
            </div>
          </section>

          {/* Customer Auth Form Card */}
          <section className="lg:col-span-7 rounded-2xl bg-[#FFFFFF] border-2 border-[#D9A18B] shadow-xl overflow-hidden flex flex-col">
            {/* Mode Switch Header */}
            {mode !== 'forgot' && (
              <div className="grid grid-cols-2 bg-[#F4E4DC] border-b border-[#D9A18B]">
                <button
                  type="button"
                  data-testid="auth-tab-login"
                  onClick={() => switchMode('login')}
                  className={`py-3.5 text-sm font-bold transition-colors cursor-pointer ${
                    mode === 'login'
                      ? 'bg-[#FFFFFF] text-[#7A2E1E] border-b-2 border-[#FF7A59]'
                      : 'text-[#6B3A24] hover:bg-[#FFF8F2]/70'
                  }`}
                >
                  {language === 'ta' ? 'உள்நுழைவு (Login)' : 'Customer Login'}
                </button>
                <button
                  type="button"
                  data-testid="auth-tab-register"
                  onClick={() => switchMode('register')}
                  className={`py-3.5 text-sm font-bold transition-colors cursor-pointer ${
                    mode === 'register'
                      ? 'bg-[#FFFFFF] text-[#7A2E1E] border-b-2 border-[#FF7A59]'
                      : 'text-[#6B3A24] hover:bg-[#FFF8F2]/70'
                  }`}
                >
                  {language === 'ta' ? 'புதிய கணக்கு (Create Account)' : 'Create New Account'}
                </button>
              </div>
            )}

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#7A2E1E]">
                  {mode === 'login'
                    ? language === 'ta'
                      ? 'பக்தர் உள்நுழைவு'
                      : 'Sign In to Your Account'
                    : mode === 'register'
                    ? language === 'ta'
                      ? 'புதிய பக்தர் கணக்கு உருவாக்குக'
                      : 'Create Customer Account'
                    : language === 'ta'
                    ? 'கடவுச்சொல் மீட்டமைப்பு'
                    : 'Reset Your Password'}
                </h2>
                <p className="text-xs sm:text-sm text-[#6B3A24] mt-1">
                  {mode === 'login'
                    ? language === 'ta'
                      ? 'உங்கள் மின்னஞ்சல் முகவரி மற்றும் கடவுச்சொல்லை உள்ளிடவும்.'
                      : 'Enter your registered email address and password to continue.'
                    : mode === 'register'
                    ? language === 'ta'
                      ? 'முதல் முறையாகப் பயன்படுத்துவோர் கீழே உள்ள விவரங்களைப் பூர்த்தி செய்க.'
                      : 'Fill in your details below to register and enter Ask Aanmeegam.'
                    : language === 'ta'
                    ? 'உங்கள் மின்னஞ்சல் முகவரிக்கு OTP பெற்று புதிய கடவுச்சொல்லை அமைக்கவும்.'
                    : 'Verify your registered email via OTP to set a new password.'}
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  data-testid="customer-auth-error"
                  className="p-3.5 rounded-xl bg-[#FFF8F2] border border-[#FF7A59] text-[#7A2E1E] text-xs sm:text-sm font-medium space-y-2"
                >
                  <p>{error}</p>
                  {duplicateEmailPrompt && (
                    <button
                      type="button"
                      onClick={() => switchMode('login', regEmail.trim())}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#7A2E1E] hover:text-[#FF7A59] underline cursor-pointer"
                    >
                      <span>
                        {language === 'ta'
                          ? 'இந்த மின்னஞ்சலில் உள்நுழையவும்'
                          : 'Switch to Login with this email'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              {successMsg && (
                <div
                  data-testid="customer-auth-success"
                  className="p-3.5 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] text-[#3B1F14] text-xs sm:text-sm font-medium flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#7A2E1E] shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* LOGIN FORM */}
              {mode === 'login' && (
                <form onSubmit={handleLoginSubmit} noValidate className="space-y-4 text-sm">
                  <div>
                    <label
                      htmlFor="customer-login-email"
                      className="block text-xs sm:text-sm font-semibold text-[#7A2E1E] mb-1.5"
                    >
                      {language === 'ta' ? 'மின்னஞ்சல் முகவரி (Email Address)' : 'Email Address'}
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="customer-login-email"
                        data-testid="customer-login-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="devotee@example.com"
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="customer-login-password"
                      className="block text-xs sm:text-sm font-semibold text-[#7A2E1E] mb-1.5"
                    >
                      {language === 'ta' ? 'கடவுச்சொல் (Password)' : 'Password'}
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="customer-login-password"
                        data-testid="customer-login-password"
                        type={showLoginPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B3A24] hover:text-[#7A2E1E] cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showLoginPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      data-testid="customer-forgot-link"
                      onClick={() => switchMode('forgot')}
                      className="font-semibold text-[#7A2E1E] hover:text-[#FF7A59] underline cursor-pointer"
                    >
                      {language === 'ta' ? 'கடவுச்சொல் மறந்துவிட்டதா?' : 'Forgot Password?'}
                    </button>
                    <button
                      type="button"
                      data-testid="customer-create-account-link"
                      onClick={() => switchMode('register')}
                      className="font-semibold text-[#6B3A24] hover:text-[#FF7A59] underline cursor-pointer"
                    >
                      {language === 'ta' ? 'புதிய கணக்கு உருவாக்குக' : 'Create New Account'}
                    </button>
                  </div>

                  <button
                    type="submit"
                    data-testid="customer-login-submit"
                    disabled={loading}
                    className="w-full min-h-[46px] py-3 px-4 rounded-lg font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] disabled:opacity-60 transition-colors cursor-pointer shadow-sm"
                  >
                    {loading
                      ? language === 'ta'
                        ? 'உள்நுழைகிறது...'
                        : 'Signing In...'
                      : language === 'ta'
                      ? 'உள்நுழையவும் (Login)'
                      : 'Login'}
                  </button>
                </form>
              )}

              {/* REGISTRATION FORM */}
              {mode === 'register' && (
                <form onSubmit={handleRegisterSubmit} noValidate className="space-y-3.5 text-sm">
                  <div>
                    <label
                      htmlFor="customer-reg-fullname"
                      className="block text-xs sm:text-sm font-semibold text-[#7A2E1E] mb-1"
                    >
                      {language === 'ta' ? 'முழுப் பெயர் (Full Name) *' : 'Full Name *'}
                    </label>
                    <div className="relative">
                      <UserCheck className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="customer-reg-fullname"
                        data-testid="customer-reg-fullname"
                        type="text"
                        autoComplete="name"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={language === 'ta' ? 'உங்கள் முழுப் பெயர்' : 'Enter your full name'}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="customer-reg-email"
                        className="block text-xs sm:text-sm font-semibold text-[#7A2E1E] mb-1"
                      >
                        {language === 'ta' ? 'மின்னஞ்சல் (Email Address) *' : 'Email Address *'}
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id="customer-reg-email"
                          data-testid="customer-reg-email"
                          type="email"
                          autoComplete="email"
                          required
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="customer-reg-mobile"
                        className="block text-xs sm:text-sm font-semibold text-[#7A2E1E] mb-1"
                      >
                        {language === 'ta'
                          ? 'கைபேசி எண் (விருப்பம்)'
                          : 'Mobile Number (Optional)'}
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id="customer-reg-mobile"
                          data-testid="customer-reg-mobile"
                          type="tel"
                          autoComplete="tel"
                          value={regMobile}
                          onChange={(e) => setRegMobile(e.target.value)}
                          placeholder="9876543210"
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="customer-reg-password"
                        className="block text-xs sm:text-sm font-semibold text-[#7A2E1E] mb-1"
                      >
                        {language === 'ta' ? 'கடவுச்சொல் (min 8) *' : 'Password (min 8 chars) *'}
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id="customer-reg-password"
                          data-testid="customer-reg-password"
                          type={showRegPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          required
                          minLength={8}
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegPassword((prev) => !prev)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B3A24] hover:text-[#7A2E1E] cursor-pointer"
                          aria-label="Toggle password visibility"
                        >
                          {showRegPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="customer-reg-confirm-password"
                        className="block text-xs sm:text-sm font-semibold text-[#7A2E1E] mb-1"
                      >
                        {language === 'ta'
                          ? 'கடவுச்சொல்லை உறுதி செய்க *'
                          : 'Confirm Password *'}
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id="customer-reg-confirm-password"
                          data-testid="customer-reg-confirm-password"
                          type={showRegConfirm ? 'text' : 'password'}
                          autoComplete="new-password"
                          required
                          minLength={8}
                          value={regConfirmPassword}
                          onChange={(e) => setRegConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegConfirm((prev) => !prev)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B3A24] hover:text-[#7A2E1E] cursor-pointer"
                          aria-label="Toggle confirm password visibility"
                        >
                          {showRegConfirm ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    data-testid="customer-register-submit"
                    disabled={loading}
                    className="w-full min-h-[46px] py-3 px-4 rounded-lg font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] disabled:opacity-60 transition-colors cursor-pointer shadow-sm"
                  >
                    {loading
                      ? language === 'ta'
                        ? 'கணக்கு உருவாக்கப்படுகிறது...'
                        : 'Creating Account...'
                      : language === 'ta'
                      ? 'கணக்கை உருவாக்கி உள்நுழையவும்'
                      : 'Create Account & Continue'}
                  </button>

                  <p className="text-center text-xs text-[#6B3A24]">
                    {language === 'ta' ? 'ஏற்கனவே கணக்கு உள்ளதா? ' : 'Already have an account? '}
                    <button
                      type="button"
                      data-testid="customer-back-to-login-link"
                      onClick={() => switchMode('login')}
                      className="font-bold text-[#7A2E1E] hover:text-[#FF7A59] underline cursor-pointer"
                    >
                      {language === 'ta' ? 'உள்நுழைக' : 'Login here'}
                    </button>
                  </p>
                </form>
              )}

              {/* FORGOT PASSWORD FORM */}
              {mode === 'forgot' && (
                <div className="space-y-4 text-sm">
                  {forgotStep === 'identify' ? (
                    <form onSubmit={handleForgotIdentifySubmit} noValidate className="space-y-4">
                      <div>
                        <label
                          htmlFor="forgot-identifier-input"
                          className="block text-xs sm:text-sm font-semibold text-[#7A2E1E] mb-1.5"
                        >
                          {language === 'ta'
                            ? 'பதிவு செய்யப்பட்ட மின்னஞ்சல் அல்லது கைபேசி'
                            : 'Registered Email Address or Mobile'}
                        </label>
                        <input
                          id="forgot-identifier-input"
                          type="text"
                          required
                          value={forgotIdentifier}
                          onChange={(e) => setForgotIdentifier(e.target.value)}
                          placeholder="devotee@example.com"
                          className="w-full px-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full min-h-[44px] py-2.5 px-4 rounded-lg font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        {loading
                          ? language === 'ta'
                            ? 'அனுப்பப்படுகிறது...'
                            : 'Sending...'
                          : language === 'ta'
                          ? 'மீட்டமைப்பு OTP பெறுக'
                          : 'Send Reset OTP'}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleForgotResetSubmit} noValidate className="space-y-4">
                      <div className="p-3 rounded-xl bg-[#FFF8F2] border border-[#D9A18B] space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#7A2E1E]">
                            {forgotDeliveryChannel === 'email'
                              ? language === 'ta'
                                ? 'மின்னஞ்சலுக்கு அனுப்பப்பட்டது'
                                : 'Sent via email'
                              : language === 'ta'
                              ? 'OTP தயார் நிலையில் உள்ளது'
                              : 'Reset OTP Issued'}
                          </span>
                          <span className="font-mono font-bold text-[#7A2E1E]">
                            {formatTimer(otpExpirySeconds)}
                          </span>
                        </div>
                        {forgotPreviewOtp && (
                          <div className="p-2 rounded bg-[#F4E4DC] border border-[#D9A18B] flex items-center justify-between">
                            <span className="text-xs font-semibold text-[#7A2E1E]">OTP:</span>
                            <span className="font-mono font-bold tracking-widest text-[#7A2E1E]">
                              {forgotPreviewOtp}
                            </span>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-[#7A2E1E] mb-1">
                          {language === 'ta' ? '6 இலக்க OTP' : '6-Digit OTP'}
                        </label>
                        <div className="relative">
                          <KeyRound className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            required
                            value={forgotOtpCode}
                            onChange={(e) => setForgotOtpCode(e.target.value.replace(/\D/g, ''))}
                            className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] font-mono tracking-[0.35em] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs sm:text-sm font-semibold text-[#7A2E1E] mb-1">
                            {language === 'ta' ? 'புதிய கடவுச்சொல்' : 'New Password'}
                          </label>
                          <input
                            type="password"
                            minLength={8}
                            required
                            value={forgotNewPassword}
                            onChange={(e) => setForgotNewPassword(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs sm:text-sm font-semibold text-[#7A2E1E] mb-1">
                            {language === 'ta' ? 'உறுதிப்படுத்துக' : 'Confirm Password'}
                          </label>
                          <input
                            type="password"
                            minLength={8}
                            required
                            value={forgotConfirmPassword}
                            onChange={(e) => setForgotConfirmPassword(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full min-h-[44px] py-2.5 px-4 rounded-lg font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] transition-colors cursor-pointer"
                      >
                        {loading
                          ? language === 'ta'
                            ? 'சேமிக்கிறது...'
                            : 'Updating...'
                          : language === 'ta'
                          ? 'கடவுச்சொல்லை மாற்றுக'
                          : 'Reset Password'}
                      </button>
                    </form>
                  )}

                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="w-full text-center text-xs font-semibold text-[#7A2E1E] hover:text-[#FF7A59] hover:underline cursor-pointer"
                  >
                    {language === 'ta' ? 'உள்நுழைவுப் பக்கத்திற்குத் திரும்பு' : 'Back to Login'}
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
