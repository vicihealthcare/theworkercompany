import { CheckCircle, Star, Heart, Award } from 'lucide-react';

const features = [
  {
    icon: CheckCircle,
    title: 'Choice',
    description: 'We work with a wide range of quality, reliable insurance companies and can provide customized solutions for any business or personal insurance need.',
  },
  {
    icon: Star,
    title: 'Experience',
    description: 'Our staff has been working in the industry for many years. We offer guidance and will help you make the best decisions for yourself, your family, or your business.',
  },
  {
    icon: Heart,
    title: 'Service',
    description: 'We take care of our customers like family. We\'re here for you – whether to provide a quote, assist with a claim, or just answer questions.',
  },
  {
    icon: Award,
    title: 'Reputation',
    description: 'Merry Di Paolo Insurance Services is an award-winning insurance agency, receiving industry recognition for exceptional customer service and employee satisfaction.',
  },
];

export function Features() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <div key={index} className="flex space-x-4">
            <div className="flex-shrink-0">
              <Icon className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-800 mb-2">{feature.title}</h4>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
