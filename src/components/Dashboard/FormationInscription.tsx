import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Clock, 
  Euro, 
  User, 
  CheckCircle, 
  CreditCard, 
  FileText, 
  Download,
  Star,
  Users,
  BookOpen,
  Award,
  Phone,
  Mail,
  Building,
  AlertCircle,
  Check,
  Globe
} from 'lucide-react';

interface Formation {
  id: number;
  title: string;
  type: string;
  duration: string;
  durationUnit: string;
  location: string;
  address: string;
  price: number;
  instructor: string;
  description: string;
  highlights: string[];
  image: string;
  category: string;
  level: string;
  dates: string[];
  maxParticipants: number;
  currentParticipants: number;
  prerequisites: string[];
  program: {
    title: string;
    duration: string;
    content: string[];
  }[];
  certification: boolean;
  rating: number;
  reviews: number;
}

interface FormationInscriptionProps {
  formation: Formation;
  onBack: () => void;
}

const FormationInscription: React.FC<FormationInscriptionProps> = ({ formation, onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [formData, setFormData] = useState({
    // Informations personnelles
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    profession: '',
    experience: '',
    
    // Informations professionnelles
    workplace: '',
    workplaceAddress: '',
    siret: '',
    
    // Préférences
    dietaryRestrictions: '',
    accessibility: '',
    motivation: '',
    
    // Facturation
    billingType: 'individual', // individual | company
    companyName: '',
    companyAddress: '',
    vatNumber: '',
    
    // Paiement
    paymentMethod: 'card', // card | transfer | check
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = [
    { id: 1, title: 'Informations personnelles', icon: User },
    { id: 2, title: 'Détails professionnels', icon: Building },
    { id: 3, title: 'Préférences', icon: FileText },
    { id: 4, title: 'Facturation', icon: Euro },
    { id: 5, title: 'Paiement', icon: CreditCard },
    { id: 6, title: 'Confirmation', icon: CheckCircle }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.firstName.trim()) newErrors.firstName = 'Prénom requis';
        if (!formData.lastName.trim()) newErrors.lastName = 'Nom requis';
        if (!formData.email.trim()) newErrors.email = 'Email requis';
        if (!formData.phone.trim()) newErrors.phone = 'Téléphone requis';
        if (!selectedDate) newErrors.selectedDate = 'Date de formation requise';
        break;
      case 2:
        if (!formData.profession.trim()) newErrors.profession = 'Profession requise';
        if (!formData.workplace.trim()) newErrors.workplace = 'Lieu de travail requis';
        break;
      case 4:
        if (formData.billingType === 'company') {
          if (!formData.companyName.trim()) newErrors.companyName = 'Nom de société requis';
          if (!formData.companyAddress.trim()) newErrors.companyAddress = 'Adresse société requise';
        }
        break;
      case 5:
        if (formData.paymentMethod === 'card') {
          if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Numéro de carte requis';
          if (!formData.expiryDate.trim()) newErrors.expiryDate = 'Date d\'expiration requise';
          if (!formData.cvv.trim()) newErrors.cvv = 'CVV requis';
          if (!formData.cardName.trim()) newErrors.cardName = 'Nom sur la carte requis';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setLoading(true);
    
    // Simulation du processus d'inscription
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Inscription réussie ! Vous recevrez un email de confirmation avec l\'accès à l\'espace de formation.');
    setLoading(false);
    onBack();
  };

  const getLocationIcon = () => {
    switch (formation.type) {
      case 'Présentiel':
        return <Building className="h-4 w-4" />;
      case 'En ligne':
        return <Globe className="h-4 w-4" />;
      case 'Hybride':
        return <BookOpen className="h-4 w-4" />;
      default:
        return <MapPin className="h-4 w-4" />;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations personnelles</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Prénom *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                      errors.firstName ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Votre prénom"
                  />
                  {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                      errors.lastName ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Votre nom"
                  />
                  {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                      errors.email ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="votre@email.com"
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                      errors.phone ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="06 12 34 56 78"
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-3">Choisir une date de formation *</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {formation.dates.map((date, index) => (
                  <div key={index}>
                    <input
                      type="radio"
                      id={`date-${index}`}
                      name="selectedDate"
                      value={date}
                      checked={selectedDate === date}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="sr-only"
                    />
                    <label
                      htmlFor={`date-${index}`}
                      className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        selectedDate === date
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <div className="flex items-center">
                        <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                        <span className="font-medium">{date}</span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {formation.maxParticipants - formation.currentParticipants} places restantes
                      </span>
                    </label>
                  </div>
                ))}
              </div>
              {errors.selectedDate && <p className="mt-2 text-sm text-red-600">{errors.selectedDate}</p>}
            </div>

            {/* Informations sur la formation */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h4 className="font-medium text-gray-900 mb-3">Détails de la formation</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center">
                  {getLocationIcon()}
                  <span className="ml-2">
                    <strong>Type :</strong> {formation.type}
                  </span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="ml-2">
                    <strong>Durée :</strong> {formation.duration}
                  </span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="ml-2">
                    <strong>Lieu :</strong> {formation.location}
                  </span>
                </div>
                <div className="flex items-center">
                  <Euro className="h-4 w-4 text-gray-400" />
                  <span className="ml-2">
                    <strong>Prix :</strong> {formation.price}€ TTC
                  </span>
                </div>
              </div>
              {formation.type === 'Présentiel' && formation.address && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <strong>Adresse :</strong> {formation.address}
                  </p>
                </div>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations professionnelles</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Profession *</label>
                <select
                  name="profession"
                  value={formData.profession}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.profession ? 'border-red-300' : 'border-gray-300'
                  }`}
                >
                  <option value="">Sélectionner</option>
                  <option value="orthophoniste">Orthophoniste</option>
                  <option value="etudiant">Étudiant en orthophonie</option>
                  <option value="medecin">Médecin</option>
                  <option value="psychologue">Psychologue</option>
                  <option value="autre">Autre</option>
                </select>
                {errors.profession && <p className="mt-1 text-sm text-red-600">{errors.profession}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Années d'expérience</label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">Sélectionner</option>
                  <option value="0-1">0-1 an</option>
                  <option value="2-5">2-5 ans</option>
                  <option value="6-10">6-10 ans</option>
                  <option value="11-20">11-20 ans</option>
                  <option value="20+">Plus de 20 ans</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Lieu de travail *</label>
              <input
                type="text"
                name="workplace"
                value={formData.workplace}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.workplace ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Cabinet, hôpital, centre de rééducation..."
              />
              {errors.workplace && <p className="mt-1 text-sm text-red-600">{errors.workplace}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Adresse du lieu de travail</label>
              <textarea
                name="workplaceAddress"
                value={formData.workplaceAddress}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Adresse complète"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Préférences et besoins spécifiques</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Motivation pour cette formation</label>
              <textarea
                name="motivation"
                value={formData.motivation}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Décrivez vos objectifs et attentes pour cette formation..."
              />
            </div>

            {formation.type === 'Présentiel' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Restrictions alimentaires</label>
                  <input
                    type="text"
                    name="dietaryRestrictions"
                    value={formData.dietaryRestrictions}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Allergies, régime spécial..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Besoins d'accessibilité</label>
                  <textarea
                    name="accessibility"
                    value={formData.accessibility}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Besoins spécifiques d'accessibilité..."
                  />
                </div>
              </>
            )}
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations de facturation</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Type de facturation</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="radio"
                    id="individual"
                    name="billingType"
                    value="individual"
                    checked={formData.billingType === 'individual'}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <label
                    htmlFor="individual"
                    className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      formData.billingType === 'individual'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <User className="h-5 w-5 mr-3" />
                    <span className="font-medium">Particulier</span>
                  </label>
                </div>
                
                <div>
                  <input
                    type="radio"
                    id="company"
                    name="billingType"
                    value="company"
                    checked={formData.billingType === 'company'}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <label
                    htmlFor="company"
                    className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      formData.billingType === 'company'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <Building className="h-5 w-5 mr-3" />
                    <span className="font-medium">Entreprise</span>
                  </label>
                </div>
              </div>
            </div>

            {formData.billingType === 'company' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom de l'entreprise *</label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                      errors.companyName ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Nom de votre entreprise"
                  />
                  {errors.companyName && <p className="mt-1 text-sm text-red-600">{errors.companyName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Adresse de l'entreprise *</label>
                  <textarea
                    name="companyAddress"
                    value={formData.companyAddress}
                    onChange={handleInputChange}
                    rows={3}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                      errors.companyAddress ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Adresse complète de facturation"
                  />
                  {errors.companyAddress && <p className="mt-1 text-sm text-red-600">{errors.companyAddress}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">SIRET</label>
                    <input
                      type="text"
                      name="siret"
                      value={formData.siret}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="123 456 789 00012"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Numéro de TVA</label>
                    <input
                      type="text"
                      name="vatNumber"
                      value={formData.vatNumber}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="FR12345678901"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Mode de paiement</h3>
            
            <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <input
                    type="radio"
                    id="card"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <label
                    htmlFor="card"
                    className={`flex flex-col items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      formData.paymentMethod === 'card'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <CreditCard className="h-6 w-6 mb-2" />
                    <span className="font-medium">Carte bancaire</span>
                    <span className="text-xs text-gray-500">Paiement immédiat</span>
                  </label>
                </div>
                
                <div>
                  <input
                    type="radio"
                    id="transfer"
                    name="paymentMethod"
                    value="transfer"
                    checked={formData.paymentMethod === 'transfer'}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <label
                    htmlFor="transfer"
                    className={`flex flex-col items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      formData.paymentMethod === 'transfer'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <Building className="h-6 w-6 mb-2" />
                    <span className="font-medium">Virement</span>
                    <span className="text-xs text-gray-500">Sous 3 jours</span>
                  </label>
                </div>
                
                <div>
                  <input
                    type="radio"
                    id="check"
                    name="paymentMethod"
                    value="check"
                    checked={formData.paymentMethod === 'check'}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <label
                    htmlFor="check"
                    className={`flex flex-col items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      formData.paymentMethod === 'check'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <FileText className="h-6 w-6 mb-2" />
                    <span className="font-medium">Chèque</span>
                    <span className="text-xs text-gray-500">Par courrier</span>
                  </label>
                </div>
              </div>
            </div>

            {formData.paymentMethod === 'card' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Numéro de carte *</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                      errors.cardNumber ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="1234 5678 9012 3456"
                  />
                  {errors.cardNumber && <p className="mt-1 text-sm text-red-600">{errors.cardNumber}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date d'expiration *</label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.expiryDate ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="MM/AA"
                    />
                    {errors.expiryDate && <p className="mt-1 text-sm text-red-600">{errors.expiryDate}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CVV *</label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.cvv ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="123"
                    />
                    {errors.cvv && <p className="mt-1 text-sm text-red-600">{errors.cvv}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom sur la carte *</label>
                  <input
                    type="text"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                      errors.cardName ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Nom tel qu'il apparaît sur la carte"
                  />
                  {errors.cardName && <p className="mt-1 text-sm text-red-600">{errors.cardName}</p>}
                </div>
              </div>
            )}

            {formData.paymentMethod === 'transfer' && (
              <div className="bg-blue-50 p-4 rounded-xl">
                <h4 className="font-medium text-blue-900 mb-2">Informations pour le virement</h4>
                <div className="text-sm text-blue-800 space-y-1">
                  <p><strong>Bénéficiaire :</strong> OrthoCabinet Formation</p>
                  <p><strong>IBAN :</strong> FR76 1234 5678 9012 3456 7890 123</p>
                  <p><strong>BIC :</strong> ABCDEFGH</p>
                  <p><strong>Référence :</strong> Formation-{formation.id}-{formData.lastName}</p>
                </div>
              </div>
            )}

            {formData.paymentMethod === 'check' && (
              <div className="bg-yellow-50 p-4 rounded-xl">
                <h4 className="font-medium text-yellow-900 mb-2">Paiement par chèque</h4>
                <div className="text-sm text-yellow-800 space-y-1">
                  <p><strong>À l'ordre de :</strong> OrthoCabinet Formation</p>
                  <p><strong>Adresse :</strong></p>
                  <p>OrthoCabinet Formation<br />
                     123 Avenue de la Formation<br />
                     75014 Paris</p>
                  <p><strong>Référence à noter au dos :</strong> Formation-{formation.id}</p>
                </div>
              </div>
            )}
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Récapitulatif de votre inscription</h3>
              <p className="text-gray-600">Vérifiez vos informations avant de confirmer</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-900">{formation.title}</h4>
                  <p className="text-sm text-gray-600">{formation.instructor}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary-900">{formation.price}€</p>
                  <p className="text-sm text-gray-500">TTC</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                  <span>{selectedDate}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-gray-400 mr-2" />
                  <span>{formation.duration}</span>
                </div>
                <div className="flex items-center">
                  {getLocationIcon()}
                  <span className="ml-2">{formation.location}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900">Participant</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>{formData.firstName} {formData.lastName}</p>
                  <p>{formData.email}</p>
                  <p>{formData.phone}</p>
                  <p>{formData.profession}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium text-gray-900">Paiement</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Mode : {
                    formData.paymentMethod === 'card' ? 'Carte bancaire' :
                    formData.paymentMethod === 'transfer' ? 'Virement' : 'Chèque'
                  }</p>
                  <p>Type : {formData.billingType === 'individual' ? 'Particulier' : 'Entreprise'}</p>
                  {formData.billingType === 'company' && <p>{formData.companyName}</p>}
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium mb-1">Accès à l'espace de formation</p>
                  <p>Après confirmation de votre inscription, vous recevrez un email avec les liens d'accès à l'espace collaboratif de la formation où vous pourrez échanger avec le formateur et les autres participants.</p>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-4 rounded-xl">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-orange-600 mr-3 mt-0.5" />
                <div className="text-sm text-orange-800">
                  <p className="font-medium mb-1">Conditions d'annulation</p>
                  <p>Annulation gratuite jusqu'à 7 jours avant la formation. Au-delà, 50% du montant sera retenu.</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Retour aux formations
        </button>
        
        <div className="text-right">
          <h1 className="text-2xl font-bold text-gray-900">Inscription à la formation</h1>
          <p className="text-gray-600">{formation.title}</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            
            return (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                  isCompleted 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : isActive 
                      ? 'bg-primary-500 border-primary-500 text-white' 
                      : 'bg-white border-gray-300 text-gray-400'
                }`}>
                  {isCompleted ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                
                <div className="ml-3 hidden md:block">
                  <p className={`text-sm font-medium ${
                    isActive ? 'text-primary-900' : isCompleted ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </p>
                </div>
                
                {index < steps.length - 1 && (
                  <div className={`hidden md:block w-16 h-0.5 ml-4 ${
                    isCompleted ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        {renderStepContent()}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Précédent
          </button>
          
          {currentStep < 6 ? (
            <button
              onClick={nextStep}
              className="px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium"
            >
              Suivant
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center px-8 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              ) : (
                <CheckCircle className="h-5 w-5 mr-2" />
              )}
              {loading ? 'Traitement...' : 'Confirmer l\'inscription'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormationInscription;