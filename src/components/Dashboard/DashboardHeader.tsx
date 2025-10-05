import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { BookOpen, Plus, MessageSquare, Home, Users, Bell, GraduationCap, Library, User, HelpCircle, Award, Star } from 'lucide-react';

interface DashboardHeaderProps {
  activeTab: string;
  onTabChange: (tab: 'overview' | 'trainings' | 'propose' | 'community' | 'formations' | 'library' | 'profile' | 'support' | 'badges' | 'reviews') => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ activeTab, onTabChange }) => {
  const { user } = useAuth();

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: Home },
    { id: 'trainings', label: 'Mes formations', icon: BookOpen },
    { id: 'formations', label: 'Formations disponibles', icon: GraduationCap },
    { id: 'library', label: 'Bibliothèque', icon: Library },
    { id: 'badges', label: 'Badges & Certifications', icon: Award },
    // Seuls les professionnels peuvent proposer des formations
    ...(user?.status === 'professional' ? [{ id: 'propose', label: 'Proposer une formation', icon: Plus }] : []),
    { id: 'community', label: 'Communauté', icon: MessageSquare },
    { id: 'reviews', label: 'Avis & Évaluations', icon: Star },
    { id: 'profile', label: 'Mon profil', icon: User },
    { id: 'support', label: 'Support', icon: HelpCircle },
  ];

  return (
    <div className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Bonjour, {user?.firstName} !
            </h1>
            <p className="text-gray-600 mt-1">
              {user?.status === 'professional' ? 'Orthophoniste' : 'Étudiant en orthophonie'} • {user?.city}
              {user?.status === 'professional' && (
                <span className="ml-2 inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                  ✓ Professionnel vérifié
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-600 hover:text-gray-800 transition-colors">
              <Bell className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
            </button>
            
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-primary-900" />
              <span className="text-sm text-gray-600">Ortho Communauté</span>
            </div>
          </div>
        </div>

        {/* Navigation tabs */}
        <div className="border-t border-gray-200">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-primary-500 text-primary-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                  {tab.id === 'propose' && user?.status === 'professional' && (
                    <span className="ml-1 inline-flex items-center px-1.5 py-0.5 bg-primary-100 text-primary-900 text-xs font-medium rounded">
                      Pro
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;