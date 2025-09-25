import React from 'react';
import Image from 'next/image';

const TechStackSection = () => {
  const techStack = [
    // Top row
    [
      // Programming Languages
      { name: "Python", image: "https://github.com/Stosan/profile_icon/blob/main/programming/python.png?raw=true", alt: "Python" },
      { name: "C++", image: "https://github.com/Stosan/profile_icon/blob/main/programming/cpp.png?raw=true", alt: "C++" },
      { name: "Golang", image: "https://github.com/Stosan/profile_icon/blob/main/programming/golang.png?raw=true", alt: "Golang" },
      { name: "TypeScript", image: "https://github.com/Stosan/profile_icon/blob/main/programming/typescript.png?raw=true", alt: "TypeScript" },

    
      // AI / ML Frameworks
      { name: "PyTorch", image: "https://github.com/Stosan/profile_icon/blob/main/AI/pytorch.png?raw=true", alt: "PyTorch" },
      { name: "TensorFlow", image: "https://github.com/Stosan/profile_icon/blob/main/AI/tensorflow.png?raw=true", alt: "TensorFlow" },
      { name: "scikit-learn", image: "https://github.com/Stosan/profile_icon/blob/main/AI/sklearn.png?raw=true", alt: "scikit-learn" },
      { name: "Hugging Face", image: "https://github.com/Stosan/profile_icon/blob/main/AI/huggingface.png?raw=true", alt: "Hugging Face" },
      { name: "LangChain", image: "https://github.com/Stosan/profile_icon/blob/main/AI/langchain.png?raw=true", alt: "LangChain" },
      { name: "LangGraph", image: "https://github.com/Stosan/profile_icon/blob/main/AI/langgraph.png?raw=true", alt: "LangGraph" },

    
      // Data & Infrastructure
      { name: "Pandas", image: "https://github.com/Stosan/profile_icon/blob/main/data/pandas.png?raw=true", alt: "Pandas" },
      { name: "BigQuery", image: "https://github.com/Stosan/profile_icon/blob/main/db/bigquery.png?raw=true", alt: "BigQuery" },
      { name: "MongoDB", image: "https://github.com/Stosan/profile_icon/blob/main/db/mongodb.png?raw=true", alt: "MongoDB" },
      { name: "SQL", image: "https://github.com/Stosan/profile_icon/blob/main/db/postgresql.png?raw=true", alt: "SQL" },
    
      // MLOps / DevOps
      { name: "Docker", image: "https://github.com/Stosan/profile_icon/blob/main/docker.png?raw=true", alt: "Docker" },
      { name: "Kubernetes", image: "https://github.com/Stosan/profile_icon/blob/main/kubernetes.png?raw=true", alt: "Kubernetes" },
      { name: "GitHub Actions", image: "https://github.com/Stosan/profile_icon/blob/main/github.png?raw=true", alt: "GitHub Actions" },
      { name: "CI/CD", image: "https://github.com/Stosan/profile_icon/blob/main/cicd.png?raw=true", alt: "CI/CD" },
    
      // Cloud & Infra Providers
      { name: "Google Cloud", image: "https://github.com/Stosan/profile_icon/blob/main/cloud/gcp.png?raw=true", alt: "Google Cloud" },
      { name: "Azure", image: "https://github.com/Stosan/profile_icon/blob/main/cloud/azure.png?raw=true", alt: "Azure" },
      { name: "AWS", image: "https://github.com/Stosan/profile_icon/blob/main/cloud/aws.png?raw=true", alt: "AWS" },
    
      // Visualization & Interpretability
      { name: "EvidentlyAI", image: "https://github.com/Stosan/profile_icon/blob/main/AI/evidentlyai.png?raw=true", alt: "EvidentlyAI" },
      { name: "Plotly", image: "https://github.com/Stosan/profile_icon/blob/main/AI/plotly.png?raw=true", alt: "Plotly" },
      { name: "Shap", image: "https://github.com/Stosan/profile_icon/blob/main/AI/shap.png?raw=true", alt: "Shap" },
    ]
    ,
    // Bottom row
    [
      { name: "FastAPI", image: "https://github.com/Stosan/profile_icon/blob/main/frameworks/fastapi.png?raw=true", alt: "FastAPI" },
      { name: "Nextjs", image: "https://github.com/Stosan/profile_icon/blob/main/next.png?raw=true", alt: "Nextjs" },
      { name: "Node.js", image: "https://github.com/Stosan/profile_icon/blob/main/programming/node.png?raw=true", alt: "Node.js" },
    ]
  ];

  return (
    <div className="max-w-7xl mx-auto">
 
      

        {/* Main illustration area */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 min-h-[500px]">
              <Image src="/me.png" alt="Me" width={350} height={350} />

  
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