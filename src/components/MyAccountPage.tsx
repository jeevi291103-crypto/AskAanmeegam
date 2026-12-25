import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  Phone,
  Save,
  User,
} from 'lucide-react';
import { CustomerUser, Language } from '../types';
import { customerAuthApi } from '../services/api';

interface MyAccountPageProps {
  user: CustomerUser;
  language: Language;
  onBackHome: () => void;
  onAccountUpdated: (user: CustomerUser) => void;
  onLogout: () => void;
}

export const MyAccountPage: React.FC<MyAccountPageProps> = ({
  user,
  language,
  onBackHome,
  onAccountUpdated,
  onLogout,
}) => {
  const [accountUser, setAccountUser] = useState<CustomerUser>(user);
  const [fullName, setFullName] = useState(user.fullName);
  const [mobile, setMobile] = useState(user.mobile || '');
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');

  const onAccountUpdatedRef = React.useRef(onAccountUpdated);
  onAccountUpdatedRef.current = onAccountUpdated;

  useEffect(() => {
    let active = true;
    void customerAuthApi
      .getAccount()
      .then((res) => {
        if (!active || !res.user) return;
        setAccountUser(res.user);
        setFullName(res.user.fullName);
        setMobile(res.user.mobile || '');
        onAccountUpdatedRef.current(res.user);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError('');
    setProfileSuccess('');

    const cleanName = fullName.trim();
    const cleanMobile = mobile.trim();
    if (cleanName.length < 2) {
      setProfileError(
        language === 'ta'
          ? 'முழுப் பெயர் குறைந்தது 2 எழுத்துகள் இருக்க வேண்டும்.'
          : 'Full name must be at least 2 characters.'
      );
      return;
    }

    setProfileLoading(true);
    try {
      const res = await customerAuthApi.updateAccount({
        fullName: cleanName,
        mobile: cleanMobile,
      });
      setAccountUser(res.user);
      setFullName(res.user.fullName);
      setMobile(res.user.mobile || '');
      onAccountUpdated(res.user);
      setProfileSuccess(
        language === 'ta'
          ? 'உங்கள் கணக்கு விவரங்கள் புதுப்பிக்கப்பட்டன.'
          : 'Your profile details have been updated.'
      );
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Unable to update profile.');
    } finally {
      setProfileLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (!currentPassword) {
      setPasswordError(
        language === 'ta'
          ? 'தற்போதைய கடவுச்சொல்லை உள்ளிடவும்.'
          : 'Please enter your current password.'
      );
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError(
        language === 'ta'
          ? 'புதிய கடவுச்சொல் குறைந்தது 8 எழுத்துகள் இருக்க வேண்டும்.'
          : 'New password must be at least 8 characters long.'
      );
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordError(
        language === 'ta' ? 'புதிய கடவுச்சொற்கள் பொருந்தவில்லை.' : 'New passwords do not match.'
      );
      return;
    }

    setPasswordLoading(true);
    try {
      await customerAuthApi.changePassword({
        currentPassword,
        newPassword,
        confirmNewPassword,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      setPasswordSuccess(
        language === 'ta'
          ? 'உங்கள் கடவுச்சொல் வெற்றிகரமாக மாற்றப்பட்டது.'
          : 'Password updated successfully.'
      );
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : 'Failed to change password.');
    } finally {
      setPasswordLoading(false);
    }
  };

  const memberSince = accountUser.createdAt
    ? new Date(accountUser.createdAt).toLocaleDateString(language === 'ta' ? 'ta-IN' : 'en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '—';

  return (
    <section
      data-testid="my-account-page"
      className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-6"
    >
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] text-[#7A2E1E] hover:border-[#FF7A59] hover:text-[#FF7A59] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'ta' ? 'முகப்புக்குத் திரும்பு' : 'Back to Home'}</span>
        </button>

        <button
          type="button"
          data-testid="account-page-logout-btn"
          onClick={onLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] text-xs sm:text-sm font-bold transition-colors cursor-pointer shadow-xs"
        >
          <LogOut className="w-4 h-4" />
          <span>{language === 'ta' ? 'வெளியேறு (Logout)' : 'Logout'}</span>
        </button>
      </div>

      {/* Customer Identity Summary Card */}
      <div className="rounded-2xl bg-[#7A2E1E] text-[#FFF8F2] p-6 sm:p-8 border border-[#D9A18B]/60 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 rounded-2xl bg-[#3B1F14] border border-[#D9A18B]/60 flex items-center justify-center shrink-0">
              <User className="w-7 h-7 text-[#FF7A59]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-[#F4E4DC]/90 font-semibold">
                {language === 'ta' ? 'என் கணக்கு (My Account)' : 'Devotee Account'}
              </p>
              <h1
                data-testid="account-fullname-heading"
                className="text-xl sm:text-2xl font-heading font-bold truncate"
              >
                {accountUser.fullName}
              </h1>
              <p className="text-xs sm:text-sm text-[#F4E4DC] truncate">{accountUser.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs bg-[#3B1F14]/70 p-3.5 rounded-xl border border-[#D9A18B]/30 shrink-0">
            <div>
              <p className="text-[#D9A18B] flex items-center gap-1">
                <Phone className="w-3 h-3 text-[#FF7A59]" />
                <span>{language === 'ta' ? 'கைபேசி' : 'Mobile'}</span>
              </p>
              <p className="font-semibold text-[#FFF8F2] mt-0.5">
                {accountUser.mobile || (language === 'ta' ? 'வழங்கப்படவில்லை' : 'Not provided')}
              </p>
            </div>
            <div>
              <p className="text-[#D9A18B] flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#FF7A59]" />
                <span>{language === 'ta' ? 'இணைந்த நாள்' : 'Member Since'}</span>
              </p>
              <p className="font-semibold text-[#FFF8F2] mt-0.5">{memberSince}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Forms Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Details Form */}
        <form
          onSubmit={handleSaveProfile}
          noValidate
          className="rounded-2xl bg-[#FFFFFF] border border-[#D9A18B] p-6 space-y-4 shadow-sm"
        >
          <div className="border-b border-[#D9A18B]/40 pb-3">
            <h2 className="text-lg font-heading font-bold text-[#7A2E1E]">
              {language === 'ta' ? 'சுயவிவரம் (Profile Details)' : 'Profile Details'}
            </h2>
            <p className="text-xs text-[#6B3A24] mt-0.5">
              {language === 'ta'
                ? 'உங்கள் பெயர் மற்றும் கைபேசி எண்ணைப் புதுப்பிக்கலாம்.'
                : 'Update your display name and optional mobile contact number.'}
            </p>
          </div>

          {profileError && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[#FFF8F2] border border-[#FF7A59] text-[#7A2E1E] text-xs font-medium"
            >
              {profileError}
            </div>
          )}

          {profileSuccess && (
            <div
              data-testid="account-profile-success"
              className="p-3 rounded-lg bg-[#F4E4DC] border border-[#D9A18B] text-[#3B1F14] text-xs font-medium flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-[#7A2E1E] shrink-0" />
              <span>{profileSuccess}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="account-fullname-input"
              className="block text-xs font-semibold text-[#7A2E1E] mb-1"
            >
              {language === 'ta' ? 'முழுப் பெயர் (Full Name)' : 'Full Name'}
            </label>
            <input
              id="account-fullname-input"
              data-testid="account-fullname-input"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-sm text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
            />
          </div>

          <div>
            <label
              htmlFor="account-email-readonly"
              className="block text-xs font-semibold text-[#7A2E1E] mb-1"
            >
              {language === 'ta' ? 'மின்னஞ்சல் முகவரி (Email)' : 'Registered Email'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="account-email-readonly"
                type="email"
                readOnly
                value={accountUser.email}
                className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#F4E4DC]/60 border border-[#D9A18B]/60 text-sm text-[#6B3A24] cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="account-mobile-input"
              className="block text-xs font-semibold text-[#7A2E1E] mb-1"
            >
              {language === 'ta' ? 'கைபேசி எண் (விருப்பம்)' : 'Mobile Number (Optional)'}
            </label>
            <input
              id="account-mobile-input"
              data-testid="account-mobile-input"
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="9876543210"
              className="w-full px-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-sm text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
            />
          </div>

          <button
            type="submit"
            data-testid="account-save-profile-btn"
            disabled={profileLoading}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-lg font-bold text-sm text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] disabled:opacity-60 transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>
              {profileLoading
                ? language === 'ta'
                  ? 'சேமிக்கிறது...'
                  : 'Saving...'
                : language === 'ta'
                ? 'மாற்றங்களைச் சேமி'
                : 'Save Profile Changes'}
            </span>
          </button>
        </form>

        {/* Change Password Form */}
        <form
          onSubmit={handleChangePassword}
          noValidate
          className="rounded-2xl bg-[#FFFFFF] border border-[#D9A18B] p-6 space-y-4 shadow-sm"
        >
          <div className="border-b border-[#D9A18B]/40 pb-3 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-heading font-bold text-[#7A2E1E]">
                {language === 'ta' ? 'கடவுச்சொல் மாற்றம்' : 'Change Password'}
              </h2>
              <p className="text-xs text-[#6B3A24] mt-0.5">
                {language === 'ta'
                  ? 'உங்கள் கணக்குப் பாதுகாப்பிற்காக வலுவான கடவுச்சொல்லைப் பயன்படுத்தவும்.'
                  : 'Keep your account secure with a strong password (min 8 chars).'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPasswords((prev) => !prev)}
              className="p-2 rounded-lg text-[#6B3A24] hover:text-[#7A2E1E] hover:bg-[#FFF8F2] cursor-pointer"
              aria-label="Toggle password fields visibility"
            >
              {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {passwordError && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[#FFF8F2] border border-[#FF7A59] text-[#7A2E1E] text-xs font-medium"
            >
              {passwordError}
            </div>
          )}

          {passwordSuccess && (
            <div
              data-testid="account-password-success"
              className="p-3 rounded-lg bg-[#F4E4DC] border border-[#D9A18B] text-[#3B1F14] text-xs font-medium flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-[#7A2E1E] shrink-0" />
              <span>{passwordSuccess}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="account-current-password"
              className="block text-xs font-semibold text-[#7A2E1E] mb-1"
            >
              {language === 'ta' ? 'தற்போதைய கடவுச்சொல்' : 'Current Password'}
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="account-current-password"
                type={showPasswords ? 'text' : 'password'}
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-sm text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="account-new-password"
              className="block text-xs font-semibold text-[#7A2E1E] mb-1"
            >
              {language === 'ta' ? 'புதிய கடவுச்சொல் (min 8)' : 'New Password (min 8 chars)'}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="account-new-password"
                type={showPasswords ? 'text' : 'password'}
                minLength={8}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-sm text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="account-confirm-new-password"
              className="block text-xs font-semibold text-[#7A2E1E] mb-1"
            >
              {language === 'ta' ? 'புதிய கடவுச்சொல்லை உறுதி செய்க' : 'Confirm New Password'}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="account-confirm-new-password"
                type={showPasswords ? 'text' : 'password'}
                minLength={8}
                required
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-sm text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
              />
            </div>
          </div>

          <button
            type="submit"
            data-testid="account-change-password-btn"
            disabled={passwordLoading}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-lg font-bold text-sm text-[#FFF8F2] bg-[#6B3A24] hover:bg-[#FF7A59] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {passwordLoading
              ? language === 'ta'
                ? 'மாற்றப்படுகிறது...'
                : 'Updating...'
              : language === 'ta'
              ? 'கடவுச்சொல்லைப் புதுப்பி'
              : 'Update Password'}
          </button>
        </form>
      </div>
    </section>
  );
};
