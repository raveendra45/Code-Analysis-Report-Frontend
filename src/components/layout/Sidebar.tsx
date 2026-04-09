import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileCode, 
  ShieldCheck, 
  LogOut,
  CreditCard,
  Zap
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { clsx } from 'clsx';

const Sidebar = () => {
  const location = useLocation();
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: FileCode, label: 'Projects', path: '/projects' },
    { icon: Zap, label: 'New Analysis', path: '/projects/new' },
    { icon: CreditCard, label: 'Subscription', path: '/subscription' },
  ];

  if (user?.role === 'ADMIN') {
    menuItems.push({ icon: ShieldCheck, label: 'Admin', path: '/admin' });
  }

  return (
    <aside className="glass w-64 h-screen flex flex-col sticky top-0 border-r border-[#ffffff15]">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex-center shadow-glow">
          <ShieldCheck className="text-white w-6 h-6" />
        </div>
        <span className="font-outfit font-bold text-xl tracking-tight bg-gradient-to-r from-white to-[#ffffff80] bg-clip-text text-transparent">
          Inspector
        </span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                isActive 
                  ? "bg-primary text-white shadow-glow" 
                  : "text-text-muted hover:text-white hover:bg-[#ffffff08]"
              )}
            >
              <item.icon className={clsx("w-5 h-5 transition-transform group-hover:scale-110", isActive ? "text-white" : "text-text-dim")} />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="glass-bright p-4 rounded-2xl mb-4 border border-[#ffffff05]">
          <p className="text-xs font-semibold text-text-dim uppercase tracking-wider mb-2">Usage</p>
          <div className="h-1.5 w-full bg-[#ffffff10] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-accent w-[65%]" />
          </div>
          <p className="text-[10px] mt-2 text-text-muted">13 / 20 Scans used</p>
        </div>

        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-danger hover:bg-danger/10 transition-all duration-300 font-medium"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
