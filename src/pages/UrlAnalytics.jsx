import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { ArrowLeft, BarChart3, Calendar, Link2, ExternalLink, RefreshCw, Loader2, Eye, ShieldAlert } from 'lucide-react';

const UrlAnalytics = () => {
  const { urlId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchUrlAnalytics = async (showToast = false) => {
    try {
      const res = await api.get(`/urls/${urlId}/analytics`);
      if (res.data.success) {
        setData(res.data);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to load URL analytics details');
    } finally {
      setLoading(false);
      setRefreshing(false);
      if (showToast) toast.success('Analytics updated');
    }
  };

  useEffect(() => {
    fetchUrlAnalytics();
  }, [urlId]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchUrlAnalytics(true);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-10 h-10 text-primary-500 animate-spin mb-4" />
        <p className="text-slate-400">Loading URL analytics metrics...</p>
      </div>
    );
  }

  if (!data?.url) {
    return (
      <div className="glass-card p-8 text-center max-w-md mx-auto my-12">
        <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">URL Not Found</h3>
        <p className="text-slate-400 mb-6">The link analytics you are trying to view does not exist or you lack permission to view it.</p>
        <Link to="/dashboard" className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors inline-block">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const { url, analytics } = data;
  const COLORS = ['#8b5cf6', '#6366f1', '#3b82f6', '#ec4899', '#f43f5e'];

  // Formatting chart data
  const chartData = analytics.clicksOverTime?.map((item) => ({
    date: new Date(item._id).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    clicks: item.clicks,
  })) || [];

  const deviceData = analytics.devices?.map((item) => ({
    name: item._id === 'mobile' ? 'Mobile' : item._id === 'tablet' ? 'Tablet' : 'Desktop',
    value: item.count,
  })) || [];

  const browserData = analytics.browsers?.map((item) => ({
    name: item._id,
    clicks: item.count,
  })) || [];

  const originUrlShortened = `http://localhost:5000/${url.shortCode}`;

  return (
    <div className="space-y-8">
      {/* Back to Dashboard and Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/dashboard"
          className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors disabled:opacity-50 text-sm"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
        </button>
      </div>

      {/* URL Meta Information */}
      <div className="glass-card p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary-500 to-indigo-500"></div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 flex-1 min-w-0">
            <h2 className="text-xl font-bold text-white flex items-center space-x-2">
              <span className="truncate">/{url.shortCode}</span>
              {url.customAlias && (
                <span className="px-2 py-0.5 rounded-md bg-primary-500/10 border border-primary-500/20 text-xs font-semibold text-primary-400">
                  Custom Slug
                </span>
              )}
            </h2>
            <div className="flex items-center space-x-2 text-slate-300 text-sm">
              <span className="text-slate-500">Destination:</span>
              <a
                href={url.originalUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:underline flex items-center gap-1 text-primary-400 truncate"
              >
                <span className="truncate">{url.originalUrl}</span>
                <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Created {new Date(url.createdAt).toLocaleDateString()}
              </span>
              {url.expiryDate && (
                <span className={`flex items-center gap-1 ${new Date() > new Date(url.expiryDate) ? 'text-rose-400' : 'text-slate-500'}`}>
                  <ShieldAlert className="w-4 h-4" />
                  Expires {new Date(url.expiryDate).toLocaleDateString()}
                  {new Date() > new Date(url.expiryDate) && ' (Expired)'}
                </span>
              )}
            </div>
          </div>
          {/* Quick Metrics */}
          <div className="flex items-center space-x-6 self-start md:self-center border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-8">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Clicks</p>
              <div className="flex items-center space-x-2 mt-1">
                <Eye className="w-5 h-5 text-primary-400" />
                <span className="text-3xl font-extrabold text-white">{analytics.totalClicks}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Chart grids */}
      {analytics.totalClicks > 0 ? (
        <>
          {/* Clicks over time line area chart */}
          <div className="glass-card p-6">
            <h4 className="text-lg font-bold text-white mb-6 font-sans">Clicks Over Time</h4>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      color: '#f8fafc',
                    }}
                  />
                  <Area type="monotone" dataKey="clicks" stroke="#8b5cf6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorClicks)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Browser metrics bar chart */}
            <div className="glass-card p-6">
              <h4 className="text-lg font-bold text-white mb-6">Clicks by Browser Client</h4>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={browserData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                    <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '12px',
                        color: '#f8fafc',
                      }}
                    />
                    <Bar dataKey="clicks" fill="#6366f1" radius={[8, 8, 0, 0]}>
                      {browserData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Device breakdown pie chart */}
            <div className="glass-card p-6 flex flex-col justify-between">
              <h4 className="text-lg font-bold text-white mb-4">Clicks by Device Type</h4>
              <div className="flex flex-col sm:flex-row items-center justify-around gap-6 h-[220px]">
                <div className="w-[180px] h-[180px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={deviceData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {deviceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: '#334155',
                          borderRadius: '12px',
                          color: '#f8fafc',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2.5">
                  {deviceData.map((entry, index) => (
                    <div key={entry.name} className="flex items-center space-x-2">
                      <div className="w-3.5 h-3.5 rounded-md" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                      <span className="text-sm font-semibold text-slate-300">{entry.name}</span>
                      <span className="text-xs text-slate-500">({entry.value} clicks)</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Visit logs for this URL */}
          <div className="glass-card p-6">
            <h4 className="text-lg font-bold text-white mb-6">Traffic Click Log</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="pb-3 pr-4">Browser</th>
                    <th className="pb-3 pr-4">Device</th>
                    <th className="pb-3 pr-4">IP Address</th>
                    <th className="pb-3">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900 text-sm text-slate-300">
                  {analytics.recentVisits?.map((visit) => (
                    <tr key={visit._id} className="hover:bg-slate-900/30 transition-colors">
                      <td className="py-3.5 pr-4 font-semibold text-slate-200">{visit.browser}</td>
                      <td className="py-3.5 pr-4 capitalize">{visit.device}</td>
                      <td className="py-3.5 pr-4 font-mono text-xs text-slate-400">{visit.ipAddress}</td>
                      <td className="py-3.5 text-slate-500 text-xs">
                        {new Date(visit.timestamp).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="glass-card p-12 text-center">
          <p className="text-slate-400">No clicks registered on this shortened link yet.</p>
        </div>
      )}
    </div>
  );
};

export default UrlAnalytics;
