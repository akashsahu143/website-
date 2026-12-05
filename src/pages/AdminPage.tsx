import React, { useEffect, useState, useCallback } from 'react';
import { Lock, LogOut, RefreshCw, Plus, CheckCircle2, AlertCircle, Inbox, Package, LayoutTemplate } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface EnquiryRecord {
  id: string;
  referenceCode: string;
  type: 'quote' | 'contact';
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  sector: string;
  productCategory: string;
  productName: string;
  quantity: string;
  message: string;
  status: 'new' | 'in_review' | 'quoted' | 'closed';
  createdAt: string;
}

export function AdminPage() {
  const { sectors, banner, refreshCatalog } = useCatalog();

  useDocumentMeta({
    title: 'Admin Dashboard – Mansa Enterprises',
    description: 'Secure administration portal for managing customer enquiries, product catalogue, and banners.',
  });

  // Session token held strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<{ needsSetup: boolean; envConfigured: boolean } | null>(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'enquiries' | 'products' | 'banner'>('enquiries');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Add Product form state
  const [prodSector, setProdSector] = useState(sectors[0]?.slug || 'furniture');
  const [prodSub, setProdSub] = useState(sectors[0]?.subcategories[0]?.slug || 'school-classroom-furniture');
  const [prodName, setProdName] = useState('');
  const [prodShortDesc, setProdShortDesc] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodImg, setProdImg] = useState('');

  // Banner form state
  const [bannerHeadline, setBannerHeadline] = useState(banner.headline);
  const [bannerSupport, setBannerSupport] = useState(banner.supportingText);
  const [bannerAnnouncement, setBannerAnnouncement] = useState(banner.announcement);

  useEffect(() => {
    setBannerHeadline(banner.headline);
    setBannerSupport(banner.supportingText);
    setBannerAnnouncement(banner.announcement);
  }, [banner]);

  useEffect(() => {
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then((d) => setAuthStatus(d))
      .catch(() => setAuthStatus({ needsSetup: false, envConfigured: false }));
  }, []);

  const loadEnquiries = useCallback(async (authToken: string) => {
    setLoadingEnquiries(true);
    try {
      const res = await fetch('/api/admin/enquiries', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      setEnquiries(Array.isArray(data.enquiries) ? data.enquiries : []);
    } finally {
      setLoadingEnquiries(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      void loadEnquiries(token);
    }
  }, [token, loadEnquiries]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (authStatus?.needsSetup && password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthLoading(true);
    try {
      const endpoint = authStatus?.needsSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setToken(data.token);
      setPassword('');
      setConfirmPassword('');
      setAuthStatus((prev) => (prev ? { ...prev, needsSetup: false } : prev));
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    setToken(null);
    setEnquiries([]);
  };

  const handleStatusUpdate = async (id: string, status: EnquiryRecord['status']) => {
    if (!token) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((list) => list.map((item) => (item.id === id ? { ...item, status } : item)));
      setFeedback({ type: 'ok', text: `Enquiry status updated to "${status.replace('_', ' ')}".` });
    } else {
      setFeedback({ type: 'err', text: 'Failed to update enquiry status.' });
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setFeedback(null);
    const res = await fetch('/api/admin/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        sectorSlug: prodSector,
        subcategorySlug: prodSub,
        name: prodName,
        shortDescription: prodShortDesc,
        description: prodDesc,
        image: prodImg,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setProdName('');
      setProdShortDesc('');
      setProdDesc('');
      setProdImg('');
      await refreshCatalog();
      setFeedback({ type: 'ok', text: `Product "${data.product.name}" added to the live catalogue.` });
    } else {
      setFeedback({ type: 'err', text: data.error || 'Could not add product.' });
    }
  };

  const handleUpdateBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setFeedback(null);
    const res = await fetch('/api/admin/banner', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        headline: bannerHeadline,
        supportingText: bannerSupport,
        announcement: bannerAnnouncement,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      await refreshCatalog();
      setFeedback({ type: 'ok', text: 'Homepage banner settings updated.' });
    } else {
      setFeedback({ type: 'err', text: data.error || 'Failed to update banner.' });
    }
  };

  const selectedSectorObj = sectors.find((s) => s.slug === prodSector);

  return (
    <div className="min-h-[75vh] bg-[#F4F6F9] py-10 lg:py-14">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Admin Dashboard' }]} />

        {!token ? (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-lg p-6 sm:p-8 mt-6">
            <div className="flex items-center gap-2.5 text-[#092D62] mb-2">
              <Lock className="w-5 h-5 text-[#164E91]" aria-hidden="true" />
              <h1 className="text-xl font-bold">
                {authStatus?.needsSetup ? 'First-Run Admin Setup' : 'Admin Portal Sign In'}
              </h1>
            </div>
            <p className="text-sm text-[#526074]">
              {authStatus?.needsSetup
                ? 'Set a secure administrator password (minimum 8 characters) to claim admin access for managing enquiries and catalogue items.'
                : 'Sign in with your administrator passcode to manage customer enquiries, products, and banners.'}
            </p>

            {authError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-800"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="admin-password" className="block text-sm font-medium text-[#202938] mb-1.5">
                  {authStatus?.needsSetup ? 'Create Admin Password' : 'Admin Password'}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  minLength={authStatus?.needsSetup ? 8 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
                />
              </div>

              {authStatus?.needsSetup && (
                <div>
                  <label htmlFor="admin-confirm" className="block text-sm font-medium text-[#202938] mb-1.5">
                    Confirm Admin Password
                  </label>
                  <input
                    id="admin-confirm"
                    type="password"
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] disabled:opacity-60 transition-colors"
              >
                {authLoading
                  ? 'Verifying...'
                  : authStatus?.needsSetup
                  ? 'Save Password & Enter Dashboard'
                  : 'Sign In'}
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#092D62]">
                  Mansa Enterprises Admin Dashboard
                </h1>
                <p className="text-sm text-[#526074] mt-1">
                  Manage incoming customer enquiries, product catalogue entries, and homepage banners.
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-slate-300 bg-white text-sm font-semibold text-[#202938] hover:bg-slate-50 self-start sm:self-auto"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                Sign Out
              </button>
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-5 flex items-center gap-2 rounded-md px-4 py-3 text-sm border ${
                  feedback.type === 'ok'
                    ? 'bg-[#E8F6EF] border-[#168B58]/30 text-[#0F5C3A]'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                {feedback.type === 'ok' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            {/* Admin Section Tabs */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('enquiries')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                  activeTab === 'enquiries'
                    ? 'bg-[#092D62] text-white'
                    : 'bg-white border border-slate-200 text-[#202938] hover:bg-slate-50'
                }`}
              >
                <Inbox className="w-4 h-4" aria-hidden="true" />
                Customer Enquiries ({enquiries.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('products')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                  activeTab === 'products'
                    ? 'bg-[#092D62] text-white'
                    : 'bg-white border border-slate-200 text-[#202938] hover:bg-slate-50'
                }`}
              >
                <Package className="w-4 h-4" aria-hidden="true" />
                Add Product to Catalogue
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('banner')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                  activeTab === 'banner'
                    ? 'bg-[#092D62] text-white'
                    : 'bg-white border border-slate-200 text-[#202938] hover:bg-slate-50'
                }`}
              >
                <LayoutTemplate className="w-4 h-4" aria-hidden="true" />
                Homepage Banner
              </button>
            </div>

            {/* TAB 1: ENQUIRIES */}
            {activeTab === 'enquiries' && (
              <div className="mt-6 bg-white border border-slate-200 rounded-lg overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                  <h2 className="text-base font-bold text-[#092D62]">Recorded Quote & Contact Enquiries</h2>
                  <button
                    type="button"
                    onClick={() => token && loadEnquiries(token)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164E91] hover:text-[#092D62]"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingEnquiries ? 'animate-spin' : ''}`} aria-hidden="true" />
                    Refresh
                  </button>
                </div>

                {enquiries.length === 0 ? (
                  <div className="p-10 text-center text-sm text-[#526074]">
                    No customer enquiries have been submitted yet. New enquiries from Contact Us and Request a Quote
                    will appear here immediately.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#F4F6F9] border-b border-slate-200 text-xs text-[#526074]">
                        <tr>
                          <th className="py-3 px-4 font-semibold">Ref & Date</th>
                          <th className="py-3 px-4 font-semibold">Contact & Organisation</th>
                          <th className="py-3 px-4 font-semibold">Sector & Requirement</th>
                          <th className="py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {enquiries.map((enq) => (
                          <tr key={enq.id} className="align-top">
                            <td className="py-4 px-4 whitespace-nowrap">
                              <div className="font-mono text-xs font-semibold text-[#092D62] tabular-nums">
                                {enq.referenceCode}
                              </div>
                              <div className="text-xs text-[#526074] mt-0.5 tabular-nums">
                                {new Date(enq.createdAt).toLocaleDateString()}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="font-semibold text-[#092D62]">{enq.fullName}</div>
                              <div className="text-xs text-[#526074]">{enq.organization}</div>
                              <div className="text-xs text-[#164E91] mt-1 tabular-nums">
                                {enq.phone} · {enq.email}
                              </div>
                            </td>
                            <td className="py-4 px-4 max-w-md">
                              <div className="text-xs font-semibold text-[#202938]">
                                {enq.sector}
                                {enq.productCategory ? ` / ${enq.productCategory}` : ''}
                              </div>
                              {enq.productName && (
                                <div className="text-xs text-[#168B58] font-medium mt-0.5">
                                  Product: {enq.productName} {enq.quantity ? `(${enq.quantity})` : ''}
                                </div>
                              )}
                              <p className="text-xs text-[#526074] mt-1.5 leading-relaxed">{enq.message}</p>
                            </td>
                            <td className="py-4 px-4 whitespace-nowrap">
                              <label htmlFor={`status-${enq.id}`} className="sr-only">
                                Update status for {enq.referenceCode}
                              </label>
                              <select
                                id={`status-${enq.id}`}
                                value={enq.status}
                                onChange={(e) =>
                                  handleStatusUpdate(enq.id, e.target.value as EnquiryRecord['status'])
                                }
                                className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#092D62]"
                              >
                                <option value="new">New</option>
                                <option value="in_review">In Review</option>
                                <option value="quoted">Quoted</option>
                                <option value="closed">Closed</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: ADD PRODUCT */}
            {activeTab === 'products' && (
              <form
                onSubmit={handleAddProduct}
                className="mt-6 max-w-2xl bg-white border border-slate-200 rounded-lg p-6 space-y-4"
              >
                <h2 className="text-lg font-bold text-[#092D62]">Add New Product to Live Catalogue</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ap-sector" className="block text-sm font-medium text-[#202938] mb-1">
                      Target Sector
                    </label>
                    <select
                      id="ap-sector"
                      value={prodSector}
                      onChange={(e) => {
                        const slug = e.target.value;
                        setProdSector(slug);
                        const found = sectors.find((s) => s.slug === slug);
                        setProdSub(found?.subcategories[0]?.slug || '');
                      }}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {sectors.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="ap-sub" className="block text-sm font-medium text-[#202938] mb-1">
                      Subcategory
                    </label>
                    <select
                      id="ap-sub"
                      value={prodSub}
                      onChange={(e) => setProdSub(e.target.value)}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {(selectedSectorObj?.subcategories || []).map((sc) => (
                        <option key={sc.slug} value={sc.slug}>
                          {sc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="ap-name" className="block text-sm font-medium text-[#202938] mb-1">
                    Product Name *
                  </label>
                  <input
                    id="ap-name"
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    placeholder="e.g., Heavy-Duty Auditorium Chairs"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="ap-short" className="block text-sm font-medium text-[#202938] mb-1">
                    Short Description
                  </label>
                  <input
                    id="ap-short"
                    type="text"
                    value={prodShortDesc}
                    onChange={(e) => setProdShortDesc(e.target.value)}
                    placeholder="Brief 1-line summary for product cards"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="ap-desc" className="block text-sm font-medium text-[#202938] mb-1">
                    Detailed Description
                  </label>
                  <textarea
                    id="ap-desc"
                    rows={3}
                    value={prodDesc}
                    onChange={(e) => setProdDesc(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="ap-img" className="block text-sm font-medium text-[#202938] mb-1">
                    Image Path (optional, defaults to subcategory photo)
                  </label>
                  <input
                    id="ap-img"
                    type="text"
                    value={prodImg}
                    onChange={(e) => setProdImg(e.target.value)}
                    placeholder="/images/products/furniture/classroom-chairs.jpg"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91]"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  Add Product
                </button>
              </form>
            )}

            {/* TAB 3: BANNER */}
            {activeTab === 'banner' && (
              <form
                onSubmit={handleUpdateBanner}
                className="mt-6 max-w-2xl bg-white border border-slate-200 rounded-lg p-6 space-y-4"
              >
                <h2 className="text-lg font-bold text-[#092D62]">Homepage Hero Banner Copy</h2>
                <div>
                  <label htmlFor="bn-ann" className="block text-sm font-medium text-[#202938] mb-1">
                    Top Hero Kicker Line
                  </label>
                  <input
                    id="bn-ann"
                    type="text"
                    value={bannerAnnouncement}
                    onChange={(e) => setBannerAnnouncement(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="bn-head" className="block text-sm font-medium text-[#202938] mb-1">
                    Hero Headline *
                  </label>
                  <input
                    id="bn-head"
                    type="text"
                    required
                    value={bannerHeadline}
                    onChange={(e) => setBannerHeadline(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="bn-sub" className="block text-sm font-medium text-[#202938] mb-1">
                    Supporting Text *
                  </label>
                  <textarea
                    id="bn-sub"
                    rows={3}
                    required
                    value={bannerSupport}
                    onChange={(e) => setBannerSupport(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91]"
                >
                  Save Banner Changes
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
