import React from 'react';
import { Play, Clock, Calendar, User, ExternalLink, MessageSquare, Users } from 'lucide-react';

interface MyTrainingsProps {
  onAccessWorkspace?: (formation: any) => void;
}

const MyTrainings: React.FC<MyTrainingsProps> = ({ onAccessWorkspace }) => {
  const trainings = [
    {
      id: 1,
      title: 'Prise en charge des troubles du langage oral chez l\'enfant',
      instructor: 'Dr. Marie Leclerc',
      duration: '4h 30min',
      progress: 75,
      lastAccessed: '2024-01-15',
      thumbnail: 'https://images.pexels.com/photos/8923077/pexels-photo-8923077.jpeg?auto=compress&cs=tinysrgb&w=300',
      status: 'in_progress',
      hasWorkspace: true,
      type: 'Présentiel',
      location: 'Paris',
      address: '123 Avenue de la Formation, 75014 Paris',
      duration: '2 jours',
      durationUnit: 'jours',
      price: 450,
      description: 'Formation complète sur l\'évaluation et la prise en charge des troubles du langage oral.',
      highlights: ['Évaluation clinique', 'Outils thérapeutiques', 'Cas pratiques', 'Certification'],
      image: 'https://images.pexels.com/photos/8923077/pexels-photo-8923077.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'langage-oral',
      level: 'Intermédiaire',
      dates: ['15-16 Mars 2024', '22-23 Avril 2024', '13-14 Mai 2024'],
      maxParticipants: 20,
      currentParticipants: 12,
      prerequisites: ['Diplôme d\'orthophonie', 'Expérience clinique souhaitée'],
      program: [
        {
          title: 'Jour 1 : Évaluation',
          duration: '7h',
          content: ['Anamnèse approfondie', 'Tests standardisés', 'Observation clinique', 'Analyse des résultats']
        },
        {
          title: 'Jour 2 : Intervention',
          duration: '7h',
          content: ['Planification thérapeutique', 'Techniques d\'intervention', 'Cas pratiques', 'Évaluation des progrès']
        }
      ],
      certification: true,
      rating: 4.8,
      reviews: 156
    },
    {
      id: 2,
      title: 'Bégaiement : approches thérapeutiques modernes',
      instructor: 'Prof. Jean Dubois',
      duration: '6h 15min',
      progress: 100,
      lastAccessed: '2024-01-10',
      thumbnail: 'https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=300',
      status: 'completed',
      hasWorkspace: true,
      type: 'En ligne',
      location: 'Formation à distance',
      address: 'Plateforme en ligne',
      duration: '6 heures',
      durationUnit: 'heures',
      price: 180,
      description: 'Méthodes innovantes pour l\'évaluation et la rééducation du bégaiement.',
      highlights: ['Thérapie comportementale', 'Techniques de fluence', 'Suivi familial', 'Outils pratiques'],
      image: 'https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'fluence',
      level: 'Avancé',
      dates: ['8 Avril 2024', '15 Mai 2024', '12 Juin 2024'],
      maxParticipants: 15,
      currentParticipants: 8,
      prerequisites: ['Expérience en thérapie du bégaiement', 'Formation préalable recommandée'],
      program: [
        {
          title: 'Module 1 : Fondements',
          duration: '2h',
          content: ['Définition et typologie', 'Bases neurobiologiques', 'Facteurs de risque']
        },
        {
          title: 'Module 2 : Techniques',
          duration: '4h',
          content: ['Thérapies comportementales', 'Techniques de fluence', 'Pratique supervisée']
        }
      ],
      certification: true,
      rating: 4.9,
      reviews: 67
    },
    {
      id: 3,
      title: 'Dyslexie : évaluation et rééducation',
      instructor: 'Dr. Sophie Martin',
      duration: '3h 45min',
      progress: 30,
      lastAccessed: '2024-01-12',
      thumbnail: 'https://images.pexels.com/photos/8923162/pexels-photo-8923162.jpeg?auto=compress&cs=tinysrgb&w=300',
      status: 'in_progress',
      hasWorkspace: false,
      type: 'Hybride',
      location: 'Lyon + Distanciel',
      address: 'Centre de Formation Lyon, 45 Rue de la République, 69002 Lyon',
      duration: '1 jour + 3 heures',
      durationUnit: 'mixte',
      price: 320,
      description: 'Approches modernes pour l\'évaluation et la rééducation de la dyslexie.',
      highlights: ['Outils numériques', 'Études de cas', 'Ressources téléchargeables', 'Suivi personnalisé'],
      image: 'https://images.pexels.com/photos/8923162/pexels-photo-8923162.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'langage-ecrit',
      level: 'Débutant',
      dates: ['20 Mars 2024', '10 Avril 2024', '25 Mai 2024'],
      maxParticipants: 50,
      currentParticipants: 32,
      prerequisites: ['Notions de base en orthophonie'],
      program: [
        {
          title: 'Présentiel : Évaluation',
          duration: '7h',
          content: ['Outils d\'évaluation', 'Diagnostic différentiel', 'Bilans complémentaires']
        },
        {
          title: 'En ligne : Rééducation',
          duration: '3h',
          content: ['Méthodes de rééducation', 'Outils numériques', 'Suivi et adaptation']
        }
      ],
      certification: true,
      rating: 4.6,
      reviews: 89
    }
  ];

  const getStatusBadge = (status: string, progress: number) => {
    if (status === 'completed') {
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Terminé
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-900">
          En cours ({progress}%)
        </span>
      );
    }
  };

  const handleAccessWorkspace = (training: any) => {
    if (onAccessWorkspace) {
      onAccessWorkspace(training);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Mes formations</h2>
        <button className="text-primary-900 hover:text-primary-700 text-sm font-medium">
          Voir toutes
        </button>
      </div>

      <div className="space-y-4">
        {trainings.map((training) => (
          <div 
            key={training.id}
            className="border border-gray-200 rounded-xl p-4 hover:border-primary-200 hover:shadow-sm transition-all"
          >
            <div className="flex items-start space-x-4">
              <img
                src={training.thumbnail}
                alt={training.title}
                className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
              />
              
              <div className="flex-grow min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2">
                    {training.title}
                  </h3>
                  {getStatusBadge(training.status, training.progress)}
                </div>

                <div className="flex items-center text-xs text-gray-600 mb-2 space-x-4">
                  <div className="flex items-center">
                    <User className="h-3 w-3 mr-1" />
                    {training.instructor}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {training.duration}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date(training.lastAccessed).toLocaleDateString('fr-FR')}
                  </div>
                </div>

                {training.status !== 'completed' && (
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-600">Progression</span>
                      <span className="text-primary-900 font-medium">{training.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${training.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button className="inline-flex items-center text-primary-900 hover:text-primary-700 text-sm font-medium">
                      <Play className="h-4 w-4 mr-1" />
                      {training.status === 'completed' ? 'Revoir' : 'Continuer'}
                    </button>
                    
                    {training.hasWorkspace && (
                      <button 
                        onClick={() => handleAccessWorkspace(training)}
                        className="inline-flex items-center text-secondary-600 hover:text-secondary-700 text-sm font-medium"
                      >
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Espace
                      </button>
                    )}
                  </div>
                  
                  <button className="text-gray-400 hover:text-gray-600">
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <button className="w-full py-3 px-4 border border-primary-200 text-primary-900 rounded-xl hover:bg-primary-50 transition-colors font-medium">
          Découvrir plus de formations
        </button>
      </div>
    </div>
  );
};

export default MyTrainings;