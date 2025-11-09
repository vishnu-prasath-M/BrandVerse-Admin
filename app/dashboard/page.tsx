'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { FiUsers, FiMail, FiFileText, FiTag, FiTrendingUp, FiClock, FiArrowRight, FiActivity } from 'react-icons/fi';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { SkeletonStatCard, Skeleton } from '@/components/Skeleton';

interface Totals {
  examples: number;
  categories: number;
  subscriptions: number;
  users: number;
}

export default function DashboardPage() {
  const [totals, setTotals] = useState<Totals>({ examples: 0, categories: 0, subscriptions: 0, users: 0 });
  const [recent, setRecent] = useState<{ examples: any[]; subscriptions: any[]; users: any[] }>({ examples: [], subscriptions: [], users: [] });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get('/api/stats');
      setTotals(res.data.totals || { examples: 0, categories: 0, subscriptions: 0, users: 0 });
      setRecent(res.data.recent || { examples: [], subscriptions: [], users: [] });
    } catch (error: any) {
      console.error('Error fetching stats:', error);
      setTotals({ examples: 0, categories: 0, subscriptions: 0, users: 0 });
      setRecent({ examples: [], subscriptions: [], users: [] });
    } finally {
      setLoading(false);
    }
  };

  // Generate mock chart data (you can replace with real data from API)
  const userGrowthData = [
    { month: 'Jan', users: 45 },
    { month: 'Feb', users: 52 },
    { month: 'Mar', users: 48 },
    { month: 'Apr', users: 61 },
    { month: 'May', users: 55 },
    { month: 'Jun', users: 67 },
  ];

  const categoryData = [
    { name: 'Tech', value: totals.examples > 0 ? Math.floor(totals.examples * 0.4) : 10, color: '#3b82f6' },
    { name: 'Business', value: totals.examples > 0 ? Math.floor(totals.examples * 0.3) : 8, color: '#8b5cf6' },
    { name: 'Design', value: totals.examples > 0 ? Math.floor(totals.examples * 0.2) : 5, color: '#ec4899' },
    { name: 'Other', value: totals.examples > 0 ? Math.floor(totals.examples * 0.1) : 3, color: '#10b981' },
  ];

  const statCards = [
    {
      title: 'Total Users',
      value: totals.users,
      icon: FiUsers,
      gradient: 'from-blue-500 to-indigo-600',
      bgGradient: 'from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20',
      iconColor: 'text-blue-600 dark:text-blue-400',
      href: '/dashboard/users',
    },
    {
      title: 'Total Examples',
      value: totals.examples,
      icon: FiFileText,
      gradient: 'from-purple-500 to-pink-600',
      bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20',
      iconColor: 'text-purple-600 dark:text-purple-400',
      href: '/dashboard/examples',
    },
    {
      title: 'Total Categories',
      value: totals.categories,
      icon: FiTag,
      gradient: 'from-emerald-500 to-teal-600',
      bgGradient: 'from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      href: '/dashboard/categories',
    },
    {
      title: 'Subscribers',
      value: totals.subscriptions,
      icon: FiMail,
      gradient: 'from-amber-500 to-orange-600',
      bgGradient: 'from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20',
      iconColor: 'text-amber-600 dark:text-amber-400',
      href: '/dashboard/subscriptions',
    },
  ];

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-8 w-64 mb-2" />
            <Skeleton className="h-4 w-96" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <SkeletonStatCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">Dashboard Overview</h1>
          <p className="text-slate-600 dark:text-slate-400">Monitor your platform activity and statistics</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="pill">
            <FiClock className="mr-1.5" size={14} />
            Real-time
          </span>
          <span className="pill bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800">
            <FiActivity className="mr-1.5" size={14} />
            Active
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              onClick={() => router.push(stat.href)}
              className="stat-card group cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`p-3.5 rounded-2xl bg-gradient-to-br ${stat.bgGradient} border border-slate-200/60 dark:border-slate-700/60 group-hover:scale-110 transition-transform duration-300 shadow-sm`}
                >
                  <Icon className={stat.iconColor} size={24} />
                </div>
                <FiArrowRight className="text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-400 group-hover:translate-x-1 transition-all duration-200" size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">{stat.title}</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{stat.value.toLocaleString()}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center">
              <FiTrendingUp className="mr-2 text-blue-600 dark:text-blue-400" size={20} />
              User Growth
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
              <XAxis dataKey="month" stroke="#64748b" className="dark:stroke-slate-400" />
              <YAxis stroke="#64748b" className="dark:stroke-slate-400" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
                className="dark:bg-slate-800 dark:border-slate-700"
              />
              <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center">
              <FiTag className="mr-2 text-purple-600 dark:text-purple-400" size={20} />
              Category Distribution
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Examples */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center">
              <FiFileText className="mr-2 text-blue-600 dark:text-blue-400" size={20} />
              Recent Examples
            </h2>
            <button
              onClick={() => router.push('/dashboard/examples')}
              className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium flex items-center group"
            >
              View all
              <FiArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" size={16} />
            </button>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-700">
            {recent.examples.length === 0 ? (
              <div className="py-12 text-center">
                <FiFileText className="mx-auto text-slate-300 dark:text-slate-600 mb-3" size={40} />
                <p className="text-slate-500 dark:text-slate-400 text-sm">No recent examples found.</p>
              </div>
            ) : (
              recent.examples.slice(0, 5).map((ex: any) => (
                <div
                  key={ex.id}
                  className="py-4 flex items-start justify-between hover:bg-slate-50 dark:hover:bg-slate-700/30 -mx-2 px-3 rounded-xl transition-colors cursor-pointer group"
                  onClick={() => router.push(`/dashboard/examples/${ex.id}`)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 dark:text-slate-100 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {ex.title}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{ex.description}</p>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-500 ml-4 whitespace-nowrap">
                    {new Date(ex.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Activity Sidebar */}
        <div className="space-y-6">
          {/* New Users */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center">
                <FiUsers className="mr-2 text-amber-600 dark:text-amber-400" size={18} />
                New Users
              </h2>
              <button
                onClick={() => router.push('/dashboard/users')}
                className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
              >
                View all
              </button>
            </div>
            <div className="space-y-3">
              {recent.users.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">No new users recently.</p>
              ) : (
                recent.users.slice(0, 4).map((u: any) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer group"
                    onClick={() => router.push(`/dashboard/users/${u.id}`)}
                  >
                    <div className="flex items-center min-w-0 flex-1">
                      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold mr-3 flex-shrink-0 shadow-md">
                        {u.name?.charAt(0).toUpperCase() || u.email.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {u.email}
                        </p>
                        {u.name && <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{u.name}</p>}
                      </div>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-500 ml-2 whitespace-nowrap">
                      {new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Subscriptions */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center">
                <FiMail className="mr-2 text-emerald-600 dark:text-emerald-400" size={18} />
                Subscriptions
              </h2>
              <button
                onClick={() => router.push('/dashboard/subscriptions')}
                className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
              >
                View all
              </button>
            </div>
            <div className="space-y-3">
              {recent.subscriptions.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">No recent subscriptions.</p>
              ) : (
                recent.subscriptions.slice(0, 4).map((s: any) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                  >
                    <div className="flex items-center min-w-0 flex-1">
                      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white mr-3 flex-shrink-0 shadow-md">
                        <FiMail size={14} />
                      </div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{s.email}</p>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-500 ml-2 whitespace-nowrap">
                      {new Date(s.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
