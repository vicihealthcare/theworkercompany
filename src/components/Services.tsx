import { useState } from 'react';
import PersonalInsurance from '../assets/personal-insurance.v-1588780826.imgix-dz01NDUmcT02NQ__.d.v1588780826.jpg'
import BusinessInsurance from '../assets/business-insurance-home.v-1588780827.imgix-dz01NDUmcT02NQ__.d.v1588780827.jpg'
import LifeInsurance from '../assets/life-health-insurance.v-1588780828.imgix-dz01NDUmcT02NQ__.d.v1588780828.jpg'

const services = [
  {
    id: 1,
    title: 'Personal Insurance',
    image: PersonalInsurance,
    description: 'We\'re experts in finding affordable and complete insurance coverage. Whether it\'s auto, home and all types of personal insurance for you and your family. Request a quote and let us find the right coverage for you.',
  },
  {
    id: 2,
    title: 'Business Insurance',
    image: BusinessInsurance,
    description: 'Let us review your El Dorado Hills, California business insurance needs. It\'s vital for your business to have the proper coverage in case you ever need it.',
  },
  {
    id: 3,
    title: 'Life & Health Insurance',
    image: LifeInsurance,
    description: 'Let us help you with your life, health, dental, and vision insurance needs. We offer a large array of plans to meet you, your family, and your employees needs.',
  },
];

export function Services() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">Insurance We Offer</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {services.map(service => (
            <div
              key={service.id}
              className="bg-white rounded overflow-hidden shadow hover:shadow-lg transition"
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition ${hoveredId === service.id ? 'opacity-100' : 'opacity-0'}`}>
                  <button className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-6 rounded transition">
                    MORE INFO
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">{service.description}</p>
                <button className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 rounded transition">
                  REQUEST QUOTE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
