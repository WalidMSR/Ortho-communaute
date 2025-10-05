import React, { useState } from 'react';
import { 
  BookOpen, 
  Video, 
  MapPin as LocationIcon, 
  Clock, 
  Euro, 
  CheckCircle, 
  ArrowRight,
  Filter,
  Search,
  Star,
  Users,
  Calendar,
  Award,
  Globe,
  Building
} from 'lucide-react';
import FormationInscription from './FormationInscription';

const FormationsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFormation, setSelectedFormation] = useState<any>(null);
  const [showInscription, setShowInscription] = useState(false);

  const formations = [
    {
      id: 1,
      title: 'Troubles du langage oral chez l\'enfant',
      type: 'Présentiel',
      location: 'Paris',
      address: '123 Avenue de la Formation, 75014 Paris',
      duration: '2 jours',
      durationUnit: 'jours',
      price: 450,
      instructor: 'Dr. Marie Leclerc',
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
      reviews: 156,
      isUserCreated: false
    },
    {
      id: 2,
      title: 'Dyslexie : approches modernes',
      type: 'En ligne',
      location: 'Formation à distance',
      address: 'Plateforme en ligne',
      duration: '6 heures',
      durationUnit: 'heures',
      price: 180,
      instructor: 'Prof. Jean Dubois',
      description: 'Méthodes innovantes pour l\'évaluation et la rééducation de la dyslexie.',
      highlights: ['Outils numériques', 'Études de cas', 'Ressources téléchargeables', 'Suivi personnalisé'],
      image: 'https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'langage-ecrit',
      level: 'Débutant',
      dates: ['20 Mars 2024', '10 Avril 2024', '25 Mai 2024'],
      maxParticipants: 50,
      currentParticipants: 32,
      prerequisites: ['Notions de base en orthophonie'],
      program: [
        {
          title: 'Module 1 : Fondements',
          duration: '2h',
          content: ['Définition et typologie', 'Bases neurobiologiques', 'Facteurs de risque']
        },
        {
          title: 'Module 2 : Évaluation',
          duration: '2h',
          content: ['Outils d\'évaluation', 'Diagnostic différentiel', 'Bilans complémentaires']
        },
        {
          title: 'Module 3 : Intervention',
          duration: '2h',
          content: ['Méthodes de rééducation', 'Outils numériques', 'Suivi et adaptation']
        }
      ],
      certification: true,
      rating: 4.6,
      reviews: 89,
      isUserCreated: false
    },
    {
      id: 3,
      title: 'Bégaiement : thérapies comportementales',
      type: 'Hybride',
      location: 'Lyon + Distanciel',
      address: 'Centre de Formation Lyon, 45 Rue de la République, 69002 Lyon',
      duration: '1 jour + 3 heures',
      durationUnit: 'mixte',
      price: 320,
      instructor: 'Dr. Sophie Martin',
      description: 'Approches thérapeutiques modernes pour la prise en charge du bégaiement.',
      highlights: ['Thérapie comportementale', 'Techniques de fluence', 'Suivi familial', 'Outils pratiques'],
      image: 'https://images.pexels.com/photos/8923162/pexels-photo-8923162.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'fluence',
      level: 'Avancé',
      dates: ['8 Avril 2024', '15 Mai 2024', '12 Juin 2024'],
      maxParticipants: 15,
      currentParticipants: 8,
      prerequisites: ['Expérience en thérapie du bégaiement', 'Formation préalable recommandée'],
      program: [
        {
          title: 'Présentiel : Techniques avancées',
          duration: '7h',
          content: ['Évaluation spécialisée', 'Thérapies comportementales', 'Pratique supervisée']
        },
        {
          title: 'En ligne : Suivi et approfondissement',
          duration: '3h',
          content: ['Études de cas', 'Supervision de groupe', 'Ressources complémentaires']
        }
      ],
      certification: true,
      rating: 4.9,
      reviews: 67,
      isUserCreated: false
    },
    // Formation créée par un utilisateur
    {
      id: 4,
      title: 'Neuroplasticité et rééducation cognitive',
      type: 'En ligne',
      location: 'Formation à distance',
      address: 'Plateforme Zoom',
      duration: '4 heures',
      durationUnit: 'heures',
      price: 120,
      instructor: 'Dr. Claire Moreau',
      description: 'Comprendre les mécanismes de neuroplasticité pour optimiser la rééducation cognitive chez l\'adulte et l\'enfant.',
      highlights: ['Bases neurobiologiques', 'Applications cliniques', 'Cas pratiques', 'Outils d\'évaluation'],
      image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'neurologie',
      level: 'Intermédiaire',
      dates: ['25 Mars 2024', '15 Avril 2024', '20 Mai 2024'],
      maxParticipants: 30,
      currentParticipants: 18,
      prerequisites: ['Diplôme d\'orthophonie', 'Connaissances de base en neurologie'],
      program: [
        {
          title: 'Module 1 : Fondements théoriques',
          duration: '2h',
          content: ['Mécanismes de neuroplasticité', 'Facteurs influençant la plasticité', 'Applications en rééducation']
        },
        {
          title: 'Module 2 : Applications pratiques',
          duration: '2h',
          content: ['Protocoles de rééducation', 'Études de cas', 'Outils d\'évaluation', 'Suivi des progrès']
        }
      ],
      certification: true,
      rating: 4.7,
      reviews: 23,
      isUserCreated: true,
      status: 'validated'
    }
  ];

  const filters = [
    { id: 'all', label: 'Toutes' },
    { id: 'Présentiel', label: 'Présentiel' },
    { id: 'En ligne', label: 'En ligne' },
    { id: 'Hybride', label: 'Hybride' }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Présentiel':
        return <Building className="h-4 w-4" />;
      case 'En ligne':
        return <Globe className="h-4 w-4" />;
      case 'Hybride':
        return <BookOpen className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Présentiel':
        return 'bg-blue-100 text-blue-800';
      case 'En ligne':
        return 'bg-green-100 text-green-800';
      case 'Hybride':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredFormations = formations.filter(formation => {
    const matchesFilter = selectedFilter === 'all' || formation.type === selectedFilter;
    const matchesSearch = formation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         formation.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleInscription = (formation: any) => {
    setSelectedFormation(formation);
    setShowInscription(true);
  };

  const handleBackToFormations = () => {
    setShowInscription(false);
    setSelectedFormation(null);
  };

  if (showInscription && selectedFormation) {
    return (
      <FormationInscription 
        formation={selectedFormation} 
        onBack={handleBackToFormations}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Formations Disponibles</h2>
            <p className="text-gray-600 mt-1">Développez vos compétences avec nos formations spécialisées</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">{filteredFormations.length} formation(s)</span>
          </div>
        </div>

        {/* Filtres et recherche */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher une formation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <div className="flex space-x-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedFilter === filter.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Liste des formations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredFormations.map((formation) => (
            <div key={formation.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-primary-200 transition-all duration-300">
              <div className="relative">
                <img
                  src={formation.image}
                  alt={formation.title}
                  className="w-full h-40 object-cover"
                />
                <div className="absolute top-3 left-3 flex space-x-2">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(formation.type)}`}>
                    {getTypeIcon(formation.type)}
                    <span className="ml-1">{formation.type}</span>
                  </span>
                  {formation.isUserCreated && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                      <Users className="h-3 w-3 mr-1" />
                      Communauté
                    </span>
                  )}
                </div>
                <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full">
                  <span className="text-sm font-bold text-primary-900">{formation.price}€</span>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="bg-black/70 text-white px-2 py-1 rounded text-xs">
                    {formation.level}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 flex items-center bg-black/70 text-white px-2 py-1 rounded text-xs">
                  <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                  {formation.rating}
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">
                  {formation.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {formation.description}
                </p>

                <div className="flex items-center text-xs text-gray-500 mb-3 space-x-3">
                  <div className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {formation.duration}
                  </div>
                  <div className="flex items-center">
                    <LocationIcon className="h-3 w-3 mr-1" />
                    {formation.type === 'Présentiel' ? formation.location : 'En ligne'}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-3 w-3 mr-1" />
                    {formation.maxParticipants - formation.currentParticipants} places
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-xs text-gray-600">Par {formation.instructor}</p>
                  <div className="flex items-center mt-1">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < Math.floor(formation.rating) ? 'fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 ml-1">({formation.reviews} avis)</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {formation.highlights.slice(0, 2).map((highlight, idx) => (
                      <span key={idx} className="inline-flex items-center text-xs text-secondary-600 bg-secondary-50 px-2 py-1 rounded">
                        <CheckCircle className="h-2 w-2 mr-1" />
                        {highlight}
                      </span>
                    ))}
                    {formation.highlights.length > 2 && (
                      <span className="text-xs text-gray-500">+{formation.highlights.length - 2} autres</span>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-gray-600 mb-1">Prochaines dates :</p>
                  <div className="flex items-center text-xs text-primary-900">
                    <Calendar className="h-3 w-3 mr-1" />
                    {formation.dates[0]}
                    {formation.dates.length > 1 && <span className="ml-1">+{formation.dates.length - 1} autres</span>}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <button 
                    onClick={() => handleInscription(formation)}
                    className="flex-1 bg-primary-600 text-white py-2 px-3 rounded-lg hover:bg-primary-700 transition-colors font-medium text-sm mr-2"
                  >
                    S'inscrire
                  </button>
                  <button className="px-3 py-2 border border-gray-300 rounded-lg hover:border-primary-300 hover:text-primary-900 transition-colors text-sm">
                    Détails
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredFormations.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Aucune formation trouvée pour ces critères</p>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <button className="inline-flex items-center px-6 py-3 bg-white border-2 border-primary-200 text-primary-900 rounded-xl hover:bg-primary-50 transition-colors font-medium">
            Voir toutes les formations
            <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormationsSection;