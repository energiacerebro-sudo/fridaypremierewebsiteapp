import { Shield, Award, Users, BookOpen, Film, Heart, Target, Star, Sparkles, TrendingUp, ImageIcon, Play, Trophy, Medal, Globe, GraduationCap, Clapperboard } from 'lucide-react';
import { baseUrl } from '../lib/base-url';
import VideoGallery from './VideoGallery';

export default function About() {
  const philosophyValues = [
    { 
      icon: Shield, 
      title: "Duty", 
      description: "Service to nation and society",
      gradient: "from-orange-100 via-orange-50 to-amber-50",
      border: "border-orange-300/60",
      iconBg: "from-orange-400 to-amber-500",
      shadow: "shadow-orange-200/50"
    },
    { 
      icon: Award, 
      title: "Honor", 
      description: "Integrity in every endeavor",
      gradient: "from-yellow-100 via-amber-50 to-yellow-50",
      border: "border-yellow-300/60",
      iconBg: "from-yellow-400 to-amber-400",
      shadow: "shadow-yellow-200/50"
    },
    { 
      icon: Target, 
      title: "Discipline", 
      description: "Excellence through structure",
      gradient: "from-blue-100 via-cyan-50 to-blue-50",
      border: "border-blue-300/60",
      iconBg: "from-blue-400 to-cyan-500",
      shadow: "shadow-blue-200/50"
    },
    { 
      icon: Film, 
      title: "Creativity", 
      description: "Artistic freedom and innovation",
      gradient: "from-purple-100 via-violet-50 to-purple-50",
      border: "border-purple-300/60",
      iconBg: "from-purple-400 to-violet-500",
      shadow: "shadow-purple-200/50"
    },
    { 
      icon: Heart, 
      title: "Social Responsibility", 
      description: "Stories that matter",
      gradient: "from-green-100 via-emerald-50 to-green-50",
      border: "border-green-300/60",
      iconBg: "from-green-400 to-emerald-500",
      shadow: "shadow-green-200/50"
    }
  ];

  const impactAreas = [
    { icon: Film, title: "Film Productions", description: "Meaningful cinema that resonates" },
    { icon: Users, title: "Cultural Events", description: "Celebrating art and heritage" },
    { icon: BookOpen, title: "Youth Mentorship", description: "Nurturing the next generation" },
    { icon: Sparkles, title: "Academic Collaborations", description: "Bridging theory and practice" }
  ];

  const militaryAchievements = [
    {
      title: "Indian Army Service",
      description: "Served with honour till the rank of Major",
      icon: Shield
    },
    {
      title: "1971 War Veteran",
      description: "Participated in the historic 1971 India-Pakistan War",
      icon: Medal
    },
    {
      title: "Chief of Army Staff Commendation",
      description: "Received for distinguished service to the nation",
      icon: Trophy
    }
  ];

  const creativeJourney = [
    {
      title: "RK Films & Studios",
      description: "Worked with Late Shri Raj Kapoor and headed RK Films & Studios",
      films: ["Ram Teri Ganga Maili", "Henna", "Prem Granth"]
    },
    {
      title: "Param Vir Chakra",
      description: "Wrote, Produced and Directed this critically acclaimed film"
    },
    {
      title: "Bhagmati - The Queen of Fortunes",
      description: "India's first film combining Animation with Live Action",
      cast: "Featuring Tabu, Hema Malini, Milind Soman and ensemble cast"
    },
    {
      title: "Mumbai Central",
      description: "Produced this impactful feature film"
    }
  ];

  const awardsRecognition = [
    { title: "National Award", subtitle: "Special Jury - Param Vir Chakra" },
    { title: "Screen-Videocon Award", subtitle: "Best Story" },
    { title: "Salam Bombay Award", subtitle: "Best Film" },
    { title: "UP State Journalists Award", subtitle: "Best Film" },
    { title: "Presidential Release", subtitle: "Music released by President of India at Rashtrapati Bhawan" },
    { title: "American Cancer Society", subtitle: "Film invited for fundraising in America" },
    { title: "Cannes Film Festival", subtitle: "Bhagmati invited to prestigious festival" },
    { title: "VFX Pioneer", subtitle: "Bhagmati laid foundation of VFX & Animation industry in India" }
  ];

  const honoursAssociations = [
    { 
      title: "Queen's Child Guidance Centre & NYU",
      description: "Invited multiple times to conduct film making workshops",
      location: "United States"
    },
    { 
      title: "Children's Film Society India",
      description: "Served as Advisor and Chairman of Jury",
      highlight: "International Children Film Festival 2014, Hyderabad"
    },
    { 
      title: "International Recognition - New York",
      description: "Honoured in 2002 for valuable contribution to cinema",
      location: "Queen Child Guidance Organization"
    },
    { 
      title: "Jakarta Interfaith Lecture",
      description: "Invited to deliver lecture on Interfaith dialogue",
      location: "Indonesia"
    },
    { 
      title: "NAFA Singapore",
      description: "Conducted workshop on film making"
    },
    { 
      title: "Tisch Film School",
      description: "Guest lectures at prestigious film school",
      location: "New York University"
    },
    { 
      title: "IIT Mumbai",
      description: "Guest lecture at premier technology institute"
    },
    { 
      title: "Cambridge University",
      description: "Speaker on 'Innovate for India'",
      location: "United Kingdom"
    },
    { 
      title: "Denver University",
      description: "Speaker on importance of creativity",
      location: "USA"
    },
    { 
      title: "MIT Boston",
      description: "Guest lecture at world-renowned institute",
      location: "USA"
    },
    { 
      title: "2nd World Hindu Congress",
      description: "Invited as speaker at global gathering",
      location: "Chicago, 2018"
    }
  ];

  // Video Gallery 1 - After Founder Section (6 videos)
  const videoGallery1 = [
    {
      id: 'video1-1',
      url: 'https://www.youtube.com/watch?v=o4ohmC_CoDY',
      title: 'Innovate for India - Ashok Kaul, Independent Film Maker'
    },
    {
      id: 'video1-2',
      url: 'https://www.youtube.com/watch?v=bfz6PPf85V8',
      title: 'LEGENDS TALKS With Writer, Director And Producer, Major Ashok Kaul Part Two 2'
    },
    {
      id: 'video1-3',
      url: 'https://www.youtube.com/watch?v=KT7D_e_BNQU',
      title: 'Children today are far more clever in terms of visual communication | Ashok Kaul at ICFF'
    },
    {
      id: 'video1-4',
      url: 'https://www.youtube.com/watch?v=VMHN4AvEcas',
      title: 'Ashok Kaul International Childrens Film Festival India'
    },
    {
      id: 'video1-5',
      url: 'https://www.youtube.com/watch?v=vu9KW8McfC4',
      title: 'Ashok Kaul: Army Officer to Raj Kapoor Studio Head | Real Media Ep. 5'
    },
    {
      id: 'video1-6',
      url: 'https://www.youtube.com/watch?v=q1SXOYHn4go',
      title: 'Strategic Thinking Film And Defence On RTT Podcast with Ashok Kaul'
    }
  ];

  // Video Gallery 2 - After Creative Journey (4 videos)
  const videoGallery2 = [
    {
      id: 'video2-1',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Video Title 1 - Replace with actual video'
    },
    {
      id: 'video2-2',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Video Title 2 - Replace with actual video'
    },
    {
      id: 'video2-3',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Video Title 3 - Replace with actual video'
    },
    {
      id: 'video2-4',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Video Title 4 - Replace with actual video'
    }
  ];

  // Video Gallery 3 - After Philosophy (4 videos)
  const videoGallery3 = [
    {
      id: 'video3-1',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Video Title 1 - Replace with actual video'
    },
    {
      id: 'video3-2',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Video Title 2 - Replace with actual video'
    },
    {
      id: 'video3-3',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Video Title 3 - Replace with actual video'
    },
    {
      id: 'video3-4',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Video Title 4 - Replace with actual video'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Film Background */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={`${baseUrl}/about-hero-bg.jpg`}
            alt="Indian Cinema Heritage" 
            className="w-full h-full object-cover animate-[zoom_20s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>
          
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-blue-400 rounded-full animate-[pulse_3s_ease-in-out_infinite]"></div>
            <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-orange-400 rounded-full animate-[pulse_2s_ease-in-out_infinite]"></div>
            <div className="absolute top-2/3 right-1/3 w-1 h-1 bg-white rounded-full animate-[pulse_4s_ease-in-out_infinite]"></div>
          </div>
        </div>

        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in font-heading drop-shadow-2xl">
              About Us
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-100 mb-8 animate-fade-in-up delay-200 drop-shadow-lg">
              Where Discipline Meets Creativity.<br />Where Art Serves the Nation.
            </h2>
            <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-300 drop-shadow-lg">
              Friday Premiere stands as a beacon of meaningful cinema, cultural excellence, and youth mentorship. We are a platform where artistic vision meets purposeful storytelling, creating works that inspire, educate, and honor our nation's rich heritage.
            </p>
            <div className="mt-8 animate-fade-in-up delay-300">
              <p className="text-sm text-gray-300 italic tracking-widest drop-shadow-lg animate-pulse">Art with Purpose</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-20"></div>
      </section>

      {/* About Friday Premiere */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 via-white to-green-600 text-orange-900 text-sm font-semibold rounded-full hover:scale-105 transition-transform shadow-lg hover:shadow-xl border border-orange-200">
                <Film className="w-4 h-4 animate-pulse" />
                <span className="font-bold">Our Story</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-heading hover:text-orange-600 transition-colors">
                About Friday Premiere
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p className="hover:text-gray-900 transition-colors">
                  <strong className="text-gray-900">Friday Premiere</strong> is more than a production house—it is a creative and cultural initiative dedicated to building bridges between art, society, and nation-building. Founded on principles of <strong>integrity, excellence, and purpose-driven storytelling</strong>, we create works that resonate deeply with audiences while upholding the highest standards of cinematic craft.
                </p>
                <p className="hover:text-gray-900 transition-colors">
                  Our involvement spans <strong>film production, cultural events, prestigious festivals, and comprehensive talent development programs</strong>. We believe that every frame, every story, and every collaboration should serve a greater purpose—to inspire, educate, and elevate.
                </p>
                <p className="hover:text-gray-900 transition-colors">
                  At Friday Premiere, we don't just make films—we cultivate movements, nurture artists, and champion stories that matter. Our work is a testament to the belief that creativity, when guided by discipline and honor, becomes a force for positive change.
                </p>
              </div>
            </div>

            <div className="relative animate-fade-in-up delay-200">
              <div className="aspect-[4/3] bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl overflow-hidden border-4 border-gray-200 flex items-center justify-center p-8 md:p-12 hover:scale-[1.02] transition-transform duration-500">
                <img 
                  src={`${baseUrl}/logo.png`}
                  alt="Friday Premiere Logo" 
                  className="w-full h-full object-contain max-w-md animate-[float_6s_ease-in-out_infinite]"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 w-16 h-16 border-2 border-orange-500/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                <div className="absolute bottom-4 left-4 w-24 h-24 border-2 border-green-500/10 animate-pulse"></div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-br from-orange-500 to-green-600 rounded-full blur-3xl opacity-20 -z-10 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder & Director Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1 animate-fade-in">
              <div className="aspect-[3/4] rounded-2xl shadow-2xl overflow-hidden border-4 border-gray-800 bg-gradient-to-br from-gray-900 to-gray-800 hover:scale-[1.02] transition-transform duration-500">
                <img 
                  src={`${baseUrl}/major-ashok-kaul.png`}
                  alt="Major (Retd.) Ashok Kaul - Founder & Director" 
                  className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-8 left-8 w-20 h-20 border-4 border-yellow-500/30 animate-pulse"></div>
                <div className="absolute bottom-8 right-8 w-16 h-16 border-4 border-blue-500/30 rounded-full animate-[spin_8s_linear_infinite]"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-orange-600 to-green-600 rounded-full blur-3xl opacity-30 -z-10 animate-pulse"></div>
            </div>

            <div className="space-y-6 order-1 lg:order-2 animate-fade-in-up delay-200">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 via-white to-green-600 text-orange-900 text-sm font-semibold rounded-full hover:scale-105 transition-transform shadow-lg border border-orange-200">
                <Shield className="w-4 h-4 animate-pulse" />
                <span className="font-bold">Leadership</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-heading hover:text-orange-600 transition-colors">
                Founder & Director
              </h2>
              <h3 className="text-2xl md:text-3xl font-bold text-orange-900">
                Major (Retd.) Ashok Kaul
              </h3>
              
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p className="hover:text-gray-900 transition-colors">
                  <strong className="text-gray-900">Major (Retd.) Ashok Kaul</strong> is a decorated <strong>Indian Army officer</strong>, a <strong>patriot</strong>, and a <strong>visionary leader</strong> who has seamlessly bridged the worlds of military discipline and artistic excellence. His journey from the battlefield to the silver screen embodies the spirit of service, creativity, and nation-building.
                </p>
                <p className="hover:text-gray-900 transition-colors">
                  As a <strong>renowned film director and producer</strong>, Major Kaul has helmed critically acclaimed works including <strong>Param Vir Chakra</strong>, <strong>PremGranth</strong>, and <strong>Mumbai Central (2016)</strong>. His creative vision extends to notable associations with landmark films such as <strong>Henna</strong> and <strong>Ram Teri Ganga Maili</strong>, each reflecting his commitment to meaningful storytelling.
                </p>
                <p className="hover:text-gray-900 transition-colors">
                  His leadership philosophy combines <strong>military discipline, artistic sensibility, and unwavering national ethos</strong>—creating a unique mentorship approach that shapes the next generation of cultural leaders.
                </p>
                <p className="text-orange-900 font-semibold italic animate-pulse">
                  "Where duty meets art, legends are born."
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-orange-200 rounded-lg shadow-sm hover:shadow-lg hover:scale-105 transition-all">
                  <Shield className="w-5 h-5 text-orange-600" />
                  <span className="text-sm font-semibold text-gray-800">Military Leader</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-blue-200 rounded-lg shadow-sm hover:shadow-lg hover:scale-105 transition-all">
                  <Film className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-semibold text-gray-800">Film Director</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-green-200 rounded-lg shadow-sm hover:shadow-lg hover:scale-105 transition-all">
                  <BookOpen className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-semibold text-gray-800">Professor</span>
                </div>
              </div>

              <div className="mt-8">
                <div className="relative aspect-video bg-black rounded-xl shadow-2xl overflow-hidden border-4 border-gray-800 group hover:shadow-3xl transition-shadow">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/vaW9aCa-kyA"
                    title="Major Ashok Kaul - Friday Premiere"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-20 h-20 bg-orange-600/20 rounded-full flex items-center justify-center backdrop-blur-sm animate-pulse">
                      <Play className="w-10 h-10 text-white" />
                    </div>
                  </div>
                </div>
                <p className="text-center text-sm text-gray-600 mt-3 italic">
                  Watch Major Ashok Kaul share his vision and journey
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Gallery 1 */}
      <VideoGallery 
        videos={videoGallery1} 
        title="Featured Work & Highlights"
        subtitle="Explore our cinematic journey through these featured videos"
      />

      {/* Military Service & Achievements */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 via-white to-green-600 text-orange-900 text-sm font-semibold rounded-full mb-6 border border-orange-200">
              <Shield className="w-4 h-4" />
              <span className="font-bold">Military Service</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-heading">
              Service to the Nation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Honourable military service that shaped leadership and character
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {militaryAchievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl border-2 border-orange-200 shadow-lg hover:shadow-2xl transition-all hover:scale-105 hover:-translate-y-2 duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 group-hover:scale-110 transition-transform shadow-lg">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{achievement.title}</h3>
                  <p className="text-gray-700">{achievement.description}</p>
                  <div className="mt-4 w-12 h-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-full"></div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-orange-900 font-semibold italic bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-2 border-orange-200 inline-block">
              "Proud to have served the Indian Army with honour and distinction"
            </p>
          </div>
        </div>
      </section>

      {/* Creative Journey */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 via-white to-green-600 text-orange-900 text-sm font-semibold rounded-full mb-6 border border-orange-200">
              <Clapperboard className="w-4 h-4" />
              <span className="font-bold">Creative Journey</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-heading">
              Cinematic Legacy
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Decades of groundbreaking work in Indian cinema
            </p>
          </div>

          <div className="space-y-6">
            {creativeJourney.map((item, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl border-2 border-gray-200 shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02] duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:rotate-12 transition-transform">
                    <Film className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-lg text-gray-700 mb-3">{item.description}</p>
                    {item.films && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {item.films.map((film, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-full text-sm font-semibold text-blue-900"
                          >
                            {film}
                          </span>
                        ))}
                      </div>
                    )}
                    {item.cast && (
                      <p className="text-sm text-gray-600 italic mt-3 bg-purple-50 border border-purple-200 rounded-lg p-3">
                        {item.cast}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-orange-500 via-white to-green-600 p-1 rounded-2xl animate-fade-in-up">
            <div className="bg-white p-8 rounded-xl text-center">
              <p className="text-2xl font-bold text-gray-900">
                Currently working on the next film project
              </p>
              <p className="text-lg text-gray-600 mt-2">Stay tuned for more groundbreaking cinema</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Gallery 2 */}
      <VideoGallery 
        videos={videoGallery2} 
        title="Behind the Scenes"
        subtitle="Discover the artistry and craftsmanship behind our productions"
      />

      {/* Awards & Recognition */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 via-white to-green-600 text-orange-900 text-sm font-semibold rounded-full mb-6 border border-orange-200">
              <Trophy className="w-4 h-4" />
              <span className="font-bold">Awards</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-heading">
              Recognition & Accolades
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Celebrating excellence in cinema and cultural contribution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awardsRecognition.map((award, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-yellow-50 to-amber-50 p-6 rounded-xl border-2 border-yellow-300/60 shadow-lg hover:shadow-2xl transition-all hover:scale-105 duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:rotate-12 transition-transform">
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{award.title}</h3>
                    <p className="text-sm text-gray-700">{award.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honours & Global Associations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 via-white to-green-600 text-orange-900 text-sm font-semibold rounded-full mb-6 border border-orange-200">
              <Globe className="w-4 h-4" />
              <span className="font-bold">Global Recognition</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-heading">
              Honours & International Associations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Global impact through education, mentorship, and cultural dialogue
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {honoursAssociations.map((honour, index) => (
              <div
                key={index}
                className="group bg-white p-6 rounded-xl border-2 border-gray-200 shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02] duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{honour.title}</h3>
                    <p className="text-sm text-gray-700 mb-2">{honour.description}</p>
                    {honour.location && (
                      <span className="inline-block px-3 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-full text-xs font-semibold text-blue-900">
                        📍 {honour.location}
                      </span>
                    )}
                    {honour.highlight && (
                      <p className="text-xs text-gray-600 mt-2 italic bg-green-50 border border-green-200 rounded p-2">
                        {honour.highlight}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-orange-500 via-white to-green-600 p-1 rounded-2xl inline-block">
              <div className="bg-white px-8 py-6 rounded-xl">
                <p className="text-xl font-bold text-gray-900">
                  Conducted workshops in film making for children and youth several times worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-heading hover:text-orange-600 transition-colors">
              Our Philosophy
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Core values that guide every project, every collaboration, and every creative decision we make.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            {philosophyValues.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={index}
                  className={`group bg-gradient-to-br ${value.gradient} p-6 rounded-xl border-2 ${value.border} ${value.shadow} shadow-lg hover:shadow-2xl transition-all hover:scale-105 hover:-translate-y-2 duration-300 animate-fade-in-up relative`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${value.iconBg} rounded-lg flex items-center justify-center mb-4 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-800 transition-colors">{value.title}</h3>
                  <p className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">{value.description}</p>
                  
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Star className="w-4 h-4 text-yellow-500 animate-pulse" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-700 leading-relaxed">
            <p className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border-2 border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 animate-fade-in-up">
              At Friday Premiere, we believe that <strong>military discipline and artistic freedom are not opposing forces—they are complementary strengths</strong>. The structure, focus, and excellence demanded by military training enhance creative work, ensuring that every project is executed with precision, purpose, and passion.
            </p>
            <p className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-2xl border-2 border-indigo-200 hover:border-indigo-400 hover:shadow-xl transition-all duration-300 animate-fade-in-up delay-200">
              We are committed to <strong>nurturing young talent</strong> and fostering an environment where creativity thrives within a framework of responsibility. Our belief in <strong>responsible storytelling</strong> means every narrative we craft serves a higher purpose—whether to educate, inspire, preserve culture, or honor our nation's heroes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="relative aspect-square bg-gradient-to-br from-blue-900 to-indigo-900 rounded-xl shadow-xl overflow-hidden border-2 border-blue-600 hover:scale-105 hover:shadow-2xl transition-all duration-300 group animate-fade-in-up">
              <img 
                src={`${baseUrl}/philosophy-discipline.gif`}
                alt="Art & Expression - Military Discipline meets Creativity" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 group-hover:from-black/90 transition-colors">
                <p className="text-white text-sm font-bold tracking-wider text-center">ART & EXPRESSION</p>
              </div>
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-blue-400 group-hover:w-16 group-hover:h-16 transition-all"></div>
            </div>

            <div className="relative aspect-square bg-gradient-to-br from-purple-900 to-pink-900 rounded-xl shadow-xl overflow-hidden border-2 border-purple-600 hover:scale-105 hover:shadow-2xl transition-all duration-300 group animate-fade-in-up delay-200">
              <img 
                src={`${baseUrl}/philosophy-cinema.jpg`}
                alt="Cinema & Culture - Artistic Excellence" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 group-hover:from-black/90 transition-colors">
                <p className="text-white text-sm font-bold tracking-wider text-center">CINEMA & CULTURE</p>
              </div>
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-purple-400 group-hover:w-16 group-hover:h-16 transition-all"></div>
            </div>

            <div className="relative aspect-square bg-gradient-to-br from-orange-900 to-red-900 rounded-xl shadow-xl overflow-hidden border-2 border-orange-600 hover:scale-105 hover:shadow-2xl transition-all duration-300 group animate-fade-in-up delay-300">
              <img 
                src={`${baseUrl}/philosophy-nation.jpg`}
                alt="Nation & Education - Patriotism and Mentorship" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 group-hover:from-black/90 transition-colors">
                <p className="text-white text-sm font-bold tracking-wider text-center">NATION & EDUCATION</p>
              </div>
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-orange-400 group-hover:w-16 group-hover:h-16 transition-all"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Gallery 3 */}
      <VideoGallery 
        videos={videoGallery3} 
        title="Philosophy in Action"
        subtitle="See how our values translate into compelling visual storytelling"
      />

      {/* Our Impact & Engagement */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="absolute inset-0 bg-black/60">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <div className="text-center space-y-4">
              <ImageIcon className="w-32 h-32 mx-auto text-white" />
              <p className="text-white text-sm font-medium tracking-wider">FULL-WIDTH BANNER<br />IMAGE COMING SOON</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
              Our Impact & Engagement
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto italic animate-pulse">
              "Inspiring the Next Generation"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {impactAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 hover:scale-105 hover:-translate-y-2 transition-all duration-300 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 bg-gradient-to-r from-orange-500 via-white to-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform shadow-lg">
                    <IconComponent className="w-7 h-7 text-orange-900" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{area.title}</h3>
                  <p className="text-blue-200 text-sm group-hover:text-white transition-colors">{area.description}</p>
                </div>
              );
            })}
          </div>

          <div className="max-w-4xl mx-auto space-y-6 text-lg leading-relaxed">
            <p className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/15 hover:border-white/40 transition-all duration-300 animate-fade-in-up">
              Friday Premiere's influence extends far beyond the production studio. We are active participants in <strong>cultural events, film productions, and youth mentorship programs</strong> that shape the future of Indian cinema and cultural discourse.
            </p>
            <p className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/15 hover:border-white/40 transition-all duration-300 animate-fade-in-up delay-200">
              Our <strong>academic and artistic collaborations</strong> bridge the gap between theoretical knowledge and practical creativity. We partner with educational institutions, cultural organizations, and industry leaders to create platforms where young talent can flourish.
            </p>
            <p className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/15 hover:border-white/40 transition-all duration-300 animate-fade-in-up delay-300">
              Our presence at prestigious <strong>festivals and cultural gatherings</strong>—including events like Taarangan 17: Sound of the Nation—demonstrates our commitment to celebrating excellence and fostering meaningful dialogue within the creative community.
            </p>
          </div>
        </div>
      </section>

      {/* Looking Ahead - Our Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 via-white to-green-600 text-orange-900 text-sm font-semibold rounded-full hover:scale-105 transition-transform shadow-lg border border-orange-200">
                <TrendingUp className="w-4 h-4 animate-pulse" />
                <span className="font-bold">Our Vision</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-heading hover:text-orange-600 transition-colors">
                Looking Ahead
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p className="hover:text-gray-900 transition-colors">
                  As we look to the future, <strong>Friday Premiere remains steadfast in its commitment to meaningful cinema and cultural growth</strong>. Our vision extends beyond individual projects—we aim to build a lasting legacy of excellence, integrity, and national pride.
                </p>
                <p className="hover:text-gray-900 transition-colors">
                  We will continue to <strong>mentor the next generation of filmmakers, artists, and cultural leaders</strong>, providing them with the tools, guidance, and inspiration they need to create works that matter. Our nation-oriented creative projects will honor our heritage while pushing the boundaries of artistic innovation.
                </p>
                <p className="hover:text-gray-900 transition-colors">
                  The road ahead is filled with exciting possibilities—new collaborations, groundbreaking productions, and expanded mentorship programs that will amplify our impact across the creative landscape.
                </p>
                <p className="text-orange-900 font-bold text-xl italic pt-4 animate-pulse">
                  Together, we create. Together, we inspire. Together, we serve the nation through art.
                </p>
              </div>
            </div>

            <div className="relative animate-fade-in-up delay-200">
              <div className="aspect-video bg-gradient-to-br from-orange-50 to-green-100 rounded-2xl shadow-2xl overflow-hidden border-4 border-orange-200 hover:scale-[1.02] transition-transform duration-500 group">
                <img 
                  src={`${baseUrl}/vision.jpg`}
                  alt="Friday Premiere Vision - Looking Ahead" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-6 left-6 w-24 h-24 border-2 border-orange-400/30 rotate-45 group-hover:rotate-90 transition-transform duration-500"></div>
                <div className="absolute bottom-6 right-6 w-20 h-20 border-2 border-green-400/30 rounded-full animate-pulse"></div>
              </div>
              <div className="absolute -top-8 -right-8 w-40 h-40 bg-gradient-to-br from-orange-500 to-green-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
