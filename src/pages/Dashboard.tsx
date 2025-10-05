import React, { useState } from 'react';
import DashboardHeader from '../components/Dashboard/DashboardHeader';
import MyTrainings from '../components/Dashboard/MyTrainings';
import ProposeTraining from '../components/Dashboard/ProposeTraining';
import CommunityFeed from '../components/Dashboard/CommunityFeed';
import DashboardStats from '../components/Dashboard/DashboardStats';
import FormationsSection from '../components/Dashboard/FormationsSection';
import LibrarySection from '../components/Dashboard/LibrarySection';
import UserProfile from '../components/Dashboard/UserProfile';
import ContactSupport from '../components/Dashboard/ContactSupport';
import BadgesSection from '../components/Dashboard/BadgesSection';
import ReviewsSection from '../components/Dashboard/ReviewsSection';
import FormationWorkspace from '../components/Dashboard/FormationWorkspace';

type ActiveTab = 'overview' | 'trainings' | 'propose' | 'community' | 'formations' | 'library' | 'profile' | 'support' | 'badges' | 'reviews' | 'workspace';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [selectedFormation, setSelectedFormation] = useState<any>(null);

  const handleAccessWorkspace = (formation: any) => {
    setSelectedFormation(formation);
    setActiveTab('workspace');
  };

  const handleBackFromWorkspace = () => {
    setSelectedFormation(null);
    setActiveTab('overview');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            <DashboardStats />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <MyTrainings onAccessWorkspace={handleAccessWorkspace} />
              <CommunityFeed />
            </div>
          </div>
        );
      case 'trainings':
        return <MyTrainings onAccessWorkspace={handleAccessWorkspace} />;
      case 'formations':
        return <FormationsSection />;
      case 'library':
        return <LibrarySection />;
      case 'badges':
        return <BadgesSection />;
      case 'propose':
        return <ProposeTraining />;
      case 'community':
        return <CommunityFeed />;
      case 'reviews':
        return <ReviewsSection />;
      case 'profile':
        return <UserProfile />;
      case 'support':
        return <ContactSupport />;
      case 'workspace':
        return selectedFormation ? (
          <FormationWorkspace 
            formation={selectedFormation} 
            onBack={handleBackFromWorkspace}
          />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">Aucune formation sélectionnée</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {activeTab !== 'workspace' && (
        <DashboardHeader activeTab={activeTab} onTabChange={setActiveTab} />
      )}
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;