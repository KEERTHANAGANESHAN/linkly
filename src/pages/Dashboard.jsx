import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import QrModal from '../components/QrModal';
import { 
  Link2, Copy, Trash2, BarChart3, ExternalLink, QrCode, Plus, Search, 
  Calendar, Check, ShieldAlert, Loader2, ArrowRight, Link2Off, RefreshCw 
} from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();

  // URL creation states
  const [originalUrl, setOriginalUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  // URL listing states
  const [urls, setUrls] = useState([]);
  const [filteredUrls, setFilteredUrls] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // QR modal states
  const [qrOpen, setQrOpen] = useState(false);
  const [qrUrl, setQrUrl] = useState('');
  const [qrSlug, setQrSlug] = useState('');

  // Copy click tracker
  const [copiedId, setCopiedId] = useState(null);

  const fetchUrls = async (showToast = false) => {
    try {
      const res = await api.get('/urls');
      if (res.data.success) {
        setUrls(res.data.urls);
        setFilteredUrls(res.data.urls);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to load shortened links');
    } finally {
      setLoading(false);
      setRefreshing(false);
      if (showToast) toast.success('Link registry updated');
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  // Filter URLs based on search queries
  useEffect(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) {
      setFilteredUrls(urls);
      return;
    }

    const filtered = urls.filter(
      (url) =>
        url.shortCode.toLowerCase().includes(query) ||
        url.originalUrl.toLowerCase().includes(query) ||
        (url.customAlias && url.customAlias.toLowerCase().includes(query))
    );
    setFilteredUrls(filtered);
  }, [searchQuery, urls]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchUrls(true);
  };

  const handleCreateUrl = async (e) => {
    e.preventDefault();
    if (!originalUrl) {
      toast.error('Original URL is required');
      return;
    }

    // Client-side URL validation check
    try {
      new URL(originalUrl);
    } catch (err) {
      toast.error('Please provide a valid URL (include http:// or https://)');
      return;
    }

    setIsCreating(true);
    try {
      const res = await api.post('/urls', {
        originalUrl,
        customAlias: customAlias.trim() || undefined,
        expiryDate: expiryDate || undefined,
      });

      if (res.data.success) {
        toast.success('Link shortened successfully!');
        setOriginalUrl('');
        setCustomAlias('');
        setExpiryDate('');
        fetchUrls();
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to shorten URL');
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteUrl = async (id) => {
    if (!window.confirm('Are you sure you want to delete this shortened URL? This will delete all associated tracking analytics permanently.')) {
      return;
    }

    try {
      const res = await api.delete(`/urls/${id}`);
      if (res.data.success) {
        toast.success('Short URL deleted successfully');
        // Refresh local URL lists
        setUrls(urls.filter((url) => url._id !== id));
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete URL');
    }
  };

  const handleCopy = (shortCode, id) => {
    const shortLink = `http://localhost:5000/${shortCode}`;
    navigator.clipboard.writeText(shortLink);
    setCopiedId(id);
    toast.success('Link copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShowQr = (shortCode) => {
    const shortLink = `http://localhost:5000/${shortCode}`;
    setQrUrl(shortLink);
    setQrSlug(shortCode);
    setQrOpen(true);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <Loader2 className="w-10 h-10 text-primary-500 animate-spin mb-4" />
        <p className="text-slate-400">Loading links inventory...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Dynamic Overlay QR Modal */}
      <QrModal
        isOpen={qrOpen}
        onClose={() => setQrOpen(false)}
        urlValue={qrUrl}
        shortCode={qrSlug}
      />

      {/* Hero Welcome banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Shorten links, generate QR codes, and trace tracking logs</p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="self-start md:self-center flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>Refresh Links</span>
        </button>
      </div>

      {/* URL Creation Form */}
      <div className="glass-card p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary-500 to-indigo-500"></div>
        <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
          <Plus className="w-5 h-5 text-primary-500" />
          <span>Shorten a New URL</span>
        </h2>

        <form onSubmit={handleCreateUrl} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
          {/* Original URL input */}
          <div className="lg:col-span-5 space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Destination URL
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                <Link2 className="w-5 h-5" />
              </span>
              <input
                type="url"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                className="glass-input pl-11"
                placeholder="https://example.com/very-long-original-url"
                required
              />
            </div>
          </div>

          {/* Custom slug input */}
          <div className="lg:col-span-3 space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Custom Alias <span className="text-slate-500 text-[10px]">(Optional)</span>
            </label>
            <input
              type="text"
              value={customAlias}
              onChange={(e) => setCustomAlias(e.target.value)}
              className="glass-input"
              placeholder="e.g. promo2026"
            />
          </div>

          {/* Expiry date input */}
          <div className="lg:col-span-2 space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Expiry Date <span className="text-slate-500 text-[10px]">(Optional)</span>
            </label>
            <div className="relative">
              <input
                type="datetime-local"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="glass-input text-sm text-slate-300"
              />
            </div>
          </div>

          {/* Submit button */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              disabled={isCreating}
              className="w-full py-3 px-4 font-bold rounded-xl bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white flex items-center justify-center space-x-2 shadow-md hover:shadow-lg hover:shadow-primary-500/15 transition-all duration-200 disabled:opacity-50"
            >
              {isCreating ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Shorten</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Search Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
            <Search className="w-5 h-5" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="glass-input pl-11 py-2.5 text-sm"
            placeholder="Search links by original URL or short slug..."
          />
        </div>
      </div>

      {/* URL Listing Component */}
      {filteredUrls.length > 0 ? (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="p-4 pl-6">Original URL</th>
                    <th className="p-4">Short URL</th>
                    <th className="p-4">Created Date</th>
                    <th className="p-4 text-center">Clicks</th>
                    <th className="p-4">Expiry Date</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/60 text-sm text-slate-300">
                  {filteredUrls.map((url) => {
                    const isExpired = url.expiryDate && new Date() > new Date(url.expiryDate);
                    return (
                      <tr key={url._id} className="hover:bg-slate-900/30 transition-colors">
                        {/* Original URL cell */}
                        <td className="p-4 pl-6 max-w-xs truncate">
                          <a
                            href={url.originalUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:underline flex items-center gap-1.5 text-slate-300 hover:text-white"
                          >
                            <span className="truncate">{url.originalUrl}</span>
                            <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 text-slate-500" />
                          </a>
                        </td>
                        
                        {/* Short code cell */}
                        <td className="p-4 font-semibold text-primary-400">
                          <div className="flex items-center space-x-1">
                            <span>/{url.shortCode}</span>
                            <button
                              onClick={() => handleCopy(url.shortCode, url._id)}
                              className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-slate-300 transition-colors"
                              title="Copy link"
                            >
                              {copiedId === url._id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </td>

                        {/* Created date cell */}
                        <td className="p-4 text-xs text-slate-400">
                          {new Date(url.createdAt).toLocaleDateString()}
                        </td>

                        {/* Click count cell */}
                        <td className="p-4 text-center">
                          <span className="px-2.5 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-xs font-bold text-primary-400">
                            {url.clickCount || 0}
                          </span>
                        </td>

                        {/* Expiry cell */}
                        <td className="p-4 text-xs">
                          {url.expiryDate ? (
                            <span className={isExpired ? 'text-rose-400 flex items-center gap-1 font-semibold' : 'text-slate-400'}>
                              {isExpired && <ShieldAlert className="w-3.5 h-3.5" />}
                              {new Date(url.expiryDate).toLocaleDateString()}
                              {isExpired && ' (Expired)'}
                            </span>
                          ) : (
                            <span className="text-slate-600">—</span>
                          )}
                        </td>

                        {/* Actions grid */}
                        <td className="p-4 pr-6 text-right">
                          <div className="flex items-center justify-end space-x-1.5">
                            <button
                              onClick={() => handleShowQr(url.shortCode)}
                              className="p-2 rounded-xl bg-slate-950/60 border border-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                              title="Show QR Code"
                            >
                              <QrCode className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => navigate(`/analytics/${url._id}`)}
                              className="p-2 rounded-xl bg-slate-950/60 border border-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                              title="View Analytics"
                            >
                              <BarChart3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteUrl(url._id)}
                              className="p-2 rounded-xl bg-slate-950/60 border border-slate-900 hover:bg-rose-500/10 border-transparent hover:border-rose-500/25 text-slate-400 hover:text-rose-400 transition-colors"
                              title="Delete Link"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card Layout list */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {filteredUrls.map((url) => {
              const isExpired = url.expiryDate && new Date() > new Date(url.expiryDate);
              return (
                <div key={url._id} className="glass-card p-5 relative overflow-hidden space-y-4">
                  {/* Color strip for expiry warning */}
                  {isExpired && (
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-rose-500"></div>
                  )}

                  {/* Header info */}
                  <div className="flex justify-between items-start gap-4">
                    <div className="min-w-0">
                      <h4 className="text-base font-bold text-primary-400 flex items-center space-x-1">
                        <span>/{url.shortCode}</span>
                        <button
                          onClick={() => handleCopy(url.shortCode, url._id)}
                          className="p-1 text-slate-500 hover:text-slate-300 transition-colors"
                        >
                          {copiedId === url._id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </h4>
                      <p className="text-xs text-slate-500 truncate mt-1 max-w-[200px]" title={url.originalUrl}>
                        {url.originalUrl}
                      </p>
                    </div>
                    
                    {/* Clicks Badge */}
                    <div className="px-2.5 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-xs font-bold text-primary-400">
                      {url.clickCount || 0} clicks
                    </div>
                  </div>

                  {/* Metadata fields */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 border-t border-slate-900 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(url.createdAt).toLocaleDateString()}
                    </span>
                    {url.expiryDate && (
                      <span className={isExpired ? 'text-rose-400 flex items-center gap-1 font-semibold' : 'flex items-center gap-1'}>
                        <ShieldAlert className="w-3.5 h-3.5" />
                        {isExpired ? 'Expired' : new Date(url.expiryDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>

                  {/* Actions mobile row */}
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <button
                      onClick={() => handleShowQr(url.shortCode)}
                      className="py-2 px-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>QR Code</span>
                    </button>
                    <button
                      onClick={() => navigate(`/analytics/${url._id}`)}
                      className="py-2 px-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <BarChart3 className="w-3.5 h-3.5" />
                      <span>Analytics</span>
                    </button>
                    <button
                      onClick={() => handleDeleteUrl(url._id)}
                      className="py-2 px-3 rounded-xl bg-rose-500/10 border border-transparent hover:border-rose-500/20 text-rose-400 text-xs flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Empty State */
        <div className="glass-card p-12 text-center max-w-xl mx-auto space-y-6">
          <div className="inline-flex p-5 rounded-full bg-slate-950/80 border border-slate-900 text-slate-500">
            <Link2Off className="w-12 h-12" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">No URLs shortened yet</h3>
            <p className="text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
              {searchQuery 
                ? "No links matched your search queries. Try searching other slugs."
                : "Get started by pasting your first long URL in the creator panel above!"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
