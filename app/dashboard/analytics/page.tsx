'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Analytics } from '@/lib/types';

const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('/api/analytics');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-500 animate-pulse">Loading analytics...</div>
      </div>
    );
  }

  const chartData = analytics?.monthlyData.length
    ? analytics.monthlyData
    : [
        { month: 'Jan', visitors: 4000, pageViews: 2400 },
        { month: 'Feb', visitors: 3000, pageViews: 1398 },
        { month: 'Mar', visitors: 2000, pageViews: 9800 },
        { month: 'Apr', visitors: 2780, pageViews: 3908 },
        { month: 'May', visitors: 1890, pageViews: 4800 },
        { month: 'Jun', visitors: 2390, pageViews: 3800 },
      ];

  const statsData = [
    { name: 'Pages', value: analytics?.totalPages || 0, color: COLORS[0] },
    { name: 'Posts', value: analytics?.totalPosts || 0, color: COLORS[1] },
    { name: 'Users', value: analytics?.totalUsers || 0, color: COLORS[2] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Analytics</h1>
        <p className="text-slate-600 mt-1">View your website statistics and insights</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <p className="text-sm font-medium text-slate-600">Total Visitors</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{analytics?.totalVisitors || 0}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm font-medium text-slate-600">Total Page Views</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{analytics?.totalPageViews || 0}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm font-medium text-slate-600">Total Pages</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{analytics?.totalPages || 0}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm font-medium text-slate-600">Total Posts</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{analytics?.totalPosts || 0}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Visitor Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="visitors" stroke="#0ea5e9" strokeWidth={2} />
              <Line type="monotone" dataKey="pageViews" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Page Views</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Legend />
              <Bar dataKey="visitors" fill="#0ea5e9" />
              <Bar dataKey="pageViews" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Content Distribution</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={statsData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {statsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
