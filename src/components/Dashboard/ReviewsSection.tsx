import React, { useState } from 'react';
import { 
  Star, 
  MessageSquare, 
  ThumbsUp, 
  ThumbsDown, 
  Filter, 
  Search,
  Send,
  MoreHorizontal,
  Flag,
  Edit3,
  Trash2,
  CheckCircle,
  User,
  Calendar,
  BookOpen,
  Award,
  TrendingUp
} from 'lucide-react';

const ReviewsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('formations');
  const [selectedRating, setSelectedRating] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [newReview, setNewReview] = useState({
    rating: 0,
    title: '',
    content: '',
    formationId: null as number | null
  });
  const [showReviewForm, setShowReviewForm] = useState(false);

  const formationReviews = [
    {
      id: 1,
      formationId: 1,
      formationTitle: 'Troubles du langage oral chez l\'enfant',
      userName: 'Dr. Sophie Martin',
      userAvatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 5,
      title: 'Formation exceptionnelle !',
      content: 'Cette formation m\'a apporté énormément de connaissances pratiques. Les cas cliniques étaient très bien choisis et l\'approche pédagogique excellente. Je recommande vivement !',
      date: '2024-03-15',
      helpful: 12,
      notHelpful: 1,
      verified: true,
      userHasVoted: false
    },
    {
      id: 2,
      formationId: 1,
      formationTitle: 'Troubles du langage oral chez l\'enfant',
      userName: 'Marie Dubois',
      userAvatar: 'https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4,
      title: 'Très instructif',
      content: 'Contenu de qualité avec de bons exemples pratiques. Seul bémol : j\'aurais aimé plus d\'exercices interactifs. Mais dans l\'ensemble, très satisfaite de cette formation.',
      date: '2024-03-10',
      helpful: 8,
      notHelpful: 0,
      verified: true,
      userHasVoted: false
    },
    {
      id: 3,
      formationId: 2,
      formationTitle: 'Dyslexie : approches modernes',
      userName: 'Thomas Leroy',
      userAvatar: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 5,
      title: 'Approche innovante',
      content: 'J\'ai particulièrement apprécié les outils numériques présentés. La formation est bien structurée et les ressources fournies sont de grande qualité.',
      date: '2024-03-08',
      helpful: 15,
      notHelpful: 2,
      verified: true,
      userHasVoted: false
    },
    {
      id: 4,
      formationId: 3,
      formationTitle: 'Bégaiement : thérapies comportementales',
      userName: 'Claire Moreau',
      userAvatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4,
      title: 'Formation complète',
      content: 'Excellente formation qui couvre bien les aspects théoriques et pratiques. Les techniques présentées sont directement applicables en cabinet.',
      date: '2024-03-05',
      helpful: 10,
      notHelpful: 1,
      verified: true,
      userHasVoted: false
    }
  ];

  const platformReviews = [
    {
      id: 1,
      userName: 'Dr. Sophie Martin',
      userAvatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 5,
      title: 'Plateforme exceptionnelle',
      content: 'OrthoCabinet Communauté a révolutionné ma pratique professionnelle. L\'interface est intuitive, les formations sont de qualité et la communauté est très active. Un outil indispensable !',
      date: '2024-03-20',
      helpful: 25,
      notHelpful: 2,
      verified: true,
      aspects: {
        interface: 5,
        contenu: 5,
        communaute: 5,
        support: 4
      }
    },
    {
      id: 2,
      userName: 'Marie Dubois',
      userAvatar: 'https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4,
      title: 'Très satisfaite',
      content: 'Excellente plateforme pour le développement professionnel. Les formations sont variées et de qualité. J\'apprécie particulièrement les échanges avec les autres membres.',
      date: '2024-03-18',
      helpful: 18,
      notHelpful: 1,
      verified: true,
      aspects: {
        interface: 4,
        contenu: 5,
        communaute: 5,
        support: 4
      }
    },
    {
      id: 3,
      userName: 'Thomas Leroy',
      userAvatar: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 5,
      title: 'Recommande vivement',
      content: 'Une plateforme complète qui répond parfaitement aux besoins des orthophonistes. Le système de badges et certifications est motivant. Bravo à l\'équipe !',
      date: '2024-03-15',
      helpful: 22,
      notHelpful: 0,
      verified: true,
      aspects: {
        interface: 5,
        contenu: 4,
        communaute: 4,
        support: 5
      }
    }
  ];

  const formations = [
    { id: 1, title: 'Troubles du langage oral chez l\'enfant' },
    { id: 2, title: 'Dyslexie : approches modernes' },
    { id: 3, title: 'Bégaiement : thérapies comportementales' },
    { id: 4, title: 'Troubles de la déglutition' }
  ];

  const tabs = [
    { id: 'formations', label: 'Avis Formations', icon: BookOpen },
    { id: 'platform', label: 'Avis Plateforme', icon: Star }
  ];

  const ratingFilters = [
    { id: 'all', label: 'Toutes les notes' },
    { id: '5', label: '5 étoiles' },
    { id: '4', label: '4 étoiles' },
    { id: '3', label: '3 étoiles' },
    { id: '2', label: '2 étoiles' },
    { id: '1', label: '1 étoile' }
  ];

  const currentReviews = activeTab === 'formations' ? formationReviews : platformReviews;
  
  const filteredReviews = currentReviews.filter(review => {
    const matchesRating = selectedRating === 'all' || review.rating.toString() === selectedRating;
    const matchesSearch = review.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.userName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesRating && matchesSearch;
  });

  const averageRating = currentReviews.reduce((sum, review) => sum + review.rating, 0) / currentReviews.length;
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: currentReviews.filter(review => review.rating === rating).length,
    percentage: (currentReviews.filter(review => review.rating === rating).length / currentReviews.length) * 100
  }));

  const renderStars = (rating: number, size: 'sm' | 'md' | 'lg' = 'md') => {
    const sizeClasses = {
      sm: 'h-3 w-3',
      md: 'h-4 w-4',
      lg: 'h-5 w-5'
    };

    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${sizeClasses[size]} ${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const handleSubmitReview = () => {
    if (newReview.rating > 0 && newReview.title && newReview.content) {
      // Simulation d'ajout d'avis
      alert('Avis ajouté avec succès !');
      setNewReview({ rating: 0, title: '', content: '', formationId: null });
      setShowReviewForm(false);
    }
  };

  const handleVote = (reviewId: number, type: 'helpful' | 'notHelpful') => {
    // Simulation de vote
    console.log(`Vote ${type} pour l'avis ${reviewId}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
              <Star className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Avis & Évaluations</h2>
              <p className="text-gray-600">Consultez et partagez vos retours d'expérience</p>
            </div>
          </div>
          <button
            onClick={() => setShowReviewForm(true)}
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium"
          >
            <Edit3 className="h-4 w-4 mr-2" />
            Écrire un avis
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                    isActive
                      ? 'border-primary-500 text-primary-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Statistiques */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Résumé des évaluations</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Note moyenne */}
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {averageRating.toFixed(1)}
            </div>
            {renderStars(Math.round(averageRating), 'lg')}
            <p className="text-gray-600 mt-2">
              Basé sur {currentReviews.length} avis
            </p>
          </div>

          {/* Distribution des notes */}
          <div className="space-y-2">
            {ratingDistribution.map((item) => (
              <div key={item.rating} className="flex items-center space-x-3">
                <span className="text-sm text-gray-600 w-8">{item.rating}★</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-8">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher dans les avis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            >
              {ratingFilters.map((filter) => (
                <option key={filter.id} value={filter.id}>
                  {filter.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Liste des avis */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-6">
          {filteredReviews.map((review) => (
            <div key={review.id} className="border-b border-gray-100 pb-6 last:border-b-0 last:pb-0">
              <div className="flex items-start space-x-4">
                <img
                  src={review.userAvatar}
                  alt={review.userName}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                
                <div className="flex-grow">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-semibold text-gray-900">{review.userName}</h4>
                        {review.verified && (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        )}
                      </div>
                      <div className="flex items-center space-x-2 mb-2">
                        {renderStars(review.rating)}
                        <span className="text-sm text-gray-500">
                          {new Date(review.date).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>

                  {activeTab === 'formations' && 'formationTitle' in review && (
                    <div className="mb-3">
                      <span className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                        <BookOpen className="h-3 w-3 mr-1" />
                        {review.formationTitle}
                      </span>
                    </div>
                  )}

                  <h5 className="font-medium text-gray-900 mb-2">{review.title}</h5>
                  <p className="text-gray-700 mb-4 leading-relaxed">{review.content}</p>

                  {activeTab === 'platform' && 'aspects' in review && (
                    <div className="mb-4 p-4 bg-gray-50 rounded-xl">
                      <h6 className="text-sm font-medium text-gray-700 mb-3">Évaluation détaillée :</h6>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Interface</span>
                          {renderStars(review.aspects.interface, 'sm')}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Contenu</span>
                          {renderStars(review.aspects.contenu, 'sm')}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Communauté</span>
                          {renderStars(review.aspects.communaute, 'sm')}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Support</span>
                          {renderStars(review.aspects.support, 'sm')}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-6">
                    <button
                      onClick={() => handleVote(review.id, 'helpful')}
                      className="flex items-center space-x-1 text-sm text-gray-500 hover:text-green-600 transition-colors"
                    >
                      <ThumbsUp className="h-4 w-4" />
                      <span>Utile ({review.helpful})</span>
                    </button>
                    
                    <button
                      onClick={() => handleVote(review.id, 'notHelpful')}
                      className="flex items-center space-x-1 text-sm text-gray-500 hover:text-red-600 transition-colors"
                    >
                      <ThumbsDown className="h-4 w-4" />
                      <span>Pas utile ({review.notHelpful})</span>
                    </button>
                    
                    <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                      <Flag className="h-4 w-4" />
                      <span>Signaler</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredReviews.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Aucun avis trouvé pour ces critères</p>
          </div>
        )}
      </div>

      {/* Modal d'ajout d'avis */}
      {showReviewForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Écrire un avis</h3>
              <button
                onClick={() => setShowReviewForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="space-y-6">
              {activeTab === 'formations' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Formation concernée
                  </label>
                  <select
                    value={newReview.formationId || ''}
                    onChange={(e) => setNewReview({...newReview, formationId: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Sélectionner une formation</option>
                    {formations.map((formation) => (
                      <option key={formation.id} value={formation.id}>
                        {formation.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Note globale
                </label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setNewReview({...newReview, rating: star})}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`h-8 w-8 ${
                          star <= newReview.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                        } hover:text-yellow-400 transition-colors`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Titre de l'avis
                </label>
                <input
                  type="text"
                  value={newReview.title}
                  onChange={(e) => setNewReview({...newReview, title: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Résumez votre expérience..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Votre avis détaillé
                </label>
                <textarea
                  value={newReview.content}
                  onChange={(e) => setNewReview({...newReview, content: e.target.value})}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Partagez votre expérience en détail..."
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setShowReviewForm(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSubmitReview}
                  disabled={!newReview.rating || !newReview.title || !newReview.content}
                  className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                >
                  Publier l'avis
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;