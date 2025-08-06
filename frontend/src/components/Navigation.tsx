'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

const Navigation: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [selectedTeam, setSelectedTeam] = useState('The Pimpelaer');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { name: 'Dashboard', href: '/', icon: '📊' },
    { name: 'Employees', href: '/employees', icon: '👥' },
    { name: 'Services', href: '/services', icon: '🕐' },
    { name: 'Clients', href: '/clients', icon: '👤' },
    { name: 'Roster', href: '/roster', icon: '📅' },
    { name: 'Planning', href: '/planning', icon: '📋' },
    { name: 'Management', href: '/management', icon: '⚙️' },
  ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <>
      {/* Mobile Menu Toggle */}
      <div className="lg:hidden bg-purple-800 p-4 border-b border-purple-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <span className="text-purple-800 text-lg">📅</span>
            </div>
            <h1 className="text-lg font-semibold text-white">Planning & Rostering</h1>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white p-2 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation Sidebar */}
      <div className={`
        ${isMobileMenuOpen ? 'block' : 'hidden'} 
        lg:block 
        w-full lg:w-64 
        bg-purple-800 
        text-white 
        flex flex-col 
        lg:relative 
        absolute 
        z-50 
        lg:z-auto
        h-screen 
        lg:h-auto
      `}>
        {/* Desktop Header - hidden on mobile */}
        <div className="hidden lg:block p-4 border-b border-purple-700">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <span className="text-purple-800 text-lg">📅</span>
            </div>
            <h1 className="text-lg font-semibold">Planning & Rostering</h1>
          </div>
        </div>

        {/* User Info */}
        {user && (
          <div className="p-4 border-b border-purple-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{user.name}</div>
                <div className="text-xs text-purple-200">Admin</div>
              </div>
            </div>
          </div>
        )}

        {/* Team Selection */}
        <div className="p-4 border-b border-purple-700">
          <h2 className="text-sm font-medium text-purple-200 mb-2">My Teams</h2>
          <div className="relative">
            <select
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
              className="w-full bg-purple-700 border border-purple-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="The Pimpelaer">The Pimpelaer</option>
              <option value="Team Alpha">Team Alpha</option>
              <option value="Team Beta">Team Beta</option>
            </select>
            <div className="absolute right-3 top-2.5">
              <span className="text-purple-300">▼</span>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-purple-600 text-white'
                        : 'text-purple-200 hover:bg-purple-700 hover:text-white'
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="font-medium">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-purple-700 space-y-3">
          <div className="text-sm text-purple-200 hover:text-white cursor-pointer">
            Show my history
          </div>
          <div className="text-sm text-purple-200 hover:text-white cursor-pointer">
            [page {'↔'} book] [reset]
          </div>
          <div className="text-sm text-yellow-300 font-medium cursor-pointer">
            Adjust rights
          </div>
          <button
            onClick={handleLogout}
            className="w-full text-left text-sm text-red-300 hover:text-red-200 cursor-pointer"
          >
            Logout
          </button>
          <div className="flex items-center space-x-2 text-sm text-purple-200">
            <span className="font-semibold">Rosterboard</span>
            <span className="text-yellow-300">★</span>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navigation; 