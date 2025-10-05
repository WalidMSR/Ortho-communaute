import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Mail, FileText, Shield, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Users className="h-8 w-8 text-primary-400" />
              <span className="text-xl font-bold">
                Ortho <span className="text-primary-900">Communauté</span>
              </span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              La première communauté dédiée à l'orthophonie en Algérie. 
              Formations validées, partage de connaissances et échanges entre pairs.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-gray-300 hover:text-white transition-colors">
                  Rejoindre la communauté
                </Link>
              </li>
              <li>
                <a href="#fonctionnalites" className="text-gray-300 hover:text-white transition-colors">
                  Fonctionnalités
                </a>
              </li>
              <li>
                <a href="#temoignages" className="text-gray-300 hover:text-white transition-colors">
                  Témoignages
                </a>
              </li>
            </ul>
          </div>

          {/* Contact et légal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact & Légal</h3>
            <ul className="space-y-2">
              <li>
                <a href="mailto:contact@orthocabinet-communaute.fr" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors">
                  <Mail className="h-4 w-4" />
                  <span>Contact</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors">
                  <FileText className="h-4 w-4" />
                  <span>Mentions légales</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors">
                  <Shield className="h-4 w-4" />
                  <span>Conditions d'utilisation</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Ortho Communauté. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;