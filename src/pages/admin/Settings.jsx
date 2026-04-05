import React, { useState } from 'react';
import {
  Save,
  Eye,
  EyeOff,
  Store,
  User,
  Lock,
  Bell,
  Shield,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { SectionHeader } from '../../components/admin/ui/index.jsx';

export default function Settings() {
  const [toast, setToast] = useState('');
  const [showPw, setShowPw] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [openSections, setOpenSections] = useState({
    shop: true,
    profile: false,
    password: false,
    notifications: false,
  });

  const [shopForm, setShopForm] = useState({
    name: 'ToyStored',
    tagline: 'Magic Toys for Little Dreamers',
    email: 'hello@ToyStored.com',
    phone: '+1 800 TOY-LAND',
    address: '123 Toy Street, Funville',
    currency: 'USD',
    timezone: 'Asia/Kolkata',
  });

  const [profileForm, setProfileForm] = useState({
    name: 'Admin User',
    email: 'admin@ToyStored.com',
    phone: '+91 98765 43210',
    role: 'Super Admin',
    bio: 'Managing ToyStored since 2023',
  });

  const [pwForm, setPwForm] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  const [notifForm, setNotifForm] = useState({
    newOrder: true,
    lowStock: true,
    newReview: true,
    customerReg: false,
    dailyReport: true,
    weeklyReport: false,
    emailDigest: true,
    smsAlerts: false,
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const toggleSection = (key) => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const ToggleSwitch = ({ value, onChange }) => (
    <button
      onClick={() => onChange(!value)}
      className={`relative w-11 h-6 rounded-full transition-all flex-none ${
        value ? 'bg-brand-500' : 'bg-gray-200'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${
          value ? 'translate-x-5' : ''
        }`}
      />
    </button>
  );

  const SectionCard = ({ sectionKey, icon, title, subtitle, children }) => {
    const isOpen = openSections[sectionKey];

    return (
      <div className="card overflow-hidden">
        <button
          onClick={() => toggleSection(sectionKey)}
          className="w-full flex items-center justify-between px-5 sm:px-6 py-4 text-left hover:bg-gray-50 transition"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center flex-none">
              {icon}
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-800">{title}</h3>
              <p className="text-xs sm:text-sm text-gray-400 mt-0.5">{subtitle}</p>
            </div>
          </div>

          <div className="text-gray-500 flex-none">
            {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </div>
        </button>

        {isOpen && <div className="border-t border-gray-100 px-5 sm:px-6 py-5">{children}</div>}
      </div>
    );
  };

  return (
    <div className="p-4 sm:p-6 page-enter">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-sm px-5 py-3 rounded-2xl shadow-xl animate-slide-up">
          {toast}
        </div>
      )}

      <SectionHeader title="Settings" subtitle="Manage your store preferences" />

      <div className="space-y-5">
        {/* Shop Info */}
        <SectionCard
          sectionKey="shop"
          icon={<Store size={18} />}
          title="Shop Information"
          subtitle="Update your shop basic details"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Shop Name', key: 'name', placeholder: 'ToyStored' },
              { label: 'Email', key: 'email', placeholder: 'hello@store.com' },
              { label: 'Phone', key: 'phone', placeholder: '+1 800 TOY-LAND' },
            ].map((f) => (
              <div key={f.key}>
                <label className="label">{f.label}</label>
                <input
                  className="input"
                  value={shopForm[f.key]}
                  placeholder={f.placeholder}
                  onChange={(e) =>
                    setShopForm((prev) => ({
                      ...prev,
                      [f.key]: e.target.value,
                    }))
                  }
                />
              </div>
            ))}

            <div className="sm:col-span-2">
              <label className="label">Address</label>
              <input
                className="input"
                value={shopForm.address}
                onChange={(e) =>
                  setShopForm((prev) => ({
                    ...prev,
                    address: e.target.value,
                  }))
                }
              />
            </div>
          </div>

          <button
            className="btn-primary mt-5"
            onClick={() => showToast('Shop info saved ✓')}
          >
            <Save size={15} /> Save Changes
          </button>
        </SectionCard>

        {/* Admin Profile */}
        <SectionCard
          sectionKey="profile"
          icon={<User size={18} />}
          title="Admin Profile"
          subtitle="Manage admin account details"
        >
          <div className="flex items-center gap-4 mb-6 p-4 bg-brand-50 rounded-2xl border border-brand-100">
            <div className="w-16 h-16 rounded-2xl bg-brand-grad flex items-center justify-center text-white text-2xl font-bold shadow-md flex-none">
              A
            </div>
            <div>
              <p className="font-semibold text-gray-800">{profileForm.name}</p>
              <p className="text-sm text-gray-500">{profileForm.role}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Full Name', key: 'name' },
              { label: 'Email', key: 'email' },
              { label: 'Phone', key: 'phone' },
            ].map((f) => (
              <div key={f.key}>
                <label className="label">{f.label}</label>
                <input
                  className="input"
                  value={profileForm[f.key]}
                  onChange={(e) =>
                    setProfileForm((prev) => ({
                      ...prev,
                      [f.key]: e.target.value,
                    }))
                  }
                />
              </div>
            ))}

            <div className="sm:col-span-2">
              <label className="label">Bio</label>
              <textarea
                className="input resize-none"
                rows={3}
                value={profileForm.bio}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    bio: e.target.value,
                  }))
                }
              />
            </div>
          </div>

          <button
            className="btn-primary mt-5"
            onClick={() => showToast('Profile updated ✓')}
          >
            <Save size={15} /> Save Profile
          </button>
        </SectionCard>

        {/* Change Password */}
        <SectionCard
          sectionKey="password"
          icon={<Lock size={18} />}
          title="Change Password"
          subtitle="Update your login password securely"
        >
          <p className="text-sm text-gray-400 mb-5">
            Use a strong password with mix of letters, numbers and symbols.
          </p>

          <div className="space-y-4 max-w-xl">
            {[
              { label: 'Current Password', key: 'current' },
              { label: 'New Password', key: 'new' },
              { label: 'Confirm New Password', key: 'confirm' },
            ].map((f) => (
              <div key={f.key}>
                <label className="label">{f.label}</label>
                <div className="relative">
                  <input
                    type={showPw[f.key] ? 'text' : 'password'}
                    className="input pr-10"
                    placeholder="••••••••"
                    value={pwForm[f.key]}
                    onChange={(e) =>
                      setPwForm((prev) => ({
                        ...prev,
                        [f.key]: e.target.value,
                      }))
                    }
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() =>
                      setShowPw((prev) => ({
                        ...prev,
                        [f.key]: !prev[f.key],
                      }))
                    }
                  >
                    {showPw[f.key] ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {pwForm.new && (
            <div className="mt-4 max-w-xl">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${
                      pwForm.new.length >= i * 3
                        ? pwForm.new.length >= 12
                          ? 'bg-emerald-400'
                          : 'bg-orange-400'
                        : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {pwForm.new.length < 6
                  ? 'Too short'
                  : pwForm.new.length < 10
                  ? 'Could be stronger'
                  : 'Strong password'}
              </p>
            </div>
          )}

          <button
            className="btn-primary mt-5"
            onClick={() => {
              if (!pwForm.current || !pwForm.new || !pwForm.confirm) {
                showToast('Fill all fields');
                return;
              }

              if (pwForm.new !== pwForm.confirm) {
                showToast('Passwords do not match');
                return;
              }

              setPwForm({ current: '', new: '', confirm: '' });
              showToast('Password changed successfully ✓');
            }}
          >
            <Shield size={15} /> Update Password
          </button>
        </SectionCard>

        {/* Notifications */}
        <SectionCard
          sectionKey="notifications"
          icon={<Bell size={18} />}
          title="Notifications"
          subtitle="Control your alert and report preferences"
        >
          <div className="space-y-3">
            {[
              {
                label: 'New Order Received',
                sub: 'Get notified for every new order',
                key: 'newOrder',
              },
              {
                label: 'Low Stock Alert',
                sub: 'Alert when stock drops below 10 units',
                key: 'lowStock',
              },
              {
                label: 'New Review Submitted',
                sub: 'Notify when a customer posts a review',
                key: 'newReview',
              },
              {
                label: 'New Customer Registration',
                sub: 'Alert on new customer sign-up',
                key: 'customerReg',
              },
              {
                label: 'Daily Summary Report',
                sub: 'Receive daily sales and order summary',
                key: 'dailyReport',
              },
              {
                label: 'Weekly Analytics Report',
                sub: 'Get weekly performance digest',
                key: 'weeklyReport',
              },
              {
                label: 'Email Digest',
                sub: 'Bundle notifications into daily email',
                key: 'emailDigest',
              },
              {
                label: 'SMS Alerts',
                sub: 'Receive critical alerts via SMS',
                key: 'smsAlerts',
              },
            ].map((n) => (
              <div
                key={n.key}
                className="flex items-center justify-between gap-4 py-3 border-b border-gray-100 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium text-gray-800">{n.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{n.sub}</p>
                </div>

                <ToggleSwitch
                  value={notifForm[n.key]}
                  onChange={(v) =>
                    setNotifForm((prev) => ({
                      ...prev,
                      [n.key]: v,
                    }))
                  }
                />
              </div>
            ))}
          </div>

          <button
            className="btn-primary mt-5"
            onClick={() => showToast('Notification preferences saved ✓')}
          >
            <Save size={15} /> Save Preferences
          </button>
        </SectionCard>
      </div>
    </div>
  );
}