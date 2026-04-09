import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
import { 
  FileCode, 
  Search, 
  Activity, 
  ShieldAlert, 
  Clock, 
  ArrowUpRight,
  Plus
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  // Fetch stats and recent activity
  const { data: stats } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const projects = await api.get('/projects');
      const sub = await api.get('/subscriptions/me');
      
      return {
        totalProjects: projects.data.totalElements,
        activeScans: 0, // Backend doesn't exposure global active scans easily yet
        securityScore: 88,
        unsolvedIssues: 12
      };
    }
  });

  const { data: recentProjects } = useQuery({
    queryKey: ['recent-projects'],
    queryFn: async () => {
      const response = await api.get('/projects?size=4');
      return response.data.content;
    }
  });

  const statCards = [
    { label: 'Total Projects', value: stats?.totalProjects || 0, icon: FileCode, color: 'text-primary' },
    { label: 'Security Score', value: `${stats?.securityScore || 0}%`, icon: ShieldAlert, color: 'text-accent' },
    { label: 'Open Issues', value: stats?.unsolvedIssues || 0, icon: Activity, color: 'text-danger' },
    { label: 'Active Scans', value: stats?.activeScans || 0, icon: Clock, color: 'text-info' },
  ];

  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold font-outfit">Dashboard</h1>
          <p className="text-text-muted mt-2">Welcome back! Here's what's happening with your codebases.</p>
        </div>
        <Link to="/projects/new" className="btn-primary">
          <Plus className="w-5 h-5" />
          <span>Upload Project</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-[24px] hover-glow group border border-[#ffffff08]"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl bg-[#ffffff05] ${stat.color} border border-[#ffffff10]`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-text-dim group-hover:text-white transition-colors" />
            </div>
            <p className="text-text-muted text-sm font-medium">{stat.label}</p>
            <p className="text-3xl font-bold mt-1 font-outfit">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Projects Section */}
      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold font-outfit">Recent Projects</h2>
          <Link to="/projects" className="text-sm font-semibold text-primary hover:text-white transition-colors">
            View All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {recentProjects?.map((project: any, i: number) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="glass p-6 rounded-[28px] border border-[#ffffff08] hover:bg-[#ffffff05] transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                 <Link to={`/projects/${project.id}`} className="p-2 rounded-lg bg-primary text-white shadow-glow">
                    <Search className="w-4 h-4" />
                 </Link>
              </div>

              <div className="flex gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ffffff10] to-transparent flex-center border border-[#ffffff08]">
                  <FileCode className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{project.name}</h3>
                  <div className="flex gap-4 mt-2">
                    <span className="badge badge-info uppercase">Java {project.javaVersion || '17'}</span>
                    <span className="badge badge-accent uppercase">{project.sourceType}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#ffffff05] pt-6">
                <div className="flex items-center gap-2 text-text-muted text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Created {new Date(project.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full bg-[#ffffff10] border-2 border-[#0a0b10] flex-center">
                      <div className="w-1 h-1 rounded-full bg-text-dim" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {(!recentProjects || recentProjects.length === 0) && (
            <div className="lg:col-span-2 glass p-12 rounded-[32px] text-center border-dashed border-[#ffffff15]">
               <FileCode className="w-12 h-12 text-text-dim mx-auto mb-4" />
               <h3 className="text-xl font-bold">No projects yet</h3>
               <p className="text-text-muted mt-2 mb-6">Connect a GitHub repository or upload a ZIP to get started.</p>
               <Link to="/projects/new" className="btn-primary">Connect First Project</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
