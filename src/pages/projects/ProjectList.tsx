import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import { 
  FileCode, 
  Search, 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  Table as TableIcon,
  LayoutGrid,
  Filter,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProjectList = () => {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');

  const { data, isLoading } = useQuery({
    queryKey: ['projects', page, search],
    queryFn: async () => {
      const response = await api.get(`/projects?page=${page}&size=10&sort=createdAt,desc&name=${search}`);
      return response.data;
    },
  });

  const projects = data?.content || [];
  const totalPages = data?.totalPages || 0;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-outfit">Projects</h1>
          <p className="text-text-muted mt-1">Manage and monitor all your analyzed codebases.</p>
        </div>
        <Link to="/projects/new" className="btn-primary">
          <Plus className="w-5 h-5" />
          <span>New Project</span>
        </Link>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="input-field pl-12"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
          />
        </div>

        <div className="flex items-center gap-2 p-1 bg-[#ffffff05] rounded-xl border border-[#ffffff08]">
          <button 
            onClick={() => setViewType('grid')}
            className={`p-2 rounded-lg transition-colors ${viewType === 'grid' ? 'bg-primary text-white shadow-glow' : 'text-text-dim hover:text-white'}`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setViewType('list')}
            className={`p-2 rounded-lg transition-colors ${viewType === 'list' ? 'bg-primary text-white shadow-glow' : 'text-text-dim hover:text-white'}`}
          >
            <TableIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <div key="loading" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="glass h-48 rounded-[28px] animate-pulse border border-[#ffffff05]" />
            ))}
          </div>
        ) : projects.length > 0 ? (
          viewType === 'grid' ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {projects.map((project: any, i: number) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass p-6 rounded-[28px] border border-[#ffffff08] hover-glow group"
                >
                  <div className="flex gap-4 items-start mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#ffffff10] to-transparent flex-center border border-[#ffffff08]">
                      <FileCode className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg truncate mb-1">{project.name}</h3>
                      <div className="flex gap-2">
                         <span className="badge badge-info text-[10px]">Java {project.javaVersion || '17'}</span>
                         <span className="badge badge-accent text-[10px]">{project.sourceType}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-text-dim">Last Scan</span>
                      <span className="font-medium">2 days ago</span>
                    </div>
                    <div className="w-full h-1 bg-[#ffffff05] rounded-full overflow-hidden">
                       <div className="h-full bg-primary w-2/3" />
                    </div>
                  </div>

                  <div className="mt-8 flex justify-between items-center">
                    <div className="text-[10px] text-text-dim flex items-center gap-1">
                      <Plus className="w-3 h-3" />
                      Created {new Date(project.createdAt).toLocaleDateString()}
                    </div>
                    <Link 
                      to={`/projects/${project.id}`}
                      className="p-2 rounded-lg bg-[#ffffff05] group-hover:bg-primary transition-all group-hover:shadow-glow"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass rounded-[32px] overflow-hidden border border-[#ffffff08]"
            >
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#ffffff03] border-b border-[#ffffff05]">
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-text-dim">Name</th>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-text-dim">Stack</th>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-text-dim">Source</th>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-text-dim">Created</th>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-text-dim text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project: any) => (
                    <tr key={project.id} className="border-b border-[#ffffff03] hover:bg-[#ffffff02] transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                           <FileCode className="w-5 h-5 text-text-dim" />
                           <span className="font-bold">{project.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="badge badge-info scale-90">Java {project.javaVersion || '17'}</span>
                      </td>
                      <td className="px-8 py-5">
                        <span className="badge badge-accent scale-90">{project.sourceType}</span>
                      </td>
                      <td className="px-8 py-5 text-sm text-text-dim">
                        {new Date(project.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-8 py-5 text-right">
                        <Link to={`/projects/${project.id}`} className="text-primary hover:text-white font-bold text-sm">
                           View Details →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )
        ) : (
          <div key="empty" className="glass p-20 rounded-[40px] text-center border-dashed border-[#ffffff10]">
             <FileCode className="w-16 h-16 text-text-dim mx-auto mb-6" />
             <h2 className="text-2xl font-bold">No projects found</h2>
             <p className="text-text-muted mt-2 mb-8">Start by importing your first Spring Boot project.</p>
             <Link to="/projects/new" className="btn-primary">Connect First Project</Link>
          </div>
        )}
      </AnimatePresence>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 pt-10">
          <button 
            disabled={page === 0}
            onClick={() => setPage(p => p - 1)}
            className="p-2 rounded-xl glass border border-[#ffffff08] disabled:opacity-30 hover:bg-primary-glow transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-10 h-10 rounded-xl font-bold transition-all ${
                  page === i ? 'bg-primary text-white shadow-glow' : 'glass border border-[#ffffff08] text-text-dim hover:text-white'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button 
            disabled={page === totalPages - 1}
            onClick={() => setPage(p => p + 1)}
            className="p-2 rounded-xl glass border border-[#ffffff08] disabled:opacity-30 hover:bg-primary-glow transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectList;
