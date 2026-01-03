import { Film, Calendar, Languages, Palette, Heart, Scroll, Crown, Sparkles, ImageIcon } from 'lucide-react';

export default function BhaggmatiSection() {
  const imageCards = [
    { title: "Film Still", description: "Epic cinematic moment" },
    { title: "Animated Sequence", description: "Artistic visualization" },
    { title: "Character Portrait", description: "Bhagmati and Prince" },
    { title: "Historical Setting", description: "Royal palace backdrop" },
    { title: "Poetic Scene", description: "Love and longing" },
    { title: "Cultural Heritage", description: "Historical authenticity" }
  ];

  const themes = [
    { icon: Heart, text: "Love vs. royal duty" },
    { icon: Scroll, text: "Poetry and artistic expression" },
    { icon: Crown, text: "Memory, legend, and cultural legacy" },
    { icon: Sparkles, text: "Social boundaries and emotional depth" }
  ];

  const keyDetails = [
    { icon: Film, label: "Director", value: "Ashok Kaul" },
    { icon: Calendar, label: "Year", value: "2005" },
    { icon: Palette, label: "Genre", value: "Historical Romance, Experimental Cinema" },
    { icon: Languages, label: "Language", value: "Hindi" },
    { icon: Film, label: "Format", value: "Live-action with animated sequences" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-rose-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-400 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Category Badge */}
          <div className="flex items-center gap-2 mb-6 animate-fade-in">
            <span className="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white text-sm font-semibold rounded-full shadow-lg">
              Indian Cinema
            </span>
            <span className="text-amber-800 font-medium">→</span>
            <span className="px-4 py-2 bg-white/80 backdrop-blur-sm text-amber-900 text-sm font-semibold rounded-full border-2 border-amber-200">
              Historical / Experimental
            </span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 mb-4 animate-fade-in-up font-heading">
            Bhaggmati
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-amber-800 mb-6 animate-fade-in-up delay-200 font-heading">
            The Queen of Fortunes
          </h2>

          {/* Subtitle */}
          <div className="flex flex-wrap items-center gap-3 text-lg text-amber-900/80 mb-12 animate-fade-in-up delay-300">
            <span className="font-semibold">Historical Romance</span>
            <span className="w-1 h-1 bg-amber-600 rounded-full"></span>
            <span className="font-semibold">Experimental Cinema</span>
            <span className="w-1 h-1 bg-amber-600 rounded-full"></span>
            <span className="font-semibold">2005</span>
          </div>

          {/* Overview */}
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed max-w-4xl animate-fade-in-up delay-300">
            <p className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-amber-200 shadow-lg">
              <strong className="text-amber-900">Bhaggmati – The Queen of Fortunes</strong> is a 2005 Hindi historical romance directed by <strong>Ashok Kaul</strong>. This visually ambitious film stands as a unique entry in Indian cinema, blending live-action sequences with intricate animated storytelling to create a poetic cinematic experience.
            </p>
            <p className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-amber-200 shadow-lg">
              Inspired by the legendary love story of <strong>Prince Mohammad Quli Qutb Shah</strong> and <strong>Bhagmati</strong>, a courtesan whose beauty and grace captured the heart of royalty, the film explores their romance against the backdrop of 16th-century Deccan India. Their story transcends time, immortalized in the very name of the city of Hyderabad—originally Bhagyanagar, named after Bhagmati herself.
            </p>
            <p className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-amber-200 shadow-lg">
              With its <strong>poetic, artistic, and experimental tone</strong>, Bhaggmati offers audiences a meditation on love, legacy, and the boundaries between social classes. The film's blend of reality and animation creates a dreamlike quality, emphasizing the timeless nature of this legendary romance.
            </p>
          </div>
        </div>
      </section>

      {/* Key Details Block */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/40 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-amber-900 mb-8 font-heading flex items-center gap-3">
            <Film className="w-8 h-8" />
            Key Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyDetails.map((detail, index) => {
              const IconComponent = detail.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white to-amber-50 p-6 rounded-xl border-2 border-amber-200 shadow-lg hover:shadow-xl hover:scale-105 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:rotate-12 transition-transform">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-amber-700 uppercase tracking-wide mb-1">
                        {detail.label}
                      </p>
                      <p className="text-gray-800 font-semibold leading-snug">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-amber-900 mb-8 font-heading flex items-center gap-3">
            <ImageIcon className="w-8 h-8" />
            Visual Gallery
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {imageCards.map((card, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-105 border-2 border-amber-200"
              >
                {/* Placeholder Image Area */}
                <div className="aspect-video bg-gradient-to-br from-amber-200 via-orange-200 to-rose-200 flex items-center justify-center relative overflow-hidden">
                  {/* Decorative Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 left-4 w-16 h-16 border-4 border-amber-400 rounded-full"></div>
                    <div className="absolute bottom-4 right-4 w-20 h-20 border-4 border-orange-400 rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-4 border-rose-400 rotate-45"></div>
                  </div>
                  
                  {/* Icon */}
                  <ImageIcon className="w-16 h-16 text-amber-600/40 group-hover:scale-110 transition-transform" />
                  
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                    <p className="text-white font-semibold text-sm p-4">
                      Coming Soon
                    </p>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-5 bg-white">
                  <h4 className="font-bold text-amber-900 text-lg mb-1">
                    {card.title}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Themes & Style */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-100 to-orange-100">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-amber-900 mb-8 font-heading flex items-center gap-3">
            <Sparkles className="w-8 h-8" />
            Themes & Artistic Vision
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {themes.map((theme, index) => {
              const IconComponent = theme.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all group border-l-4 border-amber-500 hover:border-orange-500"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    <p className="text-gray-800 font-semibold text-lg">
                      {theme.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Legacy Note */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-rose-100 to-amber-100 p-8 md:p-12 rounded-2xl border-2 border-amber-300 shadow-2xl">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-rose-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-amber-900 font-heading">
                Legacy & Cultural Impact
              </h3>
            </div>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                While <strong>Bhaggmati – The Queen of Fortunes</strong> was not a major commercial success upon its release, the film has earned recognition as a <strong>niche, artistic, and experimental work</strong> within Indian cinema.
              </p>
              <p>
                Its bold attempt to merge live-action with animation, combined with its poetic narrative style, marked it as an unconventional project that challenged mainstream storytelling norms. Today, it stands as a <strong>cult and archival title</strong> within Indian historical cinema—a testament to artistic ambition and the enduring power of legendary love stories.
              </p>
              <p className="italic text-amber-900 font-semibold">
                "A cinematic ode to love, legacy, and the beauty of artistic experimentation."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
