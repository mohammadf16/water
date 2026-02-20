import React, { FormEvent, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const ProfilePage: React.FC = () => {
  const { user, updateProfile, changePassword } = useAuth();
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    organization: user?.organization || '',
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [profileMessage, setProfileMessage] = useState<string | null>(null);
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  if (!user) return null;

  const onProfileSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = await updateProfile(profileForm);
    if (result.ok) {
      setProfileMessage('Profile updated successfully.');
    } else {
      setProfileMessage(result.error || 'Failed to update profile.');
    }
  };

  const onPasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPasswordMessage(null);
    setPasswordError(null);

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('New password and confirm password do not match.');
      return;
    }

    const result = await changePassword(passwordForm.currentPassword, passwordForm.newPassword);
    if (result.ok) {
      setPasswordMessage('Password changed successfully.');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } else {
      setPasswordError(result.error || 'Failed to change password.');
    }
  };

  const inputClass =
    'block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 text-gray-900 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:text-gray-100 dark:focus:border-primary-400';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-h1 text-gray-900 dark:text-gray-100">My Profile</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Manage your account details and security settings.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-h3 text-gray-900 dark:text-gray-100 mb-4">Profile Details</h2>
          <form className="space-y-4" onSubmit={onProfileSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Full Name</label>
              <input
                className={inputClass}
                value={profileForm.name}
                onChange={e => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Email</label>
              <input
                type="email"
                className={inputClass}
                value={profileForm.email}
                onChange={e => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Organization</label>
              <input
                className={inputClass}
                value={profileForm.organization}
                onChange={e => setProfileForm(prev => ({ ...prev, organization: e.target.value }))}
                required
              />
            </div>

            <div className="pt-2 text-sm text-gray-500 dark:text-gray-400">
              <p>Role: {user.role}</p>
              <p>Status: {user.status}</p>
            </div>

            {profileMessage && <p className="text-sm text-primary">{profileMessage}</p>}

            <button
              type="submit"
              className="py-2 px-4 border border-transparent rounded-btn shadow-sm text-sm font-medium text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform"
            >
              Save Profile
            </button>
          </form>
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-h3 text-gray-900 dark:text-gray-100 mb-4">Change Password</h2>
          <form className="space-y-4" onSubmit={onPasswordSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Current Password</label>
              <input
                type="password"
                className={inputClass}
                value={passwordForm.currentPassword}
                onChange={e => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">New Password</label>
              <input
                type="password"
                className={inputClass}
                value={passwordForm.newPassword}
                onChange={e => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                minLength={6}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Confirm New Password</label>
              <input
                type="password"
                className={inputClass}
                value={passwordForm.confirmPassword}
                onChange={e => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                minLength={6}
                required
              />
            </div>

            {passwordError && <p className="text-sm text-danger">{passwordError}</p>}
            {passwordMessage && <p className="text-sm text-success">{passwordMessage}</p>}

            <button
              type="submit"
              className="py-2 px-4 border border-transparent rounded-btn shadow-sm text-sm font-medium text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform"
            >
              Update Password
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default ProfilePage;
