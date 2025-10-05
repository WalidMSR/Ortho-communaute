import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Users, BookOpen, MessageCircle } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20 lg:py-32">
      <div className="absolute inset-0 bg-white/60"></div>
      <div className="relative max-w-xl lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contenu textuel */}
          <div className="animate-slide-up mr-6 text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
              <Users className="h-4 w-4 mr-2" />
              Communauté active de 500+ professionnels
            </div>
            
            <h1 className="text-4xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Rejoignez la première{' '}
              <span className="text-primary-900">communauté </span>{' '}
              dédiée à l'orthophonie en Algérie.
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Accédez à des formations validées, partagez vos connaissances, 
              et échangez avec des pairs dans un environnement professionnel et bienveillant.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-700 text-md font-semibold rounded-2xl hover:border-primary-300 hover:text-primary-900 transition-all duration-200">
                <Play className="mr-2 h-5 w-5" />
                Découvrir les fonctionnalités
              </button>

              
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 bg-primary-600 text-white text-md font-semibold rounded-2xl hover:bg-primary-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                S'inscrire 
                <ArrowRight className="ml-2 h-5 w-5 " />
              </Link>
              
              
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-900 mb-1">150+</div>
                <div className="text-sm text-gray-600">Formations disponibles</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-600 mb-1">500+</div>
                <div className="text-sm text-gray-600">Membres actifs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-900 mb-1">95%</div>
                <div className="text-sm text-gray-600">Satisfaction utilisateurs</div>
              </div>
            </div>
          </div>

          {/* Illustration */}
          <div className="relative animate-slide-up">
            <div className="relative bg-white rounded-3xl shadow-2xl p-8">
              <img
                src="https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Orthophoniste en consultation"
                className="w-full h-80 object-cover rounded-2xl"
              />
              
              {/* Floating cards */}
              <div className="absolute -top-4 -left-4 bg-white p-4 rounded-xl shadow-lg animate-bounce-subtle">
                <BookOpen className="h-8 w-8 text-primary-900" />
              </div>
              
              <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg animate-bounce-subtle" style={{ animationDelay: '0.5s' }}>
                <MessageCircle className="h-8 w-8 text-secondary-600" />
              </div>
              
              <div className="absolute -bottom-4 right-8 bg-white px-4 py-2 rounded-xl shadow-lg">
                <p className="text-sm font-medium text-gray-900">Formation validée ✓</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;