import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, BookOpen } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-900 to-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-xl lg:max-w-3xl mx-auto">
          <h2 className="text-2xl lg:text-4xl font-bold text-white mb-6">
            Prêt à rejoindre la communauté ?
          </h2>
          
          <p className="text-lg text-primary-100 mb-10 leading-relaxed">
            Commencez dès aujourd'hui votre parcours de développement professionnel 
            avec des milliers d'orthophonistes qui partagent votre passion.
          </p>

          

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-primary-100 mb-12">
            <div className="flex flex-col items-center">
              <div className="w-18 h-18 lg:w-24 lg:h-24 bg-white/20 rounded-full flex items-center justify-center mb-3">
                <span className="text-4xl lg:text-5xl">🎓</span>
              </div>
              <p className="font-semibold">Formations certifiées</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-18 h-18 lg:w-24 lg:h-24 bg-white/20 rounded-full flex items-center justify-center mb-3">
                <span className="text-4xl lg:text-5xl">🤝</span>
              </div>
              <p className="font-semibold">Communauté bienveillante</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-18 h-18 lg:w-24 lg:h-24 bg-white/20 rounded-full flex items-center justify-center mb-3">
                <span className="text-4xl lg:text-5xl">🚀</span>
              </div>
              <p className="font-semibold">Développement continu</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center ">
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-900 text-md font-bold rounded-2xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Users className="mr-2 h-8 w-8" />
              Rejoindre la communauté
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            
            {/* <div className="flex items-center text-primary-100">
              <BookOpen className="mr-2 h-5 w-5" />
              <span className="text-lg">Accès gratuit aux premières formations</span>
            </div> */}
          </div>


        </div>
      </div>
    </section>
  );
};

export default CTASection;