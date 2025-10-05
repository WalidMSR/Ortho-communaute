import React, { useState } from 'react';
import { Upload, Calendar, User, FileText, Link, Save, AlertCircle, CheckCircle, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const ProposeTraining: React.FC = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    instructor: '',
    duration: '',
    category: '',
    contentType: 'upload',
    content: '',
    publicationDate: '',
    tags: '',
    price: '',
    maxParticipants: '',
    prerequisites: '',
    objectives: ''
  });

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // Vérifier si l'utilisateur est un professionnel
  const isAuthorized = user?.status === 'professional';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    // Effacer l'erreur si elle existe
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles = files.filter(file => {
      const validTypes = [
        'video/mp4', 'video/webm', 'video/avi', 'video/mov',
        'application/pdf', 'application/msword', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation'
      ];
      const maxSize = 500 * 1024 * 1024; // 500MB
      return validTypes.includes(file.type) && file.size <= maxSize;
    });
    
    if (validFiles.length !== files.length) {
      setErrors({
        ...errors,
        files: 'Certains fichiers ne sont pas supportés ou dépassent 500MB'
      });
    }
    
    setSelectedFiles(prev => [...prev, ...validFiles]);
    
    // Simulation du téléchargement
    validFiles.forEach(file => {
      const fileId = Math.random().toString(36).substr(2, 9);
      setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const currentProgress = prev[fileId] || 0;
          if (currentProgress >= 100) {
            clearInterval(interval);
            return prev;
          }
          return { ...prev, [fileId]: currentProgress + 10 };
        });
      }, 200);
    });
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = 'Titre requis';
    if (!formData.description.trim()) newErrors.description = 'Description requise';
    if (!formData.instructor.trim()) newErrors.instructor = 'Formateur requis';
    if (!formData.duration.trim()) newErrors.duration = 'Durée requise';
    if (!formData.category) newErrors.category = 'Catégorie requise';
    
    if (formData.contentType === 'upload' && selectedFiles.length === 0) {
      newErrors.files = 'Au moins un fichier est requis';
    }
    
    if (formData.contentType === 'link' && !formData.content.trim()) {
      newErrors.content = 'URL requise';
    }
    
    if (formData.contentType === 'link' && formData.content.trim()) {
      try {
        new URL(formData.content);
      } catch {
        newErrors.content = 'URL invalide';
      }
    }

    if (formData.price && isNaN(Number(formData.price))) {
      newErrors.price = 'Prix invalide';
    }

    if (formData.maxParticipants && isNaN(Number(formData.maxParticipants))) {
      newErrors.maxParticipants = 'Nombre de participants invalide';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    
    try {
      // Simulation de soumission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitted(true);
      
      // Reset après 3 secondes
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          title: '',
          description: '',
          instructor: '',
          duration: '',
          category: '',
          contentType: 'upload',
          content: '',
          publicationDate: '',
          tags: '',
          price: '',
          maxParticipants: '',
          prerequisites: '',
          objectives: ''
        });
        setSelectedFiles([]);
      }, 3000);
    } catch (error) {
      setErrors({ general: 'Erreur lors de la soumission. Veuillez réessayer.' });
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Si l'utilisateur n'est pas autorisé
  if (!isAuthorized) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="h-8 w-8 text-orange-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Accès Restreint
            </h2>
            <p className="text-gray-600 mb-6">
              Seuls les professionnels orthophonistes peuvent proposer des formations. 
              Cette restriction garantit la qualité et la pertinence du contenu proposé.
            </p>
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="font-semibold text-blue-900 mb-2">Vous êtes étudiant ?</h3>
              <p className="text-blue-800 text-sm">
                Une fois diplômé, vous pourrez mettre à jour votre statut dans votre profil 
                et accéder à cette fonctionnalité pour partager votre expertise avec la communauté.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Confirmation de soumission
  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Formation Soumise avec Succès !
            </h2>
            <p className="text-gray-600 mb-6">
              Votre proposition de formation a été envoyée à notre équipe pédagogique. 
              Elle sera examinée sous 48-72h et vous recevrez une notification par email.
            </p>
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="font-semibold text-blue-900 mb-2">Prochaines étapes :</h3>
              <ul className="text-blue-800 text-sm space-y-1 text-left">
                <li>• Examen du contenu par notre équipe</li>
                <li>• Vérification de la qualité pédagogique</li>
                <li>• Validation et mise en ligne</li>
                <li>• Notification de publication</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Proposer une formation
          </h1>
          <p className="text-gray-600">
            Partagez votre expertise avec la communauté OrthoCabinet
          </p>
          <div className="mt-4 p-4 bg-green-50 rounded-xl border border-green-200">
            <p className="text-green-800 text-sm">
              ✓ Vous êtes autorisé à proposer des formations en tant que professionnel
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {errors.general && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
              {errors.general}
            </div>
          )}

          {/* Informations générales */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FileText className="h-5 w-5 mr-2 text-primary-900" />
              Informations générales
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Titre de la formation *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors.title ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Ex: Prise en charge des troubles de la déglutition"
                />
                {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
              </div>

              <div className="md:col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors.description ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Décrivez le contenu, les objectifs et le public cible de votre formation..."
                />
                {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
              </div>

              <div>
                <label htmlFor="instructor" className="block text-sm font-medium text-gray-700 mb-2">
                  Formateur/trice *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    id="instructor"
                    name="instructor"
                    required
                    value={formData.instructor}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                      errors.instructor ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Nom du formateur"
                  />
                </div>
                {errors.instructor && <p className="mt-1 text-sm text-red-600">{errors.instructor}</p>}
              </div>

              <div>
                <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">
                  Durée estimée *
                </label>
                <input
                  type="text"
                  id="duration"
                  name="duration"
                  required
                  value={formData.duration}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors.duration ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Ex: 2h 30min"
                />
                {errors.duration && <p className="mt-1 text-sm text-red-600">{errors.duration}</p>}
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  Catégorie *
                </label>
                <select
                  id="category"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors.category ? 'border-red-300' : 'border-gray-300'
                  }`}
                >
                  <option value="">Sélectionner une catégorie</option>
                  <option value="langage-oral">Langage oral</option>
                  <option value="langage-ecrit">Langage écrit</option>
                  <option value="deglutition">Déglutition</option>
                  <option value="voix">Voix</option>
                  <option value="neurologie">Neurologie</option>
                  <option value="evaluation">Évaluation</option>
                  <option value="autre">Autre</option>
                </select>
                {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
              </div>

              <div>
                <label htmlFor="publicationDate" className="block text-sm font-medium text-gray-700 mb-2">
                  Date de publication souhaitée
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    id="publicationDate"
                    name="publicationDate"
                    value={formData.publicationDate}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                  Prix (€) - Optionnel
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors.price ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="0.00"
                />
                {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
              </div>

              <div>
                <label htmlFor="maxParticipants" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre max de participants
                </label>
                <input
                  type="number"
                  id="maxParticipants"
                  name="maxParticipants"
                  min="1"
                  value={formData.maxParticipants}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors.maxParticipants ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Ex: 20"
                />
                {errors.maxParticipants && <p className="mt-1 text-sm text-red-600">{errors.maxParticipants}</p>}
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="objectives" className="block text-sm font-medium text-gray-700 mb-2">
                Objectifs pédagogiques
              </label>
              <textarea
                id="objectives"
                name="objectives"
                rows={3}
                value={formData.objectives}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Listez les objectifs d'apprentissage de votre formation..."
              />
            </div>

            <div className="mt-6">
              <label htmlFor="prerequisites" className="block text-sm font-medium text-gray-700 mb-2">
                Prérequis
              </label>
              <textarea
                id="prerequisites"
                name="prerequisites"
                rows={2}
                value={formData.prerequisites}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Diplômes, expérience ou connaissances requises..."
              />
            </div>
          </div>

          {/* Contenu de la formation */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Upload className="h-5 w-5 mr-2 text-primary-900" />
              Contenu de la formation
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Type de contenu *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="radio"
                      id="upload"
                      name="contentType"
                      value="upload"
                      checked={formData.contentType === 'upload'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <label
                      htmlFor="upload"
                      className={`flex items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        formData.contentType === 'upload'
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <Upload className="h-5 w-5 mr-2" />
                      <span className="font-medium">Télécharger des fichiers</span>
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      id="link"
                      name="contentType"
                      value="link"
                      checked={formData.contentType === 'link'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <label
                      htmlFor="link"
                      className={`flex items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        formData.contentType === 'link'
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <Link className="h-5 w-5 mr-2" />
                      <span className="font-medium">Lien externe</span>
                    </label>
                  </div>
                </div>
              </div>

              {formData.contentType === 'upload' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fichiers de formation *
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary-300 transition-colors">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">Cliquez pour télécharger ou glissez-déposez vos fichiers</p>
                    <p className="text-sm text-gray-500 mb-4">
                      Formats supportés: MP4, WebM, AVI, MOV, PDF, DOC, DOCX, PPT, PPTX (max 500MB)
                    </p>
                    <input
                      type="file"
                      multiple
                      accept=".mp4,.webm,.avi,.mov,.pdf,.doc,.docx,.ppt,.pptx"
                      onChange={handleFileSelect}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 cursor-pointer transition-colors"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Sélectionner des fichiers
                    </label>
                  </div>
                  {errors.files && <p className="mt-2 text-sm text-red-600">{errors.files}</p>}

                  {/* Fichiers sélectionnés */}
                  {selectedFiles.length > 0 && (
                    <div className="mt-4 space-y-3">
                      <h4 className="font-medium text-gray-900">Fichiers sélectionnés :</h4>
                      {selectedFiles.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              {file.type.startsWith('video/') ? (
                                <Upload className="h-4 w-4 text-blue-600" />
                              ) : (
                                <FileText className="h-4 w-4 text-blue-600" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{file.name}</p>
                              <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="text-red-500 hover:text-red-700 transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {formData.contentType === 'link' && (
                <div>
                  <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                    URL de la formation *
                  </label>
                  <input
                    type="url"
                    id="content"
                    name="content"
                    required
                    value={formData.content}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                      errors.content ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="https://exemple.com/ma-formation"
                  />
                  {errors.content && <p className="mt-1 text-sm text-red-600">{errors.content}</p>}
                  <p className="mt-2 text-sm text-gray-500">
                    Lien vers votre plateforme de formation, vidéo YouTube, site web, etc.
                  </p>
                </div>
              )}

              <div>
                <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
                  Mots-clés (séparés par des virgules)
                </label>
                <input
                  type="text"
                  id="tags"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Ex: déglutition, enfant, rééducation, exercices"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Ajoutez des mots-clés pour faciliter la recherche de votre formation
                </p>
              </div>
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              * Champs obligatoires
            </p>
            
            <div className="flex space-x-4">
              <button
                type="button"
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Enregistrer en brouillon
              </button>
              
              <button
                type="submit"
                disabled={loading}
                className="flex items-center px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                ) : (
                  <Save className="h-5 w-5 mr-2" />
                )}
                {loading ? 'Envoi en cours...' : 'Soumettre pour validation'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProposeTraining;