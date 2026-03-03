/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  DollarSign, 
  Bell, 
  Palette, 
  Link2, 
  ShieldCheck,
  Save,
  Plus,
  Trash2,
  Lock,
  Edit2,
  Download
} from 'lucide-react';
import AdminLayout from '../components/admin/AdminLayout';
import { useAuth } from '../context/AuthContext';
import { usePrintVerseStore } from '../store/usePrintVerseStore';

const Settings: React.FC = () => {
  const { profile } = useAuth();
  const { users } = usePrintVerseStore();
  const [activeTab, setActiveTab] = useState('ORGANISATION');

  const isAdmin = profile?.role === 'ADMIN';

  const tabs = [
    { id: 'ORGANISATION', icon: Building2, label: 'Organisation' },
    { id: 'USERS', icon: Users, label: 'Users' },
    { id: 'SERVICES', icon: DollarSign, label: 'Services & Pricing' },
    { id: 'NOTIFICATIONS', icon: Bell, label: 'Notifications' },
    { id: 'APPEARANCE', icon: Palette, label: 'Appearance' },
    { id: 'INTEGRATIONS', icon: Link2, label: 'Integrations' },
    { id: 'AUDIT', icon: ShieldCheck, label: 'Audit Log' },
  ];

  return (
    <AdminLayout terminalLabel="SYSTEM">
      <h1 className="font-sans font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-12">Settings.</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          {tabs.map((tab) => {
            const isRestricted = !isAdmin && ['USERS', 'SERVICES', 'INTEGRATIONS', 'AUDIT'].includes(tab.id);
            return (
              <button
                key={tab.id}
                onClick={() => !isRestricted && setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between p-4 rounded-xl transition-all group ${activeTab === tab.id ? 'bg-ink text-white' : isRestricted ? 'opacity-40 cursor-not-allowed' : 'hover:bg-ink/5 text-ink/60 hover:text-ink'}`}
              >
                <div className="flex items-center gap-3">
                  <tab.icon className="w-4 h-4" />
                  <span className="font-mono text-[10px] uppercase tracking-widest font-bold">{tab.label}</span>
                </div>
                {isRestricted && <Lock className="w-3 h-3" />}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="lg:col-span-9 bg-white brutalist-border rounded-[3rem] p-12 shadow-sm">
          {activeTab === 'ORGANISATION' && (
            <div className="space-y-12">
              <div className="flex items-center justify-between">
                <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">Organisation Details</h2>
                <button className="flex items-center gap-2 px-6 py-3 bg-signal-red text-white rounded-xl font-mono text-xs uppercase tracking-widest hover:bg-ink transition-all">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Company Name</label>
                  <input type="text" defaultValue="PrintVerse ZW" className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Support Email</label>
                  <input type="email" defaultValue="support@printverse.co.zw" className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Phone Number</label>
                  <input type="text" defaultValue="+263 77 123 4567" className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Address</label>
                  <input type="text" defaultValue="Harare, Zimbabwe" className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'USERS' && (
            <div className="space-y-12">
              <div className="flex items-center justify-between">
                <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">User Management</h2>
                <button className="flex items-center gap-2 px-6 py-3 bg-signal-red text-white rounded-xl font-mono text-xs uppercase tracking-widest hover:bg-ink transition-all">
                  <Plus className="w-4 h-4" /> Invite User
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-ink/5">
                      <th className="pb-8 font-mono text-[10px] uppercase tracking-widest opacity-40">User</th>
                      <th className="pb-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Role</th>
                      <th className="pb-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Status</th>
                      <th className="pb-8 font-mono text-[10px] uppercase tracking-widest opacity-40 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/5">
                    {users.map((u) => (
                      <tr key={u.id} className="group hover:bg-ink/5 transition-colors">
                        <td className="py-8">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-signal-red rounded-full flex items-center justify-center text-white font-bold text-xs">
                              {u.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-sans font-bold text-sm uppercase tracking-tight">{u.name}</p>
                              <p className="font-mono text-[10px] opacity-40">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-8">
                          <span className="px-3 py-1 bg-ink/5 rounded-full font-mono text-[9px] font-bold uppercase tracking-widest">
                            {u.role}
                          </span>
                        </td>
                        <td className="py-8">
                          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full font-mono text-[9px] font-bold uppercase tracking-widest">
                            ACTIVE
                          </span>
                        </td>
                        <td className="py-8 text-right">
                          <button className="p-2 hover:bg-red-600 hover:text-white rounded-lg transition-all">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'SERVICES' && (
            <div className="space-y-12">
              <div className="flex items-center justify-between">
                <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">Services & Pricing</h2>
                <button className="flex items-center gap-2 px-6 py-3 bg-signal-red text-white rounded-xl font-mono text-xs uppercase tracking-widest hover:bg-ink transition-all">
                  <Plus className="w-4 h-4" /> Add Service
                </button>
              </div>

              <div className="space-y-6">
                {[
                  { name: '3D Printing (PLA)', base: '$5.00 setup + $0.15/g', unit: 'gram' },
                  { name: 'Document Printing (A4 BW)', base: '$0.10/page', unit: 'page' },
                  { name: 'Poster Printing (A1)', base: '$15.00/unit', unit: 'unit' },
                  { name: 'Banner Printing (Vinyl)', base: '$25.00/sqm', unit: 'sqm' },
                ].map((service, i) => (
                  <div key={i} className="flex items-center justify-between p-6 bg-ink/5 rounded-2xl group hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-ink/5">
                    <div>
                      <p className="font-sans font-bold uppercase tracking-tight">{service.name}</p>
                      <p className="font-mono text-[10px] opacity-40 uppercase tracking-widest">Base Rate: {service.base}</p>
                    </div>
                    <button className="p-2 hover:bg-ink hover:text-white rounded-lg transition-all">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'APPEARANCE' && (
            <div className="space-y-12">
              <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">Appearance Settings</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Primary Accent Colour</label>
                  <div className="flex gap-4">
                    {['#E63B2E', '#3B82F6', '#22C55E', '#F59E0B', '#111111'].map(color => (
                      <button 
                        key={color}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${color === '#E63B2E' ? 'border-ink scale-110' : 'border-transparent hover:scale-105'}`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Interface Mode</label>
                  <div className="flex bg-ink/5 p-1 rounded-xl w-fit">
                    <button className="px-6 py-2 bg-white rounded-lg font-mono text-[10px] uppercase tracking-widest shadow-sm">Light</button>
                    <button className="px-6 py-2 rounded-lg font-mono text-[10px] uppercase tracking-widest opacity-40">Dark</button>
                    <button className="px-6 py-2 rounded-lg font-mono text-[10px] uppercase tracking-widest opacity-40">System</button>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'NOTIFICATIONS' && (
            <div className="space-y-12">
              <div className="flex items-center justify-between">
                <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">Notification Preferences</h2>
                <button className="flex items-center gap-2 px-6 py-3 bg-signal-red text-white rounded-xl font-mono text-xs uppercase tracking-widest hover:bg-ink transition-all">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>

              <div className="space-y-6">
                {[
                  { label: 'Job Created', desc: 'Notify when a new job is added to the system' },
                  { label: 'Status Changed', desc: 'Notify when a job status is updated' },
                  { label: 'Job Completed', desc: 'Notify when a job is marked as completed' },
                  { label: 'Low Stock Alert', desc: 'Notify when inventory items fall below threshold' },
                  { label: 'System Error', desc: 'Notify on critical system failures' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-6 bg-ink/5 rounded-2xl">
                    <div>
                      <p className="font-sans font-bold uppercase tracking-tight">{item.label}</p>
                      <p className="font-mono text-[10px] opacity-40 uppercase tracking-widest">{item.desc}</p>
                    </div>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-ink/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-signal-red"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'INTEGRATIONS' && (
            <div className="space-y-12">
              <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">Integrations</h2>
              <div className="space-y-6">
                {[
                  { name: 'Google Workspace', desc: 'Sync calendars and documents', connected: true },
                  { name: 'Slack', desc: 'Send production alerts to channels', connected: false },
                  { name: 'Stripe', desc: 'Handle payments and invoicing', connected: true },
                  { name: 'WhatsApp Business', desc: 'Automated client updates', connected: false },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-6 bg-ink/5 rounded-2xl">
                    <div>
                      <p className="font-sans font-bold uppercase tracking-tight">{item.name}</p>
                      <p className="font-mono text-[10px] opacity-40 uppercase tracking-widest">{item.desc}</p>
                    </div>
                    <button className={`px-6 py-2 rounded-lg font-mono text-[10px] uppercase tracking-widest transition-all ${item.connected ? 'bg-emerald-500/10 text-emerald-500' : 'bg-ink text-white hover:bg-signal-red'}`}>
                      {item.connected ? 'Connected' : 'Connect'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'AUDIT' && (
            <div className="space-y-12">
              <div className="flex items-center justify-between">
                <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">Audit Log</h2>
                <button className="flex items-center gap-2 px-6 py-3 bg-ink text-white rounded-xl font-mono text-xs uppercase tracking-widest hover:bg-signal-red transition-all">
                  <Download className="w-4 h-4" /> Export CSV
                </button>
              </div>

              <div className="space-y-4">
                {[
                  { user: 'Admin User', action: 'Updated pricing for 3D Printing', time: '10 mins ago' },
                  { user: 'Austin Mabikao', action: 'Completed Job #ORD-2026-882', time: '2 hours ago' },
                  { user: 'Manager User', action: 'Added 10kg PLA Filament', time: '5 hours ago' },
                  { user: 'Admin User', action: 'Invited new user: Jane Doe', time: '1 day ago' },
                ].map((log, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border-b border-ink/5 font-mono text-[10px] uppercase tracking-widest">
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-signal-red">{log.user}</span>
                      <span className="opacity-60">{log.action}</span>
                    </div>
                    <span className="opacity-40">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Settings;
