import React from 'react';
import { 
  LayoutDashboard, 
  Factory, 
  Truck, 
  Settings, 
  LogOut, 
  Droplet,
  Milk,
  Baby,
  Stethoscope
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { label: 'Panel', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
    { label: 'Sığır Yönetimi', icon: <Milk size={20} />, path: '/cattle' },
    { label: 'Buzağılar', icon: <Baby size={20} />, path: '/calves' },
    { label: 'Sağlık', icon: <Stethoscope size={20} />, path: '/health' },
    { label: 'Üretim', icon: <Factory size={20} />, path: '/production' },
    { label: 'Satış & Dağıtım', icon: <Truck size={20} />, path: '/sales' },
  ];

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <aside className="hidden lg:flex flex-col w-72 h-screen bg-white dark:bg-bg-dark border-r border-gray-100 dark:border-gray-800 fixed left-0 top-0 overflow-y-auto z-50">
      {/* Brand */}
      <div className="p-8 flex items-center gap-3">
        <div className="w-8 h-8 text-primary">
          <Droplet size={32} fill="currentColor" />
        </div>
        <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Mandra Süt</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`
              w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
              ${isActive(item.path) 
                ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white' 
                : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
              }
            `}
          >
            <span className={isActive(item.path) ? 'text-primary' : ''}>{item.icon}</span>
            {item.label}
          </button>
        ))}

        <div className="pt-6 pb-2 px-4">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">SİSTEM</p>
        </div>

        <button
          onClick={() => navigate('/profile')}
          className={`
            w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
            ${isActive('/profile') 
              ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white' 
              : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400'
            }
          `}
        >
          <span className={isActive('/profile') ? 'text-primary' : ''}><Settings size={20} /></span>
          Ayarlar
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-500 hover:text-red-500 hover:bg-red-50 transition-colors"
        >
          <LogOut size={20} />
          Çıkış Yap
        </button>
      </nav>

      {/* User Profile Snippet */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
          <div className="w-10 h-10 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold uppercase">
            {user?.name?.slice(0, 2) || 'MY'}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-gray-900 dark:text-white">{user?.name || 'Mehmet Yılmaz'}</span>
            <span className="text-xs text-gray-500 capitalize">{user?.role || 'Yönetici'}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
