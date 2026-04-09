import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import { 
  Users, 
  FileCode, 
  Activity, 
  ShieldCheck, 
  Trash2, 
  RefreshCcw,
  ArrowLeft
} from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const { data: stats, isLoading, refetch } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const response = await api.get('/admin/stats');
      return response.data;
    }
  });

  const cards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'text-primary' },
    { label: 'Total Projects', value: stats?.totalProjects || 0, icon: FileCode, color: 'text-secondary' },
    { label: 'Total Scans', value: stats?.totalScans || 0, icon: Activity, color: 'text-accent' },
    { label: 'System Health', value: 'Operational', icon: ShieldCheck, color: 'text-emerald-400' },
  ];

  if (isLoading) return <div className="p-20 text-center animate-pulse">Loading admin metrics...</div>;

  return (
    <div className="space-y-10 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold font-outfit">Admin Control Panel</h1>
          <p className="text-text-muted mt-2">Oversee system activity and resources.</p>
        </div>
        <button 
          onClick={() => refetch()}
          className="btn-secondary flex items-center gap-2"
        >
          <RefreshCcw className="w-4 h-4" />
          Refresh Stats
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <motion.div 
            key={card.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-8 rounded-[32px] border border-[#ffffff08] hover-glow group"
          >
            <div className={`w-12 h-12 rounded-2xl bg-[#ffffff05] flex-center ${card.color} mb-6 border border-[#ffffff08]`}>
              <card.icon className="w-6 h-6" />
            </div>
            <p className="text-text-muted text-sm font-medium uppercase tracking-wider">{card.label}</p>
            <p className="text-4xl font-bold mt-2 font-outfit">{card.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* System Logs Placeholder */}
        <section className="glass p-8 rounded-[40px] border border-[#ffffff08] space-y-6">
          <h2 className="text-2xl font-bold font-outfit">Maintenance Tools</h2>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-[#ffffff03] hover:bg-[#ffffff08] transition-colors border border-[#ffffff05]">
              <div className="flex items-center gap-3">
                <Trash2 className="w-5 h-5 text-danger" />
                <div className="text-left">
                  <p className="font-bold">Clear System Cache</p>
                  <p className="text-xs text-text-dim">Remove temporary files and analysis artifacts.</p>
                </div>
              </div>
              <Activity className="w-4 h-4 text-text-dim" />
            </button>

            <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-[#ffffff03] hover:bg-[#ffffff08] transition-colors border border-[#ffffff05]">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <p className="font-bold">User Management</p>
                  <p className="text-xs text-text-dim">Assign roles and manage subscriptions.</p>
                </div>
              </div>
              <ArrowLeft className="w-4 h-4 rotate-180 text-text-dim" />
            </button>
          </div>
        </section>

        <section className="glass p-8 rounded-[40px] border border-[#ffffff08] space-y-6">
          <h2 className="text-2xl font-bold font-outfit">Security Alerts</h2>
          <div className="p-10 text-center space-y-4">
             <ShieldCheck className="w-16 h-16 text-emerald-400 mx-auto opacity-20" />
             <p className="text-text-muted">No critical security events recorded in the last 24 hours.</p>
             <div className="flex justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] uppercase font-bold tracking-widest">System Guard Active</span>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
