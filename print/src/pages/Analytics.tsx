/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  DollarSign, 
  Clock, 
  CheckCircle2,
  Download,
  Calendar
} from 'lucide-react';
import AdminLayout from '../components/admin/AdminLayout';
import { usePrintVerseStore } from '../store/usePrintVerseStore';
import { useAuth } from '../context/AuthContext';

const Analytics: React.FC = () => {
  const { analytics, jobs } = usePrintVerseStore();
  const { profile } = useAuth();
  const [activeTab, setActiveTab] = useState('OVERVIEW');

  const COLORS = ['#E63B2E', '#111111', '#888888', '#E0DDD7', '#F59E0B', '#3B82F6'];

  const canViewRevenue = profile?.role === 'ADMIN' || profile?.role === 'MANAGER';

  const kpis = [
    { label: 'Total Jobs', value: jobs.length.toString(), trend: '+12%', positive: true, icon: Activity },
    { label: 'Completion Rate', value: '94.2%', trend: '+2.4%', positive: true, icon: CheckCircle2 },
    { label: 'Avg Turnaround', value: '4.2h', trend: '-0.5h', positive: true, icon: Clock },
    { label: 'Revenue', value: '$14,100', trend: '+8.5%', positive: true, icon: DollarSign, restricted: !canViewRevenue },
  ];

  return (
    <AdminLayout terminalLabel="ANALYTICS">
      <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-8">
        <h1 className="font-sans font-bold text-5xl md:text-7xl uppercase tracking-tighter">Analytics.</h1>
        <div className="flex bg-ink/5 p-1 rounded-full brutalist-border">
          <button className="px-6 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest bg-ink text-white">This Month</button>
          <button className="px-6 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest text-ink/40 hover:text-ink transition-colors">This Quarter</button>
          <button className="px-6 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest text-ink/40 hover:text-ink transition-colors">This Year</button>
          <button className="px-6 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest text-ink/40 hover:text-ink transition-colors flex items-center gap-2">
            <Calendar className="w-3 h-3" /> Custom
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-8 border-b border-ink/10 mb-12 overflow-x-auto pb-4">
        {['OVERVIEW', 'PRODUCTION', 'REVENUE', 'OPERATORS', 'INVENTORY'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-4 font-sans font-bold text-[10px] tracking-widest transition-all relative whitespace-nowrap ${activeTab === tab ? 'text-signal-red' : 'text-ink/40 hover:text-ink'}`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-signal-red" />
            )}
          </button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {kpis.map((kpi, i) => (
          <div key={i} className="bg-white brutalist-border rounded-[2.5rem] p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 bg-ink/5 rounded-xl text-ink">
                <kpi.icon className="w-5 h-5" />
              </div>
              {kpi.restricted ? (
                <div className="px-3 py-1 bg-ink/5 rounded-full font-mono text-[9px] uppercase tracking-widest text-ink/40 flex items-center gap-1">
                  Restricted
                </div>
              ) : (
                <div className={`flex items-center gap-1 font-mono text-[10px] font-bold ${kpi.positive ? 'text-emerald-500' : 'text-red-600'}`}>
                  {kpi.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {kpi.trend}
                </div>
              )}
            </div>
            <p className="font-mono text-[10px] uppercase tracking-widest opacity-40 mb-2">{kpi.label}</p>
            <p className="font-sans font-bold text-4xl tracking-tighter">{kpi.restricted ? '—' : kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Daily Job Volume */}
        <div className="lg:col-span-8 bg-white brutalist-border rounded-[3rem] p-12 shadow-sm">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">Daily Job Volume</h2>
            <button className="p-2 hover:bg-ink/5 rounded-lg transition-all">
              <Download className="w-4 h-4 text-ink/40" />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.dailyJobs}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E63B2E" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#E63B2E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0DDD7" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#888888', fontSize: 10, fontFamily: 'Space Mono' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#888888', fontSize: 10, fontFamily: 'Space Mono' }} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111111', border: 'none', borderRadius: '12px', color: '#FFFFFF' }}
                  itemStyle={{ color: '#E63B2E', fontFamily: 'Space Mono', fontSize: '10px' }}
                  labelStyle={{ fontFamily: 'Space Grotesk', fontWeight: 'bold', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="count" stroke="#E63B2E" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue by Service */}
        <div className="lg:col-span-4 bg-white brutalist-border rounded-[3rem] p-12 shadow-sm">
          <h2 className="font-sans font-bold text-2xl uppercase tracking-tight mb-12">Jobs by Type</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analytics.revenueByService}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {analytics.revenueByService.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111111', border: 'none', borderRadius: '12px', color: '#FFFFFF' }}
                  itemStyle={{ fontFamily: 'Space Mono', fontSize: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 space-y-2">
            {analytics.revenueByService.map((entry, index) => (
              <div key={entry.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="font-mono text-[10px] uppercase tracking-widest opacity-40">{entry.name}</span>
                </div>
                <span className="font-mono text-[10px] font-bold">{(entry.value / 14100 * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Operator Performance */}
      <div className="bg-white brutalist-border rounded-[3rem] p-12 shadow-sm overflow-hidden">
        <h2 className="font-sans font-bold text-2xl uppercase tracking-tight mb-12">Operator Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-ink/5">
                <th className="pb-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Operator</th>
                <th className="pb-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Jobs Completed</th>
                <th className="pb-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Avg Turnaround</th>
                <th className="pb-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Failure Rate</th>
                <th className="pb-8 font-mono text-[10px] uppercase tracking-widest opacity-40 text-right">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {analytics.operatorPerformance.map((op, i) => (
                <tr key={i} className="group hover:bg-ink/5 transition-colors">
                  <td className="py-8">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-signal-red rounded-full flex items-center justify-center text-white font-bold text-xs">
                        {op.name.charAt(0)}
                      </div>
                      <span className="font-sans font-bold text-sm uppercase tracking-tight">{op.name}</span>
                    </div>
                  </td>
                  <td className="py-8 font-mono text-sm font-bold">{op.completed}</td>
                  <td className="py-8 font-mono text-sm">{op.turnaround}</td>
                  <td className="py-8 font-mono text-sm text-red-600">{op.failure}</td>
                  <td className="py-8 text-right">
                    <TrendingUp className="w-4 h-4 text-emerald-500 ml-auto" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Analytics;
