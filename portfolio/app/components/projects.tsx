// components/ProjectsSection.tsx
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/app/data/projects";

const ProjectsSection = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
          >
            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl mb-6 overflow-hidden relative">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-[#363b45] group-hover:text-[#4a5058] transition-colors">
                {project.title}
              </h3>
              <p className="text-[#707482] text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag:any) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-[#f1f2f4] text-[#707482] text-xs rounded-full font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProjectsSection;
