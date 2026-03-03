/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Eye, 
  Edit2, 
  CheckCircle2,
  Clock,
  AlertCircle,
  ChevronRight,
  User
} from 'lucide-react';
import AdminLayout from '../components/admin/AdminLayout';
import { usePrintVerseStore } from '../store/usePrintVerseStore';
import { useAuth } from '../context/AuthContext';
import JobDetailDrawer from '../components/admin/JobDetailDrawer';

const Production: React.FC = () => {
  const [searchParams] = useSearchParams();
  const statusFilter = searchParams.get('status')?.toUpperCase() || 'ALL';
  const { jobs, updateJobStatus } = usePrintVerseStore();
  const { profile } = useAuth();
  
  const [activeTab, setActiveTab] = useState(statusFilter);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  const filteredJobs = jobs.filter(job => {
    const matchesStatus = activeTab === 'ALL' || job.status === activeTab;
    const matchesSearch = job.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         job.client.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'text-emerald-500 bg-emerald-500/10';
      case 'ACTIVE': return 'text-signal-red bg-signal-red/10';
      case 'QUEUED': return 'text-blue-500 bg-blue-500/10';
      case 'FAILED': return 'text-red-600 bg-red-600/10';
      default: return 'text-ink/40 bg-ink/5';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case '3D PRINT': return 'bg-teal-500/10 text-teal-600';
      case 'DOCUMENT': return 'bg-blue-500/10 text-blue-600';
      case 'POSTER': return 'bg-purple-500/10 text-purple-600';
      case 'BANNER': return 'bg-orange-500/10 text-orange-600';
      case 'PLOT': return 'bg-emerald-500/10 text-emerald-600';
      case 'GIFT CARD': return 'bg-pink-500/10 text-pink-600';
      default: return 'bg-ink/5 text-ink/60';
    }
  };

  const canEdit = profile?.role === 'ADMIN' || profile?.role === 'MANAGER';

  return (
    <AdminLayout terminalLabel="PRODUCTION">
      <h1 className="font-sans font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-12">Production.</h1>

      {/* Tabs */}
      <div className="flex gap-8 border-b border-ink/10 mb-12">
        {['ALL', 'ACTIVE', 'QUEUED', 'COMPLETED', 'FAILED'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-4 font-sans font-bold text-xs tracking-widest transition-all relative ${activeTab === tab ? 'text-signal-red' : 'text-ink/40 hover:text-ink'}`}
          >
            {tab === 'ALL' ? 'ALL JOBS' : tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-signal-red" />
            )}
          </button>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
          <input 
            type="text"
            placeholder="Search by Job ID, client, type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white brutalist-border rounded-xl pl-12 pr-4 py-4 font-mono text-xs outline-none focus:border-signal-red transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-6 py-4 bg-white brutalist-border rounded-xl font-mono text-xs uppercase tracking-widest hover:bg-ink hover:text-white transition-all">
          <Filter className="w-4 h-4" /> Filters
        </button>
      </div>

      {/* Table */}
      <div className="bg-white brutalist-border rounded-[3rem] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-ink/5">
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Job ID</th>
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Client</th>
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Type</th>
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Specs</th>
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Status</th>
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Timeline</th>
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {filteredJobs.map((job) => (
                <tr key={job.id} className="group hover:bg-ink/5 transition-colors">
                  <td className="p-8 font-mono text-xs font-bold text-signal-red">#{job.id}</td>
                  <td className="p-8 font-sans font-bold text-sm uppercase tracking-tight">{job.client}</td>
                  <td className="p-8">
                    <span className={`px-3 py-1 rounded-full font-mono text-[9px] font-bold uppercase tracking-widest ${getTypeColor(job.type)}`}>
                      {job.type}
                    </span>
                  </td>
                  <td className="p-8 font-mono text-[10px] text-ink/40 uppercase tracking-wider max-w-[200px] truncate">
                    {job.specs}
                  </td>
                  <td className="p-8">
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full w-fit font-mono text-[9px] font-bold uppercase tracking-widest ${getStatusColor(job.status)}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${job.status === 'ACTIVE' ? 'animate-pulse bg-signal-red' : 'bg-current'}`} />
                      {job.status}
                    </div>
                  </td>
                  <td className="p-8">
                    <div className="w-32 h-1 bg-ink/5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 ${job.status === 'FAILED' ? 'bg-red-600' : 'bg-signal-red'}`} 
                        style={{ width: `${job.progress}%` }} 
                      />
                    </div>
                  </td>
                  <td className="p-8 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => setSelectedJobId(job.id)}
                        className="p-2 hover:bg-ink hover:text-white rounded-lg transition-all"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {canEdit && (
                        <button className="p-2 hover:bg-ink hover:text-white rounded-lg transition-all">
                          <Edit2 className="w-4 h-4" />
                        </button>
                      )}
                      <button className="p-2 hover:bg-ink hover:text-white rounded-lg transition-all">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <JobDetailDrawer jobId={selectedJobId} onClose={() => setSelectedJobId(null)} />
    </AdminLayout>
  );
};

export default Production;
