import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MessageSquare, 
  Upload, 
  Download, 
  FileText, 
  Video, 
  Image, 
  Send, 
  Users, 
  Calendar, 
  Clock, 
  BookOpen,
  Star,
  CheckCircle,
  Eye,
  Share2,
  MoreHorizontal,
  Pin,
  Archive
} from 'lucide-react';

interface FormationWorkspaceProps {
  formation: any;
  onBack: () => void;
}

const FormationWorkspace: React.FC<FormationWorkspaceProps> = ({ formation, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [newMessage, setNewMessage] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: BookOpen },
    { id: 'discussions', label: 'Discussions', icon: MessageSquare },
    { id: 'resources', label: 'Ressources', icon: FileText },
    { id: 'participants', label: 'Participants', icon: Users }
  ];

  const messages = [
    {
      id: 1,
      author: 'Dr. Sophie Martin',
      role: 'Formateur',
      avatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100',
      time: '2h',
      content: 'Bonjour à tous ! Bienvenue dans l\'espace de notre formation. N\'hésitez pas à poser vos questions ici.',
      isPinned: true,
      isInstructor: true
    },
    {
      id: 2,
      author: 'Marie Dubois',
      role: 'Participant',
      avatar: 'https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=100',
      time: '1h',
      content: 'Merci pour cette formation ! J\'ai une question sur les exercices de déglutition présentés hier.',
      isPinned: false,
      isInstructor: false
    },
    {
      id: 3,
      author: 'Thomas Leroy',
      role: 'Participant',
      avatar: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=100',
      time: '45min',
      content: 'Excellente présentation ! Pourriez-vous partager les références bibliographiques mentionnées ?',
      isPinned: false,
      isInstructor: false
    }
  ];

  const resources = [
    {
      id: 1,
      name: 'Support de cours - Jour 1.pdf',
      type: 'pdf',
      size: '2.5 MB',
      uploadedBy: 'Dr. Sophie Martin',
      uploadDate: '2024-03-15',
      downloads: 12,
      description: 'Support principal de la première journée de formation'
    },
    {
      id: 2,
      name: 'Exercices pratiques.docx',
      type: 'document',
      size: '1.2 MB',
      uploadedBy: 'Dr. Sophie Martin',
      uploadDate: '2024-03-15',
      downloads: 8,
      description: 'Exercices à réaliser entre les sessions'
    },
    {
      id: 3,
      name: 'Démonstration technique.mp4',
      type: 'video',
      size: '45.8 MB',
      uploadedBy: 'Dr. Sophie Martin',
      uploadDate: '2024-03-16',
      downloads: 15,
      description: 'Vidéo de démonstration des techniques abordées'
    },
    {
      id: 4,
      name: 'Cas clinique - Patient A.pdf',
      type: 'pdf',
      size: '800 KB',
      uploadedBy: 'Marie Dubois',
      uploadDate: '2024-03-16',
      downloads: 5,
      description: 'Étude de cas partagée par un participant'
    }
  ];

  const participants = [
    {
      id: 1,
      name: 'Dr. Sophie Martin',
      role: 'Formateur',
      avatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'online',
      isInstructor: true
    },
    {
      id: 2,
      name: 'Marie Dubois',
      role: 'Orthophoniste libérale',
      avatar: 'https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'online',
      isInstructor: false
    },
    {
      id: 3,
      name: 'Thomas Leroy',
      role: 'Orthophoniste en EHPAD',
      avatar: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'offline',
      isInstructor: false
    },
    {
      id: 4,
      name: 'Claire Moreau',
      role: 'Étudiante en orthophonie',
      avatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'online',
      isInstructor: false
    }
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles(prev => [...prev, ...files]);
  };

  const handleSendMessage = () => {
    if (newMessage.trim() || selectedFiles.length > 0) {
      // Logique d'envoi du message
      setNewMessage('');
      setSelectedFiles([]);
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText className="h-5 w-5 text-red-600" />;
      case 'video':
        return <Video className="h-5 w-5 text-blue-600" />;
      case 'document':
        return <FileText className="h-5 w-5 text-blue-600" />;
      case 'image':
        return <Image className="h-5 w-5 text-green-600" />;
      default:
        return <FileText className="h-5 w-5 text-gray-600" />;
    }
  };

  const formatFileSize = (size: string) => {
    return size;
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Informations de la formation */}
      <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{formation.title}</h2>
            <p className="text-gray-600">{formation.description}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="h-5 w-5 text-yellow-400 fill-current" />
            <span className="font-medium">{formation.rating}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-600">15-16 Mars 2024</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-600">{formation.duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-600">{participants.length} participants</span>
          </div>
          <div className="flex items-center space-x-2">
            <BookOpen className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-600">{formation.instructor}</span>
          </div>
        </div>
      </div>

      {/* Programme */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Programme de formation</h3>
        <div className="space-y-4">
          {formation.program.map((module: any, index: number) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{module.title}</h4>
                <span className="text-sm text-gray-500">{module.duration}</span>
              </div>
              <ul className="space-y-1">
                {module.content.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Objectifs et prérequis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Objectifs pédagogiques</h3>
          <ul className="space-y-2">
            {formation.highlights.map((objective: string, index: number) => (
              <li key={index} className="flex items-start">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600">{objective}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Prérequis</h3>
          <ul className="space-y-2">
            {formation.prerequisites.map((prerequisite: string, index: number) => (
              <li key={index} className="flex items-start">
                <CheckCircle className="h-4 w-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600">{prerequisite}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  const renderDiscussions = () => (
    <div className="space-y-6">
      {/* Messages */}
      <div className="space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`p-4 rounded-xl ${message.isPinned ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'}`}>
            <div className="flex items-start space-x-3">
              <img
                src={message.avatar}
                alt={message.author}
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-grow">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-gray-900">{message.author}</h4>
                  {message.isInstructor && (
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
                      Formateur
                    </span>
                  )}
                  {message.isPinned && (
                    <Pin className="h-4 w-4 text-yellow-600" />
                  )}
                  <span className="text-sm text-gray-500">{message.time}</span>
                </div>
                <p className="text-gray-700">{message.content}</p>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Nouveau message */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="space-y-4">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Écrivez votre message..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            rows={3}
          />

          {/* Fichiers sélectionnés */}
          {selectedFiles.length > 0 && (
            <div className="space-y-2">
              {selectedFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    {getFileIcon('document')}
                    <span className="text-sm text-gray-700">{file.name}</span>
                  </div>
                  <button
                    onClick={() => setSelectedFiles(prev => prev.filter((_, i) => i !== index))}
                    className="text-red-500 hover:text-red-700"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <input
                type="file"
                id="file-upload"
                multiple
                onChange={handleFileSelect}
                className="hidden"
              />
              <label
                htmlFor="file-upload"
                className="flex items-center px-3 py-1 text-sm text-gray-600 hover:text-primary-900 cursor-pointer transition-colors"
              >
                <Upload className="h-4 w-4 mr-1" />
                Joindre
              </label>
            </div>

            <button
              onClick={handleSendMessage}
              disabled={!newMessage.trim() && selectedFiles.length === 0}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="h-4 w-4 mr-1" />
              Envoyer
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResources = () => (
    <div className="space-y-6">
      {/* Upload de ressources (pour les formateurs) */}
      <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">Partager une ressource</h3>
        <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center">
          <Upload className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <p className="text-blue-800 mb-2">Glissez-déposez vos fichiers ou cliquez pour sélectionner</p>
          <p className="text-sm text-blue-600">PDF, DOC, PPT, MP4, images (max 100MB)</p>
          <input
            type="file"
            multiple
            className="hidden"
            id="resource-upload"
          />
          <label
            htmlFor="resource-upload"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors mt-3"
          >
            <Upload className="h-4 w-4 mr-2" />
            Sélectionner des fichiers
          </label>
        </div>
      </div>

      {/* Liste des ressources */}
      <div className="space-y-4">
        {resources.map((resource) => (
          <div key={resource.id} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  {getFileIcon(resource.type)}
                </div>
                <div className="flex-grow">
                  <h4 className="font-medium text-gray-900 mb-1">{resource.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{resource.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>Par {resource.uploadedBy}</span>
                    <span>{resource.uploadDate}</span>
                    <span>{formatFileSize(resource.size)}</span>
                    <span className="flex items-center">
                      <Download className="h-3 w-3 mr-1" />
                      {resource.downloads} téléchargements
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Download className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderParticipants = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {participants.map((participant) => (
          <div key={participant.id} className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img
                  src={participant.avatar}
                  alt={participant.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                  participant.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                }`}></div>
              </div>
              <div className="flex-grow">
                <div className="flex items-center space-x-2">
                  <h4 className="font-medium text-gray-900">{participant.name}</h4>
                  {participant.isInstructor && (
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
                      Formateur
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">{participant.role}</p>
                <p className="text-xs text-gray-500 capitalize">{participant.status}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto">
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
          <h1 className="text-2xl font-bold text-gray-900">Espace de formation</h1>
          <p className="text-gray-600">{formation.title}</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-8">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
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

        {/* Contenu */}
        <div className="p-6">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'discussions' && renderDiscussions()}
          {activeTab === 'resources' && renderResources()}
          {activeTab === 'participants' && renderParticipants()}
        </div>
      </div>
    </div>
  );
};

export default FormationWorkspace;