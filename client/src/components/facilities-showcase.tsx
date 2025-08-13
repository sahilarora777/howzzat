import { Card, CardContent } from '@/components/ui/card';

const facilities = [
  {
    title: 'Professional Cricket Nets',
    description: '5 premium indoor cricket nets with artificial turf and professional lighting',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    features: ['22-yard full length', 'Safety netting', 'LED lighting'],
    color: 'cricket-green'
  },
  {
    title: 'Advanced Bowling Machines',
    description: 'State-of-the-art bowling machines with variable speed and swing control',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    features: ['Variable speed control', 'Swing & seam options', 'Auto-feed system'],
    color: 'cricket-orange'
  },
  {
    title: 'Dedicated Practice Areas',
    description: 'Specialized zones for batting, bowling, and fielding practice',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    features: ['Batting cages', 'Bowling run-ups', 'Fielding zones'],
    color: 'cricket-yellow'
  }
];

export function FacilitiesShowcase() {
  return (
    <section id="facilities" className="py-20 bg-deep-navy" data-testid="facilities-showcase">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6" data-testid="facilities-title">
            World-Class <span className="text-cricket-green">Facilities</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="facilities-subtitle">
            Experience cricket like never before with our state-of-the-art indoor facilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <Card 
              key={index}
              className="glassmorphism rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300"
              data-testid={`facility-card-${index}`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-48 object-cover enhanced-image"
                  data-testid={`facility-image-${index}`}
                />
              </div>
              <CardContent className="p-6">
                <h3 className={`text-xl font-poppins font-bold mb-3 text-${facility.color}`} data-testid={`facility-title-${index}`}>
                  {facility.title}
                </h3>
                <p className="text-gray-300 mb-4" data-testid={`facility-description-${index}`}>
                  {facility.description}
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  {facility.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex} 
                      className="flex items-center"
                      data-testid={`facility-feature-${index}-${featureIndex}`}
                    >
                      <i className={`fas fa-check text-${facility.color} mr-2`}></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
