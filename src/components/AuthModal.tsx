import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  Phone,
  UserCheck,
  X,
} from 'lucide-react';
import { CustomerUser, Language } from '../types';
import { customerAuthApi } from '../services/api';

export type AuthModalMode = 'login' | 'register' | 'forgot';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  language: Language;
  onClose: () => void;
  onAuthenticated: (user: CustomerUser) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  language,
  onClose,
  onAuthenticated,
}) => {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Registration form
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  // Forgot password form + OTP step
  const [forgotStep, setForgotStep] = useState<'identify' | 'reset'>('identify');
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [forgotVerificationId, setForgotVerificationId] = useState('');
  const [forgotOtpCode, setForgotOtpCode] = useState('');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [forgotPreviewOtp, setForgotPreviewOtp] = useState<string | null>(null);
  const [forgotDeliveryChannel, setForgotDeliveryChannel] = useState<'email' | 'preview'>('preview');
  const [otpExpirySeconds, setOtpExpirySeconds] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    setMode(initialMode);
    setError('');
    setSuccessMsg('');
    setForgotStep('identify');
    setShowPassword(false);
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || otpExpirySeconds <= 0) return;
    const timer = window.setInterval(() => {
      setOtpExpirySeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, otpExpirySeconds]);

  if (!isOpen) return null;

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const handleSwitchMode = (next: AuthModalMode) => {
    setMode(next);
    setError('');
    setSuccessMsg('');
    if (next === 'forgot') setForgotStep('identify');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    if (!loginEmail.trim() || !loginPassword) {
      setError(
        language === 'ta'
          ? 'மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.'
          : 'Please enter email address and password.'
      );
      return;
    }
    setLoading(true);
    try {
      const res = await customerAuthApi.login({
        email: loginEmail.trim(),
        password: loginPassword,
      });
      onAuthenticated(res.user);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    if (regPassword !== regConfirmPassword) {
      setError(
        language === 'ta'
          ? 'கடவுச்சொல்லும் உறுதிப்படுத்தலும் பொருந்தவில்லை.'
          : 'Passwords do not match.'
      );
      return;
    }
    setLoading(true);
    try {
      const res = await customerAuthApi.register({
        fullName: fullName.trim(),
        email: email.trim(),
        mobile: mobile.trim(),
        password: regPassword,
        confirmPassword: regConfirmPassword,
      });
      onAuthenticated(res.user);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const requestForgotChallenge = async () => {
    setError('');
    setSuccessMsg('');
    if (!forgotIdentifier.trim()) {
      setError(
        language === 'ta'
          ? 'உங்கள் மின்னஞ்சல் அல்லது கைபேசி எண்ணை உள்ளிடவும்.'
          : 'Please enter your email or mobile number.'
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
          : 'OTP sent. Enter the OTP and choose your new password.'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to initiate password reset.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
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
      setSuccessMsg(
        language === 'ta'
          ? 'கடவுச்சொல் வெற்றிகரமாக மாற்றப்பட்டது. இப்போது உள்நுழையலாம்.'
          : 'Password reset successful. You can now log in with your new password.'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reset password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      data-testid="customer-auth-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#3B1F14]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFF8F2] border-2 border-[#D9A18B] shadow-2xl text-[#3B1F14]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 bg-[#7A2E1E] text-[#FFF8F2] border-b border-[#D9A18B]/50">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#F4E4DC] font-semibold">
              Ask Aanmeegam · Devotee Account
            </p>
            <h2 id="auth-modal-title" className="text-lg font-heading font-bold">
              {mode === 'login'
                ? language === 'ta'
                  ? 'பயனர் உள்நுழைவு'
                  : 'Member Login'
                : mode === 'register'
                ? language === 'ta'
                  ? 'புதிய கணக்குப் பதிவு'
                  : 'Create Devotee Account'
                : language === 'ta'
                ? 'கடவுச்சொல் மீட்டமைப்பு'
                : 'Reset Password'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ta' ? 'மூடு' : 'Close'}
            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-full bg-[#3B1F14] hover:bg-[#FF7A59] text-[#FFF8F2] border border-[#D9A18B]/50 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {mode !== 'forgot' && (
          <div className="grid grid-cols-2 bg-[#F4E4DC] border-b border-[#D9A18B]">
            <button
              type="button"
              onClick={() => handleSwitchMode('login')}
              className={`py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#FFF8F2] text-[#7A2E1E] border-b-2 border-[#FF7A59]'
                  : 'text-[#6B3A24] hover:bg-[#FFF8F2]/60'
              }`}
            >
              {language === 'ta' ? 'உள்நுழைவு (Login)' : 'Login'}
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('register')}
              className={`py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#FFF8F2] text-[#7A2E1E] border-b-2 border-[#FF7A59]'
                  : 'text-[#6B3A24] hover:bg-[#FFF8F2]/60'
              }`}
            >
              {language === 'ta' ? 'பதிவு செய்க (Sign Up)' : 'Create Account'}
            </button>
          </div>
        )}

        <div className="p-5 sm:p-6 space-y-4">
          {error && (
            <div
              role="alert"
              data-testid="auth-error-banner"
              className="p-3 rounded-lg bg-[#FFFFFF] border border-[#FF7A59] text-[#7A2E1E] text-xs sm:text-sm font-medium"
            >
              {error}
            </div>
          )}

          {successMsg && (
            <div
              data-testid="auth-success-banner"
              className="p-3 rounded-lg bg-[#F4E4DC] border border-[#D9A18B] text-[#3B1F14] text-xs sm:text-sm font-medium flex items-start gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-[#7A2E1E] shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">
                  {language === 'ta' ? 'மின்னஞ்சல் முகவரி' : 'Email Address'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">
                  {language === 'ta' ? 'கடவுச்சொல் (Password)' : 'Password'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B3A24] hover:text-[#7A2E1E] cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleSwitchMode('register')}
                  className="text-xs font-semibold text-[#6B3A24] hover:text-[#FF7A59] underline cursor-pointer"
                >
                  {language === 'ta' ? 'புதிய கணக்கு உருவாக்குக' : 'Create Account'}
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchMode('forgot')}
                  className="text-xs font-semibold text-[#7A2E1E] hover:text-[#FF7A59] underline cursor-pointer"
                >
                  {language === 'ta' ? 'கடவுச்சொல் மறந்துவிட்டதா?' : 'Forgot Password?'}
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-lg font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] disabled:opacity-60 transition-colors cursor-pointer shadow-sm"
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

          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">
                  {language === 'ta' ? 'முழுப் பெயர் (Full Name) *' : 'Full Name *'}
                </label>
                <div className="relative">
                  <UserCheck className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={language === 'ta' ? 'உங்கள் முழுப் பெயர்' : 'Your full name'}
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">
                  {language === 'ta' ? 'மின்னஞ்சல் (Email) *' : 'Email Address *'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">
                  {language === 'ta' ? 'கைபேசி எண் (விருப்பம்)' : 'Mobile Number (Optional)'}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="9876543210"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">
                  {language === 'ta'
                    ? 'கடவுச்சொல் (குறைந்தது 8 எழுத்துகள்) *'
                    : 'Password (min 8 chars) *'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-10 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B3A24] hover:text-[#7A2E1E] cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">
                  {language === 'ta' ? 'கடவுச்சொல்லை உறுதி செய்க *' : 'Confirm Password *'}
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={regConfirmPassword}
                  onChange={(e) => setRegConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-lg font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] disabled:opacity-60 transition-colors cursor-pointer shadow-sm"
              >
                {loading
                  ? language === 'ta'
                    ? 'உருவாக்கப்படுகிறது...'
                    : 'Creating Account...'
                  : language === 'ta'
                  ? 'கணக்கை உருவாக்கு'
                  : 'Create Account'}
              </button>
            </form>
          )}

          {mode === 'forgot' && (
            <div className="space-y-4 text-xs sm:text-sm">
              {forgotStep === 'identify' ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void requestForgotChallenge();
                  }}
                  className="space-y-4"
                >
                  <p className="text-xs text-[#6B3A24]">
                    {language === 'ta'
                      ? 'உங்கள் பதிவு செய்யப்பட்ட மின்னஞ்சல் அல்லது கைபேசி எண்ணை உள்ளிடவும். OTP மூலம் புதிய கடவுச்சொல் அமைக்கலாம்.'
                      : 'Enter your registered email or mobile number to receive a password reset OTP.'}
                  </p>
                  <div>
                    <label className="block font-semibold text-[#7A2E1E] mb-1">
                      {language === 'ta' ? 'மின்னஞ்சல் / கைபேசி' : 'Email or Mobile'}
                    </label>
                    <input
                      type="text"
                      required
                      value={forgotIdentifier}
                      onChange={(e) => setForgotIdentifier(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[44px] py-2.5 px-4 rounded-lg font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] transition-colors cursor-pointer"
                  >
                    {loading
                      ? language === 'ta'
                        ? 'அனுப்பப்படுகிறது...'
                        : 'Sending...'
                      : language === 'ta'
                      ? 'மீட்டமைப்பு OTP அனுப்புக'
                      : 'Send Reset OTP'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleForgotResetSubmit} className="space-y-4">
                  <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] space-y-2">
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
                      <div
                        data-testid="forgot-preview-otp"
                        className="p-2 rounded bg-[#F4E4DC] border border-[#D9A18B] flex items-center justify-between"
                      >
                        <span className="text-xs font-semibold text-[#7A2E1E]">OTP:</span>
                        <span className="font-mono font-bold tracking-widest text-[#7A2E1E]">
                          {forgotPreviewOtp}
                        </span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block font-semibold text-[#7A2E1E] mb-1">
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
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] font-mono tracking-[0.35em] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#7A2E1E] mb-1">
                      {language === 'ta' ? 'புதிய கடவுச்சொல்' : 'New Password'}
                    </label>
                    <input
                      type="password"
                      minLength={8}
                      required
                      value={forgotNewPassword}
                      onChange={(e) => setForgotNewPassword(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    />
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
                onClick={() => handleSwitchMode('login')}
                className="w-full text-center text-xs font-semibold text-[#7A2E1E] hover:text-[#FF7A59] hover:underline cursor-pointer"
              >
                {language === 'ta' ? 'உள்நுழைவிற்குத் திரும்பு' : 'Back to Login'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
