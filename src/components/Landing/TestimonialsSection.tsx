import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'Dr. Sophie Martin',
      role: 'Orthophoniste libérale',
      location: 'Lyon',
      image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=300',
      content: 'Une plateforme exceptionnelle qui m\'a permis de me tenir à jour sur les dernières pratiques en orthophonie. Les formations sont de qualité et la communauté est très active.',
      rating: 5
    },
    {
      name: 'Marie Dubois',
      role: 'Étudiante en orthophonie',
      location: 'Bordeaux',
      image: 'https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=300',
      content: 'Grâce à OrthoCabinet Communauté, j\'ai pu enrichir mes connaissances et échanger avec des professionnels expérimentés. Un vrai plus pour ma formation !',
      rating: 5
    },
    {
      name: 'Thomas Leroy',
      role: 'Orthophoniste en centre de rééducation',
      location: 'Marseille',
      image: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=300',
      content: 'L\'espace de discussion est formidable pour partager nos expériences et trouver des solutions à nos questionnements quotidiens. Je recommande vivement !',
      rating: 5
    }
  ];

  return (
    <section id="temoignages" className="py-20 bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ce que disent nos membres
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez les témoignages de professionnels et étudiants qui font confiance 
            à notre communauté pour leur développement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary-200" />
              
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-xs text-gray-500">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed italic">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>

        {/* Stats supplémentaires */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-900 mb-2">4.9/5</div>
              <div className="text-sm text-gray-600">Note moyenne</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary-600 mb-2">95%</div>
              <div className="text-sm text-gray-600">Recommandent la plateforme</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-900 mb-2">500+</div>
              <div className="text-sm text-gray-600">Membres satisfaits</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary-600 mb-2">24h</div>
              <div className="text-sm text-gray-600">Temps de réponse moyen</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;