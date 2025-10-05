import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Calendar, 
  CreditCard, 
  MessageSquare, 
  Bot, 
  Users, 
  Mail, 
  Download, 
  Send,
  Heart,
  Shield,
  Lightbulb,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle,
  Star,
  Menu,
  X,
  BookOpen,
  Video,
  MapPin as LocationIcon,
  Clock,
  Euro,
  Library,
  FileCheck,
  GraduationCap,
  Award,
  Lock,
  Play
} from 'lucide-react';

const OrthoCabinetLanding: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const features = [
    {
      icon: FileText,
      title: 'Dossiers Médicaux & Rapports',
      description: 'Générez, exportez et envoyez par email vos dossiers médicaux, rapports de séances et évaluations en quelques clics.',
      highlights: ['Génération automatique', 'Export PDF/Word', 'Envoi par email', 'Templates personnalisables']
    },
    {
      icon: Calendar,
      title: 'Gestion des Rendez-vous',
      description: 'Planifiez et gérez facilement vos consultations avec un calendrier intelligent et des rappels automatiques.',
      highlights: ['Calendrier intuitif', 'Rappels SMS/Email', 'Gestion des annulations', 'Synchronisation mobile']
    },
    {
      icon: CreditCard,
      title: 'Facturation Simplifiée',
      description: 'Créez et gérez vos factures automatiquement avec suivi des paiements et relances.',
      highlights: ['Facturation automatique', 'Suivi des paiements', 'Relances automatiques', 'Export comptable']
    },
    {
      icon: MessageSquare,
      title: 'Messagerie Sécurisée',
      description: 'Communiquez en toute sécurité avec vos patients et confrères via notre messagerie cryptée.',
      highlights: ['Messages cryptés', 'Partage de fichiers', 'Groupes de discussion', 'Notifications temps réel']
    },
    {
      icon: Bot,
      title: 'Assistant IA',
      description: 'Bénéficiez de l\'aide de notre intelligence artificielle pour vos diagnostics et recommandations.',
      highlights: ['Aide au diagnostic', 'Suggestions thérapeutiques', 'Analyse de données', 'Veille scientifique']
    }
  ];

  const formations = [
    {
      id: 1,
      title: 'Troubles du langage oral chez l\'enfant',
      type: 'Présentiel',
      duration: '2 jours',
      location: 'Paris',
      price: 450,
      instructor: 'Dr. Marie Leclerc',
      description: 'Formation complète sur l\'évaluation et la prise en charge des troubles du langage oral.',
      highlights: ['Évaluation clinique', 'Outils thérapeutiques', 'Cas pratiques', 'Certification'],
      image: 'https://images.pexels.com/photos/8923077/pexels-photo-8923077.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      title: 'Dyslexie : approches modernes',
      type: 'En ligne',
      duration: '6h',
      location: 'Formation à distance',
      price: 180,
      instructor: 'Prof. Jean Dubois',
      description: 'Méthodes innovantes pour l\'évaluation et la rééducation de la dyslexie.',
      highlights: ['Outils numériques', 'Études de cas', 'Ressources téléchargeables', 'Suivi personnalisé'],
      image: 'https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      title: 'Bégaiement : thérapies comportementales',
      type: 'Hybride',
      duration: '1 jour + 3h en ligne',
      location: 'Lyon + Distanciel',
      price: 320,
      instructor: 'Dr. Sophie Martin',
      description: 'Approches thérapeutiques modernes pour la prise en charge du bégaiement.',
      highlights: ['Thérapie comportementale', 'Techniques de fluence', 'Suivi familial', 'Outils pratiques'],
      image: 'https://images.pexels.com/photos/8923162/pexels-photo-8923162.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      title: 'Troubles de la déglutition',
      type: 'Présentiel',
      duration: '3 jours',
      location: 'Marseille',
      price: 650,
      instructor: 'Dr. Thomas Leroy',
      description: 'Formation spécialisée sur l\'évaluation et la rééducation des troubles de la déglutition.',
      highlights: ['Anatomie fonctionnelle', 'Techniques de rééducation', 'Matériel spécialisé', 'Stage pratique'],
      image: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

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
      isPremium: false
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
      isPremium: true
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
      isPremium: true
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
      isPremium: false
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
      isPremium: true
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
      isPremium: false
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Bienveillance',
      description: 'Nous plaçons le bien-être des patients et des praticiens au cœur de nos préoccupations.'
    },
    {
      icon: Shield,
      title: 'Sécurité',
      description: 'Vos données et celles de vos patients sont protégées par les plus hauts standards de sécurité.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Nous développons constamment de nouvelles fonctionnalités pour améliorer votre pratique.'
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Présentiel':
        return <LocationIcon className="h-4 w-4" />;
      case 'En ligne':
        return <Video className="h-4 w-4" />;
      case 'Hybride':
        return <BookOpen className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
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

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">OrthoCabinet</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-primary-900 font-medium">Accueil</a>
              <a href="#about" className="text-gray-700 hover:text-primary-900 font-medium">À propos</a>
              <a href="#features" className="text-gray-700 hover:text-primary-900 font-medium">Fonctionnalités</a>
              <a href="#formations" className="text-gray-700 hover:text-primary-900 font-medium">Formations</a>
              <a href="#library" className="text-gray-700 hover:text-primary-900 font-medium">Bibliothèque</a>
              <Link to="/" className="text-gray-700 hover:text-primary-900 font-medium">OrthoCabinet Communauté</Link>
              <a href="#values" className="text-gray-700 hover:text-primary-900 font-medium">Nos valeurs</a>
              <a href="#contact" className="text-gray-700 hover:text-primary-900 font-medium">Contact</a>
              <button className="bg-primary-600 text-white px-6 py-2 rounded-xl hover:bg-primary-700 transition-colors font-medium">
                Essai gratuit
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-100 py-4">
              <div className="flex flex-col space-y-2">
                <a href="#home" className="px-3 py-2 text-gray-700 hover:text-primary-900 font-medium">Accueil</a>
                <a href="#about" className="px-3 py-2 text-gray-700 hover:text-primary-900 font-medium">À propos</a>
                <a href="#features" className="px-3 py-2 text-gray-700 hover:text-primary-900 font-medium">Fonctionnalités</a>
                <a href="#formations" className="px-3 py-2 text-gray-700 hover:text-primary-900 font-medium">Formations</a>
                <a href="#library" className="px-3 py-2 text-gray-700 hover:text-primary-900 font-medium">Bibliothèque</a>
                <Link to="/" className="px-3 py-2 text-gray-700 hover:text-primary-900 font-medium">OrthoCabinet Communauté</Link>
                <a href="#values" className="px-3 py-2 text-gray-700 hover:text-primary-900 font-medium">Nos valeurs</a>
                <a href="#contact" className="px-3 py-2 text-gray-700 hover:text-primary-900 font-medium">Contact</a>
                <button className="mx-3 mt-2 bg-primary-600 text-white px-6 py-2 rounded-xl hover:bg-primary-700 transition-colors font-medium">
                  Essai gratuit
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
                <Star className="h-4 w-4 mr-2" />
                Solution n°1 pour les orthophonistes
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Gérez votre cabinet d'orthophonie en toute{' '}
                <span className="text-primary-900">simplicité</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                OrthoCabinet vous accompagne au quotidien avec une solution complète : 
                dossiers patients, rendez-vous, facturation, messagerie et assistant IA.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-2xl hover:bg-primary-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl">
                  Commencer gratuitement
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                
                <button className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-700 text-lg font-semibold rounded-2xl hover:border-primary-300 hover:text-primary-900 transition-all duration-200">
                  Voir la démo
                </button>
              </div>

              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-900 mb-1">2000+</div>
                  <div className="text-sm text-gray-600">Orthophonistes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary-600 mb-1">50k+</div>
                  <div className="text-sm text-gray-600">Patients suivis</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-900 mb-1">99%</div>
                  <div className="text-sm text-gray-600">Satisfaction</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8">
                <img
                  src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Orthophoniste utilisant OrthoCabinet"
                  className="w-full h-80 object-cover rounded-2xl"
                />
                
                <div className="absolute -top-4 -left-4 bg-white p-4 rounded-xl shadow-lg">
                  <Calendar className="h-8 w-8 text-primary-900" />
                </div>
                
                <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                  <Bot className="h-8 w-8 text-secondary-600" />
                </div>
                
                <div className="absolute -bottom-4 right-8 bg-white px-4 py-2 rounded-xl shadow-lg">
                  <p className="text-sm font-medium text-gray-900">Dossier généré ✓</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              À propos d'OrthoCabinet
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Depuis 2020, nous développons des solutions innovantes pour simplifier 
              la gestion des cabinets d'orthophonie et améliorer la qualité des soins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-primary-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Notre Mission</h3>
              <p className="text-gray-600">
                Accompagner les orthophonistes dans leur pratique quotidienne avec des outils 
                modernes et intuitifs.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="h-6 w-6 text-secondary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Notre Vision</h3>
              <p className="text-gray-600">
                Révolutionner la gestion des cabinets d'orthophonie grâce à l'innovation 
                technologique et l'intelligence artificielle.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <Heart className="h-6 w-6 text-primary-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Notre Engagement</h3>
              <p className="text-gray-600">
                Garantir la sécurité des données et offrir un support client exceptionnel 
                à tous nos utilisateurs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Toutes les fonctionnalités dont vous avez besoin
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une suite complète d'outils professionnels conçus spécifiquement 
              pour les orthophonistes modernes.
            </p>
          </div>

          <div className="space-y-16">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                  <div className={isEven ? '' : 'lg:col-start-2'}>
                    <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-primary-900" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {feature.title}
                    </h3>
                    
                    <p className="text-lg text-gray-600 mb-6">
                      {feature.description}
                    </p>

                    <ul className="space-y-3">
                      {feature.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-secondary-500 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={isEven ? 'lg:col-start-2' : ''}>
                    <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 h-80 flex items-center justify-center">
                      <Icon className="h-32 w-32 text-primary-300" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Formations Section */}
      <section id="formations" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Formations Professionnelles
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Développez vos compétences avec nos formations spécialisées, 
              disponibles en présentiel, en ligne ou en format hybride.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {formations.map((formation) => (
              <div key={formation.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={formation.image}
                    alt={formation.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(formation.type)}`}>
                      {getTypeIcon(formation.type)}
                      <span className="ml-1">{formation.type}</span>
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full">
                    <span className="text-lg font-bold text-primary-900">{formation.price}€</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {formation.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {formation.description}
                  </p>

                  <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {formation.duration}
                    </div>
                    <div className="flex items-center">
                      <LocationIcon className="h-4 w-4 mr-1" />
                      {formation.location}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Formateur : {formation.instructor}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Au programme :</h4>
                    <ul className="space-y-1">
                      {formation.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="h-3 w-3 text-secondary-500 mr-2 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between">
                    <button className="flex-1 bg-primary-900 text-white py-3 px-4 rounded-xl hover:bg-primary-700 transition-colors font-medium mr-3">
                      S'inscrire
                    </button>
                    <button className="px-4 py-3 border border-gray-300 rounded-xl hover:border-primary-300 hover:text-primary-900 transition-colors">
                      <BookOpen className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="inline-flex items-center px-8 py-4 bg-white border-2 border-primary-200 text-primary-900 rounded-2xl hover:bg-primary-50 transition-colors font-medium">
              Voir toutes les formations
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Library Section */}
      <section id="library" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center">
                <Library className="h-8 w-8 text-primary-900" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Bibliothèque de Ressources
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Accédez à une collection complète de modèles, outils d'évaluation et cours 
              pour enrichir votre pratique professionnelle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {libraryItems.map((item) => {
              const Icon = item.icon;
              
              return (
                <div key={item.id} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-primary-200 transition-all duration-300 relative">
                  {item.isPremium && (
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-medium rounded-full">
                        <Star className="h-3 w-3 mr-1" />
                        Premium
                      </span>
                    </div>
                  )}

                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4">
                      <Icon className="h-6 w-6 text-primary-900" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                        {item.category}
                      </p>
                      <p className="text-sm text-secondary-600 font-medium">
                        {item.type}
                      </p>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4">
                    {item.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Inclus :</h4>
                    <ul className="space-y-1">
                      {item.items.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="h-3 w-3 text-secondary-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Euro className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-2xl font-bold text-gray-900">{item.price}</span>
                    </div>
                    <button className="bg-primary-600 text-white px-6 py-2 rounded-xl hover:bg-primary-700 transition-colors font-medium">
                      {item.isPremium ? (
                        <span className="flex items-center">
                          <Lock className="h-4 w-4 mr-1" />
                          Acheter
                        </span>
                      ) : (
                        'Télécharger'
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-900 mb-2">200+</div>
                <div className="text-sm text-gray-600">Ressources disponibles</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-600 mb-2">50+</div>
                <div className="text-sm text-gray-600">Modèles de rapports</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-900 mb-2">30+</div>
                <div className="text-sm text-gray-600">Cours spécialisés</div>
              </div>
            </div>
            
            <button className="inline-flex items-center px-8 py-4 bg-white border-2 border-primary-200 text-primary-900 rounded-2xl hover:bg-primary-50 transition-colors font-medium">
              Explorer la bibliothèque complète
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Community CTA - Enhanced */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium mb-6">
                <Users className="h-4 w-4 mr-2" />
                500+ membres actifs
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Rejoignez aussi notre{' '}
                <span className="text-yellow-300">communauté</span> !
              </h2>
              
              <p className="text-xl text-primary-100 mb-8 leading-relaxed">
                Découvrez OrthoCabinet Communauté : formations validées, échanges entre pairs, 
                partage de connaissances et développement professionnel continu dans un espace 
                dédié aux professionnels de l'orthophonie.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center text-primary-100">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <span>150+ formations certifiées</span>
                </div>
                <div className="flex items-center text-primary-100">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <span>Échanges entre pairs</span>
                </div>
                <div className="flex items-center text-primary-100">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <Award className="h-4 w-4" />
                  </div>
                  <span>Certificats reconnus</span>
                </div>
                <div className="flex items-center text-primary-100">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <Users className="h-4 w-4" />
                  </div>
                  <span>Réseau professionnel</span>
                </div>
              </div>

              <Link
                to="/"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-900 text-lg font-bold rounded-2xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Users className="mr-2 h-5 w-5" />
                Découvrir la communauté
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Membre"
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="text-white">
                      <p className="font-medium">Dr. Sophie Martin</p>
                      <p className="text-sm text-primary-100">Orthophoniste libérale</p>
                    </div>
                  </div>
                  <p className="text-white italic">
                    "Une plateforme exceptionnelle qui m'a permis de me tenir à jour 
                    sur les dernières pratiques en orthophonie."
                  </p>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section id="values" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos valeurs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Les principes qui guident notre développement et notre relation 
              avec nos utilisateurs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              
              return (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-sm text-center hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-primary-900" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Contactez-nous
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une question ? Besoin d'aide ? Notre équipe est là pour vous accompagner.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary-900" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Email</h3>
                  <p className="text-gray-600">contact@orthocabinet.fr</p>
                  <p className="text-gray-600">support@orthocabinet.fr</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-secondary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Téléphone</h3>
                  <p className="text-gray-600">01 23 45 67 89</p>
                  <p className="text-sm text-gray-500">Lun-Ven 9h-18h</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary-900" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Adresse</h3>
                  <p className="text-gray-600">123 Avenue de la Santé</p>
                  <p className="text-gray-600">75014 Paris, France</p>
                </div>
              </div>
            </div>

            <form className="bg-gray-50 p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Votre prénom"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Sujet
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Sujet de votre message"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Votre message..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-600 text-white py-3 px-6 rounded-xl hover:bg-primary-700 transition-colors font-medium"
                >
                  Envoyer le message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">OrthoCabinet</span>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                La solution complète pour la gestion de votre cabinet d'orthophonie. 
                Simplifiez votre quotidien et concentrez-vous sur l'essentiel : vos patients.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Produits</h3>
              <ul className="space-y-2">
                <li><a href="#features" className="text-gray-300 hover:text-white transition-colors">Fonctionnalités</a></li>
                <li><a href="#formations" className="text-gray-300 hover:text-white transition-colors">Formations</a></li>
                <li><a href="#library" className="text-gray-300 hover:text-white transition-colors">Bibliothèque</a></li>
                <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Communauté</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Statut</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; 2024 OrthoCabinet. Tous droits réservés.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Mentions légales
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Politique de confidentialité
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                CGU
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default OrthoCabinetLanding;