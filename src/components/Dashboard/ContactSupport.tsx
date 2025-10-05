import React, { useState } from 'react';
import { 
  MessageSquare, 
  Mail, 
  Phone, 
  Clock, 
  Send, 
  FileText, 
  AlertCircle, 
  CheckCircle, 
  HelpCircle,
  Bug,
  Lightbulb,
  Shield
} from 'lucide-react';

const ContactSupport: React.FC = () => {
  const [activeTab, setActiveTab] = useState('contact');
  const [formData, setFormData] = useState({
    subject: '',
    category: '',
    priority: 'normal',
    message: '',
    email: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    { id: 'technical', label: 'Problème technique', icon: Bug },
    { id: 'account', label: 'Compte utilisateur', icon: Shield },
    { id: 'formation', label: 'Formations', icon: FileText },
    { id: 'billing', label: 'Facturation', icon: AlertCircle },
    { id: 'suggestion', label: 'Suggestion', icon: Lightbulb },
    { id: 'other', label: 'Autre', icon: HelpCircle }
  ];

  const priorities = [
    { id: 'low', label: 'Faible', color: 'text-green-600 bg-green-100' },
    { id: 'normal', label: 'Normal', color: 'text-blue-600 bg-blue-100' },
    { id: 'high', label: 'Élevée', color: 'text-orange-600 bg-orange-100' },
    { id: 'urgent', label: 'Urgent', color: 'text-red-600 bg-red-100' }
  ];

  const faqItems = [
    {
      question: 'Comment modifier mon mot de passe ?',
      answer: 'Rendez-vous dans votre profil, section "Sécurité", puis cliquez sur "Changer le mot de passe". Vous devrez saisir votre mot de passe actuel puis le nouveau.'
    },
    {
      question: 'Comment m\'inscrire à une formation ?',
      answer: 'Allez dans la section "Formations disponibles", choisissez votre formation et cliquez sur "S\'inscrire". Suivez ensuite les étapes du processus d\'inscription.'
    },
    {
      question: 'Puis-je annuler mon inscription à une formation ?',
      answer: 'Oui, vous pouvez annuler gratuitement jusqu\'à 7 jours avant la formation. Au-delà, 50% du montant sera retenu selon nos conditions générales.'
    },
    {
      question: 'Comment accéder à mes certificats ?',
      answer: 'Vos certificats sont disponibles dans la section "Mes formations" une fois que vous avez terminé une formation avec succès.'
    },
    {
      question: 'Comment signaler un contenu inapproprié ?',
      answer: 'Cliquez sur les trois points à côté de la publication et sélectionnez "Signaler". Choisissez la raison du signalement et ajoutez des détails si nécessaire.'
    },
    {
      question: 'Comment modifier la visibilité de mon profil ?',
      answer: 'Dans votre profil, section "Confidentialité", vous pouvez choisir entre Public, Membres uniquement, ou Privé.'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulation d'envoi
    await new Promise(resolve => setTimeout(resolve, 2000));

    setLoading(false);
    setSubmitted(true);

    // Reset après 3 secondes
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        subject: '',
        category: '',
        priority: 'normal',
        message: '',
        email: '',
        phone: ''
      });
    }, 3000);
  };

  const tabs = [
    { id: 'contact', label: 'Nous contacter', icon: MessageSquare },
    { id: 'faq', label: 'FAQ', icon: HelpCircle }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 px-8 py-6">
          <div className="text-center text-white">
            <h1 className="text-2xl font-bold mb-2">Centre d'aide</h1>
            <p className="text-primary-100">
              Notre équipe est là pour vous accompagner
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-8">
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

        {/* Content */}
        <div className="p-8">
          {activeTab === 'contact' && (
            <div className="space-y-8">
              {/* Informations de contact */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-6 w-6 text-primary-900" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                  <p className="text-gray-600 text-sm">support@orthocabinet-communaute.fr</p>
                  <p className="text-gray-500 text-xs mt-1">Réponse sous 24h</p>
                </div>

                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="h-6 w-6 text-secondary-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Téléphone</h3>
                  <p className="text-gray-600 text-sm">01 23 45 67 89</p>
                  <p className="text-gray-500 text-xs mt-1">Lun-Ven 9h-18h</p>
                </div>

                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-6 w-6 text-primary-900" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Horaires</h3>
                  <p className="text-gray-600 text-sm">Lundi - Vendredi</p>
                  <p className="text-gray-500 text-xs mt-1">9h00 - 18h00</p>
                </div>
              </div>

              {/* Formulaire de contact */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Envoyer un message</h2>

                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Message envoyé !</h3>
                    <p className="text-gray-600">
                      Nous avons bien reçu votre message. Notre équipe vous répondra dans les plus brefs délais.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Sujet *
                        </label>
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="Résumé de votre demande"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Catégorie *
                        </label>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="">Sélectionner une catégorie</option>
                          {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                              {category.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Priorité
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {priorities.map((priority) => (
                          <label key={priority.id} className="flex items-center">
                            <input
                              type="radio"
                              name="priority"
                              value={priority.id}
                              checked={formData.priority === priority.id}
                              onChange={handleInputChange}
                              className="text-primary-900 focus:ring-primary-500"
                            />
                            <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${priority.color}`}>
                              {priority.label}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email de contact
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="votre@email.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Téléphone (optionnel)
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="06 12 34 56 78"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Décrivez votre demande en détail..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      ) : (
                        <Send className="h-5 w-5 mr-2" />
                      )}
                      {loading ? 'Envoi en cours...' : 'Envoyer le message'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Questions fréquentes</h2>
                <p className="text-gray-600">
                  Trouvez rapidement des réponses aux questions les plus courantes
                </p>
              </div>

              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl overflow-hidden">
                    <details className="group">
                      <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-100 transition-colors">
                        <h3 className="font-semibold text-gray-900 pr-4">{item.question}</h3>
                        <div className="flex-shrink-0">
                          <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center group-open:bg-primary-600 transition-colors">
                            <HelpCircle className="h-4 w-4 text-primary-900 group-open:text-white transition-colors" />
                          </div>
                        </div>
                      </summary>
                      <div className="px-6 pb-6">
                        <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                      </div>
                    </details>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Vous ne trouvez pas votre réponse ?</h3>
                <p className="text-gray-600 mb-4">
                  Notre équipe support est là pour vous aider
                </p>
                <button
                  onClick={() => setActiveTab('contact')}
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Nous contacter
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactSupport;