import React, { useState } from 'react';
import { 
  MessageCircle, 
  Heart, 
  Share2, 
  Calendar, 
  User, 
  Send, 
  MoreHorizontal, 
  Flag, 
  X, 
  AlertTriangle,
  Edit3,
  Trash2,
  Image,
  Video,
  FileText,
  Upload,
  Download,
  Play,
  Eye,
  Link as LinkIcon
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface MediaFile {
  id: string;
  type: 'image' | 'video' | 'pdf' | 'link';
  url: string;
  name: string;
  size?: number;
  thumbnail?: string;
}

interface Post {
  id: number;
  author: string;
  authorId: string;
  role: string;
  avatar: string;
  time: string;
  content: string;
  media?: MediaFile[];
  likes: number;
  comments: Comment[];
  liked: boolean;
  isOwner?: boolean;
}

interface Comment {
  id: number;
  author: string;
  avatar: string;
  content: string;
  time: string;
  likes: number;
  liked?: boolean;
}

const CommunityFeed: React.FC = () => {
  const { user } = useAuth();
  const [newPost, setNewPost] = useState('');
  const [showComments, setShowComments] = useState<Record<number, boolean>>({});
  const [newComment, setNewComment] = useState<Record<number, string>>({});
  const [showReportModal, setShowReportModal] = useState<number | null>(null);
  const [showEditModal, setShowEditModal] = useState<number | null>(null);
  const [editContent, setEditContent] = useState('');
  const [reportReason, setReportReason] = useState('');
  const [reportDetails, setReportDetails] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [linkUrl, setLinkUrl] = useState('');
  const [showMediaOptions, setShowMediaOptions] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      author: 'Dr. Sophie Martin',
      authorId: 'user-1',
      role: 'Orthophoniste libérale',
      avatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100',
      time: '2h',
      content: 'Je partage avec vous cette excellente ressource sur les troubles de la déglutition. Le PDF contient des exercices pratiques très utiles pour nos patients.',
      media: [
        {
          id: 'media-1',
          type: 'pdf',
          url: '/documents/exercices-deglutition.pdf',
          name: 'Exercices de déglutition - Guide pratique.pdf',
          size: 2500000
        }
      ],
      likes: 12,
      comments: [
        {
          id: 1,
          author: 'Marie Dubois',
          avatar: 'https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=100',
          content: 'Merci pour ce partage ! Ces exercices sont parfaits pour mes patients.',
          time: '1h',
          likes: 3
        }
      ],
      liked: false,
      isOwner: false
    },
    {
      id: 2,
      author: 'Marie Dubois',
      authorId: user?.id || 'current-user',
      role: 'Étudiante en orthophonie',
      avatar: 'https://images.pexels.com/photos/7447674/pexels-photo-7447674.jpeg?auto=compress&cs=tinysrgb&w=100',
      time: '4h',
      content: 'Voici une vidéo de démonstration d\'une séance de rééducation que j\'ai filmée avec l\'accord de ma patiente. Qu\'en pensez-vous ?',
      media: [
        {
          id: 'media-2',
          type: 'video',
          url: '/videos/seance-reeducation.mp4',
          name: 'Séance de rééducation - Démonstration.mp4',
          thumbnail: 'https://images.pexels.com/photos/8923077/pexels-photo-8923077.jpeg?auto=compress&cs=tinysrgb&w=300'
        }
      ],
      likes: 8,
      comments: [],
      liked: true,
      isOwner: true
    },
    {
      id: 3,
      author: 'Thomas Leroy',
      authorId: 'user-3',
      role: 'Orthophoniste en EHPAD',
      avatar: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=100',
      time: '1j',
      content: 'Je recommande vivement cette formation en ligne sur la neuroplasticité. Le lien ci-dessous donne accès à un webinaire gratuit.',
      media: [
        {
          id: 'media-3',
          type: 'link',
          url: 'https://formation-neuroplasticite.com/webinaire',
          name: 'Formation Neuroplasticité - Webinaire gratuit'
        }
      ],
      likes: 24,
      comments: [],
      liked: false,
      isOwner: false
    }
  ]);

  const reportReasons = [
    'Contenu inapproprié',
    'Spam ou publicité',
    'Harcèlement',
    'Informations médicales incorrectes',
    'Violation de la confidentialité',
    'Autre'
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles = files.filter(file => {
      const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'video/mp4', 'video/webm', 'application/pdf'];
      const maxSize = 50 * 1024 * 1024; // 50MB
      return validTypes.includes(file.type) && file.size <= maxSize;
    });
    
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

  const addLink = () => {
    if (linkUrl.trim()) {
      const linkMedia: MediaFile = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'link',
        url: linkUrl,
        name: linkUrl
      };
      // Ajouter le lien aux médias sélectionnés
      setLinkUrl('');
      setShowMediaOptions(false);
    }
  };

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPost.trim() || selectedFiles.length > 0) {
      const media: MediaFile[] = selectedFiles.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        type: file.type.startsWith('image/') ? 'image' : 
              file.type.startsWith('video/') ? 'video' : 'pdf',
        url: URL.createObjectURL(file),
        name: file.name,
        size: file.size
      }));

      const post: Post = {
        id: Date.now(),
        author: user?.firstName + ' ' + user?.lastName || 'Utilisateur',
        authorId: user?.id || 'current-user',
        role: user?.status === 'professional' ? 'Orthophoniste' : 'Étudiant en orthophonie',
        avatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100',
        time: 'maintenant',
        content: newPost,
        media: media.length > 0 ? media : undefined,
        likes: 0,
        comments: [],
        liked: false,
        isOwner: true
      };
      setPosts([post, ...posts]);
      setNewPost('');
      setSelectedFiles([]);
      setShowMediaOptions(false);
    }
  };

  const handleEditPost = (postId: number) => {
    const post = posts.find(p => p.id === postId);
    if (post) {
      setEditContent(post.content);
      setShowEditModal(postId);
    }
  };

  const handleSaveEdit = () => {
    if (showEditModal) {
      setPosts(posts.map(post => 
        post.id === showEditModal 
          ? { ...post, content: editContent }
          : post
      ));
      setShowEditModal(null);
      setEditContent('');
    }
  };

  const handleDeletePost = (postId: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette publication ?')) {
      setPosts(posts.filter(post => post.id !== postId));
    }
  };

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            liked: !post.liked, 
            likes: post.liked ? post.likes - 1 : post.likes + 1 
          }
        : post
    ));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const renderMedia = (media: MediaFile[]) => {
    return (
      <div className="mt-4 space-y-3">
        {media.map((item) => (
          <div key={item.id} className="border border-gray-200 rounded-xl overflow-hidden">
            {item.type === 'image' && (
              <img
                src={item.url}
                alt={item.name}
                className="w-full max-h-96 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => window.open(item.url, '_blank')}
              />
            )}
            
            {item.type === 'video' && (
              <div className="relative">
                <video
                  src={item.url}
                  poster={item.thumbnail}
                  controls
                  className="w-full max-h-96"
                >
                  Votre navigateur ne supporte pas la lecture vidéo.
                </video>
              </div>
            )}
            
            {item.type === 'pdf' && (
              <div className="p-4 bg-gray-50 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    {item.size && (
                      <p className="text-sm text-gray-500">{formatFileSize(item.size)}</p>
                    )}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => window.open(item.url, '_blank')}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = item.url;
                      link.download = item.name;
                      link.click();
                    }}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
            
            {item.type === 'link' && (
              <div className="p-4 bg-blue-50 border-l-4 border-blue-400">
                <div className="flex items-center space-x-3">
                  <LinkIcon className="h-5 w-5 text-blue-600" />
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    {item.name}
                  </a>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const toggleComments = (postId: number) => {
    setShowComments({
      ...showComments,
      [postId]: !showComments[postId]
    });
  };

  const handleCommentChange = (postId: number, value: string) => {
    setNewComment({
      ...newComment,
      [postId]: value
    });
  };

  const handleSubmitComment = (postId: number) => {
    const commentText = newComment[postId];
    if (commentText?.trim()) {
      const newCommentObj = {
        id: Date.now(),
        author: user?.firstName + ' ' + user?.lastName || 'Utilisateur',
        avatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100',
        content: commentText,
        time: 'maintenant',
        likes: 0,
        liked: false
      };

      setPosts(posts.map(post => 
        post.id === postId 
          ? { 
              ...post, 
              comments: [...post.comments, newCommentObj]
            }
          : post
      ));

      setNewComment({
        ...newComment,
        [postId]: ''
      });
    }
  };

  const handleReport = (postId: number) => {
    setShowReportModal(postId);
  };

  const handleSubmitReport = () => {
    if (reportReason) {
      alert('Signalement envoyé. Notre équipe va examiner ce contenu.');
      setShowReportModal(null);
      setReportReason('');
      setReportDetails('');
    }
  };

  const closeReportModal = () => {
    setShowReportModal(null);
    setReportReason('');
    setReportDetails('');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Fil de la communauté</h2>
        <button className="text-primary-900 hover:text-primary-700 text-sm font-medium">
          Voir tout
        </button>
      </div>

      {/* Nouveau post */}
      <form onSubmit={handleSubmitPost} className="mb-6 p-4 bg-gray-50 rounded-xl">
        <div className="flex items-start space-x-3">
          <img
            src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100"
            alt="Votre avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-grow">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Partagez vos questions, expériences, ou ressources avec la communauté..."
              className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              rows={3}
            />

            {/* Fichiers sélectionnés */}
            {selectedFiles.length > 0 && (
              <div className="mt-3 space-y-2">
                {selectedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-white rounded-lg border">
                    <div className="flex items-center space-x-2">
                      {file.type.startsWith('image/') && <Image className="h-4 w-4 text-green-600" />}
                      {file.type.startsWith('video/') && <Video className="h-4 w-4 text-blue-600" />}
                      {file.type === 'application/pdf' && <FileText className="h-4 w-4 text-red-600" />}
                      <span className="text-sm text-gray-700">{file.name}</span>
                      <span className="text-xs text-gray-500">({formatFileSize(file.size)})</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Options de média */}
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center space-x-2">
                <input
                  type="file"
                  id="file-upload"
                  multiple
                  accept="image/*,video/*,.pdf"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <label
                  htmlFor="file-upload"
                  className="flex items-center px-3 py-1 text-sm text-gray-600 hover:text-primary-900 cursor-pointer transition-colors"
                >
                  <Upload className="h-4 w-4 mr-1" />
                  Fichiers
                </label>
                
                <button
                  type="button"
                  onClick={() => setShowMediaOptions(!showMediaOptions)}
                  className="flex items-center px-3 py-1 text-sm text-gray-600 hover:text-primary-900 transition-colors"
                >
                  <LinkIcon className="h-4 w-4 mr-1" />
                  Lien
                </button>
              </div>

              <button
                type="submit"
                disabled={!newPost.trim() && selectedFiles.length === 0}
                className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
              >
                <Send className="h-4 w-4 mr-1" />
                Publier
              </button>
            </div>

            {/* Ajout de lien */}
            {showMediaOptions && (
              <div className="mt-3 p-3 bg-white rounded-lg border">
                <div className="flex space-x-2">
                  <input
                    type="url"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    placeholder="https://exemple.com"
                    className="flex-grow px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <button
                    type="button"
                    onClick={addLink}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Ajouter
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </form>

      {/* Posts */}
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="border-b border-gray-100 pb-6 last:border-b-0 last:pb-0">
            <div className="flex items-start space-x-3">
              <img
                src={post.avatar}
                alt={post.author}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
              />
              
              <div className="flex-grow min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">{post.author}</h4>
                    <p className="text-xs text-gray-500">{post.role} • {post.time}</p>
                  </div>
                  <div className="relative">
                    <button 
                      className="text-gray-400 hover:text-gray-600 p-1"
                      onClick={() => {
                        const dropdown = document.getElementById(`dropdown-${post.id}`);
                        if (dropdown) {
                          dropdown.classList.toggle('hidden');
                        }
                      }}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                    <div 
                      id={`dropdown-${post.id}`}
                      className="hidden absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10"
                    >
                      {post.isOwner && (
                        <>
                          <button
                            onClick={() => handleEditPost(post.id)}
                            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                          >
                            <Edit3 className="h-4 w-4 mr-2" />
                            Modifier
                          </button>
                          <button
                            onClick={() => handleDeletePost(post.id)}
                            className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Supprimer
                          </button>
                        </>
                      )}
                      {!post.isOwner && (
                        <button
                          onClick={() => handleReport(post.id)}
                          className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Flag className="h-4 w-4 mr-2" />
                          Signaler cette publication
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-700 mt-2 text-sm leading-relaxed">
                  {post.content}
                </p>

                {/* Médias */}
                {post.media && renderMedia(post.media)}
                
                <div className="flex items-center space-x-6 mt-4">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center space-x-1 text-sm transition-colors ${
                      post.liked 
                        ? 'text-red-600 hover:text-red-700' 
                        : 'text-gray-500 hover:text-red-600'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${post.liked ? 'fill-current' : ''}`} />
                    <span>{post.likes}</span>
                  </button>
                  
                  <button 
                    onClick={() => toggleComments(post.id)}
                    className="flex items-center space-x-1 text-sm text-gray-500 hover:text-primary-900 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{post.comments.length}</span>
                  </button>
                  
                  <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-primary-900 transition-colors">
                    <Share2 className="h-4 w-4" />
                    <span>Partager</span>
                  </button>
                </div>

                {/* Commentaires */}
                {showComments[post.id] && (
                  <div className="mt-4 space-y-3">
                    {post.comments.map((comment) => (
                      <div key={comment.id} className="flex items-start space-x-3 bg-gray-50 p-3 rounded-lg">
                        <img
                          src={comment.avatar}
                          alt={comment.author}
                          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="flex-grow">
                          <div className="flex items-center space-x-2">
                            <h5 className="font-medium text-gray-900 text-sm">{comment.author}</h5>
                            <span className="text-xs text-gray-500">{comment.time}</span>
                          </div>
                          <p className="text-gray-700 text-sm mt-1">{comment.content}</p>
                          <button className="flex items-center space-x-1 text-xs mt-2 text-gray-500 hover:text-red-600 transition-colors">
                            <Heart className={`h-3 w-3 ${comment.liked ? 'fill-current text-red-600' : ''}`} />
                            <span>{comment.likes}</span>
                          </button>
                        </div>
                      </div>
                    ))}

                    {/* Nouveau commentaire */}
                    <div className="flex items-start space-x-3">
                      <img
                        src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100"
                        alt="Votre avatar"
                        className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-grow">
                        <div className="flex space-x-2">
                          <input
                            type="text"
                            value={newComment[post.id] || ''}
                            onChange={(e) => handleCommentChange(post.id, e.target.value)}
                            placeholder="Écrivez un commentaire..."
                            className="flex-grow px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                handleSubmitComment(post.id);
                              }
                            }}
                          />
                          <button
                            onClick={() => handleSubmitComment(post.id)}
                            disabled={!newComment[post.id]?.trim()}
                            className="px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
                          >
                            <Send className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal d'édition */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Modifier la publication</h3>
              <button
                onClick={() => setShowEditModal(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Modifiez votre publication..."
            />

            <div className="flex space-x-3 mt-4">
              <button
                onClick={() => setShowEditModal(null)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Annuler
              </button>
              <button
                onClick={handleSaveEdit}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                Sauvegarder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de signalement */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Signaler cette publication</h3>
              </div>
              <button
                onClick={closeReportModal}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-gray-600 text-sm mb-4">
              Aidez-nous à maintenir une communauté saine en signalant les contenus inappropriés.
            </p>

            <div className="space-y-3 mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Raison du signalement *
              </label>
              {reportReasons.map((reason) => (
                <label key={reason} className="flex items-center">
                  <input
                    type="radio"
                    name="reportReason"
                    value={reason}
                    checked={reportReason === reason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="text-primary-900 focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{reason}</span>
                </label>
              ))}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Détails supplémentaires (optionnel)
              </label>
              <textarea
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                placeholder="Décrivez le problème..."
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={closeReportModal}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Annuler
              </button>
              <button
                onClick={handleSubmitReport}
                disabled={!reportReason}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                Signaler
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-gray-100 text-center">
        <button className="text-primary-900 hover:text-primary-700 text-sm font-medium">
          Charger plus de publications
        </button>
      </div>
    </div>
  );
};

export default CommunityFeed;