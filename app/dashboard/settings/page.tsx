'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { FiSave, FiImage, FiMail, FiGlobe, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';
import { Settings } from '@/lib/types';
import { Skeleton } from '@/components/Skeleton';
import { useToast } from '@/components/Toast';

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<Settings>({
    siteName: '',
    siteDescription: '',
    siteLogo: '',
    contactEmail: '',
    socialMedia: {
      facebook: '',
      twitter: '',
      instagram: '',
      linkedin: '',
    },
  });

  const { showToast } = useToast();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await axios.get('/api/settings');
      setFormData(response.data);
    } catch (error) {
      console.error('Error fetching settings:', error);
      showToast('Failed to load settings', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await axios.put('/api/settings', formData);
      showToast('Settings saved successfully!', 'success');
    } catch (error: any) {
      console.error('Error saving settings:', error);
      showToast(error.response?.data?.error || 'Failed to save settings', 'error');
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
      <div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">Settings</h1>
        <p className="text-slate-600 dark:text-slate-400">Manage your website settings and configuration</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* General Settings */}
        <div className="card p-6 space-y-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 flex items-center">
            <FiGlobe className="mr-2 text-blue-600 dark:text-blue-400" size={20} />
            General Settings
          </h2>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Site Name
            </label>
            <input
              type="text"
              value={formData.siteName}
              onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
              className="input"
              placeholder="Your Site Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Site Description
            </label>
            <textarea
              value={formData.siteDescription}
              onChange={(e) => setFormData({ ...formData, siteDescription: e.target.value })}
              rows={3}
              className="input"
              placeholder="Brief description of your site"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 flex items-center">
              <FiImage className="mr-2" size={16} />
              Site Logo URL
            </label>
            <input
              type="url"
              value={formData.siteLogo}
              onChange={(e) => setFormData({ ...formData, siteLogo: e.target.value })}
              className="input"
              placeholder="https://example.com/logo.png"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 flex items-center">
              <FiMail className="mr-2" size={16} />
              Contact Email
            </label>
            <input
              type="email"
              value={formData.contactEmail}
              onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
              className="input"
              placeholder="contact@example.com"
            />
          </div>
        </div>

        {/* Social Media */}
        <div className="card p-6 space-y-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 flex items-center">
            <FiFacebook className="mr-2 text-blue-600 dark:text-blue-400" size={20} />
            Social Media
          </h2>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 flex items-center">
              <FiFacebook className="mr-2 text-blue-600" size={16} />
              Facebook
            </label>
            <input
              type="url"
              value={formData.socialMedia.facebook}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  socialMedia: { ...formData.socialMedia, facebook: e.target.value },
                })
              }
              className="input"
              placeholder="https://facebook.com/yourpage"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 flex items-center">
              <FiTwitter className="mr-2 text-blue-400" size={16} />
              Twitter
            </label>
            <input
              type="url"
              value={formData.socialMedia.twitter}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  socialMedia: { ...formData.socialMedia, twitter: e.target.value },
                })
              }
              className="input"
              placeholder="https://twitter.com/yourhandle"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 flex items-center">
              <FiInstagram className="mr-2 text-pink-500" size={16} />
              Instagram
            </label>
            <input
              type="url"
              value={formData.socialMedia.instagram}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  socialMedia: { ...formData.socialMedia, instagram: e.target.value },
                })
              }
              className="input"
              placeholder="https://instagram.com/yourhandle"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 flex items-center">
              <FiLinkedin className="mr-2 text-blue-700" size={16} />
              LinkedIn
            </label>
            <input
              type="url"
              value={formData.socialMedia.linkedin}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  socialMedia: { ...formData.socialMedia, linkedin: e.target.value },
                })
              }
              className="input"
              placeholder="https://linkedin.com/company/yourcompany"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-end">
          <button type="submit" disabled={saving} className="btn-primary flex items-center space-x-2">
            <FiSave size={20} />
            <span>{saving ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
