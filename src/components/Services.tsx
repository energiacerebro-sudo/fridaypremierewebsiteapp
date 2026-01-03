import { Film, Sparkles, Video, Palette } from 'lucide-react';

const services = [
  {
    icon: Film,
    title: 'Visual Effects',
    description: 'Photorealistic VFX for film, television, and commercials. From compositing to CGI integration.',
    features: ['Compositing', 'Matte Painting', 'Green Screen', 'CGI Integration']
  },
  {
    icon: Sparkles,
    title: '3D Animation',
    description: 'Character animation, motion graphics, and 3D visualization that brings stories to life.',
    features: ['Character Animation', 'Motion Graphics', 'Product Viz', 'Architectural']
  },
  {
    icon: Video,
    title: 'Post Production',
    description: 'Complete post-production services including editing, color grading, and sound design.',
    features: ['Video Editing', 'Color Grading', 'Sound Design', 'Motion Tracking']
  },
  {
    icon: Palette,
    title: 'Motion Design',
    description: 'Dynamic motion graphics and title sequences that captivate audiences.',
    features: ['Title Design', '2D Animation', 'Infographics', 'Broadcast Design']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-500 via-white to-green-600 bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive production services tailored to bring your creative vision to reality
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-blue-600/0 group-hover:from-purple-600/10 group-hover:to-blue-600/10 rounded-2xl transition-all duration-300" />
              
              <div className="relative">
                <div className="w-16 h-16 mb-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center transform group-hover:rotate-6 transition-transform">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
