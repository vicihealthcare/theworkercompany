import { Facebook, Twitter, Mail, MapPin, Phone, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div> 
            {/* <h4 className="font-bold text-white mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <Phone size={16} className="mt-1 flex-shrink-0" />
                <div>
                  <p>888-597-8383</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <div>
                  <p>El Dorado Hills, California</p>
                </div>
              </div>
            </div> */}
          </div>

          <div>
            {/* <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Home</a></li>
              <li><a href="#" className="hover:text-white transition">Insurance</a></li>
              <li><a href="#" className="hover:text-white transition">Claims & Service</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">About</a></li>
            </ul> */}
          </div>

          <div>
            {/* <h4 className="font-bold text-white mb-4">Insurance Types</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Personal Insurance</a></li>
              <li><a href="#" className="hover:text-white transition">Business Insurance</a></li>
              <li><a href="#" className="hover:text-white transition">Life Insurance</a></li>
              <li><a href="#" className="hover:text-white transition">Health Insurance</a></li>
            </ul> */}
          </div>

          <div className='ml-auto'>
            <h4 className="font-bold text-white mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition"><Mail size={20} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-400">
            <div>
              <p>© 2025 Mercy Di Paolo Insurance Services | El Dorado Hills, California</p>
            </div>
            <div className="md:text-right space-x-4">
              <p>California License # 0I67784</p>
              {/* <a href="#" className="hover:text-white transition">Terms</a>
              <a href="#" className="hover:text-white transition">Privacy</a>
              <a href="#" className="hover:text-white transition">Disclaimer</a>
              <a href="#" className="hover:text-white transition">Accessibility</a> */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
