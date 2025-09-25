// app/projects/[id]/page.tsx
import { projects } from "@/app/data/projects";
import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/app/components/footer";
import Header from "@/app/components/header";

export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center">
        <p className="text-gray-600">Project not found.</p>
        <Link href="/#projects" className="text-blue-600 underline">
          Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#eaecee] relative overflow-hidden font-figtree tracking-tighter">
      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8">
        <Header highlight={false} />
        {/* Main content */}
        <div className="max-w-6xl border-l-2 border-dashed border-[#dddddd] px-28">
          <div className="max-w-7xl border-l-2 border-b-2 border-dashed border-[#dddddd] pr-28 pl-0">
            <div className="text-center pt-24 pl-24 mb-24">
              <div className="mt-6 space-y-6">
                <h1 className="text-3xl font-bold text-[#363b45]">
                  {project.title}
                </h1>
                <div className="relative aspect-video w-full rounded-xl overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <div> 
                <p className="text-[#707484] whitespace-pre-line text-left"><span className="text-md md:text-md lg:text-lg text-[#898d95] text-left leading-12">MY ROLE AND SUMMARY</span>
                  {project.longDescription}
                </p></div>
               
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag: any) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#f1f2f4] text-[#707482] text-xs rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div> 
            <div
                id="contact"
                className=" border-t-2 border-b-2 border-dashed border-[#dddddd] py-6 mb-6 mt-12 "
              ></div>
            <div className="pl-12">
          <ContactSection />
        </div>
          </div>
        </div>

       
      </div>
    </div>
  );
}
