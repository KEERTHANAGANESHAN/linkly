import React, { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend } from 'recharts';
import { BarChart3, Globe, Tablet, Eye, Loader2, RefreshCw } from 'lucide-react';

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchOverallAnalytics = async (showToast = false) => {
    try {
      const res = await api.get('/urls/analytics/overall');
      if (res.data.success) {
        setData(res.data.analytics);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch analytics metrics');
    } finally {
      setLoading(false);
      setRefreshing(false);
      if (showToast) toast.success('Analytics updated');
    }
  };

  useEffect(() => {
    fetchOverallAnalytics();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchOverallAnalytics(true);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-10 h-10 text-primary-500 animate-spin mb-4" />
        <p className="text-slate-400">Loading overall analytics report...</p>
      </div>
    );
  }

  const COLORS = ['#8b5cf6', '#6366f1', '#3b82f6', '#ec4899', '#f43f5e'];

  // Formatting chart data
  const chartData = data?.clicksOverTime?.map((item) => ({
    date: new Date(item._id).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    clicks: item.clicks,
  })) || [];

  const deviceData = data?.devices?.map((item) => ({
    name: item._id === 'mobile' ? 'Mobile' : item._id === 'tablet' ? 'Tablet' : 'Desktop',
    value: item.count,
  })) || [];

  const browserData = data?.browsers?.map((item) => ({
    name: item._id,
    clicks: item.count,
  })) || [];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <BarChart3 className="w-8 h-8 text-primary-500" />
            <span>Overall Analytics</span>
          </h1>
          <p className="text-slate-400 mt-1">
            Real-time redirect metrics and breakdown reports for all shortened URLs
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="self-start sm:self-center flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Refreshing...' : 'Refresh Statistics'}</span>
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Links</p>
              <h3 className="text-4xl font-extrabold mt-2 text-white">{data?.totalUrls || 0}</h3>
            </div>
            <div className="p-3 bg-violet-500/10 rounded-xl text-violet-400 border border-violet-500/20">
              <Globe className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Clicks</p>
              <h3 className="text-4xl font-extrabold mt-2 text-white">{data?.totalClicks || 0}</h3>
            </div>
            <div className="p-3 bg-primary-500/10 rounded-xl text-primary-400 border border-primary-500/20">
              <Eye className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Clicks / Link</p>
              <h3 className="text-4xl font-extrabold mt-2 text-white">
                {data?.totalUrls > 0 ? (data.totalClicks / data.totalUrls).toFixed(1) : 0}
              </h3>
            </div>
            <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/20">
              <Tablet className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Visual Chart Grids */}
      {data?.totalClicks > 0 ? (
        <>
          {/* Clicks over time line area chart */}
          <div className="glass-card p-6">
            <h4 className="text-lg font-bold text-white mb-6">Redirect Activity Over Time</h4>
            <div className="h-[300px]">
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

          {/* Recent Clicks Visit Logs list */}
          <div className="glass-card p-6 overflow-hidden">
            <h4 className="text-lg font-bold text-white mb-6">Recent Traffic Logs</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="pb-3 pr-4">Short Link</th>
                    <th className="pb-3 pr-4">Target Destination</th>
                    <th className="pb-3 pr-4">Browser</th>
                    <th className="pb-3 pr-4">Device</th>
                    <th className="pb-3 pr-4">IP Address</th>
                    <th className="pb-3">Logged Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900 text-sm text-slate-300">
                  {data?.recentVisits?.map((visit) => (
                    <tr key={visit._id} className="hover:bg-slate-900/30 transition-colors">
                      <td className="py-3.5 pr-4 font-semibold text-primary-400">
                        /{visit.urlId?.shortCode || 'deleted'}
                      </td>
                      <td className="py-3.5 pr-4 truncate max-w-xs text-slate-400" title={visit.urlId?.originalUrl}>
                        {visit.urlId?.originalUrl || 'Unknown'}
                      </td>
                      <td className="py-3.5 pr-4">{visit.browser}</td>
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
          <p className="text-slate-400">No clicks registered yet. Share your shortened URLs to compile analytics data!</p>
        </div>
      )}
    </div>
  );
};

export default Analytics;
