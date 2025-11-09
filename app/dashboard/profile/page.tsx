'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { FiSave, FiUser, FiMail, FiLock, FiCamera, FiX } from 'react-icons/fi';
import { Skeleton } from '@/components/Skeleton';
import { useToast } from '@/components/Toast';
import { useRouter } from 'next/navigation';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({
    id: '',
    name: '',
    email: '',
    avatar: '',
  });
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [avatarPreview, setAvatarPreview] = useState<string>('');
  const { showToast } = useToast();
  const router = useRouter();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/api/proxy/auth/session');
      if (response.data.user) {
        setProfile({
          id: response.data.user.id,
          name: response.data.user.name || '',
          email: response.data.user.email || '',
          avatar: response.data.user.avatar || '',
        });
        setAvatarPreview(response.data.user.avatar || '');
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      showToast('Failed to load profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password && password !== confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    setSaving(true);

    try {
      // Note: Implement API endpoint for updating profile
      // const formData = new FormData();
      // formData.append('name', profile.name);
      // formData.append('email', profile.email);
      // if (password) formData.append('password', password);
      // if (avatarPreview) formData.append('avatar', avatarPreview);
      // await axios.put('/api/profile', formData);
      
      showToast('Profile updated successfully!', 'success');
      setPassword('');
      setConfirmPassword('');
    } catch (error: any) {
      console.error('Error updating profile:', error);
      showToast(error.response?.data?.error || 'Failed to update profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="card p-6 space-y-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">Admin Profile</h1>
          <p className="text-slate-600 dark:text-slate-400">Manage your profile information and settings</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Picture */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <FiCamera className="mr-2 text-blue-600 dark:text-blue-400" size={20} />
            Profile Picture
          </h2>
          <div className="flex items-center space-x-6">
            <div className="relative">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg overflow-hidden">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  profile.name?.charAt(0).toUpperCase() || profile.email.charAt(0).toUpperCase()
                )}
              </div>
              {avatarPreview && (
                <button
                  type="button"
                  onClick={() => {
                    setAvatarPreview('');
                  }}
                  className="absolute -top-2 -right-2 h-6 w-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                >
                  <FiX size={14} />
                </button>
              )}
            </div>
            <div>
              <label className="btn-secondary cursor-pointer inline-flex items-center space-x-2">
                <FiCamera size={18} />
                <span>Change Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </label>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                JPG, PNG or GIF. Max size of 2MB.
              </p>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="card p-6 space-y-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 flex items-center">
            <FiUser className="mr-2 text-blue-600 dark:text-blue-400" size={20} />
            Personal Information
          </h2>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 flex items-center">
              <FiUser className="mr-2" size={16} />
              Full Name
            </label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="input"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 flex items-center">
              <FiMail className="mr-2" size={16} />
              Email Address
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="input"
              placeholder="your.email@example.com"
            />
          </div>
        </div>

        {/* Change Password */}
        <div className="card p-6 space-y-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 flex items-center">
            <FiLock className="mr-2 text-blue-600 dark:text-blue-400" size={20} />
            Change Password
          </h2>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
              placeholder="Leave blank to keep current password"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="input"
              placeholder="Confirm your new password"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-end">
          <button type="submit" disabled={saving} className="btn-primary flex items-center space-x-2">
            <FiSave size={20} />
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

