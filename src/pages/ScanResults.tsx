import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
import { 
  ShieldAlert, 
  ChevronRight, 
  FileCode, 
  Download, 
  ArrowLeft,
  CheckCircle,
  Terminal
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

const ScanResults = () => {
  const { scanId } = useParams();
  const navigate = useNavigate();
  const [selectedIssueId, setSelectedIssueId] = React.useState<string | null>(null);

  const { data: scan } = useQuery({
    queryKey: ['scan', scanId],
    queryFn: async () => (await api.get(`/scans/${scanId}`)).data
  });

  const { data: issues } = useQuery({
    queryKey: ['scan-issues', scanId],
    queryFn: async () => {
      const response = await api.get(`/issues/scan/${scanId}`);
      return response.data;
    },
    enabled: !!scan
  });

  const selectedIssue = issues?.find((i: any) => i.id === selectedIssueId) || issues?.[0];

  const getSeverityColor = (sev: string) => {
    switch (sev) {
      case 'CRITICAL': return 'text-danger border-danger/20 bg-danger/5';
      case 'HIGH': return 'text-warning border-warning/20 bg-warning/5';
      case 'MEDIUM': return 'text-info border-info/20 bg-info/5';
      case 'LOW': return 'text-accent border-accent/20 bg-accent/5';
      default: return 'text-text-muted border-[#ffffff10]';
    }
  };

  if (!scan) return <div className="p-20 text-center animate-pulse">Loading analysis report...</div>;

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-6">
      {/* Header Stat Bar */}
      <div className="flex items-center justify-between glass p-6 rounded-[28px] border border-[#ffffff08]">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 cursor-pointer hover:text-white transition-colors" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5 text-text-dim" />
          </div>
          <div className="h-8 w-px bg-[#ffffff0a]" />
          <div>
            <h1 className="text-xl font-bold font-outfit">Analysis Report</h1>
            <p className="text-[10px] text-text-dim uppercase tracking-widest font-bold">Project: {scan?.project?.name} • ID: #{scan?.id.split('-')[0]}</p>
          </div>
        </div>

        <div className="flex items-center gap-10">
          <div className="text-center">
            <p className="text-2xl font-bold font-outfit text-primary">{scan?.overallScore || 0}/100</p>
            <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest">Score</p>
          </div>
          <div className="h-8 w-px bg-[#ffffff0a]" />
          {[
            { label: 'Critical', val: scan?.criticalIssues, col: 'text-danger' },
            { label: 'High', val: scan?.highIssues, col: 'text-warning' },
            { label: 'Medium', val: scan?.mediumIssues, col: 'text-info' }
          ].map(s => (
            <div key={s.label} className="text-center">
               <p className={clsx("text-xl font-bold font-outfit", s.col)}>{s.val || 0}</p>
               <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest">{s.label}</p>
            </div>
          ))}
          <div className="h-8 w-px bg-[#ffffff0a]" />
          <button 
            onClick={async () => {
              try {
                const response = await api.get(`/reports/${scanId}/download/pdf`);
                if (response.data.downloadUrl) {
                  window.open(response.data.downloadUrl, '_blank');
                }
              } catch (err) {
                alert("Failed to generate PDF report. Please try again later.");
              }
            }}
            className="btn-secondary flex items-center gap-2 border-primary/20 hover:bg-primary/10"
          >
             <Download className="w-4 h-4" />
             <span>PDF Report</span>
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Sidebar Issues List */}
        <div className="w-96 flex flex-col glass rounded-[32px] border border-[#ffffff08] overflow-hidden">
          <div className="p-5 border-b border-[#ffffff05] flex justify-between items-center">
            <h3 className="font-bold font-outfit text-sm uppercase tracking-wider text-text-muted">Detected Findings</h3>
            <span className="badge badge-info">{issues?.length || 0}</span>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
            {issues?.map((issue: any) => {
              const isSelected = selectedIssue?.id === issue.id;
              return (
                <button
                  key={issue.id}
                  onClick={() => setSelectedIssueId(issue.id)}
                  className={clsx(
                    "w-full p-4 rounded-2xl text-left transition-all duration-300 group relative",
                    isSelected 
                      ? "bg-[#ffffff08] border border-primary/30 shadow-glow" 
                      : "hover:bg-[#ffffff04] border border-transparent"
                  )}
                >
                  <div className="flex items-start gap-3">
                     <div className={clsx("p-2 rounded-lg border", getSeverityColor(issue.severity))}>
                        <ShieldAlert className="w-4 h-4" />
                     </div>
                     <div className="flex-1 min-w-0">
                        <p className={clsx("text-xs font-bold truncate mb-1", isSelected ? "text-white" : "text-text-muted")}>
                          {issue.ruleName}
                        </p>
                        <p className="text-[10px] text-text-dim truncate">{issue.filePath}</p>
                     </div>
                     <ChevronRight className={clsx("w-4 h-4 text-text-dim transition-transform", isSelected && "rotate-90 text-primary")} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Issue Viewer */}
        <div className="flex-1 glass rounded-[32px] border border-[#ffffff08] flex flex-col overflow-hidden bg-[#0a0b1040]">
           <AnimatePresence mode="wait">
             <motion.div
               key={selectedIssue?.id}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               className="flex-1 flex flex-col p-8 overflow-y-auto"
             >
                <div className="flex justify-between items-start mb-8">
                   <div className="space-y-4 max-w-2xl">
                      <div className={clsx("badge border uppercase", getSeverityColor(selectedIssue?.severity || ''))}>
                         {selectedIssue?.severity} RISK
                      </div>
                      <h2 className="text-3xl font-bold font-outfit tracking-tight">{selectedIssue?.ruleName}</h2>
                      <p className="text-text-muted leading-relaxed">{selectedIssue?.description}</p>
                   </div>

                   <div className="text-right space-y-1">
                      <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest">Location</p>
                      <p className="text-sm font-semibold text-white">{selectedIssue?.filePath}</p>
                      <p className="text-xs text-primary font-mono">Line: {selectedIssue?.lineNumber}</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-8">
                   <div className="glass-bright p-5 rounded-2xl border-l-4 border-accent">
                      <div className="flex items-center gap-2 mb-2 text-accent">
                         <CheckCircle className="w-4 h-4" />
                         <span className="text-xs font-bold uppercase tracking-wider">Recommendation</span>
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed">{selectedIssue?.recommendation}</p>
                   </div>
                   <div className="glass-bright p-5 rounded-2xl border-l-4 border-info">
                      <div className="flex items-center gap-2 mb-2 text-info">
                         <Terminal className="w-4 h-4" />
                         <span className="text-xs font-bold uppercase tracking-wider">Impact Area</span>
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed">Affects runtime security and architectural consistency of the {selectedIssue?.category?.toLowerCase()} layer.</p>
                   </div>
                </div>

                {selectedIssue?.codeSnippet && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                       <h4 className="text-sm font-bold uppercase tracking-widest text-text-dim flex items-center gap-2">
                          <FileCode className="w-4 h-4" />
                          Contextual Code Snapshot
                       </h4>
                    </div>
                    <div className="relative rounded-2xl overflow-hidden border border-[#ffffff10] bg-[#00000080]">
                       <pre className="p-6 font-mono text-sm leading-6 text-[#94a3b8] overflow-x-auto">
                          <code>{selectedIssue.codeSnippet}</code>
                       </pre>
                       <div className="absolute top-0 right-0 p-3">
                          <span className="text-[10px] bg-[#ffffff10] px-2 py-1 rounded text-text-dim">Java</span>
                       </div>
                    </div>
                  </div>
                )}
             </motion.div>
           </AnimatePresence>

           {(!issues || issues.length === 0) && (
              <div className="flex-1 flex-center flex-col text-center p-20">
                 <ShieldAlert className="w-16 h-16 text-text-dim mb-4" />
                 <h2 className="text-2xl font-bold">No issues found</h2>
                 <p className="text-text-muted mt-2">Great job! This codebase complies with all enabled rules.</p>
              </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default ScanResults;
