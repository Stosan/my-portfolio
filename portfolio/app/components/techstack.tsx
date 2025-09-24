import React from 'react';
import Image from 'next/image';

const TechStackSection = () => {
  const techStack = [
    // Top row
    [
      { name: "TypeScript", image: "https://github.com/Stosan/profile-icons/icons/typescript.png", alt: "TypeScript" },
    //   { name: "JavaScript", image: "https://github.com/Stosan/profile-icons/icons/javascript.png", alt: "JavaScript" },
    //   { name: "Python", image: "https://github.com/Stosan/profile-icons/icons/python.png", alt: "Python" },
    //   { name: "WordPress", image: "https://github.com/Stosan/profile-icons/icons/wordpress.png", alt: "WordPress" },
    //   { name: "Notion", image: "https://github.com/Stosan/profile-icons/icons/notion.png", alt: "Notion" }
    ],
    // Bottom row
    [
    //   { name: "Adobe Illustrator", image: "https://www.github.com/Stosan/profile-icons/icons/illustrator.png", alt: "Adobe Illustrator" },
    //   { name: "Obsidian", image: "https://www.github.com/Stosan/profile-icons/icons/obsidian.png", alt: "Obsidian" },
    //   { name: "Django", image: "https://www.github.com/Stosan/profile-icons/icons/django.png", alt: "Django" },
    //   { name: "React", image: "https://www.github.com/Stosan/profile-icons/icons/react.png", alt: "React" }
    ]
  ];

  return (
    <div className="min-h-screen bg-[#eaecee] font-poppins py-16 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-32 w-24 h-24 bg-white rounded-lg opacity-30"></div>
      <div className="absolute top-40 right-20 w-16 h-32 bg-gray-200 rounded-lg opacity-40"></div>
      <div className="absolute bottom-32 right-16 w-20 h-20 bg-gray-300 rounded-lg opacity-35"></div>
      
      {/* Center container */}
      <div className="max-w-6xl mx-auto px-6 relative">
        
        {/* Section Header */}
        <div className="flex items-center gap-6 mb-16">
          <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#707482]">
            My stack.
          </h2>
        </div>

        {/* Main illustration area */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-16 min-h-[500px]">
          
          {/* Character with MacBook */}
          <div className="relative flex-shrink-0">
            {/* Character */}
            <div className="relative z-10 flex items-end justify-center">
              {/* MacBook */}
              <div className="relative">
                {/* MacBook screen */}
                <div className="w-80 h-52 bg-gradient-to-b from-gray-800 to-gray-900 rounded-t-2xl border-4 border-gray-700 relative overflow-hidden">
                  {/* Screen bezel */}
                  <div className="absolute inset-2 bg-black rounded-xl"></div>
                  {/* Apple logo */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-8 h-10 opacity-30">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="text-gray-400">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* MacBook base */}
                <div className="w-80 h-4 bg-gradient-to-b from-gray-600 to-gray-700 rounded-b-2xl relative">
                  {/* Trackpad area suggestion */}
                  <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-16 h-2 bg-gray-800 rounded opacity-50"></div>
                </div>

                {/* Character peeking over laptop */}
                <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
                  {/* Head */}
                  <div className="w-20 h-20 relative">
                    {/* Beanie */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-18 h-12 bg-gray-300 rounded-t-full"></div>
                    {/* Face */}
                    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-amber-100 rounded-full border-2 border-amber-200">
                      {/* Eyes */}
                      <div className="absolute top-4 left-3 w-2 h-2 bg-gray-800 rounded-full"></div>
                      <div className="absolute top-4 right-3 w-2 h-2 bg-gray-800 rounded-full"></div>
                      {/* Glasses */}
                      <div className="absolute top-3 left-2 w-12 h-6 border-2 border-gray-600 rounded-full opacity-80">
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-gray-600"></div>
                      </div>
                      {/* Nose */}
                      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-amber-200 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack Icons */}
          <div className="flex-1 relative">
            {/* Floating icons arranged in two rows */}
            <div className="space-y-8">
              {/* Top row */}
              <div className="flex items-center justify-center gap-6 flex-wrap">
                {techStack[0].map((tech, index) => (
                  <div 
                    key={tech.name}
                    className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300 hover:shadow-xl animate-float p-2"
                    style={{ 
                      animationDelay: `${index * 0.2}s`,
                      animationDuration: '3s'
                    }}
                  >
                    <Image
                      src={tech.image}
                      alt={tech.alt}
                      width={48}
                      height={48}
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
              
              {/* Bottom row */}
              <div className="flex items-center justify-center gap-6 flex-wrap">
                {techStack[1].map((tech, index) => (
                  <div 
                    key={tech.name}
                    className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300 hover:shadow-xl animate-float p-2"
                    style={{ 
                      animationDelay: `${(index + 5) * 0.2}s`,
                      animationDuration: '3s'
                    }}
                  >
                    <Image
                      src={tech.image}
                      alt={tech.alt}
                      width={48}
                      height={48}
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Connecting lines (subtle) */}
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full opacity-10">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" className="text-gray-400" />
              </svg>
            </div>
          </div>
        </div>

        {/* Tech descriptions */}
        <div className="mt-16 text-center">
          <p className="text-[#707482] text-lg leading-relaxed max-w-2xl mx-auto">
            My technology stack spans across <span className="font-semibold text-[#363b45]">machine learning</span>, 
            <span className="font-semibold text-[#363b45]"> web development</span>, and 
            <span className="font-semibold text-[#363b45]"> design</span>. 
            I leverage these tools to build intelligent, scalable solutions that solve real-world problems.
          </p>
        </div>
      </div>

      {/* Custom CSS for floating animation
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-10px) rotate(1deg); }
          50% { transform: translateY(-5px) rotate(0deg); }
          75% { transform: translateY(-8px) rotate(-1deg); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style> */}
    </div>
  );
};

export default TechStackSection;