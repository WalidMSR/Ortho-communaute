import React, { useState } from 'react';
import { 
  Award, 
  Star, 
  Calendar, 
  Download, 
  Share2, 
  Trophy, 
  Medal, 
  Crown,
  Target,
  Zap,
  BookOpen,
  Users,
  Clock,
  CheckCircle,
  Lock,
  Eye
} from 'lucide-react';

const BadgesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const badges = [
    {
      id: 1,
      name: 'Premier Pas',
      description: 'Première formation terminée',
      icon: Target,
      color: 'bg-blue-500',
      earned: true,
      earnedDate: '2024-01-15',
      rarity: 'common',
      progress: 100,
      category: 'progression'
    },
    {
      id: 2,
      name: 'Spécialiste Langage Oral',
      description: '5 formations en langage oral complétées',
      icon: Award,
      color: 'bg-green-500',
      earned: true,
      earnedDate: '2024-02-20',
      rarity: 'rare',
      progress: 100,
      category: 'specialisation'
    },
    {
      id: 3,
      name: 'Apprenant Assidu',
      description: '10 formations terminées',
      icon: BookOpen,
      color: 'bg-purple-500',
      earned: true,
      earnedDate: '2024-03-10',
      rarity: 'epic',
      progress: 100,
      category: 'progression'
    },
    {
      id: 4,
      name: 'Communauté Active',
      description: '50 interactions dans la communauté',
      icon: Users,
      color: 'bg-orange-500',
      earned: true,
      earnedDate: '2024-03-15',
      rarity: 'rare',
      progress: 100,
      category: 'communaute'
    },
    {
      id: 5,
      name: 'Expert Certifié',
      description: '20 formations avec certification',
      icon: Crown,
      color: 'bg-yellow-500',
      earned: false,
      earnedDate: null,
      rarity: 'legendary',
      progress: 65,
      category: 'certification'
    },
    {
      id: 6,
      name: 'Marathonien',
      description: '100 heures de formation',
      icon: Clock,
      color: 'bg-red-500',
      earned: false,
      earnedDate: null,
      rarity: 'epic',
      progress: 78,
      category: 'progression'
    },
    {
      id: 7,
      name: 'Mentor',
      description: 'Aider 10 membres de la communauté',
      icon: Star,
      color: 'bg-indigo-500',
      earned: false,
      earnedDate: null,
      rarity: 'rare',
      progress: 30,
      category: 'communaute'
    },
    {
      id: 8,
      name: 'Innovateur',
      description: 'Proposer 5 formations acceptées',
      icon: Zap,
      color: 'bg-pink-500',
      earned: false,
      earnedDate: null,
      rarity: 'legendary',
      progress: 20,
      category: 'contribution'
    }
  ];

  const certifications = [
    {
      id: 1,
      title: 'Troubles du langage oral chez l\'enfant',
      issuer: 'OrthoCabinet Formation',
      issueDate: '2024-01-15',
      validUntil: '2026-01-15',
      credentialId: 'OC-2024-001-ML',
      instructor: 'Dr. Marie Leclerc',
      hours: 14,
      skills: ['Évaluation clinique', 'Outils thérapeutiques', 'Cas pratiques'],
      verified: true
    },
    {
      id: 2,
      title: 'Bégaiement : approches thérapeutiques modernes',
      issuer: 'OrthoCabinet Formation',
      issueDate: '2024-02-20',
      validUntil: '2026-02-20',
      credentialId: 'OC-2024-002-JD',
      instructor: 'Prof. Jean Dubois',
      hours: 8,
      skills: ['Thérapie comportementale', 'Techniques de fluence', 'Suivi familial'],
      verified: true
    },
    {
      id: 3,
      title: 'Dyslexie : évaluation et rééducation',
      issuer: 'OrthoCabinet Formation',
      issueDate: '2024-03-10',
      validUntil: '2026-03-10',
      credentialId: 'OC-2024-003-SM',
      instructor: 'Dr. Sophie Martin',
      hours: 6,
      skills: ['Outils numériques', 'Études de cas', 'Méthodes innovantes'],
      verified: true
    }
  ];

  const categories = [
    { id: 'all', label: 'Tous les badges' },
    { id: 'progression', label: 'Progression' },
    { id: 'specialisation', label: 'Spécialisation' },
    { id: 'communaute', label: 'Communauté' },
    { id: 'certification', label: 'Certification' },
    { id: 'contribution', label: 'Contribution' }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-300 bg-gray-50';
      case 'rare': return 'border-blue-300 bg-blue-50';
      case 'epic': return 'border-purple-300 bg-purple-50';
      case 'legendary': return 'border-yellow-300 bg-yellow-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  const getRarityLabel = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'Commun';
      case 'rare': return 'Rare';
      case 'epic': return 'Épique';
      case 'legendary': return 'Légendaire';
      default: return 'Commun';
    }
  };

  const filteredBadges = badges.filter(badge => 
    selectedCategory === 'all' || badge.category === selectedCategory
  );

  const earnedBadges = badges.filter(badge => badge.earned);
  const totalBadges = badges.length;
  const completionRate = Math.round((earnedBadges.length / totalBadges) * 100);

  return (
    <div className="space-y-8">
      {/* Header avec statistiques */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Badges & Réalisations</h2>
              <p className="text-gray-600">Suivez vos progrès et débloquez de nouveaux badges</p>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
            <div className="text-2xl font-bold text-blue-600">{earnedBadges.length}</div>
            <div className="text-sm text-blue-700">Badges obtenus</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
            <div className="text-2xl font-bold text-green-600">{certifications.length}</div>
            <div className="text-sm text-green-700">Certifications</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl">
            <div className="text-2xl font-bold text-purple-600">{completionRate}%</div>
            <div className="text-sm text-purple-700">Taux de completion</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl">
            <div className="text-2xl font-bold text-orange-600">48h</div>
            <div className="text-sm text-orange-700">Heures de formation</div>
          </div>
        </div>

        {/* Barre de progression globale */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Progression globale</span>
            <span className="text-sm text-gray-500">{earnedBadges.length}/{totalBadges}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>

        {/* Filtres */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grille des badges */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Collection de Badges</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBadges.map((badge) => {
            const Icon = badge.icon;
            
            return (
              <div
                key={badge.id}
                className={`relative p-6 rounded-2xl border-2 transition-all duration-300 hover:shadow-lg ${
                  badge.earned 
                    ? `${getRarityColor(badge.rarity)} hover:scale-105` 
                    : 'border-gray-200 bg-gray-50 opacity-75'
                }`}
              >
                {!badge.earned && (
                  <div className="absolute top-3 right-3">
                    <Lock className="h-4 w-4 text-gray-400" />
                  </div>
                )}

                <div className="text-center">
                  <div className={`w-16 h-16 ${badge.color} rounded-full flex items-center justify-center mx-auto mb-4 ${
                    badge.earned ? '' : 'grayscale'
                  }`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h4 className="font-bold text-gray-900 mb-2">{badge.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{badge.description}</p>
                  
                  <div className="flex items-center justify-center mb-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      badge.rarity === 'legendary' ? 'bg-yellow-100 text-yellow-800' :
                      badge.rarity === 'epic' ? 'bg-purple-100 text-purple-800' :
                      badge.rarity === 'rare' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {getRarityLabel(badge.rarity)}
                    </span>
                  </div>

                  {badge.earned ? (
                    <div className="text-xs text-gray-500">
                      Obtenu le {new Date(badge.earnedDate!).toLocaleDateString('fr-FR')}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-xs text-gray-500">
                        Progression: {badge.progress}%
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${badge.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Certifications */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Mes Certifications</h3>
          <button className="text-primary-900 hover:text-primary-700 text-sm font-medium">
            Voir toutes
          </button>
        </div>

        <div className="space-y-6">
          {certifications.map((cert) => (
            <div key={cert.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-bold text-gray-900 mb-1">{cert.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">Par {cert.instructor}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(cert.issueDate).toLocaleDateString('fr-FR')}
                      </span>
                      <span className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {cert.hours}h
                      </span>
                      {cert.verified && (
                        <span className="flex items-center text-green-600">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Vérifié
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Download className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mb-4">
                <h5 className="text-sm font-medium text-gray-700 mb-2">Compétences acquises :</h5>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
                <span>ID: {cert.credentialId}</span>
                <span>Valide jusqu'au {new Date(cert.validUntil).toLocaleDateString('fr-FR')}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BadgesSection;