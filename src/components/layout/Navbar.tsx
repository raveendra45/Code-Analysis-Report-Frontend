import { Search, Bell, User, Plus } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

const Navbar = () => {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="h-20 px-8 flex items-center justify-between border-b border-[#ffffff05] bg-[#0a0b1080] backdrop-blur-xl sticky top-0 z-30">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim transition-colors group-focus-within:text-primary" />
          <input 
            type="text" 
            placeholder="Search projects, scans, or rules..." 
            className="w-full bg-[#ffffff05] border border-[#ffffff08] rounded-2xl py-2.5 pl-12 pr-4 text-sm transition-all focus:border-primary focus:bg-[#ffffff0c]"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-xl text-sm font-semibold hover:shadow-glow transition-all active:scale-95">
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>

        <div className="flex items-center gap-2 px-1">
          <button className="p-2.5 rounded-xl text-text-muted hover:bg-[#ffffff08] hover:text-white transition-all relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-danger rounded-full border-2 border-[#0a0b10]" />
          </button>
        </div>

        <div className="h-8 w-px bg-[#ffffff0a]" />

        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white">{user?.firstName} {user?.lastName}</p>
            <p className="text-[10px] text-text-dim font-medium uppercase tracking-widest">{user?.role}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#ffffff08] border border-[#ffffff10] flex-center overflow-hidden hover:border-primary transition-all cursor-pointer">
            <User className="text-text-muted w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
