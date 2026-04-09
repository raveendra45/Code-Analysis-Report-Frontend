import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/client';
import { 
  Play, 
  History, 
  Info, 
  Trash2, 
  ExternalLink, 
  CheckCircle2, 
  XCircle, 
  Clock,
  ArrowLeft
} from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const queryClient = useQueryClient();

  const { data: project } = useQuery({
    queryKey: ['project', projectId],
    queryFn: async () => {
      const response = await api.get(`/projects/${projectId}`);
      return response.data;
    }
  });

  const { data: scans } = useQuery({
    queryKey: ['scans', projectId],
    queryFn: async () => {
      const response = await api.get(`/scans/project/${projectId}`);
      return response.data.content;
    },
    refetchInterval: (query) => {
      // Poll if any scan is RUNNING or PENDING
      const data = query.state.data as any[];
      return data?.some((s: any) => s.status === 'RUNNING' || s.status === 'PENDING') ? 3000 : false;
    }
  });

  const triggerScanMutation = useMutation({
    mutationFn: async () => {
      return api.post(`/scans/${projectId}/trigger`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scans', projectId] });
    }
  });

  if (!project) return <div className="p-20 text-center animate-pulse">Loading project details...</div>;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4 text-text-dim hover:text-white transition-colors cursor-pointer w-fit" onClick={() => window.history.back()}>
        <ArrowLeft className="w-5 h-5" />
        <span className="font-semibold text-sm">Back to Projects</span>
      </div>

      <div className="flex justify-between items-start">
        <div className="flex gap-6 items-center">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#ffffff08] to-transparent border border-[#ffffff10] flex-center">
            <Info className="w-10 h-10 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-bold font-outfit">{project?.name}</h1>
            <div className="flex gap-4 mt-3">
              <span className="badge badge-info uppercase">Java {project?.javaVersion || '17'}</span>
              <span className="badge badge-accent uppercase">{project?.sourceType}</span>
              {project?.sourceUrl && (
                <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-text-muted hover:text-white transition-colors">
                   <ExternalLink className="w-3.5 h-3.5" />
                   GitHub Repository
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-3">
           <button 
             onClick={() => triggerScanMutation.mutate()}
             disabled={triggerScanMutation.isPending}
             className="btn-primary"
           >
             <Play className="w-4 h-4 fill-current" />
             <span>{triggerScanMutation.isPending ? 'Queuing...' : 'Trigger Scan'}</span>
           </button>
           <button className="btn-secondary text-danger">
              <Trash2 className="w-4 h-4" />
           </button>
        </div>
      </div>

      {/* Scans History */}
      <section className="mt-12 space-y-6">
        <div className="flex items-center gap-2">
          <History className="w-6 h-6 text-text-dim" />
          <h2 className="text-2xl font-bold font-outfit">Scan History</h2>
        </div>

        <div className="glass overflow-hidden rounded-[32px] border border-[#ffffff08]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#ffffff03] border-b border-[#ffffff05]">
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-text-dim">ID / Date</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-text-dim">Status</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-text-dim">Findings</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-text-dim">Score</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-text-dim">Action</th>
              </tr>
            </thead>
            <tbody>
              {scans?.map((scan: any, i: number) => (
                <motion.tr 
                  key={scan.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-[#ffffff03] hover:bg-[#ffffff02] transition-colors group"
                >
                  <td className="px-8 py-6">
                    <p className="font-bold text-sm text-white">#{scan.id.split('-')[0]}</p>
                    <p className="text-xs text-text-dim mt-0.5">{new Date(scan.startedAt || scan.createdAt).toLocaleString()}</p>
                  </td>
                  <td className="px-8 py-6">
                    {scan.status === 'COMPLETED' && (
                      <div className="flex items-center gap-2 text-accent">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-xs font-bold">COMPLETED</span>
                      </div>
                    )}
                    {scan.status === 'FAILED' && (
                       <div className="flex items-center gap-2 text-danger">
                         <XCircle className="w-4 h-4" />
                         <span className="text-xs font-bold">FAILED</span>
                       </div>
                    )}
                    {scan.status === 'RUNNING' && (
                       <div className="flex items-center gap-2 text-primary">
                         <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                         <span className="text-xs font-bold">ANALYZING</span>
                       </div>
                    )}
                    {scan.status === 'PENDING' && (
                       <div className="flex items-center gap-2 text-text-dim">
                         <Clock className="w-4 h-4" />
                         <span className="text-xs font-bold">QUEUED</span>
                       </div>
                    )}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex gap-3">
                      <div className="text-center">
                         <p className="text-xs font-bold text-danger">{scan.criticalIssues || 0}</p>
                         <p className="text-[10px] text-text-dim uppercase font-medium">Crit</p>
                      </div>
                      <div className="text-center">
                         <p className="text-xs font-bold text-warning">{scan.highIssues || 0}</p>
                         <p className="text-[10px] text-text-dim uppercase font-medium">High</p>
                      </div>
                      <div className="text-center">
                         <p className="text-xs font-bold text-info">{scan.mediumIssues || 0}</p>
                         <p className="text-[10px] text-text-dim uppercase font-medium">Med</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                     <span className="text-lg font-bold font-outfit">{scan.overallScore === -1 ? '—' : scan.overallScore}</span>
                  </td>
                  <td className="px-8 py-6">
                    <Link 
                      to={`/scans/${scan.id}`}
                      className="text-primary hover:text-white font-bold text-sm transition-colors opacity-0 group-hover:opacity-100"
                    >
                      View Report →
                    </Link>
                  </td>
                </motion.tr>
              ))}
              
              {(!scans || scans.length === 0) && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-text-dim">
                    No scans found for this project. Trigger your first scan above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetails;
