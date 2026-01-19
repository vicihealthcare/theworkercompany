import { Menu, X, Facebook, Twitter, Mail } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-8">
            <div className="text-2xl font-bold">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold">
                🔑
              </div>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">HOME</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">INSURANCE</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">CLAIMS & SERVICE</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">BLOG</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">ABOUT</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">CONTACT</a>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <div className="text-right">
              <p className="text-blue-600 font-bold text-lg">888-597-8383</p>
            </div>
            <div className="flex space-x-3">
              <a href="#" className="text-blue-600 hover:text-blue-800"><Facebook size={18} /></a>
              <a href="#" className="text-blue-400 hover:text-blue-600"><Twitter size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-gray-600"><Mail size={18} /></a>
            </div>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <a href="#" className="block text-gray-700 hover:text-blue-600 font-medium">HOME</a>
            <a href="#" className="block text-gray-700 hover:text-blue-600 font-medium">INSURANCE</a>
            <a href="#" className="block text-gray-700 hover:text-blue-600 font-medium">CLAIMS & SERVICE</a>
            <a href="#" className="block text-gray-700 hover:text-blue-600 font-medium">BLOG</a>
            <a href="#" className="block text-gray-700 hover:text-blue-600 font-medium">ABOUT</a>
            <a href="#" className="block text-gray-700 hover:text-blue-600 font-medium">CONTACT</a>
            <p className="text-blue-600 font-bold">888-597-8383</p>
          </div>
        )}
      </div>
    </nav>
  );
}
