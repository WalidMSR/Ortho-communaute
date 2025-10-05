import React, { useState } from 'react';
import { 
  Library, 
  FileText, 
  FileCheck, 
  GraduationCap, 
  Award, 
  BookOpen, 
  Euro, 
  CheckCircle, 
  ArrowRight, 
  Star, 
  Lock, 
  Download,
  Search,
  Filter
} from 'lucide-react';

const LibrarySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const libraryItems = [
    {
      id: 1,
      category: 'Modèles de rapports',
      title: 'Pack Rapports Bilan Orthophonique',
      type: 'Templates',
      price: 29,
      description: 'Collection complète de modèles de rapports pour bilans orthophoniques.',
      items: ['15 modèles de rapports', 'Format Word et PDF', 'Personnalisables', 'Mise à jour gratuite'],
      icon: FileCheck,
      isPremium: false,
      downloads: 1250,
      rating: 4.8
    },
    {
      id: 2,
      category: 'Évaluations',
      title: 'Batteries d\'évaluation langage oral',
      type: 'Outils',
      price: 45,
      description: 'Outils d\'évaluation standardisés pour le langage oral chez l\'enfant.',
      items: ['10 tests standardisés', 'Grilles de cotation', 'Normes par âge', 'Guide d\'interprétation'],
      icon: Award,
      isPremium: true,
      downloads: 890,
      rating: 4.9
    },
    {
      id: 3,
      category: 'Cours',
      title: 'Neuroanatomie appliquée à l\'orthophonie',
      type: 'Formation',
      price: 89,
      description: 'Cours complet sur les bases neuroanatomiques des troubles du langage.',
      items: ['12 modules vidéo', '4h de contenu', 'Schémas interactifs', 'Quiz d\'évaluation'],
      icon: GraduationCap,
      isPremium: true,
      downloads: 567,
      rating: 4.7
    },
    {
      id: 4,
      category: 'Modèles de rapports',
      title: 'Rapports de séances thérapeutiques',
      type: 'Templates',
      price: 19,
      description: 'Modèles pour documenter vos séances de rééducation.',
      items: ['8 modèles de séances', 'Suivi de progression', 'Objectifs thérapeutiques', 'Format numérique'],
      icon: FileText,
      isPremium: false,
      downloads: 2100,
      rating: 4.6
    },
    {
      id: 5,
      category: 'Cours',
      title: 'Phonétique et phonologie clinique',
      type: 'Formation',
      price: 120,
      description: 'Formation approfondie sur les aspects phonétiques en orthophonie.',
      items: ['15 modules', 'Exercices pratiques', 'Enregistrements audio', 'Certificat de formation'],
      icon: BookOpen,
      isPremium: true,
      downloads: 423,
      rating: 4.9
    },
    {
      id: 6,
      category: 'Évaluations',
      title: 'Tests de compréhension écrite',
      type: 'Outils',
      price: 35,
      description: 'Batterie complète pour évaluer la compréhension en lecture.',
      items: ['6 tests par niveau', 'Matériel imprimable', 'Barèmes normatifs', 'Analyse qualitative'],
      icon: FileCheck,
      isPremium: false,
      downloads: 756,
      rating: 4.5
    },
    {
      id: 7,
      category: 'Modèles de rapports',
      title: 'Comptes-rendus d\'évaluation',
      type: 'Templates',
      price: 25,
      description: 'Templates professionnels pour vos comptes-rendus d\'évaluation.',
      items: ['12 modèles différents', 'Adaptables par pathologie', 'Graphiques intégrés', 'Export automatique'],
      icon: FileText,
      isPremium: false,
      downloads: 1680,
      rating: 4.7
    },
    {
      id: 8,
      category: 'Cours',
      title: 'Troubles du spectre autistique',
      type: 'Formation',
      price: 95,
      description: 'Formation spécialisée sur la prise en charge orthophonique dans l\'autisme.',
      items: ['10 modules vidéo', 'Études de cas', 'Outils spécialisés', 'Ressources familles'],
      icon: GraduationCap,
      isPremium: true,
      downloads: 345,
      rating: 4.8
    }
  ];

  const categories = [
    { id: 'all', label: 'Toutes les catégories' },
    { id: 'Modèles de rapports', label: 'Modèles de rapports' },
    { id: 'Évaluations', label: 'Évaluations' },
    { id: 'Cours', label: 'Cours' }
  ];

  const filteredItems = libraryItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-3 w-3 ${
              i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-1 text-xs text-gray-600">{rating}</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
              <Library className="h-6 w-6 text-primary-900" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Bibliothèque de Ressources</h2>
              <p className="text-gray-600">Modèles, outils et formations pour votre pratique</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-900">{libraryItems.length}</div>
            <div className="text-sm text-gray-500">ressources</div>
          </div>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-primary-50 p-4 rounded-xl text-center">
            <div className="text-2xl font-bold text-primary-900">50+</div>
            <div className="text-sm text-gray-600">Modèles</div>
          </div>
          <div className="bg-secondary-50 p-4 rounded-xl text-center">
            <div className="text-2xl font-bold text-secondary-600">30+</div>
            <div className="text-sm text-gray-600">Outils</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-xl text-center">
            <div className="text-2xl font-bold text-purple-600">25+</div>
            <div className="text-sm text-gray-600">Cours</div>
          </div>
          <div className="bg-orange-50 p-4 rounded-xl text-center">
            <div className="text-2xl font-bold text-orange-600">10k+</div>
            <div className="text-sm text-gray-600">Téléchargements</div>
          </div>
        </div>

        {/* Filtres et recherche */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher dans la bibliothèque..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Grille des ressources */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            
            return (
              <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:border-primary-200 transition-all duration-300 relative">
                {item.isPremium && (
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-medium rounded-full">
                      <Star className="h-2 w-2 mr-1" />
                      Premium
                    </span>
                  </div>
                )}

                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                      <Icon className="h-5 w-5 text-primary-900" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                        {item.category}
                      </p>
                      <p className="text-xs text-secondary-600 font-medium">
                        {item.type}
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">
                  {item.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                    <span>{item.downloads} téléchargements</span>
                    {renderStars(item.rating)}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Inclus :</h4>
                  <ul className="space-y-1">
                    {item.items.slice(0, 2).map((feature, idx) => (
                      <li key={idx} className="flex items-center text-xs text-gray-600">
                        <CheckCircle className="h-2 w-2 text-secondary-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                    {item.items.length > 2 && (
                      <li className="text-xs text-gray-500">+{item.items.length - 2} autres éléments</li>
                    )}
                  </ul>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Euro className="h-3 w-3 text-gray-400 mr-1" />
                    <span className="text-lg font-bold text-gray-900">{item.price}</span>
                  </div>
                  <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium text-sm">
                    {item.isPremium ? (
                      <span className="flex items-center">
                        <Lock className="h-3 w-3 mr-1" />
                        Acheter
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Download className="h-3 w-3 mr-1" />
                        Télécharger
                      </span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <Library className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Aucune ressource trouvée pour ces critères</p>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <button className="inline-flex items-center px-6 py-3 bg-white border-2 border-primary-200 text-primary-900 rounded-xl hover:bg-primary-50 transition-colors font-medium">
            Explorer toute la bibliothèque
            <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LibrarySection;