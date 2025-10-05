import React from 'react';
import { BookOpen, Share2, MessageSquare, Award, Users, Clock } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'Formations Validées',
      description: 'Accédez à un catalogue de formations certifiées par des experts reconnus en orthophonie.',
      color: 'primary'
    },
    {
      icon: Share2,
      title: 'Partage de Contenu',
      description: 'Proposez vos propres ressources pédagogiques et enrichissez la communauté.',
      color: 'secondary'
    },
    {
      icon: MessageSquare,
      title: 'Espace de Discussion',
      description: 'Échangez avec vos pairs, posez vos questions et partagez vos expériences.',
      color: 'primary'
    },
    {
      icon: Award,
      title: 'Certification Professionnelle',
      description: 'Obtenez des certificats reconnus pour votre développement professionnel continu.',
      color: 'secondary'
    },
    {
      icon: Users,
      title: 'Réseau Professionnel',
      description: 'Connectez-vous avec des orthophonistes partout en France et dans la francophonie.',
      color: 'primary'
    },
    {
      icon: Clock,
      title: 'Accès 24/7',
      description: 'Formez-vous à votre rythme, quand vous voulez, où vous voulez.',
      color: 'secondary'
    }
  ];

  return (
    <section id="fonctionnalites" className="py-20 bg-white">
      <div className="max-w-xl lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Une plateforme complète pour votre développement professionnel
          </h2>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">
            Découvrez tous les outils dont vous avez besoin pour enrichir votre pratique 
            et développer votre réseau professionnel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const colorClasses = feature.color === 'primary' 
              ? 'bg-primary-100 text-primary-900 group-hover:bg-primary-600 group-hover:text-white'
              : 'bg-primary-100 text-primary-900 group-hover:bg-primary-600 group-hover:text-white';

            return (
              <div
                key={index}
                className=" group p-4 lg:p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
              >
                <div className={`w-16 h-16 mx-auto rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${colorClasses}`}>
                  <Icon className="h-8 w-8" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-900 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA dans la section */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-primary-900 to-primary-600  text-white rounded-full text-md lg:text-lg font-semibold hover:from-primary-900 hover:to-primary-600 
          transform hover:scale-105 transition-all duration-200 shadow-lg cursor-pointer">
            Découvrir toutes les fonctionnalités
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;