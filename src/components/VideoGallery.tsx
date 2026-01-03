import { useState } from 'react';
import { Play, Pause } from 'lucide-react';

interface VideoItem {
  id: string;
  url: string;
  title: string;
  thumbnail?: string;
}

interface VideoGalleryProps {
  videos: VideoItem[];
  title?: string;
  subtitle?: string;
}

export default function VideoGallery({ videos, title = "Our Work in Motion", subtitle = "Experience the creativity and excellence that defines Friday Premiere" }: VideoGalleryProps) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  // Extract YouTube video ID from URL
  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  // Handle video selection
  const handleVideoClick = (videoId: string) => {
    setActiveVideo(activeVideo === videoId ? null : videoId);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white relative overflow-hidden">
      {/* Animated background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 via-white to-green-600 text-orange-900 text-sm font-semibold rounded-full mb-6 border border-orange-200">
            <Play className="w-4 h-4" />
            <span className="font-bold">Video Gallery</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
            {title}
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((video, index) => {
            const videoId = getYouTubeId(video.url);
            const isActive = activeVideo === video.id;
            const thumbnail = video.thumbnail || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

            return (
              <div
                key={video.id}
                className="group relative bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border-2 border-white/20 hover:border-orange-400/60 transition-all duration-300 hover:scale-[1.02] animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Video Container */}
                <div className="relative aspect-video bg-black">
                  {isActive && videoId ? (
                    // Active video - Show YouTube iframe
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    // Inactive video - Show thumbnail with play button
                    <div
                      className="relative w-full h-full cursor-pointer group"
                      onClick={() => handleVideoClick(video.id)}
                    >
                      {/* Thumbnail */}
                      <img
                        src={thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          // Fallback to default quality thumbnail if maxresdefault doesn't exist
                          e.currentTarget.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                        }}
                      />
                      
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/60 transition-all"></div>
                      
                      {/* Play button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 bg-gradient-to-r from-orange-500 via-white to-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                          <Play className="w-10 h-10 text-orange-900 ml-1" fill="currentColor" />
                        </div>
                      </div>

                      {/* Video number badge */}
                      <div className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-md border border-white/40 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-lg">{index + 1}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Video Title */}
                <div className="p-4 bg-gradient-to-r from-gray-900/90 to-indigo-900/90 backdrop-blur-sm">
                  <h3 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                  {isActive && (
                    <button
                      onClick={() => setActiveVideo(null)}
                      className="mt-2 text-sm text-orange-400 hover:text-orange-300 flex items-center gap-2 transition-colors"
                    >
                      <Pause className="w-4 h-4" />
                      Close Video
                    </button>
                  )}
                </div>

                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-orange-400/30 group-hover:border-orange-400/60 transition-colors"></div>
              </div>
            );
          })}
        </div>

        {/* Note about single playback */}
        <div className="mt-8 text-center">
          <p className="text-sm text-blue-200 italic">
            Click on any video to play. Only one video can play at a time.
          </p>
        </div>
      </div>
    </section>
  );
}
