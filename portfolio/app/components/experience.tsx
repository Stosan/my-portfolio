import React from 'react';

const ExperienceSection = () => {
    const experiences = [
        {
          id: 1,
          period: "08/2023 - 05/2025",
          title: "Lead AI Engineer",
          company: "Clive Alliance, USA",
          description: [
            // "Architected and trained a custom 7B-parameter transformer model, improving task-specific accuracy by 15%",
            // "Executed supervised fine-tuning (SFT) of Llama2-7B and Mistral-7B, achieving 30% performance gains",
            // "Built an internal LLM framework from scratch, enabling rapid deployment of domain-specific language models"
          ],
          technologies: ["B2B","Python", "PyTorch", "TensorFlow","FastAPI","Golang", "LangGraph", "AWS", "GCP", "Docker", "Kubernetes"]
        },
        {
          id: 2,
          period: "05/2022 - 07/2023",
          title: "AI Engineer / Head of Software Engineering",
          company: "Space Universe",
          description: [
            // "Optimized model inference with TensorRT and ONNX, cutting memory usage and achieving 3x faster speeds",
            // "Implemented distributed training across multi-GPU clusters (T4/L4), scaling models up with 95% GPU efficiency",
            // "Designed multimodal AI apps (vision, text, audio) that improved tool recognition accuracy by 60%"
          ],
          technologies: ["B2B", "SaaS", "Python", "PyTorch", "HuggingFace","FastAPI","Golang", "LangChain", "LangGraph", "GCP", "AWS", "DeepSpeed"]
        },
        {
          id: 3,
          period: "11/2019 - 05/2022",
          title: "IoT Software Engineer / Data Scientist",
          company: "IOTAfrica Networks",
          description: [
            // "Engineered real-time IoT data pipelines with Kafka and Spark Streaming, saving $21,700 in development costs",
            // "Developed predictive maintenance models for sensor data, boosting operational efficiency and anomaly detection",
            // "Built regression and time-series models to predict sensor lifetime and optimize deployments"
          ],
          technologies: ["Python", "Scikit-Learn", "TensorFlow","FastAPI","LangGraph","Golang", "Spark", "Kafka", "SQL", "AWS"]
        }
      ];
      

  return (
    <div className="max-w-7xl mx-auto">
  
        
        {/* Experience Timeline */}
        <div className="space-y-1">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="">
              {/* Header Row */}
              <div className="flex flex-col lg:flex-row lg:items-left lg:justify-left mb-2 gap-2">
                <div className="flex-1">
                  <div className="text-[#898d95] text-sm font-medium mb-2 tracking-wider text-left">
                    {exp.period}
                  </div>
                  <div className="flex flex-col lg:flex-row lg:items-left gap-2 lg:gap-2">
                    <h4 className="text-md lg:text-lg font-bold text-[#463b45]">
                      {exp.title}
                    </h4>
                    <div className="flex items-center gap-2">
                      <span className="text-[#707482] text-md lg:text-lg">at</span>
                      <span className="text-md lg:text-lg font-semibold text-[#363b45]">
                        {exp.company}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-1">
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[#707482] leading-relaxed">
                      <div className="w-1.5 h-1.5 bg-[#363b45] rounded-full mt-2.5 flex-shrink-0"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 bg-[#f1f2f4] text-[#707482] text-sm rounded-full font-medium hover:bg-[#e8e9eb] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Timeline connector (except for last item) */}
              {index < experiences.length - 1 && (
                <div className="flex justify-center mt-">
                  <div className="w-px h-8 bg-gradient-to-b from-[#898d95] to-transparent opacity-30"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Download Resume CTA */}
        <div className="text-center mt-12">
          <button className="bg-[#363b45] text-white px-8 py-3 rounded-xl hover:bg-[#4a5058] transition-colors font-medium shadow-sm">
            Download Full Resume
          </button>
        </div>
      </div>

  );
};

export default ExperienceSection;