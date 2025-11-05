'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  TrendingUp, 
  Hammer, 
  Recycle, 
  Trophy, 
  Sprout, 
  Map,
  Brain,
  CreditCard,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useSidebar } from '@/contexts/SidebarContext';
import { logoutUser } from '@/lib/firebase/auth';

const menuItems = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Arbitragem', href: '/arbitragem', icon: TrendingUp },
  { name: 'Craft', href: '/craft', icon: Hammer },
  { name: 'Refino', href: '/refino', icon: Recycle },
  { name: 'Painel de Fama', href: '/fama', icon: Trophy },
  { name: 'Ilha', href: '/ilha', icon: Sprout },
  { name: 'Rotas', href: '/rotas', icon: Map },
  { name: 'IA Tática', href: '/ia', icon: Brain },
  { name: 'Planos', href: '/planos', icon: CreditCard },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, userProfile } = useAuth();
  const { isCollapsed, toggleCollapsed } = useSidebar();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  return (
    <div 
      className={`flex flex-col h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white fixed left-0 top-0 transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo & Toggle */}
      <div className="p-6 border-b border-gray-700 relative">
        {!isCollapsed && (
          <>
            <h1 className="text-2xl font-bold text-yellow-400">⚔️ Mint of Albion</h1>
            {userProfile && (
              <p className="text-xs text-gray-400 mt-2">
                Plano: <span className="text-yellow-400 font-semibold capitalize">{userProfile.plan}</span>
              </p>
            )}
          </>
        )}
        {isCollapsed && (
          <h1 className="text-2xl text-center">⚔️</h1>
        )}
        
        {/* Toggle Button */}
        <button
          onClick={toggleCollapsed}
          className="absolute -right-3 top-8 bg-gray-700 hover:bg-gray-600 rounded-full p-1.5 border-2 border-gray-800 transition-colors"
          title={isCollapsed ? 'Expandir menu' : 'Recolher menu'}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-6 py-3 transition-colors relative group ${
                isActive
                  ? 'bg-yellow-500/20 text-yellow-400 border-r-4 border-yellow-400'
                  : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}
              title={isCollapsed ? item.name : ''}
            >
              <Icon size={20} className={isCollapsed ? 'mx-auto' : ''} />
              {!isCollapsed && <span className="font-medium">{item.name}</span>}
              
              {/* Tooltip quando collapsed */}
              {isCollapsed && (
                <span className="absolute left-full ml-2 px-3 py-1 bg-gray-700 text-sm rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                  {item.name}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Info & Logout */}
      <div className="border-t border-gray-700 p-4">
        {!isCollapsed && (
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-gray-900 font-bold">
              {user?.email?.[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.email}</p>
            </div>
          </div>
        )}
        
        {isCollapsed && (
          <div className="flex justify-center mb-3">
            <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-gray-900 font-bold">
              {user?.email?.[0].toUpperCase()}
            </div>
          </div>
        )}
        
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title={isCollapsed ? 'Sair' : ''}
        >
          <LogOut size={16} />
          {!isCollapsed && 'Sair'}
        </button>
      </div>
    </div>
  );
}
