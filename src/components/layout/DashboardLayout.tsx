import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { motion } from 'framer-motion';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="flex bg-[#0a0b10] min-h-screen text-slate-100 selection:bg-primary selection:text-white">
      {/* Sidebar - Fixed Position */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        
        <main className="p-8 max-w-[1400px] mx-auto w-full flex-1">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </main>

        <footer className="px-8 py-6 border-t border-[#ffffff05] text-center">
          <p className="text-[11px] text-text-dim font-medium tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Spring Boot Code Inspector &bull; Professional Edition
          </p>
        </footer>
      </div>
    </div>
  );
};

export default DashboardLayout;
