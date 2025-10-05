import React from 'react';
import { BookOpen, Users, Award, TrendingUp } from 'lucide-react';

const DashboardStats: React.FC = () => {
  const stats = [
    {
      label: 'Formations suivies',
      value: '12',
      change: '+2 ce mois',
      icon: BookOpen,
      color: 'primary'
    },
    {
      label: 'Heures de formation',
      value: '48h',
      change: '+8h ce mois',
      icon: TrendingUp,
      color: 'secondary'
    },
    {
      label: 'Certificats obtenus',
      value: '8',
      change: '+1 récemment',
      icon: Award,
      color: 'primary'
    },
    {
      label: 'Connexions réseau',
      value: '24',
      change: '+5 ce mois',
      icon: Users,
      color: 'secondary'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const colorClasses = stat.color === 'primary' 
          ? 'bg-primary-500 text-white'
          : 'bg-secondary-500 text-white';

        return (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${colorClasses}`}>
                <Icon className="h-6 w-6" />
              </div>
              <span className="text-sm text-green-600 font-medium">{stat.change}</span>
            </div>
            
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DashboardStats;