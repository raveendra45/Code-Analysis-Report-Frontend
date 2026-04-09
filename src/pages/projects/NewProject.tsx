import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import api from '../../api/client';
import { 
  Upload, 
  GitBranch, 
  FileArchive, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NewProject = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'zip' | 'github'>('zip');
  const [projectName, setProjectName] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const zipMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await api.post('/projects/upload/zip', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    },
    onSuccess: (data) => {
      navigate(`/projects/${data.id}`);
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Failed to upload ZIP project');
    }
  });

  const githubMutation = useMutation({
    mutationFn: async () => {
      const params = new URLSearchParams();
      params.append('url', githubUrl);
      params.append('name', projectName);
      const response = await api.post(`/projects/upload/github?${params.toString()}`);
      return response.data;
    },
    onSuccess: (data) => {
      navigate(`/projects/${data.id}`);
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Failed to connect GitHub repository');
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!projectName.trim()) {
      setError('Project name is required');
      return;
    }

    if (activeTab === 'zip') {
      if (!selectedFile) {
        setError('Please select a ZIP file');
        return;
      }
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('name', projectName);
      zipMutation.mutate(formData);
    } else {
      if (!githubUrl.trim()) {
        setError('GitHub URL is required');
        return;
      }
      githubMutation.mutate();
    }
  };

  const isLoading = zipMutation.isPending || githubMutation.isPending;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-text-dim hover:text-white transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-semibold text-sm">Back</span>
      </button>

      <div className="space-y-2">
        <h1 className="text-4xl font-bold font-outfit">Add New Project</h1>
        <p className="text-text-muted">Import your Spring Boot codebase for analysis.</p>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-[#ffffff05] rounded-2xl border border-[#ffffff08] w-fit">
        <button
          onClick={() => setActiveTab('zip')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all ${
            activeTab === 'zip' 
              ? 'bg-primary text-white shadow-glow' 
              : 'text-text-dim hover:text-white'
          }`}
        >
          <FileArchive className="w-4 h-4" />
          ZIP Upload
        </button>
        <button
          onClick={() => setActiveTab('github')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all ${
            activeTab === 'github' 
              ? 'bg-primary text-white shadow-glow' 
              : 'text-text-dim hover:text-white'
          }`}
        >
          <GitBranch className="w-4 h-4" />
          GitHub Repo
        </button>
      </div>

      {/* Form Card */}
      <motion.div 
        layout
        className="glass p-10 rounded-[32px] border border-[#ffffff08] relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
          {activeTab === 'zip' ? <Upload className="w-40 h-40" /> : <GitBranch className="w-40 h-40" />}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="input-group">
            <label>Project Display Name</label>
            <input 
              type="text" 
              placeholder="e.g. My Spring Microservice" 
              className="input-field"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'zip' ? (
              <motion.div
                key="zip-tab"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-2"
              >
                <label className="block text-sm font-medium text-text-muted mb-2">Upload ZIP File</label>
                <div 
                  className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                    selectedFile ? 'border-primary bg-primary-glow' : 'border-[#ffffff10] hover:border-[#ffffff20]'
                  }`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files[0];
                    if (file && file.name.endsWith('.zip')) {
                      setSelectedFile(file);
                    }
                  }}
                >
                  <input 
                    type="file" 
                    accept=".zip" 
                    className="hidden" 
                    id="file-upload"
                    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    disabled={isLoading}
                  />
                  <label htmlFor="file-upload" className="cursor-pointer group">
                    <div className="w-16 h-16 bg-[#ffffff05] rounded-2xl flex-center mx-auto mb-4 border border-[#ffffff08] group-hover:scale-110 transition-transform">
                      {selectedFile ? <CheckCircle2 className="w-8 h-8 text-primary" /> : <Upload className="w-8 h-8 text-text-dim" />}
                    </div>
                    <p className="font-bold text-lg">{selectedFile ? selectedFile.name : 'Select or drag ZIP'}</p>
                    <p className="text-text-muted text-sm mt-1">Maximum file size: 50MB</p>
                  </label>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="github-tab"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="input-group"
              >
                <label>Repository URL</label>
                <div className="relative">
                  <GitBranch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-dim" />
                  <input 
                    type="url" 
                    placeholder="https://github.com/username/repo" 
                    className="input-field pl-12"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                <p className="text-[11px] text-text-dim mt-2 bg-[#ffffff03] p-3 rounded-lg border border-[#ffffff05]">
                  Make sure the repository is public or you have provided access via integration settings.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center gap-2 p-4 bg-danger/10 border border-danger/20 rounded-xl text-danger text-sm font-medium"
            >
              <AlertCircle className="w-4 h-4" />
              {error}
            </motion.div>
          )}

          <div className="pt-4">
            <button 
              type="submit" 
              className="btn-primary w-full py-4 text-lg justify-center shadow-glow"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  {activeTab === 'zip' ? <Upload className="w-5 h-5" /> : <GitBranch className="w-5 h-5" />}
                  <span>{activeTab === 'zip' ? 'Upload & Analyze' : 'Connect & Import'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default NewProject;
