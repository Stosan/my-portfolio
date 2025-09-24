import React from 'react';
import Image from 'next/image';

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: "Custom 7B Transformer Model",
      description: "Architected and trained a domain-specific 7B parameter transformer with rotary embeddings, achieving 15% better accuracy than Llama2 baselines.",
      image: "/project-transformer.png", // Replace with actual screenshot/diagram
      tags: ["PyTorch", "Transformers", "Deep Learning", "LLMs"],
      featured: true
    },
    {
      id: 2,
      title: "DarkSuitAI Framework",
      description: "Creator of an internal LLM framework enabling rapid development and deployment of custom large language models for enterprise use cases.",
      image: "/project-darksuitai.png", // Replace with your project image/logo
      tags: ["Python", "LangGraph", "LangChain", "LLM Ops"],
      featured: true
    },
    {
      id: 3,
      title: "IoT Predictive Analytics Pipeline",
      description: "Built real-time IoT data pipelines with Kafka + Spark Streaming, deployed predictive maintenance models saving $21,700 in development costs.",
      image: "/project-iot.png", // Replace with actual pipeline diagram
      tags: ["Python", "Spark", "Kafka", "IoT", "Machine Learning"],
      featured: false
    }
  ];
  

  return (

      <div className="max-w-7xl mx-auto">
    
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Featured Project - Larger */}
          <div className="md:col-span-2 lg:col-span-2">
            <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl mb-6 overflow-hidden relative">
              <Image src="/project1-chat.png" alt="Project 1" fill className="object-cover" />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-[#363b45] group-hover:text-[#4a5058] transition-colors">
                  AtenaHealth Chat Interface
                </h3>
                <p className="text-[#707482] text-sm leading-relaxed">
                  AI-powered customer service chat system with smart response suggestions and patient routing capabilities.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["React", "Node.js", "AI", "Healthcare"].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-[#f1f2f4] text-[#707482] text-xs rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Second Project */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group cursor-pointer h-full">
              <div className="aspect-square bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl mb-6 overflow-hidden relative">
              <Image src="/project2-webhook.png" alt="Project 2" fill className="object-cover" />
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#363b45] group-hover:text-[#4a5058] transition-colors">
                  Webhook Management System
                </h3>
                <p className="text-[#707482] text-sm leading-relaxed">
                  Advanced webhook filtering and management dashboard with real-time monitoring.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Next.js", "TypeScript", "API"].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-[#f1f2f4] text-[#707482] text-xs rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Projects */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group cursor-pointer h-full">
              <div className="aspect-video bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl mb-6 flex items-center justify-center">
                <div className="text-4xl text-gray-400">🚀</div>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#363b45] group-hover:text-[#4a5058] transition-colors">
                  ML Model Deployment
                </h3>
                <p className="text-[#707482] text-sm leading-relaxed">
                  Scalable machine learning pipeline with automated model training and deployment.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Python", "ML", "FastAPI", "Docker"].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-[#f1f2f4] text-[#707482] text-xs rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-1">
            <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group cursor-pointer h-full">
              <div className="aspect-video bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl mb-6 flex items-center justify-center">
                <div className="text-4xl text-gray-400">📊</div>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#363b45] group-hover:text-[#4a5058] transition-colors">
                  Data Analytics Platform
                </h3>
                <p className="text-[#707482] text-sm leading-relaxed">
                  Real-time data visualization and analytics dashboard for business intelligence.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["React", "D3.js", "PostgreSQL"].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-[#f1f2f4] text-[#707482] text-xs rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-1">
            <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group cursor-pointer h-full">
              <div className="aspect-video bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl mb-6 flex items-center justify-center">
                <div className="text-4xl text-gray-400">🤖</div>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#363b45] group-hover:text-[#4a5058] transition-colors">
                  AI Chatbot Framework
                </h3>
                <p className="text-[#707482] text-sm leading-relaxed">
                  Customizable AI chatbot framework with natural language processing capabilities.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Python", "NLP", "TensorFlow"].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-[#f1f2f4] text-[#707482] text-xs rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* View More Projects */}
        <div className="text-center mt-16">
          <button className="border border-[#898d95] text-[#707482] px-8 py-3 rounded-xl hover:bg-white hover:shadow-sm transition-all font-medium">
            View All Projects
          </button>
        </div>
      </div>

  );
};

export default ProjectsSection;