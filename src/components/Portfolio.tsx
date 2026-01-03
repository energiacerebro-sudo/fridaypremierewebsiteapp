import { useState } from 'react';
import { Play } from 'lucide-react';

const projects = [
  {
    title: 'Epic Fantasy Saga',
    category: 'Feature Film VFX',
    description: 'Full CGI environments and creature animation for major fantasy blockbuster',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80',
    gradient: 'from-purple-600/80 to-blue-600/80'
  },
  {
    title: 'Future Tech Commercial',
    category: 'Commercial VFX',
    description: 'Product visualization and holographic interfaces for tech brand',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    gradient: 'from-cyan-600/80 to-blue-600/80'
  },
  {
    title: 'Animated Adventure',
    category: '3D Animation',
    description: 'Character animation and world building for animated series',
    image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800&q=80',
    gradient: 'from-pink-600/80 to-purple-600/80'
  },
  {
    title: 'Documentary Series',
    category: 'Post Production',
    description: 'Complete post-production and color grading for nature documentary',
    image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800&q=80',
    gradient: 'from-green-600/80 to-teal-600/80'
  },
  {
    title: 'Music Video',
    category: 'Motion Design',
    description: 'Dynamic motion graphics and visual effects for chart-topping artist',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
    gradient: 'from-orange-600/80 to-red-600/80'
  },
  {
    title: 'Sci-Fi Thriller',
    category: 'Feature Film VFX',
    description: 'Futuristic environments and advanced compositing work',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80',
    gradient: 'from-indigo-600/80 to-purple-600/80'
  }
];

export default function Portfolio() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="portfolio" className="py-24 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-500 via-white to-green-600 bg-clip-text text-transparent">
            Featured Work
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A showcase of our latest projects spanning film, television, and commercial productions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-300`} />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className={`transform transition-all duration-300 ${hoveredIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                  <div className="flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full mb-4">
                    <Play className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <span className="text-sm text-white/80 mb-2 font-semibold">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className={`text-white/90 text-sm transition-all duration-300 ${hoveredIndex === index ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0'}`}>
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-orange-500 via-white to-green-600 hover:from-orange-600 hover:via-gray-100 hover:to-green-700 text-orange-900 rounded-lg font-bold border border-orange-200 transition-all transform hover:scale-105 shadow-2xl shadow-orange-500/30">
            View Full Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
