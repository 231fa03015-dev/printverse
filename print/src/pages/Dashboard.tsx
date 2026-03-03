import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Activity, 
  Package, 
  Clock, 
  ArrowRight, 
  User, 
  Settings, 
  Bell, 
  Lock,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';
import AdminLayout from '../components/admin/AdminLayout';
import { usePrintVerseStore } from '../store/usePrintVerseStore';
import NewJobModal from '../components/admin/NewJobModal';
import JobDetailDrawer from '../components/admin/JobDetailDrawer';

const Dashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const { jobs } = usePrintVerseStore();
  const [isNewJobModalOpen, setIsNewJobModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  
  const activeJobs = jobs.filter(j => j.status === 'ACTIVE').length;
  const completedJobs = jobs.filter(j => j.status === 'COMPLETED').length;

  const stats = [
    { label: 'Active Jobs', value: activeJobs.toString(), icon: Activity, color: 'text-signal-red', link: '/production?status=active' },
    { label: 'Completed', value: completedJobs.toString(), icon: Package, color: 'text-emerald-500', link: '/production?status=completed' },
    { label: 'Uptime', value: '99.9%', icon: Clock, color: 'text-blue-500', link: '/analytics' }
  ];

  const recentActivity = jobs.slice(0, 8);

  const canCreateJob = profile?.role === 'ADMIN' || profile?.role === 'MANAGER';

  return (
    <AdminLayout terminalLabel="OPERATOR">
      <h1 className="font-sans font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-12">Dashboard.</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {stats.map((stat, i) => (
          <Link key={i} to={stat.link}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white brutalist-border rounded-[2.5rem] p-10 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group"
            >
              <div className="flex items-center justify-between mb-8">
                <div className={`p-4 bg-ink/5 rounded-2xl ${stat.color}`}>
                  <stat.icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 animate-pulse">Live Telemetry</span>
              </div>
              <p className="font-mono text-xs uppercase tracking-widest opacity-40 mb-2">{stat.label}</p>
              <p className="font-sans font-bold text-5xl tracking-tighter">{stat.value}</p>
            </motion.div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-8 bg-white brutalist-border rounded-[3rem] p-12 shadow-sm">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">Recent Activity</h2>
            <Link to="/production" className="font-mono text-[10px] uppercase tracking-widest text-signal-red hover:underline">View All Logs →</Link>
          </div>
          
          <div className="space-y-4">
            {recentActivity.map((job, i) => (
              <div 
                key={job.id} 
                onClick={() => setSelectedJobId(job.id)}
                className="flex items-center gap-6 p-6 bg-ink/5 rounded-2xl group hover:bg-ink hover:text-paper transition-all cursor-pointer"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-ink group-hover:bg-signal-red group-hover:text-white transition-colors">
                  <Package className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <p className="font-sans font-bold uppercase tracking-tight">Job #{job.id}</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest opacity-40 group-hover:opacity-60">
                    {job.type} · {job.specs} · {job.status}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-widest opacity-40 group-hover:opacity-60">2h ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Operator Profile */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-ink text-paper rounded-[3rem] p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-signal-red rounded-full flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <div>
                <p className="font-sans font-bold uppercase tracking-tight">{profile?.name || 'Operator'}</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-signal-red">ID: {user?.uid.slice(0, 8)}</p>
              </div>
            </div>
            
            <div className="space-y-4 pt-8 border-t border-paper/10">
              <Link to="/settings" className="w-full flex items-center justify-between p-4 bg-paper/5 rounded-xl hover:bg-signal-red transition-all group">
                <span className="font-mono text-[10px] uppercase tracking-widest">Settings</span>
                <Settings className="w-4 h-4 group-hover:rotate-90 transition-transform" />
              </Link>
              <button className="w-full flex items-center justify-between p-4 bg-paper/5 rounded-xl hover:bg-signal-red transition-all group">
                <span className="font-mono text-[10px] uppercase tracking-widest">Notifications</span>
                <Bell className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white brutalist-border rounded-[3rem] p-12">
            <h3 className="font-mono text-[10px] uppercase tracking-widest opacity-40 mb-8">Quick Actions</h3>
            <div className="space-y-4">
              <button 
                disabled={!canCreateJob}
                onClick={() => setIsNewJobModalOpen(true)}
                className={`w-full flex items-center justify-between p-4 rounded-xl transition-all group ${canCreateJob ? 'bg-signal-red text-white hover:bg-ink' : 'bg-ink/5 text-ink/40 cursor-not-allowed'}`}
              >
                <span className="font-sans font-bold uppercase tracking-tight flex items-center gap-2">
                  {!canCreateJob && <Lock className="w-3 h-3" />}
                  New Job
                </span>
                <Plus className="w-4 h-4" />
              </button>
              <Link to="/production" className="w-full flex items-center justify-between p-4 bg-ink text-white rounded-xl hover:bg-signal-red transition-all group">
                <span className="font-sans font-bold uppercase tracking-tight">Print Queue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <NewJobModal isOpen={isNewJobModalOpen} onClose={() => setIsNewJobModalOpen(false)} />
      <JobDetailDrawer jobId={selectedJobId} onClose={() => setSelectedJobId(null)} />
    </AdminLayout>
  );
};

export default Dashboard;
