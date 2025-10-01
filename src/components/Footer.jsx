import React from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Custom WhatsApp Icon Component
  const WhatsAppIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488"/>
    </svg>
  );

  // Custom Facebook Icon Component
  const FacebookIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );

  // Custom Twitter Icon Component
  const TwitterIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
    </svg>
  );

  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: <WhatsAppIcon />,
      url: 'https://wa.me/+918947860170',
      color: 'hover:text-green-500 hover:bg-green-50'
    },
    {
      name: 'Instagram',
      icon: <Instagram className="w-5 h-5" />,
      url: 'https://instagram.com/aonesalon',
      color: 'hover:text-pink-500 hover:bg-pink-50'
    },
    {
      name: 'Facebook',
      icon: <FacebookIcon />,
      url: 'https://facebook.com/aonesalon',
      color: 'hover:text-blue-500 hover:bg-blue-50'
    },
    {
      name: 'Twitter',
      icon: <TwitterIcon />,
      url: 'https://twitter.com/aonesalon',
      color: 'hover:text-sky-500 hover:bg-sky-50'
    }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Salon Info */}
          <div className="space-y-4">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-pink-500 bg-clip-text text-transparent">
                Aone Salon
              </h3>
              <p className="text-gray-300 mt-1 leading-relaxed text-sm">
                Where beauty meets excellence. Transform your look with our expert stylists.
              </p>
            </div>
            
            {/* Social Media */}
            <div className="text-center md:text-left">
              <h4 className="text-base font-semibold mb-3">Follow Us</h4>
              <div className="flex justify-center md:justify-start space-x-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 bg-gray-800 rounded-full transition-all duration-300 
                    ${social.color} transform hover:scale-110 border border-gray-700 hover:border-transparent`}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Info & Opening Hours Combined */}
          <div className="text-center md:text-left">
            <h4 className="text-base font-semibold mb-3">Contact & Hours</h4>
            <div className="space-y-2 text-sm">
              <div className="flex flex-col md:flex-row md:items-center items-center space-y-1 md:space-y-0 md:space-x-2">
                <MapPin className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                <p className="text-gray-300 text-xm leading-relaxed text-center md:text-left">
                  123 Beauty Street, Jaipur, RJ 302001
                </p>
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center items-center space-y-1 md:space-y-0 md:space-x-2">
                <Phone className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                <a href="tel:+918947860170" className="text-gray-300 hover:text-yellow-400 transition-colors text-xm">
                  +91 89478 60170
                </a>
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center items-center space-y-1 md:space-y-0 md:space-x-2">
                <Mail className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                <a href="mailto:info@aonesalon.com" className="text-gray-300 hover:text-yellow-400 transition-colors text-xm">
                  info@aonesalon.com
                </a>
              </div>

              <div className="flex flex-col md:flex-row md:items-center items-center space-y-1 md:space-y-0 md:space-x-2 pt-2 border-t border-gray-700">
                <Clock className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                <div className="text-gray-300 text-xm text-center md:text-left">
                  <span className="block md:inline">Mon-Sat: 10AM-8PM</span>
                  <span className="block md:inline md:ml-2">Sun: 11AM-6PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h4 className="text-base font-semibold mb-2">Stay Updated</h4>
            <p className="text-gray-400 mb-3 text-xm">Get latest offers and beauty tips</p>
            <div className="max-w-sm mx-auto flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 bg-gray-800 border border-gray-600 rounded-md 
                focus:outline-none focus:border-yellow-400 text-white placeholder-gray-400 text-xm"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-pink-500 
              text-white font-semibold rounded-md hover:opacity-90 transition-opacity text-xm">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
            <div className="text-gray-400 text-xm text-center sm:text-left">
              © {currentYear} Aone Salon. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-2 text-gray-100 text-xm">
              <span>Made with</span>
              <span>by</span>
              <a 
                href="#" 
                className="text-blue-300 hover:text-blue-500 font-medium transition-colors"
              >
                Bharat-i-Tech
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;