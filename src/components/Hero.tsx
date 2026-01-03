import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BackgroundGradientAnimation } from './ui/background-gradient-animation';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Cinematic Background Animation */}
      <BackgroundGradientAnimation
        gradientBackgroundStart="rgb(13, 0, 30)"
        gradientBackgroundEnd="rgb(0, 0, 0)"
        firstColor="255, 103, 31"
        secondColor="255, 255, 255"
        thirdColor="19, 136, 8"
        fourthColor="255, 153, 51"
        fifthColor="138, 180, 137"
        pointerColor="255, 103, 31"
        size="80%"
        blendingValue="hard-light"
        containerClassName="absolute inset-0"
        interactive={true}
      >
        {/* Cinematic overlay with film grain effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10" />
        
        {/* Grid overlay for tech/VFX feel */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,103,31,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,103,31,.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)] z-10" />
        
        {/* Spotlight effects - Indian Tricolor */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl animate-pulse z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-600/20 rounded-full blur-3xl animate-pulse z-10" style={{ animationDelay: '1s' }} />
        
        {/* Content */}
        <div 
          className="relative z-20 text-center px-4 max-w-6xl mx-auto"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          {/* Main Title with cinematic effect */}
          <div className="relative mb-8">
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold mb-6 bg-gradient-to-r from-white via-orange-200 to-green-200 bg-clip-text text-transparent animate-fade-in font-heading drop-shadow-2xl tracking-tight">
              FRIDAY PREMIERE
            </h1>
            {/* Cinematic underline - Indian Tricolor */}
            <div className="w-32 h-1 bg-gradient-to-r from-orange-500 via-white to-green-600 mx-auto rounded-full shadow-lg shadow-orange-500/50" />
          </div>
          
          {/* Subtitle */}
          <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-100 mb-6 animate-fade-in-up font-heading tracking-wide drop-shadow-lg">
            Cinematic VFX & Animation Studio
          </p>
          
          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto animate-fade-in-up delay-200 leading-relaxed drop-shadow-md">
            Transforming imagination into breathtaking visual experiences through cutting-edge technology and artistic excellence
          </p>
          
          {/* CTA Buttons - Indian Tricolor */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300 mb-16">
            <a 
              href="#portfolio" 
              className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 via-white to-green-600 hover:from-orange-600 hover:via-gray-100 hover:to-green-700 text-orange-900 rounded-lg font-bold transition-all transform hover:scale-105 shadow-2xl shadow-orange-500/50 overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                View Our Work
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-white to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a 
              href="#contact" 
              className="group px-8 py-4 border-2 border-white/40 hover:border-orange-400/80 hover:bg-white/10 text-white rounded-lg font-semibold transition-all transform hover:scale-105 backdrop-blur-sm relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get in Touch
                <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
            </a>
          </div>

          {/* Feature badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-8 animate-fade-in-up delay-300">
            <div className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm text-white font-medium shadow-lg">
              🎬 Award-Winning VFX
            </div>
            <div className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm text-white font-medium shadow-lg">
              ✨ 3D Animation
            </div>
            <div className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm text-white font-medium shadow-lg">
              🎥 Post-Production
            </div>
          </div>
        </div>
      </BackgroundGradientAnimation>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
        <div className="flex flex-col items-center gap-2 cursor-pointer group" onClick={scrollToAbout}>
          <span className="text-white/60 text-xs font-medium tracking-wider group-hover:text-white/80 transition-colors">SCROLL</span>
          <div className="w-6 h-10 border-2 border-white/30 group-hover:border-orange-400/60 rounded-full flex items-start justify-center p-2 transition-colors">
            <ChevronDown className="w-4 h-4 text-white/60 group-hover:text-white/80 animate-scroll-down" />
          </div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black via-black/50 to-transparent z-20 pointer-events-none" />
    </section>
  );
}
